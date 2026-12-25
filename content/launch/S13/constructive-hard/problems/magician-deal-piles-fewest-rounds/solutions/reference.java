import java.io.*;
import java.util.*;

public class Main {
    // Return the rounds; each round lists the spots (1..p) in dealing order.
    static List<int[]> dealPlan(int n, int p, int[] deck) {
        int[] place = new int[n + 1], code = new int[n + 1];
        for (int i = 0; i < n; i++) place[deck[i]] = i;
        int k = 0;
        long codes = 1;
        while (true) {
            for (int v = 2; v <= n; v++) {
                boolean split = (place[v] < place[v - 1]) == (k % 2 == 0);
                code[v] = code[v - 1] + (split ? 1 : 0);  // viz: code
            }
            if (codes > code[n]) break;
            k++;
            codes *= p;
        }
        List<int[]> rounds = new ArrayList<>();
        long power = 1;
        for (int r = 1; r <= k; r++) {
            int[] spots = new int[n], end = new int[p], after = new int[n];
            for (int i = 0; i < n; i++) {
                int s = (int) (code[deck[i]] / power % p);
                if ((k - r) % 2 == 1) s = p - 1 - s;
                spots[i] = s + 1;
                end[s]++;
            }
            for (int s = 1; s < p; s++) end[s] += end[s - 1];
            for (int i = 0; i < n; i++) after[--end[spots[i] - 1]] = deck[i];
            rounds.add(spots);
            deck = after;
            power *= p;
        }
        return rounds;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), p = in.nextInt();
        int[] deck = new int[n];
        for (int i = 0; i < n; i++) deck[i] = in.nextInt();
        List<int[]> rounds = dealPlan(n, p, deck);
        StringBuilder sb = new StringBuilder();
        sb.append(rounds.size()).append('\n');
        for (int[] spots : rounds) {
            for (int i = 0; i < n; i++) sb.append(spots[i]).append(i + 1 < n ? ' ' : '\n');
        }
        System.out.print(sb);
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
