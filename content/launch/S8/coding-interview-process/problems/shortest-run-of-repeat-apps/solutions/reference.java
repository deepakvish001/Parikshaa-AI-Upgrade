import java.io.*;
import java.util.*;

public class Main {
    // Return {start, length}, or {0, 0}.
    static int[] noisyStretch(int[] apps, int k) {
        int[] seen = new int[100001];
        int noisy = 0, left = 0, start = 0, length = 0;
        for (int right = 0; right < apps.length; right++) {
            int app = apps[right];
            seen[app]++;  // viz: add
            if (seen[app] == 2) noisy++;
            while (noisy >= k) {
                if (length == 0 || right - left + 1 < length) {
                    start = left + 1;
                    length = right - left + 1;
                }
                int gone = apps[left];  // viz: cut
                if (seen[gone] == 2) noisy--;
                seen[gone]--;
                left++;
            }
        }
        return new int[] {start, length};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] apps = new int[n];
        for (int i = 0; i < n; i++) apps[i] = in.nextInt();
        int[] answer = noisyStretch(apps, k);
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
