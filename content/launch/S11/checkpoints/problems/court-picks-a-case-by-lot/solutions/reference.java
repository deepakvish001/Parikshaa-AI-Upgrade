import java.io.*;
import java.util.*;

public class Main {
    // need[i] is the number of hearings of case i+1. Return n expected closing days.
    static double[] closingDays(int n, int[] need) {
        int top = 0;
        for (int x : need) top = Math.max(top, x);
        int[] cnt = new int[top + 1];
        for (int x : need) cnt[x]++;
        double[] row = new double[top + 1], total = new double[top + 1], own = new double[top + 1];
        for (int a = 1; a <= top; a++) {
            double left = 0.0, add = 0.0;
            for (int b = 1; b <= top; b++) {
                left = (row[b] + left + 1.0) * 0.5;
                row[b] = left;
                add += cnt[b] * left;
            }
            total[a] = add;
            own[a] = row[a];  // viz: row
        }
        double[] answer = new double[n];
        for (int i = 0; i < n; i++) answer[i] = need[i] + total[need[i]] - own[need[i]];
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] need = new int[n];
        for (int i = 0; i < n; i++) need[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (double x : closingDays(n, need)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
