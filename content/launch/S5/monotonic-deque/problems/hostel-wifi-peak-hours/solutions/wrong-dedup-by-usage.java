import java.io.*;
import java.util.*;

public class Main {
    static int[] windowPeaks(int[] u, int k) {
        int n = u.length;
        int[] peaks = new int[n - k + 1];
        int[] dq = new int[n];
        int head = 0, tail = 0;
        for (int i = 0; i < n; i++) {
            while (tail > head && u[dq[tail - 1]] < u[i]) tail--;
            dq[tail++] = i;
            if (dq[head] <= i - k) head++;
            if (i >= k - 1) peaks[i - k + 1] = dq[head];
        }
        return peaks;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] u = new int[n];
        for (int i = 0; i < n; i++) u[i] = in.nextInt();
        int[] peaks = windowPeaks(u, k);
        StringBuilder list = new StringBuilder();
        int count = 0, lastUsage = -1;
        for (int p : peaks) {
            if (u[p] != lastUsage) {  // bug: a new peak hour with the same usage as the old one is not counted
                if (count > 0) list.append(' ');
                list.append(p + 1);
                lastUsage = u[p];
                count++;
            }
        }
        System.out.print(count + "\n" + list + "\n");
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
