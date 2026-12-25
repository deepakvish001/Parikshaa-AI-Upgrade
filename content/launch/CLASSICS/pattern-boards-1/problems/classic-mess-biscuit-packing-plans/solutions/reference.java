import java.io.*;
import java.util.*;

public class Main {
    static void go(int rest, int low, List<Integer> path, List<List<Integer>> ways) {
        for (int f = low; f <= rest / f; f++) {
            if (rest % f != 0) continue;
            path.add(f);  // viz: take
            go(rest / f, f, path, ways);
            List<Integer> way = new ArrayList<>(path);
            way.add(rest / f);
            ways.add(way);  // viz: way
            path.remove(path.size() - 1);
        }
    }

    // Return the plans; each plan holds numbers from small to large.
    static List<List<Integer>> factorWays(int n) {
        List<List<Integer>> ways = new ArrayList<>();
        go(n, 2, new ArrayList<>(), ways);
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        List<List<Integer>> ways = factorWays(in.nextInt());
        StringBuilder out = new StringBuilder();
        out.append(ways.size()).append('\n');
        for (List<Integer> way : ways) {
            for (int i = 0; i < way.size(); i++) out.append(i > 0 ? " " : "").append(way.get(i));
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
