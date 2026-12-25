import java.io.*;
import java.util.*;

public class Main {
    static int[] root;

    static int find(int x) {
        while (root[x] != x) {
            root[x] = root[root[x]];
            x = root[x];
        }
        return x;
    }

    // aisles[i] = {a, b} is aisle i + 1. Return the rounds as arrays of aisle numbers.
    static java.util.List<int[]> sweepRounds(int n, int[][] aisles) {
        int m = aisles.length;
        int[] ahead = new int[2 * m], next = new int[2 * m], first = new int[n + 1], extra = new int[n + 1];
        java.util.Arrays.fill(first, -1);
        root = new int[n + 1];
        for (int i = 0; i <= n; i++) root[i] = i;
        int total = 0;
        for (int i = 0; i < m; i++) {
            int a = aisles[i][0], b = aisles[i][1];
            ahead[total] = b;
            next[total] = first[a];
            first[a] = total++;
            extra[a]++;
            extra[b]--;
            root[find(a)] = find(b);
        }
        int[] head = new int[n + 1], link = new int[m + 1], who = new int[m + 1];
        java.util.Arrays.fill(head, -1);
        int waiting = 0;
        for (int door = 1; door <= n; door++)
            for (int k = 0; k < -extra[door]; k++) {
                int group = find(door);
                who[waiting] = door;
                link[waiting] = head[group];
                head[group] = waiting++;
            }
        for (int door = 1; door <= n; door++)
            for (int k = 0; k < extra[door]; k++) {
                int group = find(door);
                int source = who[head[group]];
                head[group] = link[head[group]];
                ahead[total] = door;
                next[total] = first[source];
                first[source] = total++;  // viz: pretend
            }
        java.util.List<int[]> rounds = new java.util.ArrayList<>();
        int[] doors = new int[total + 1], came = new int[total + 1], circuit = new int[total], walk = new int[total];
        for (int start = 1; start <= n; start++) {
            if (first[start] < 0) continue;
            int top = 1, len = 0;
            doors[0] = start;
            came[0] = -1;
            while (top > 0) {
                int door = doors[top - 1];
                int e = first[door];
                if (e >= 0) {
                    first[door] = next[e];
                    doors[top] = ahead[e];
                    came[top++] = e;
                } else {
                    top--;
                    if (came[top] >= 0) circuit[len++] = came[top];
                }
            }
            int cut = -1;
            for (int k = 0; k < len; k++)
                if (circuit[len - 1 - k] >= m) {
                    cut = k;
                    break;
                }
            int size = 0;
            for (int j = 1; j <= len; j++) {
                int e = circuit[len - 1 - (cut + j) % len];
                if (e < m) {
                    walk[size++] = e + 1;
                } else {
                    rounds.add(java.util.Arrays.copyOf(walk, size));  // viz: cut
                    size = 0;
                }
            }
            if (size > 0) rounds.add(java.util.Arrays.copyOf(walk, size));
        }
        return rounds;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] aisles = new int[m][];
        for (int i = 0; i < m; i++) aisles[i] = new int[] {in.nextInt(), in.nextInt()};
        java.util.List<int[]> rounds = sweepRounds(n, aisles);
        StringBuilder out = new StringBuilder().append(rounds.size()).append('\n');
        for (int[] walk : rounds) {
            out.append(walk.length);
            for (int x : walk) out.append(' ').append(x);
            out.append('\n');
        }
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
