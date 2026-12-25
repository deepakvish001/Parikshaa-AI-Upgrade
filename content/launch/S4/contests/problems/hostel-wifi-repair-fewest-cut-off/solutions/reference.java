import java.io.*;
import java.util.*;

public class Main {
    // how many values of the sorted array are smaller than x
    static int smaller(int[] a, int x) {
        int low = 0, high = a.length;
        while (low < high) {
            int mid = (low + high) / 2;
            if (a[mid] < x) low = mid + 1;
            else high = mid;
        }
        return low;
    }

    // Student i is online from minute l[i] to r[i]. Return {disturbed, start}.
    static int[] quietWindow(int n, int T, int d, int[] l, int[] r) {
        int[] starts = l.clone(), ends = r.clone();
        Arrays.sort(starts);
        Arrays.sort(ends);
        int best = n + 1, at = 0;
        for (int i = -1; i < n; i++) {
            int s = i < 0 ? 0 : ends[i] + 1;
            if (s > T - d) break;
            int done = smaller(ends, s);
            int later = n - smaller(starts, s + d);
            int hit = n - done - later;  // viz: try
            if (hit < best) {
                best = hit;
                at = s;
            }
        }
        return new int[] {best, at};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), T = in.nextInt(), d = in.nextInt();
        int[] l = new int[n], r = new int[n];
        for (int i = 0; i < n; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        int[] answer = quietWindow(n, T, d, l, r);
        System.out.println(answer[0] + " " + answer[1]);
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
