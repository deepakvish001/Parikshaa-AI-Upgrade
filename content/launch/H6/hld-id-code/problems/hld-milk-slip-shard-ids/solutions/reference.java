import java.io.*;
import java.util.*;

/** The three parts of an id. */
record Parts(long time, long shard, long seq) {}

class SlipIds {
    private final int shards, shardBits, seqBits;
    private final long topSeq;
    private final Map<Long, Integer> used = new HashMap<>(); // the smallest id of a time and shard -> ids made there

    SlipIds(int shards, int shardBits, int seqBits) {
        this.shards = shards;
        this.shardBits = shardBits;
        this.seqBits = seqBits;
        topSeq = (1L << seqBits) - 1;
    }

    private long pack(long time, long shard, long seq) {
        return (time << shardBits | shard) << seqBits | seq;
    }

    Long make(long time, int farmer) {
        long first = pack(time, farmer % shards, 0);
        int seq = used.getOrDefault(first, 0);
        if (seq > topSeq) return null;
        used.put(first, seq + 1);
        return first + seq;
    }

    Parts read(long id) {
        long high = id >> seqBits;
        return new Parts(high >> shardBits, high & (1L << shardBits) - 1, id & topSeq);
    }

    List<Long> page(Store store, int shard, long start, long end, int count, Long after) {
        long low = pack(start, shard, 0), high = pack(end, shard, topSeq);
        if (after != null) {
            if (after >= high) return List.of(); // also keeps after + 1 inside a long
            low = Math.max(low, after + 1);
        }
        return store.scan(shard, low, high, count);
    }
}

// ---- The program around your class. ----
class Store {
    private final List<TreeSet<Long>> ids = new ArrayList<>();
    int rows = 0;

    Store(int shards) {
        for (int i = 0; i < shards; i++) ids.add(new TreeSet<>());
    }

    void put(int shard, long id) {
        ids.get(shard).add(id);
    }

    /** The shard's ids from low to high, both included, smallest first, at most count. */
    List<Long> scan(int shard, long low, long high, int count) {
        if (low > high) return List.of();
        List<Long> found = ids.get(shard).subSet(low, true, high, true).stream().limit(count).toList();
        rows += found.size();
        return found;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        int shards = Integer.parseInt(s[0]);
        SlipIds maker = new SlipIds(shards, Integer.parseInt(s[1]), Integer.parseInt(s[2]));
        Store store = new Store(shards);
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("slip")) {
                int farmer = Integer.parseInt(w[2]);
                Long id = maker.make(Long.parseLong(w[1]), farmer);
                if (id != null) store.put(farmer % shards, id);
                out.append(id == null ? "full" : id).append('\n');
            } else if (w[0].equals("read")) {
                Parts p = maker.read(Long.parseLong(w[1]));
                out.append(p.time()).append(' ').append(p.shard()).append(' ').append(p.seq()).append('\n');
            } else {
                Long after = w[5].equals("-") ? null : Long.valueOf(w[5]);
                store.rows = 0;
                List<Long> found = maker.page(store, Integer.parseInt(w[1]), Long.parseLong(w[2]), Long.parseLong(w[3]), Integer.parseInt(w[4]), after);
                for (long id : found) out.append(id).append(' ');
                out.append(found.isEmpty() ? "none rows " : "rows ").append(store.rows).append('\n');
            }
        }
        System.out.print(out);
    }
}
