import java.io.*;
import java.util.*;

public class Main {
    static long lastMinute(int n, int L, int k, int[] p) {
        int[] stops = p.clone();
        Arrays.sort(stops);
        int[] place = new int[n];
        int[] many = new int[n];
        int size = 0;
        for (int stop : stops) {
            if (size == 0 || place[size - 1] != stop) place[size++] = stop;
            many[size - 1]++;
        }
        long low = n - 1, high = stops[n - 1] + (long) n * L;
        while (low < high) {
            long mid = (low + high) / 2, extra = 0;
            for (int i = 0; i < size; i++) {
                long room = mid >= place[i] ? (mid - place[i]) / L + 1 : 0;
                if (many[i] > room) extra += many[i] - room;
            }
            if (extra <= k) high = mid;  // viz: fits
            else low = mid + 1;  // viz: tight
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), L = in.nextInt(), k = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        System.out.println(lastMinute(n, L, k, p));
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
