import java.io.*;
import java.util.*;

public class Main {
    // corridor i joins a[i] and b[i]. Element r - 1 of the result is the sorted list of room r.
    static List<List<Integer>> signboards(int n, int[] a, int[] b) {
        List<List<Integer>> near = new ArrayList<>();
        for (int i = 0; i < n; i++) near.add(new ArrayList<>());
        for (int i = 0; i < a.length; i++) {
            int u = a[i], v = b[i];
            near.get(u - 1).add(v);
            near.get(v - 1).add(u);  // viz: add
        }
        for (List<Integer> rooms : near) Collections.sort(rooms);
        return near;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (List<Integer> rooms : signboards(n, a, b)) {
            out.append(rooms.size());
            for (int x : rooms) out.append(' ').append(x);
            out.append('\n');
        }
        System.out.print(out);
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
