import java.io.*;
import java.util.*;

// Bug: thinks a pair must have 2 different codes, so it drops repeated codes with a TreeSet
// before comparing neighbours. Two boards with the same code are a pair with XOR 0.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        TreeSet<Integer> set = new TreeSet<>();
        for (int i = 0; i < n; i++) set.add(in.nextInt());
        int best = (1 << 30) - 1;
        Integer prev = null;
        for (int v : set) {
            if (prev != null) best = Math.min(best, prev ^ v);
            prev = v;
        }
        if (set.size() == 1) best = 0;
        System.out.println(best);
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
