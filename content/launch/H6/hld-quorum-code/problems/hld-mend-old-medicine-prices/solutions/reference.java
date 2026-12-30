import java.io.*;
import java.util.*;

/** Tells the shop the price it asked for. For a failed read version and price are null. */
interface Answer {
    void accept(String rid, Integer version, Integer price);
}

/** Gives a node a newer copy. */
interface Mend {
    void accept(String rid, int node, int version, int price);
}

class Reader {
    /** One open read: the version each node holds, by node number, and the newest copy seen. */
    private static class Read {
        final TreeMap<Integer, Integer> held = new TreeMap<>();
        int version, price;
    }

    private final int r;
    private final Answer answer;
    private final Mend mend;
    private final Map<String, Read> reads = new HashMap<>();

    Reader(int r, Answer answer, Mend mend) {
        this.r = r;
        this.answer = answer;
        this.mend = mend;
    }

    void start(String rid) {
        reads.put(rid, new Read());
    }

    void reply(String rid, int node, int version, int price) {
        Read read = reads.get(rid);
        read.held.put(node, version);
        if (version > read.version) {
            read.version = version;
            read.price = price;
        }
        if (read.held.size() < r) return;
        if (read.held.size() == r) answer.accept(rid, read.version, read.price);
        for (Map.Entry<Integer, Integer> copy : read.held.entrySet()) {
            if (copy.getValue() < read.version) {
                mend.accept(rid, copy.getKey(), read.version, read.price);
                copy.setValue(read.version);
            }
        }
    }

    void close(String rid) {
        if (reads.remove(rid).held.size() < r) answer.accept(rid, null, null);
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        int r = Integer.parseInt(in.readLine().trim());
        StringBuilder out = new StringBuilder();
        Answer answer = (rid, version, price) ->
            out.append(rid).append(version == null ? " failed" : " answer " + price + " v" + version).append("\n");
        Mend mend = (rid, node, version, price) ->
            out.append(rid + " mend " + node + " to " + price + " v" + version + "\n");
        Reader reader = new Reader(r, answer, mend);
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("start")) reader.start(w[1]);
            else if (w[0].equals("close")) reader.close(w[1]);
            else reader.reply(w[1], Integer.parseInt(w[2]), Integer.parseInt(w[3]), Integer.parseInt(w[4]));
        }
        System.out.print(out);
    }
}
