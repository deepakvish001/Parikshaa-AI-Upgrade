import java.io.*;
import java.util.*;

public class Main {
    // checks[i] = {l, r}, places from 1. Return one answer per check.
    static int[] countHeld(String s, int[][] checks) {
        int n = s.length();
        int[] books = new int[n + 1];
        int[] left = new int[n];
        int[] right = new int[n];
        int last = -1;
        for (int i = 0; i < n; i++) {
            if (s.charAt(i) == '|') last = i;
            left[i] = last;
            books[i + 1] = books[i] + (s.charAt(i) == 'b' ? 1 : 0);  // viz: scan
        }
        int nearest = n;
        for (int i = n - 1; i >= 0; i--) {
            if (s.charAt(i) == '|') nearest = i;
            right[i] = nearest;
        }
        int[] answers = new int[checks.length];
        for (int j = 0; j < checks.length; j++) {
            int first = right[checks[j][0] - 1], end = left[checks[j][1] - 1];
            answers[j] = first < end ? books[end] - books[first] : 0;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        int q = in.nextInt();
        String s = in.next();
        int[][] checks = new int[q][2];
        for (int j = 0; j < q; j++) {
            checks[j][0] = in.nextInt();
            checks[j][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int answer : countHeld(s, checks)) out.append(answer).append('\n');
        System.out.print(out);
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
