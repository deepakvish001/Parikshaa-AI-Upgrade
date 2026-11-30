import java.io.*;
import java.util.*;

public class Main {
    // 26 boxes, one per letter. Spaces are free, so they are skipped.
    static int[] countLetters(String s) {
        int[] cnt = new int[26];
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c != ' ') cnt[c - 'a']++;
        }
        return cnt;
    }

    static long extraNeeded(int[] have, String poster) {
        int[] need = countLetters(poster);
        long extra = 0;
        for (int i = 0; i < 26; i++) {
            if (need[i] > have[i]) {
                extra += need[i] - have[i];  // viz: short
            }
        }
        return extra;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String stock = in.nextLine();
        int[] have = countLetters(stock);  // viz: stock
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            long extra = extraNeeded(have, in.nextLine());
            out.append(extra == 0 ? "YES" : "NO " + extra).append('\n');  // viz: verdict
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
