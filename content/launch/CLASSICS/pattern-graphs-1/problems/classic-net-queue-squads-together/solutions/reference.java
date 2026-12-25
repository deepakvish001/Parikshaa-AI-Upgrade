import java.io.*;
import java.util.*;

public class Main {
    static int[] sortAll(int top, List<List<Integer>> after, int[] wait) {
        int[] queue = new int[top];
        int size = 0;
        for (int v = 1; v <= top; v++)
            if (wait[v] == 0) queue[size++] = v;
        for (int head = 0; head < size; head++) {
            for (int w : after.get(queue[head]))
                if (--wait[w] == 0) queue[size++] = w;
        }
        return Arrays.copyOf(queue, size);
    }

    static List<List<Integer>> lists(int count) {
        List<List<Integer>> out = new ArrayList<>();
        for (int i = 0; i < count; i++) out.add(new ArrayList<>());
        return out;
    }

    static int[] orderPlayers(int n, int m, int[] squad, int[][] rules) {
        int[] group = new int[n + 1];
        int groups = m;
        for (int i = 1; i <= n; i++) group[i] = squad[i - 1] == 0 ? ++groups : squad[i - 1];
        List<List<Integer>> inside = lists(n + 1);
        List<List<Integer>> across = lists(groups + 1);
        int[] insideWait = new int[n + 1];
        int[] acrossWait = new int[groups + 1];
        for (int[] rule : rules) {
            int a = rule[0], b = rule[1];
            if (group[a] == group[b]) {
                inside.get(a).add(b);
                insideWait[b]++;
            } else {
                across.get(group[a]).add(group[b]);
                acrossWait[group[b]]++;
            }
        }
        int[] players = sortAll(n, inside, insideWait);
        int[] blocks = sortAll(groups, across, acrossWait);
        if (players.length < n || blocks.length < groups) return new int[0];
        List<List<Integer>> members = lists(groups + 1);
        for (int p : players) members.get(group[p]).add(p);
        int[] answer = new int[n];
        int size = 0;
        for (int block : blocks) {
            for (int player : members.get(block)) {
                answer[size++] = player;  // viz: add
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] squad = new int[n];
        for (int i = 0; i < n; i++) squad[i] = in.nextInt();
        int[][] rules = new int[k][2];
        for (int i = 0; i < k; i++) {
            rules[i][0] = in.nextInt();
            rules[i][1] = in.nextInt();
        }
        int[] order = orderPlayers(n, m, squad, rules);
        StringBuilder out = new StringBuilder();
        if (order.length == 0) out.append(-1);
        for (int i = 0; i < order.length; i++) out.append(i > 0 ? " " : "").append(order[i]);
        System.out.println(out);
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
