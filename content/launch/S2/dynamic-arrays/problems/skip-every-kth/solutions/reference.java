import java.io.*;
import java.util.*;

public class Main {
    // A NEW list without the k-th, 2k-th, ... values (positions counted from 1). v is not changed.
    static ArrayList<Long> skipEveryKth(ArrayList<Long> v, int k) {
        ArrayList<Long> kept = new ArrayList<>();
        for (int i = 0; i < v.size(); i++) {
            int pos = i + 1;
            if (pos % k == 0) continue;  // viz: skip
            kept.add(v.get(i));  // viz: keep
        }
        return kept;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        ArrayList<Long> v = new ArrayList<>();
        for (int i = 0; i < n; i++) v.add(in.nextLong());
        ArrayList<Long> kept = skipEveryKth(v, k);
        StringBuilder out = new StringBuilder();
        out.append(kept.size()).append('\n');
        for (int i = 0; i < kept.size(); i++) {
            if (i > 0) out.append(' ');
            out.append(kept.get(i));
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
