import java.io.*;
import java.util.*;

public class Main {
    // call = {1, i, v} or {2, t}; i starts from 1. Return the answers of kind 2.
    static java.util.List<Integer> pairCounts(int[] red, int[] blue, long[][] calls) {
        long[] score = new long[blue.length];
        java.util.HashMap<Long, Integer> have = new java.util.HashMap<>();
        for (int i = 0; i < blue.length; i++) {
            score[i] = blue[i];
            have.merge(score[i], 1, Integer::sum);
        }
        java.util.List<Integer> answers = new java.util.ArrayList<>();
        for (long[] call : calls) {
            if (call[0] == 1) {
                int i = (int) call[1] - 1;
                have.merge(score[i], -1, Integer::sum);
                score[i] += call[2];
                have.merge(score[i], 1, Integer::sum);  // viz: add
            } else {
                int total = 0;
                for (int r : red) total += have.getOrDefault(call[1] - r, 0);
                answers.add(total);  // viz: ask
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] red = new int[n], blue = new int[m];
        for (int i = 0; i < n; i++) red[i] = in.nextInt();
        for (int i = 0; i < m; i++) blue[i] = in.nextInt();
        long[][] calls = new long[q][];
        for (int c = 0; c < q; c++) {
            int kind = in.nextInt();
            if (kind == 1) {
                int i = in.nextInt();
                calls[c] = new long[] {1, i, in.nextLong()};
            } else {
                calls[c] = new long[] {2, in.nextLong()};
            }
        }
        StringBuilder out = new StringBuilder();
        for (int answer : pairCounts(red, blue, calls)) out.append(answer).append('\n');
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
