import java.io.*;
import java.util.*;

public class Main {
    // Wrong: makes only k - 1 lists (0..k-2), thinking "remainders go up to k - 1, so k - 1 lists".
    // There are k remainders, 0..k-1, so groups.get(k - 1) throws IndexOutOfBoundsException.
    static ArrayList<ArrayList<Long>> groupByRemainder(ArrayList<Long> v, int k) {
        ArrayList<ArrayList<Long>> groups = new ArrayList<>();
        for (int r = 0; r < k - 1; r++) groups.add(new ArrayList<>());
        for (int i = 0; i < v.size(); i++) {
            long x = v.get(i);
            groups.get((int) (x % k)).add(x);
        }
        return groups;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        ArrayList<Long> v = new ArrayList<>();
        for (int i = 0; i < n; i++) v.add(in.nextLong());
        ArrayList<ArrayList<Long>> groups = groupByRemainder(v, k);
        StringBuilder out = new StringBuilder();
        for (int r = 0; r < k; r++) {
            out.append(r).append(':');
            if (groups.get(r).isEmpty()) out.append(" -");
            for (long x : groups.get(r)) out.append(' ').append(x);
            out.append('\n');
        }
        System.out.print(out);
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
