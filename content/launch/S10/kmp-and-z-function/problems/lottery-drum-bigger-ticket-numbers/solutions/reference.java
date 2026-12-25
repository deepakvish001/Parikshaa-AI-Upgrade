import java.io.*;
import java.util.*;

public class Main {
    // Return how many different rotations of s are strictly bigger than s.
    static int biggerRotations(String s) {
        int n = s.length();
        char[] d = (s + s).toCharArray();
        int[] z = new int[2 * n];
        for (int i = 1, left = 0, right = 0; i < 2 * n; i++) {
            int k = i < right ? Math.min(right - i, z[i - left]) : 0;
            while (i + k < 2 * n && d[k] == d[i + k]) k++;
            z[i] = k;
            if (i + k > right) {
                left = i;
                right = i + k;
            }
        }
        int total = 0;
        for (int i = 1; i < n; i++) {
            int k = z[i];
            if (k >= n) break;  // viz: turn
            if (d[i + k] > d[k]) total++;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        System.out.println(biggerRotations(in.next()));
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
