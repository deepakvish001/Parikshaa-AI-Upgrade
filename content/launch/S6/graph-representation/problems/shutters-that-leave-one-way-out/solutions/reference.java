import java.io.*;
import java.util.*;

public class Main {
    // action i flips the shutter between a[i] and b[i]. Return q numbers.
    static int[] loneRooms(int n, int[] a, int[] b) {
        boolean[][] isOpen = new boolean[n + 1][n + 1];
        int[] count = new int[n + 1], result = new int[a.length];
        int lone = 0;
        for (int i = 0; i < a.length; i++) {
            int u = a[i], v = b[i];
            int change = isOpen[u][v] ? -1 : 1;
            isOpen[u][v] = !isOpen[u][v];
            isOpen[v][u] = !isOpen[v][u];
            for (int room : new int[] {u, v}) {
                if (count[room] == 1) lone--;
                count[room] += change;
                if (count[room] == 1) lone++;
            }
            result[i] = lone;  // viz: flip
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[q], b = new int[q];
        for (int i = 0; i < q; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : loneRooms(n, a, b)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
