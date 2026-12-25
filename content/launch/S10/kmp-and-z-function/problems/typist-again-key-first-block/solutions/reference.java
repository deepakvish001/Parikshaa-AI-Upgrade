import java.io.*;
import java.util.*;

public class Main {
    // Return {least time, block length}; block length 0 means the button is not used.
    static long[] fewestPresses(char[] s, int c) {
        int n = s.length;
        int[] z = new int[n];
        for (int i = 1, left = 0, right = 0; i < n; i++) {
            int k = i < right ? Math.min(right - i, z[i - left]) : 0;
            while (i + k < n && s[k] == s[i + k]) k++;
            z[i] = k;
            if (i + k > right) {
                left = i;
                right = i + k;
            }
        }
        long saved = 0;
        int block = 0;
        for (int size = 1; size < n; size++) {
            int copies = z[size] / size;
            long gain = (long) (size - c) * copies;  // viz: try
            if (gain > saved) {
                saved = gain;
                block = size;
            }
        }
        return new long[] {n - saved, block};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        int c = in.nextInt();
        long[] answer = fewestPresses(in.next().toCharArray(), c);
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
