import java.io.*;
import java.util.*;

public class Main {
    // corridor i joins a[i] and b[i]. Return how many rooms need a prefect.
    static int busyRooms(int n, int[] a, int[] b) {
        long[] doors = new long[n + 1], total = new long[n + 1];
        for (int i = 0; i < a.length; i++) {
            doors[a[i]]++;
            doors[b[i]]++;
        }
        for (int i = 0; i < a.length; i++) {
            int u = a[i], v = b[i];
            total[u] += doors[v];
            total[v] += doors[u];  // viz: share
        }
        int answer = 0;
        for (int r = 1; r <= n; r++)
            if (doors[r] * doors[r] > total[r]) answer++;
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(busyRooms(n, a, b));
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
