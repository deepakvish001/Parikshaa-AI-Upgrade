import java.io.*;
import java.util.*;

public class Main {
    // w holds n weights. Return {size, start}, start counted from 1.
    static int[] longestLoad(int n, long c, int h, int[] w) {
        int[] head = new int[n];
        int first = 0, end = 0;
        long total = 0;
        int left = 0, best = 0, start = 0;
        for (int right = 0; right < n; right++) {
            total += w[right];  // viz: add
            if (w[right] <= h) {
                while (end > first && w[head[end - 1]] <= w[right]) end--;
                head[end++] = right;
            }
            while (left <= right && total - (end > first ? w[head[first]] : 0) > c) {
                if (end > first && head[first] == left) first++;
                total -= w[left];
                left++;
            }
            if (right - left + 1 > best) {
                best = right - left + 1;
                start = left + 1;
            }
        }
        return new int[] {best, start};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long c = in.nextLong();
        int h = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        int[] answer = longestLoad(n, c, h, w);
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
