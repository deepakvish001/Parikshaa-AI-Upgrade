import java.io.*;
import java.util.*;

public class Main {
    // book is the issue log. Return {length, start}, start counted from 1.
    static int[] longestRun(int n, int k, int[] book) {
        int[] inside = new int[100001];
        int repeats = 0, left = 0, best = 0, at = 0;
        for (int right = 0; right < n; right++) {
            if (inside[book[right]] > 0) repeats++;
            inside[book[right]]++;  // viz: add
            while (repeats > k) {
                inside[book[left]]--;
                if (inside[book[left]] > 0) repeats--;
                left++;  // viz: drop
            }
            if (right - left + 1 > best) {
                best = right - left + 1;
                at = left + 1;
            }
        }
        return new int[] {best, at};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] book = new int[n];
        for (int i = 0; i < n; i++) book[i] = in.nextInt();
        int[] answer = longestRun(n, k, book);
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
