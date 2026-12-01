import java.io.*;
import java.util.*;

public class Main {
    static int[] windowMins(int[] s, int k) {
        int n = s.length;
        int[] mins = new int[n - k + 1];
        int[] dq = new int[n];
        int head = 0, tail = 0;
        for (int i = 0; i < n; i++) {
            while (tail > head && s[dq[tail - 1]] >= s[i]) tail--;
            dq[tail++] = i;
            if (i >= k - 1) mins[i - k + 1] = s[dq[head]];  // bug: reads the front before the old match is removed
            if (dq[head] <= i - k) head++;
        }
        return mins;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] s = new int[n];
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        int[] mins = windowMins(s, k);
        int best = -1, start = 0;
        for (int j = 0; j < mins.length; j++) {
            if (mins[j] > best) {
                best = mins[j];
                start = j;
            }
        }
        System.out.println(best + " " + (start + 1));
    }
}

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
