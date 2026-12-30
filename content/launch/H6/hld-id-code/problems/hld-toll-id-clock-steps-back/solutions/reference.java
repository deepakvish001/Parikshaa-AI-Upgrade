import java.io.*;
import java.util.*;

class TollIds {
    private final long epoch, booth, slip;
    private final int boothBits, seqBits;
    private long last = -1, seq; // no time is below 0, so the first call is after last

    TollIds(long epoch, int boothBits, int seqBits, int booth, long slip) {
        this.epoch = epoch;
        this.boothBits = boothBits;
        this.seqBits = seqBits;
        this.booth = booth;
        this.slip = slip;
    }

    long make(long now) {
        if (now > last) {
            last = now;
            seq = 0;
        } else if (last - now > slip) {
            return -(last - now);
        } else if (seq + 1 == 1L << seqBits) {
            return -(last + 1 - now);
        } else {
            seq++;
        }
        return ((last - epoch) << boothBits | booth) << seqBits | seq;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        long epoch = Long.parseLong(s[0]), slip = Long.parseLong(s[3]);
        int boothBits = Integer.parseInt(s[1]), seqBits = Integer.parseInt(s[2]);
        Map<Integer, TollIds> booths = new HashMap<>();
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            TollIds booth = booths.computeIfAbsent(Integer.parseInt(w[0]), b -> new TollIds(epoch, boothBits, seqBits, b, slip));
            long answer = booth.make(Long.parseLong(w[1]));
            out.append(answer >= 0 ? "" + answer : "wait " + -answer).append('\n');
        }
        System.out.print(out);
    }
}
