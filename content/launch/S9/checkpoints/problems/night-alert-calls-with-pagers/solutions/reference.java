import java.io.*;
import java.util.*;

public class Main {
    // p[i] is the senior of member i, for i = 2..n. Return the smallest minute.
    static int alertTime(int n, int[] p, int k) {
        int[] head = new int[n + 1], link = new int[n + 1], latest = new int[n + 1], times = new int[n + 1];
        for (int v = 2; v <= n; v++) {
            link[v] = head[p[v]];
            head[p[v]] = v;
        }
        int low = 0, high = n - 1;
        while (low < high) {
            int mid = (low + high) / 2;  // viz: try
            int pagers = 0;
            for (int v = n; v >= 1; v--) {
                int size = 0;
                for (int c = head[v]; c != 0; c = link[c]) times[size++] = latest[c];
                Arrays.sort(times, 0, size);
                int kept = 0;
                for (int i = 0; i < size; i++)
                    if (times[i] > kept) kept++;
                int first = size - kept;
                pagers += first;
                latest[v] = mid;
                for (int j = 0; j < kept; j++) latest[v] = Math.min(latest[v], times[first + j] - j - 1);
            }
            if (pagers <= k) {
                high = mid;  // viz: yes
            } else {
                low = mid + 1;  // viz: no
            }
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 2; i <= n; i++) p[i] = in.nextInt();
        System.out.println(alertTime(n, p, k));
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
