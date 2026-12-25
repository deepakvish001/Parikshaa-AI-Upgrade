import java.io.*;
import java.util.*;

public class Main {
    static int size;
    static long[] total, low;  // sum of the block, its lowest running total
    static int[] fresh;        // lows of the right half not above the lowest of the left half
    static long bar;           // minus the queue just before the next block

    // How many running totals of block x are at most limit and at most all earlier ones of the block.
    static int lows(int x, long limit) {
        int found = 0;
        while (x < size) {
            if (low[x] > limit) return found;
            x *= 2;
            if (low[x] > limit) {
                limit -= total[x];
                x++;
            } else {
                found += fresh[x / 2];
            }
        }
        return low[x] <= limit ? found + 1 : found;
    }

    static void put(int j, int v) {
        int x = size + j;
        total[x] = low[x] = v;
        for (x /= 2; x > 0; x /= 2) {
            total[x] = total[2 * x] + total[2 * x + 1];
            low[x] = Math.min(low[2 * x], total[2 * x] + low[2 * x + 1]);
            fresh[x] = lows(2 * x + 1, low[2 * x] - total[2 * x]);
        }
    }

    static int walk(int x, int lo, int hi, int s, int e) {
        if (lo > e) return 0;
        if (hi < s || (lo >= s && hi <= e)) {
            int found = lo >= s ? lows(x, bar) : 0;
            bar = Math.min(bar, low[x]) - total[x];
            return found;
        }
        int mid = (lo + hi) / 2;
        int found = walk(2 * x, lo, mid, s, e);
        return found + walk(2 * x + 1, mid + 1, hi, s, e);
    }

    // minutes: {l, r, v}. questions: {p, s, e}. Return the answers in the order of the questions.
    static int[] emptyMinutes(int[] people, int[][] minutes, int[][] questions) {
        int n = people.length, m = minutes.length, k = questions.length;
        List<List<Integer>> begin = new ArrayList<>(), stop = new ArrayList<>(), asked = new ArrayList<>();
        for (int i = 0; i < n + 2; i++) {
            begin.add(new ArrayList<>());
            stop.add(new ArrayList<>());
            asked.add(new ArrayList<>());
        }
        for (int j = 0; j < m; j++) {
            begin.get(minutes[j][0]).add(j);
            stop.get(minutes[j][1] + 1).add(j);
        }
        for (int i = 0; i < k; i++) asked.get(questions[i][0]).add(i);
        size = 1;
        while (size < m) size *= 2;
        total = new long[2 * size];
        low = new long[2 * size];
        fresh = new int[2 * size];
        for (int x = size - 1; x > 0; x--) fresh[x] = lows(2 * x + 1, 0);
        int[] out = new int[k];
        for (int station = 1; station <= n; station++) {
            for (int j : stop.get(station)) put(j, 0);
            for (int j : begin.get(station)) put(j, minutes[j][2]);
            long start = -people[station - 1];  // viz: station
            for (int i : asked.get(station)) {
                bar = start;
                out[i] = walk(1, 0, size - 1, questions[i][1] - 1, questions[i][2] - 1);
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), w = in.nextInt(), d = in.nextInt(), c = in.nextInt(), h = in.nextInt();
        int[] people = new int[n];
        for (int i = 0; i < n; i++) people[i] = in.nextInt();
        int[][] minutes = new int[w * d][], questions = new int[c * h][];
        for (int j = 0; j < w * d; j++) {
            minutes[j] = j < w ? new int[] {in.nextInt(), in.nextInt(), in.nextInt()} : minutes[j - w];
        }
        for (int i = 0; i < c * h; i++) {
            if (i % h == 0) questions[i] = new int[] {in.nextInt(), in.nextInt(), in.nextInt()};
            else questions[i] = new int[] {questions[i - 1][0] + 1, questions[i - 1][1], questions[i - 1][2]};
        }
        StringBuilder sb = new StringBuilder();
        for (int a : emptyMinutes(people, minutes, questions)) sb.append(a).append('\n');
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
