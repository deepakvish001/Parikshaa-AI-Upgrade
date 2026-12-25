import java.io.*;
import java.util.*;

public class Main {
    static long[] lostAt, weight;
    static int[] firstBy;
    static boolean[] manyBy;
    static final long UNBEATEN = Long.MAX_VALUE;
    static int asked = 0, limit = 0, mood = 0;

    static int ask(int x, int y) {
        if (++asked > limit) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        int winner;
        if (lostAt[x] == UNBEATEN && lostAt[y] == UNBEATEN) {
            if (weight[x] != weight[y]) winner = weight[x] > weight[y] ? x : y;
            else winner = mood == 1 ? Math.max(x, y) : Math.min(x, y);
            weight[winner] += weight[x + y - winner];
        } else if (lostAt[x] == UNBEATEN || lostAt[y] == UNBEATEN) {
            winner = lostAt[x] == UNBEATEN ? x : y;
        } else {
            winner = lostAt[x] > lostAt[y] ? x : y;
        }
        int loser = x + y - winner;
        if (lostAt[loser] == UNBEATEN) lostAt[loser] = asked;
        if (firstBy[loser] == 0) firstBy[loser] = winner;
        else if (firstBy[loser] != winner) manyBy[loser] = true;
        return winner;
    }

    static int[] topTwo(int n, int[] c) {
        ArrayList<ArrayList<Integer>> victims = new ArrayList<>();
        victims.add(new ArrayList<>());
        int at = n + 1;
        PriorityQueue<int[]> heap = new PriorityQueue<>((p, q) -> p[0] != q[0] ? p[0] - q[0] : p[1] - q[1]);
        for (int i = 1; i <= n; i++) {
            ArrayList<Integer> list = new ArrayList<>();
            for (int k = 0; k < c[i]; k++) list.add(at++);
            victims.add(list);
            heap.add(new int[] {c[i], i});
        }
        while (heap.size() > 1) {
            int[] a = heap.poll();
            int[] b = heap.poll();
            int x = a[1], y = b[1];
            int winner = ask(x, y);
            victims.get(winner).add(x + y - winner);
            heap.add(new int[] {Math.max(a[0], b[0]) + 1, winner});  // viz: merge
        }
        int champion = heap.peek()[1];
        int second = victims.get(champion).get(0);
        for (int k = 1; k < victims.get(champion).size(); k++) {
            second = ask(second, victims.get(champion).get(k));  // viz: playoff
        }
        return new int[] {champion, second};
    }

    static boolean proved(int a, int b) {
        int total = lostAt.length - 1;
        if (a < 1 || a > total || b < 1 || b > total || a == b) return false;
        int unbeaten = 0, openOnes = 0;
        for (int x = 1; x <= total; x++) {
            if (lostAt[x] == UNBEATEN) unbeaten++;
            if (firstBy[x] == a && !manyBy[x]) openOnes++;
        }
        return unbeaten == 1 && lostAt[a] == UNBEATEN && firstBy[b] == a && !manyBy[b] && openOnes == 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        mood = in.nextInt();
        int[] c = new int[n + 1];
        int total = n;
        long sum = 0;
        for (int i = 1; i <= n; i++) {
            c[i] = in.nextInt();
            total += c[i];
            sum += 1L << c[i];
        }
        lostAt = new long[total + 1];
        weight = new long[total + 1];
        firstBy = new int[total + 1];
        manyBy = new boolean[total + 1];
        Arrays.fill(lostAt, UNBEATEN);
        Arrays.fill(weight, 1L);
        int at = n + 1;
        for (int i = 1; i <= n; i++) {
            weight[i] = 1L << c[i];
            for (int k = 0; k < c[i]; k++, at++) {
                firstBy[at] = i;
                lostAt[at] = mood == 1 ? -at : at - total - 1;
            }
        }
        int height = 0;
        while ((1L << height) < sum) height++;
        limit = n - 1 + height - 1;
        int[] answer = topTwo(n, c);
        System.out.println(proved(answer[0], answer[1]) ? "proved" : "not proved");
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
