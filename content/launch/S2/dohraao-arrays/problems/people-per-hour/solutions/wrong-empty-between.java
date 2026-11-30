import java.io.*;
import java.util.*;

public class Main {
    // Wrong: counts the empty hours only between the first and the last busy hour, so the quiet hours
    // early in the morning and late at night are missed.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] cnt = new int[24];
        for (int k = 0; k < n; k++) {
            int s = in.nextInt();
            int e = in.nextInt();
            for (int h = s; h <= e; h++) cnt[h]++;
        }
        int best = 0;
        for (int h = 1; h < 24; h++) if (cnt[h] > cnt[best]) best = h;
        int first = 0, last = 23;
        while (cnt[first] == 0) first++;
        while (cnt[last] == 0) last--;
        int empty = 0;
        for (int h = first; h <= last; h++) if (cnt[h] == 0) empty++;
        StringBuilder out = new StringBuilder();
        for (int h = 0; h < 24; h++) {
            if (h > 0) out.append(' ');
            out.append(cnt[h]);
        }
        out.append('\n').append(best).append('\n').append(empty).append('\n');
        System.out.print(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
