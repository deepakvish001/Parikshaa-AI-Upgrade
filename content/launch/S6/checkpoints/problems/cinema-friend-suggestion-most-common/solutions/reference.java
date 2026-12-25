import java.io.*;
import java.util.*;

public class Main {
    // pairs[i] = {a, b} is a friendship. Return {member, common friends}.
    static int[] suggestFriend(int n, int[][] pairs, int s) {
        List<List<Integer>> friends = new ArrayList<>();
        for (int i = 0; i <= n; i++) friends.add(new ArrayList<>());
        for (int[] p : pairs) {
            friends.get(p[0]).add(p[1]);
            friends.get(p[1]).add(p[0]);
        }
        int[] common = new int[n + 1];
        for (int f : friends.get(s))
            for (int x : friends.get(f)) common[x]++;  // viz: meet
        common[s] = 0;
        for (int f : friends.get(s)) common[f] = 0;
        int best = 0;
        for (int v = 1; v <= n; v++)
            if (common[v] > common[best]) best = v;
        return new int[] {best, common[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), s = in.nextInt();
        int[][] pairs = new int[m][2];
        for (int i = 0; i < m; i++) {
            pairs[i][0] = in.nextInt();
            pairs[i][1] = in.nextInt();
        }
        int[] answer = suggestFriend(n, pairs, s);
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
