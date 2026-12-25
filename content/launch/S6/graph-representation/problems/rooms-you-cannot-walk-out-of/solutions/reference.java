import java.io.*;
import java.util.*;

public class Main {
    // corridor i goes from a[i] to b[i]. Return the sorted trap rooms.
    static List<Integer> trapRooms(int n, int[] a, int[] b) {
        int[] into = new int[n + 1], out = new int[n + 1];
        for (int i = 0; i < a.length; i++) {
            int u = a[i], v = b[i];
            out[u]++;
            into[v]++;  // viz: walk
        }
        List<Integer> traps = new ArrayList<>();
        for (int r = 1; r <= n; r++)
            if (into[r] > 0 && out[r] == 0) traps.add(r);
        return traps;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        List<Integer> traps = trapRooms(n, a, b);
        System.out.println(traps.size());
        if (!traps.isEmpty()) {
            StringBuilder s = new StringBuilder();
            for (int x : traps) s.append(x).append(' ');
            System.out.println(s.toString().trim());
        }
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
