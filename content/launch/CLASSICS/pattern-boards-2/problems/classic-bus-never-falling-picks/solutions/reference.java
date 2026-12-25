import java.io.*;
import java.util.*;

public class Main {
    static void grow(int start, int[] a, ArrayList<Integer> path, List<List<Integer>> found) {
        if (path.size() >= 2) found.add(new ArrayList<>(path));
        boolean[] used = new boolean[19];
        for (int i = start; i < a.length; i++) {
            if (used[a[i] + 9] || (!path.isEmpty() && a[i] < path.get(path.size() - 1))) continue;
            used[a[i] + 9] = true;
            path.add(a[i]);  // viz: take
            grow(i + 1, a, path, found);
            path.remove(path.size() - 1);
        }
    }

    // Return the different never-falling sequences of length 2 or more.
    static List<List<Integer>> listRising(int n, int[] a) {
        List<List<Integer>> found = new ArrayList<>();
        grow(0, a, new ArrayList<>(), found);
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        List<List<Integer>> found = listRising(n, a);
        StringBuilder out = new StringBuilder();
        if (found.isEmpty()) out.append("none\n");
        for (List<Integer> row : found) {
            for (int i = 0; i < row.size(); i++) {
                if (i > 0) out.append(' ');
                out.append(row.get(i));
            }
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
