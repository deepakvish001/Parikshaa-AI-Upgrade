import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the base fare covers 1500 m, but this code starts charging after 1000 m
    // (it treats "the first km" as the base distance), so it adds one km too many when the extra is short.
    static long fareOf(long d, long w) {
        long km = 0;
        if (d > 1000) km = (d - 1000 + 999) / 1000;
        long late = 0;
        if (w > 5) late = w - 5;
        return 30 + 15 * km + late;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            long d = in.nextLong(), w = in.nextLong();
            if (i > 0) out.append(' ');
            out.append(fareOf(d, w));
        }
        System.out.println(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
