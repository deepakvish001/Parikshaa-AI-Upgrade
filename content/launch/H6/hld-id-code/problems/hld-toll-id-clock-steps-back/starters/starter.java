import java.io.*;
import java.util.*;

class TollIds {
    TollIds(long epoch, int boothBits, int seqBits, int booth, long slip) {
        // TODO: the settings, and what the booth remembers
    }

    long make(long now) {
        return 0;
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
