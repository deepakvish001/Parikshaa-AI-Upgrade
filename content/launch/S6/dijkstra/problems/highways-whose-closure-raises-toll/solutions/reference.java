import java.io.*;
import java.util.*;

public class Main {
    static long[] shortest(List<int[]>[] graph, int source) {
        long[] dist = new long[graph.length];
        Arrays.fill(dist, -1);
        PriorityQueue<long[]> heap = new PriorityQueue<>(Comparator.comparingLong(a -> a[0]));
        dist[source] = 0;
        heap.add(new long[] {0, source});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long d = top[0];
            int u = (int) top[1];
            if (d > dist[u]) continue;
            for (int[] edge : graph[u]) {
                int v = edge[0];
                long nd = d + edge[1];
                if (dist[v] == -1 || nd < dist[v]) {
                    dist[v] = nd;  // viz: relax
                    heap.add(new long[] {nd, v});
                }
            }
        }
        return dist;
    }

    @SuppressWarnings("unchecked")
    static List<int[]>[] emptyGraph(int size) {
        List<int[]>[] graph = new List[size];
        for (int i = 0; i < size; i++) graph[i] = new ArrayList<>();
        return graph;
    }

    // Each highway is {u, v, toll}. Return the numbers (from 1) whose closure raises the toll.
    static List<Integer> criticalHighways(int n, int[][] highways) {
        List<int[]>[] graph = emptyGraph(n + 1);
        for (int[] r : highways) {
            graph[r[0]].add(new int[] {r[1], r[2]});
            graph[r[1]].add(new int[] {r[0], r[2]});
        }
        long[] first = shortest(graph, 1);
        long[] last = shortest(graph, n);
        long goal = first[n];
        List<Integer> found = new ArrayList<>();
        if (goal < 0) return found;
        List<long[]> stretches = new ArrayList<>();
        for (int i = 0; i < highways.length; i++) {
            int w = highways[i][2];
            for (int side = 0; side < 2; side++) {
                int a = highways[i][side], b = highways[i][1 - side];
                if (first[a] >= 0 && first[a] + w + last[b] == goal) stretches.add(new long[] {first[a], first[a] + w, i + 1});
            }
        }
        stretches.sort(Comparator.comparingLong(s -> s[0]));
        long covered = 0;
        for (int j = 0; j < stretches.size(); j++) {
            long start = stretches.get(j)[0], end = stretches.get(j)[1];
            if (covered <= start && (j + 1 == stretches.size() || stretches.get(j + 1)[0] >= end)) {
                found.add((int) stretches.get(j)[2]);  // viz: alone
            }
            covered = Math.max(covered, end);
        }
        Collections.sort(found);
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] highways = new int[m][3];
        for (int[] r : highways)
            for (int i = 0; i < 3; i++) r[i] = in.nextInt();
        List<Integer> found = criticalHighways(n, highways);
        System.out.println(found.size());
        if (!found.isEmpty()) {
            StringBuilder out = new StringBuilder();
            for (int x : found) out.append(x).append(' ');
            System.out.println(out.toString().trim());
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
