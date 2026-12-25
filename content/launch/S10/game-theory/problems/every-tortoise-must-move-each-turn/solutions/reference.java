import java.io.*;
import java.util.*;

public class Main {
    // path i goes from u[i] to v[i]. Return the turns of every round (odd: Asha wins).
    static int[] judgeRounds(int n, int[] u, int[] v, int[][] rounds) {
        int[] head = new int[n + 1], next = new int[u.length], into = new int[n + 1];
        java.util.Arrays.fill(head, -1);
        for (int e = 0; e < u.length; e++) {
            next[e] = head[u[e]];
            head[u[e]] = e;
            into[v[e]]++;
        }
        int[] order = new int[n], rem = new int[n + 1];
        int size = 0;
        for (int x = 1; x <= n; x++)
            if (into[x] == 0) order[size++] = x;
        for (int i = 0; i < size; i++)
            for (int e = head[order[i]]; e >= 0; e = next[e])
                if (--into[v[e]] == 0) order[size++] = v[e];
        for (int i = n - 1; i >= 0; i--) {
            int x = order[i], lowEven = -1, high = -1;
            for (int e = head[x]; e >= 0; e = next[e]) {
                int r = rem[v[e]];
                if (r % 2 == 0 && (lowEven < 0 || r < lowEven)) lowEven = r;
                if (r > high) high = r;
            }
            if (lowEven >= 0) rem[x] = 1 + lowEven;  // viz: fast
            else if (high >= 0) rem[x] = 1 + high;  // viz: slow
            else rem[x] = 0;  // viz: stuck
        }
        int[] answer = new int[rounds.length];
        for (int j = 0; j < rounds.length; j++) {
            int turns = rem[rounds[j][0]];
            for (int b : rounds[j])
                if (rem[b] < turns) turns = rem[b];
            answer[j] = turns;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        int[][] rounds = new int[q][];
        for (int j = 0; j < q; j++) {
            rounds[j] = new int[in.nextInt()];
            for (int i = 0; i < rounds[j].length; i++) rounds[j][i] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (int turns : judgeRounds(n, u, v, rounds)) text.append(turns % 2 == 1 ? "Asha " : "Bharat ").append(turns).append('\n');
        System.out.print(text);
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
