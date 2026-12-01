import java.io.*;
import java.util.*;

public class Main {
    // Wrong: counts every character in a box by its code, spaces included. The stock has no spaces,
    // so every space of a poster is reported as one more sticker needed.
    public static void main(String[] args) throws IOException {
        In in = new In();
        String stock = in.nextLine();
        int[] have = new int[128];
        for (int i = 0; i < stock.length(); i++) have[stock.charAt(i)]++;
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            String poster = in.nextLine();
            int[] need = new int[128];
            for (int i = 0; i < poster.length(); i++) need[poster.charAt(i)]++;
            long extra = 0;
            for (int c = 0; c < 128; c++)
                if (need[c] > have[c]) extra += need[c] - have[c];
            out.append(extra == 0 ? "YES" : "NO " + extra).append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong()
// for words and numbers, or in.nextLine() for one whole line.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    String nextLine() throws IOException {
        st = null;
        return br.readLine();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
