import java.io.*;
import java.util.*;

public class Main {
    // Return {-1} if no pick lasts t, else the count followed by the sure acts.
    static int[] sureActs(int n, int t, int[] d) {
        boolean[][] before = new boolean[n + 1][t + 1];
        before[0][0] = true;
        for (int i = 0; i < n; i++) {
            for (int s = 0; s <= t; s++) before[i + 1][s] = before[i][s] || (s >= d[i] && before[i][s - d[i]]);  // viz: front
        }
        if (!before[n][t]) return new int[] {-1};
        boolean[] after = new boolean[t + 1];
        after[0] = true;
        boolean[] sure = new boolean[n];
        int m = 0;
        for (int i = n - 1; i >= 0; i--) {
            boolean without = false;  // viz: back
            for (int a = 0; a <= t && !without; a++) without = before[i][a] && after[t - a];
            if (!without) {
                sure[i] = true;
                m++;
            }
            for (int s = t; s >= d[i]; s--) after[s] |= after[s - d[i]];
        }
        int[] answer = new int[m + 1];
        answer[0] = m;
        int at = 1;
        for (int i = 0; i < n; i++) if (sure[i]) answer[at++] = i + 1;
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int t = in.nextInt();
        int[] d = new int[n];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        int[] answer = sureActs(n, t, d);
        System.out.println(answer[0]);
        if (answer.length > 1) {
            StringBuilder line = new StringBuilder();
            for (int i = 1; i < answer.length; i++) line.append(answer[i]).append(i + 1 < answer.length ? " " : "");
            System.out.println(line);
        }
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
