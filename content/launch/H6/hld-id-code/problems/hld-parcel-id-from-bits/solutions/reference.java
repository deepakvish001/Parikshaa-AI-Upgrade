import java.io.*;
import java.util.*;

/** The three parts of an id; time is the full time, with the epoch added back. */
record Parts(long time, long machine, long seq) {}

class ParcelIds {
    private final long epoch, machine;
    private final int machineBits, seqBits;
    private long last = -1, seq;

    ParcelIds(long epoch, int machineBits, int seqBits, int machine) {
        this.epoch = epoch;
        this.machineBits = machineBits;
        this.seqBits = seqBits;
        this.machine = machine;
    }

    long make(long now) {
        seq = now == last ? seq + 1 : 0;
        last = now;
        return first(now) | machine << seqBits | seq;
    }

    Parts read(long id) {
        long time = id >> (machineBits + seqBits);
        return new Parts(time + epoch, id >> seqBits & (1L << machineBits) - 1, id & (1L << seqBits) - 1);
    }

    long first(long time) {
        return (time - epoch) << (machineBits + seqBits);
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        long epoch = Long.parseLong(s[0]);
        int machineBits = Integer.parseInt(s[1]), seqBits = Integer.parseInt(s[2]);
        Map<Integer, ParcelIds> machines = new HashMap<>();
        List<Long> ids = new ArrayList<>();
        ParcelIds office = new ParcelIds(epoch, machineBits, seqBits, (1 << machineBits) - 1);
        machines.put((1 << machineBits) - 1, office);
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            long value = Long.parseLong(w[1]);
            if (w[0].equals("make")) {
                ParcelIds machine = machines.computeIfAbsent(Integer.parseInt(w[2]), m -> new ParcelIds(epoch, machineBits, seqBits, m));
                ids.add(machine.make(value));
                out.append(ids.get(ids.size() - 1)).append('\n');
            } else if (w[0].equals("read")) {
                Parts p = office.read(value);
                out.append(p.time()).append(' ').append(p.machine()).append(' ').append(p.seq()).append('\n');
            } else {
                long low = office.first(value);
                out.append(low).append(' ').append(ids.stream().filter(x -> x >= low).count()).append('\n');
            }
        }
        System.out.print(out);
    }
}
