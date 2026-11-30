import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the answer starts at 0 and is set only when a repeat is found.
    // When no song repeats, it prints 0 instead of n.
    static int longestDistinctPrefix(int[] a) {
        int top = 0;
        for (int x : a)
            if (x > top) top = x;
        int[] seen = new int[top + 1];
        int answer = 0;
        for (int i = 0; i < a.length; i++) {
            if (seen[a[i]] == 1) {
                answer = i;
                break;
            }
            seen[a[i]] = 1;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(longestDistinctPrefix(a));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
