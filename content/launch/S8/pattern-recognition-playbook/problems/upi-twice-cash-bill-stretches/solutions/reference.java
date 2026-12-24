import java.io.*;
import java.util.*;

public class Main {
    // Return the number of neat stretches.
    static long ratioStretches(String modes) {
        HashMap<Integer, Long> seen = new HashMap<>();
        seen.put(0, 1L);
        long pairs = 0, cards = 0, run = 0;
        int total = 0;
        for (int i = 0; i < modes.length(); i++) {
            char mode = modes.charAt(i);
            if (mode == 'K') {
                run++;
                cards += run;
            } else {
                run = 0;
                total += mode == 'U' ? 1 : -2;
            }
            long before = seen.getOrDefault(total, 0L);
            pairs += before;
            seen.put(total, before + 1);  // viz: note
        }
        return pairs - cards;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String modes = in.next();
        System.out.println(ratioStretches(modes));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
