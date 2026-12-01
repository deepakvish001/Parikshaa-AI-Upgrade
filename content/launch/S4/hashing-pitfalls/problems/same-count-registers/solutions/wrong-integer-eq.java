import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        HashMap<Integer, Integer> ca = new HashMap<>();
        for (int i = 0; i < n; i++) ca.merge(in.nextInt(), 1, Integer::sum);
        int m = in.nextInt();
        HashMap<Integer, Integer> cb = new HashMap<>();
        for (int i = 0; i < m; i++) cb.merge(in.nextInt(), 1, Integer::sum);
        TreeSet<Integer> all = new TreeSet<>(ca.keySet());
        all.addAll(cb.keySet());
        for (int x : all) {
            // BUG: != on 2 Integer objects compares references. Counts up to 127 come from the
            // Integer cache and look equal; 2 counts of 128 are 2 different objects.
            if (ca.get(x) != cb.get(x)) {
                System.out.println("NO " + x);
                return;
            }
        }
        System.out.println("YES");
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
}
