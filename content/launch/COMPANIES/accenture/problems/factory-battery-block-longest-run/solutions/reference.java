import java.io.*;
import java.util.*;

public class Main {
    // use[0..n-1]. Return {length, first hour counted from 1}.
    static int[] longestRun(int n, int k, long budget, int[] use) {
        long[] pre = new long[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + use[i];
        int[] starts = new int[n];
        int head = 0, tail = 0;
        int left = 0, best = 0, first = 0;
        for (int right = 0; right < n; right++) {
            int s = right - k + 1;
            if (s >= 0) {
                while (tail > head && pre[starts[tail - 1] + k] - pre[starts[tail - 1]] <= pre[s + k] - pre[s]) tail--;
                starts[tail++] = s;
            }
            while (right - left + 1 > k) {
                while (starts[head] < left) head++;
                int top = starts[head];
                if (pre[right + 1] - pre[left] - (pre[top + k] - pre[top]) <= budget) break;
                left++;
            }
            if (right - left + 1 > best) {  // viz: hour
                best = right - left + 1;
                first = left + 1;
            }
        }
        return new int[] {best, first};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long budget = in.nextLong();
        int[] use = new int[n];
        for (int i = 0; i < n; i++) use[i] = in.nextInt();
        int[] answer = longestRun(n, k, budget, use);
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
