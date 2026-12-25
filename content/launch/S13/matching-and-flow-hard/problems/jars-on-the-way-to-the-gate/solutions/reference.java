import java.io.*;
import java.util.*;

public class Main {
    static class Group {
        double value;
        int room, rooms;

        Group(double value, int room, int rooms) {
            this.value = value;
            this.room = room;
            this.rooms = rooms;
        }
    }

    static int top(int[] boss, int v) {
        while (boss[v] != v) {
            boss[v] = boss[boss[v]];
            v = boss[v];
        }
        return v;
    }

    // Rooms are 1..n and index 0 of each array is not used. Return one answer for each plan.
    static long[] withoutJar(int[] parent, int[] jars, int[] chemists, int[] plans) {
        int n = parent.length - 1;
        long[] shortBy = new long[n + 1];
        int[] rooms = new int[n + 1], boss = new int[n + 1];
        boolean[] done = new boolean[n + 1];
        done[0] = true;
        PriorityQueue<Group> heap = new PriorityQueue<>((a, b) -> Double.compare(b.value, a.value));
        for (int v = 1; v <= n; v++) {
            boss[v] = v;
            rooms[v] = 1;
            shortBy[v] = chemists[v] - jars[v];
            heap.add(new Group(shortBy[v], v, 1));
        }
        long[] lack = new long[n + 1], size = new long[n + 1];
        double[] average = new double[n];
        int groups = 0;
        while (!heap.isEmpty()) {
            Group g = heap.poll();
            int v = g.room, k = g.rooms;
            if (boss[v] != v || done[v] || rooms[v] != k) continue;
            int up = top(boss, parent[v]);
            if (done[up]) {
                done[v] = true;  // viz: finish
                average[groups] = g.value;
                lack[groups + 1] = lack[groups] + shortBy[v];
                size[groups + 1] = size[groups] + k;
                groups++;
            } else {
                boss[v] = up;
                rooms[up] += k;
                shortBy[up] += shortBy[v];  // viz: join
                heap.add(new Group((double) shortBy[up] / rooms[up], up, rooms[up]));
            }
        }
        long[] answer = new long[plans.length];
        for (int i = 0; i < plans.length; i++) {
            int low = 0, high = groups;  // how many groups have an average above t
            while (low < high) {
                int mid = (low + high) / 2;
                if (average[mid] > plans[i]) low = mid + 1;
                else high = mid;
            }
            answer[i] = lack[low] - plans[i] * size[low];
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1], jars = new int[n + 1], chemists = new int[n + 1], plans = new int[q];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 1; i <= n; i++) jars[i] = in.nextInt();
        for (int i = 1; i <= n; i++) chemists[i] = in.nextInt();
        for (int i = 0; i < q; i++) plans[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : withoutJar(parent, jars, chemists, plans)) out.append(x).append('\n');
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
