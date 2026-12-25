import java.io.*;
import java.util.*;

public class Main {
    static void walk(int post, int need, int[] val, int[] left, int[] right, List<Integer> path, List<List<Integer>> found) {
        path.add(val[post]);
        need -= val[post];  // viz: down
        if (left[post] == 0 && right[post] == 0) {
            if (need == 0) found.add(new ArrayList<>(path));  // viz: keep
        } else {
            if (left[post] != 0) walk(left[post], need, val, left, right, path, found);
            if (right[post] != 0) walk(right[post], need, val, left, right, path, found);
        }
        path.remove(path.size() - 1);
    }

    // left[i] and right[i] are the children of post i, 0 for none. Return the walks.
    static List<List<Integer>> pathSum(int n, int[] val, int[] left, int[] right, int target) {
        List<List<Integer>> found = new ArrayList<>();
        walk(1, target, val, left, right, new ArrayList<>(), found);
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int target = in.nextInt();
        int[] val = new int[n + 1], left = new int[n + 1], right = new int[n + 1];
        for (int i = 1; i <= n; i++) val[i] = in.nextInt();
        for (int i = 1; i <= n; i++) {
            left[i] = in.nextInt();
            right[i] = in.nextInt();
        }
        List<List<Integer>> found = pathSum(n, val, left, right, target);
        StringBuilder out = new StringBuilder();
        out.append(found.size()).append('\n');
        for (List<Integer> points : found) {
            for (int i = 0; i < points.size(); i++) out.append(i > 0 ? " " : "").append(points.get(i));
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
