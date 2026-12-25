import java.io.*;
import java.util.*;

public class Main {
    static int smallestTilt(String s) {
        int lo = 1, hi = s.length();
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            int low = 0, high = 0;
            boolean ok = true;
            for (int i = 0; i < s.length(); i++) {
                char c = s.charAt(i);
                low += c == 'L' ? 1 : -1;
                high += c == 'R' ? -1 : 1;
                if (low < -mid) low += 2;
                if (high > mid) high -= 2;
                if (low > high) {  // viz: step
                    ok = false;
                    break;
                }
            }
            if (ok) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(smallestTilt(in.next()));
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
