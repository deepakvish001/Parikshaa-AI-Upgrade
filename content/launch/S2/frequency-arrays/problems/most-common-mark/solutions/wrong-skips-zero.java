import java.io.*;
import java.util.*;

public class Main {
    // Wrong: thinks marks start at 1, so the walk over the boxes starts at box 1 and
    // box 0 is never looked at. When 0 is the most common mark, another mark is printed.
    static int[] mostCommonMark(int[] marks) {
        int[] cnt = new int[101];
        for (int x : marks) cnt[x]++;
        int best = 1;
        for (int v = 2; v <= 100; v++) {
            if (cnt[v] > cnt[best]) best = v;
        }
        return new int[] {best, cnt[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] marks = new int[n];
        for (int i = 0; i < n; i++) marks[i] = in.nextInt();
        int[] r = mostCommonMark(marks);
        System.out.println(r[0] + " " + r[1]);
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
