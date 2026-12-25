import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static long[][] tree;

    // coal of section x up to hour T is A[x] * T + C[x]; four Fenwick trees keep the range sums of A and C
    static void add(int x, long d, int hour) {
        long e = -d * (hour - 1), dx = d * x, ex = e * x;
        for (; x <= n; x += x & -x) {
            tree[x][0] += d;
            tree[x][1] += dx;
            tree[x][2] += e;
            tree[x][3] += ex;
        }
    }

    static long upTo(int p, int hour) {
        long s1 = 0, s2 = 0;
        for (int x = p; x > 0; x &= x - 1) {
            s1 += tree[x][0] * hour + tree[x][2];
            s2 += tree[x][1] * hour + tree[x][3];
        }
        return s1 * (p + 1) - s2;
    }

    static void cut(TreeMap<Integer, Integer> rate, int p) {
        if (!rate.containsKey(p)) rate.put(p, rate.lowerEntry(p).getValue());
    }

    // commands[i - 1] = {l, r, v} of hour i, questions[j] = {l, r, a, b}. Return the answers.
    static long[] coalDug(int sections, int[][] commands, int[][] questions) {
        n = sections;
        tree = new long[n + 2][4];
        int t = commands.length, q = questions.length;
        List<List<Integer>> due = new ArrayList<>();
        for (int i = 0; i <= t; i++) due.add(new ArrayList<>());
        for (int j = 0; j < q; j++) {
            due.get(questions[j][3]).add(j);
            due.get(questions[j][2] - 1).add(~j);
        }
        long[] answer = new long[q];
        TreeMap<Integer, Integer> rate = new TreeMap<>();  // first section of a piece -> the rate of the piece
        rate.put(1, 0);
        rate.put(n + 1, 0);
        for (int hour = 1; hour <= t; hour++) {
            int l = commands[hour - 1][0], r = commands[hour - 1][1], v = commands[hour - 1][2];
            cut(rate, l);
            cut(rate, r + 1);
            for (int s = l; s <= r; ) {
                int change = v - rate.remove(s), after = rate.higherKey(s);  // viz: piece
                if (change != 0) {
                    add(s, change, hour);
                    add(after, -change, hour);
                }
                s = after;
            }
            rate.put(l, v);
            for (int code : due.get(hour)) {
                int j = code < 0 ? ~code : code;
                long sum = upTo(questions[j][1], hour) - upTo(questions[j][0] - 1, hour);
                answer[j] += code < 0 ? -sum : sum;
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int sections = in.nextInt(), t = in.nextInt(), q = in.nextInt();
        int[][] commands = new int[t][3], questions = new int[q][4];
        for (int[] c : commands) for (int i = 0; i < 3; i++) c[i] = in.nextInt();
        for (int[] x : questions) for (int i = 0; i < 4; i++) x[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long a : coalDug(sections, commands, questions)) out.append(a).append('\n');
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
