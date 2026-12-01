import java.io.*;
import java.util.*;

// Mistake: walks the menu and prints a dish once if it was ordered at all, using a set.
// A dish ordered 3 times is served once; the plates not on the menu are also deduplicated.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] a = new long[n], b = new long[m];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int i = 0; i < m; i++) b[i] = in.nextLong();
        HashSet<Long> ordered = new HashSet<>();
        for (long x : a) ordered.add(x);
        HashSet<Long> onMenu = new HashSet<>();
        StringBuilder out = new StringBuilder();
        for (long x : b) {
            onMenu.add(x);
            if (ordered.contains(x)) out.append(out.length() > 0 ? " " : "").append(x);
        }
        TreeSet<Long> extra = new TreeSet<>();
        for (long x : a) if (!onMenu.contains(x)) extra.add(x);
        for (long x : extra) out.append(out.length() > 0 ? " " : "").append(x);
        System.out.println(out);
    }
}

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
