import java.io.*;
import java.util.*;

public class Main {
    // Each event is {kind, a, b} (b is 0 for kinds 1 and 4). Return one list per look.
    static List<List<Integer>> feed(int n, int[][] events) {
        Map<Integer, List<Integer>> posts = new HashMap<>();
        Map<Integer, Set<Integer>> follows = new HashMap<>();
        List<List<Integer>> out = new ArrayList<>();
        int number = 0;
        for (int[] e : events) {
            int kind = e[0], a = e[1], b = e[2];
            if (kind == 1) {
                posts.computeIfAbsent(a, k -> new ArrayList<>()).add(++number);  // viz: post
            } else if (kind == 2) {
                if (a != b) follows.computeIfAbsent(a, k -> new HashSet<>()).add(b);  // viz: follow
            } else if (kind == 3) {
                if (follows.containsKey(a)) follows.get(a).remove(b);
            } else {
                PriorityQueue<int[]> heads = new PriorityQueue<>((x, y) -> y[0] - x[0]);
                List<Integer> people = new ArrayList<>(follows.getOrDefault(a, new HashSet<>()));
                people.add(a);
                for (int who : people) {
                    List<Integer> mine = posts.get(who);
                    if (mine != null) heads.add(new int[] {mine.get(mine.size() - 1), who, mine.size() - 1});
                }
                List<Integer> top = new ArrayList<>();
                while (!heads.isEmpty() && top.size() < 10) {
                    int[] h = heads.poll();
                    top.add(h[0]);
                    if (h[2] > 0) heads.add(new int[] {posts.get(h[1]).get(h[2] - 1), h[1], h[2] - 1});
                }
                out.add(top);  // viz: look
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
            if (e[0] == 2 || e[0] == 3) e[2] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (List<Integer> top : feed(n, events)) {
            if (top.isEmpty()) sb.append(-1);
            for (int x : top) sb.append(x).append(' ');
            sb.append('\n');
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
