import java.io.*;
import java.util.*;

public class Main {
    static long[] busiestBox(String s) {
        int n = s.length();
        int m = 2 * n + 1;
        char[] t = new char[m];
        for (int i = 0; i < m; i++) t[i] = i % 2 == 0 ? '#' : s.charAt(i / 2);
        int[] d = new int[m];
        long[] change = new long[n + 3];
        int left = 0, right = -1;
        for (int i = 0; i < m; i++) {
            int k = i > right ? 0 : Math.min(d[left + right - i], right - i);
            while (i - k - 1 >= 0 && i + k + 1 < m && t[i - k - 1] == t[i + k + 1]) k++;
            d[i] = k;
            if (i + k > right) {
                left = i - k;
                right = i + k;
            }
            int first = (i - k) / 2, last = first + k - 1, half = (k + 1) / 2;
            change[first] += 1;
            change[first + half] -= 1;
            change[last - half + 2] -= 1;  // viz: centre
            change[last + 2] += 1;
        }
        long slope = 0, load = 0, best = 0, boxes = 0;
        for (int x = 0; x < n; x++) {
            slope += change[x];
            load += slope;
            if (load > best) {
                best = load;
                boxes = 0;
            }
            if (load == best) boxes++;
        }
        return new long[] {best, boxes};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long[] answer = busiestBox(in.next());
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
