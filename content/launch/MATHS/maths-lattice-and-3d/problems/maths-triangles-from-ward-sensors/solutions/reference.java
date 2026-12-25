import java.io.*;
import java.util.*;

public class Main {
    static int common(int a, int b) {
        return b == 0 ? a : common(b, a % b);
    }
    // points[i] = {x, y}. Return the number of triples with positive area.
    static long countTriangles(int[][] points) {
        Arrays.sort(points, (p, q) -> p[0] != q[0] ? p[0] - q[0] : p[1] - q[1]);
        List<int[]> spots = new ArrayList<>();
        for (int[] p : points) {
            int[] last = spots.isEmpty() ? null : spots.get(spots.size() - 1);
            if (last != null && last[0] == p[0] && last[1] == p[1]) last[2]++;
            else spots.add(new int[] {p[0], p[1], 1});
        }
        long n = points.length, bad = 0, later = n;
        HashMap<Integer, Long> same = new HashMap<>();
        for (int i = 0; i < spots.size(); i++) {
            int[] a = spots.get(i);
            long w = a[2];
            later -= w;
            bad += w * (w - 1) * (w - 2) / 6 + w * (w - 1) / 2 * later;
            same.clear();
            for (int j = i + 1; j < spots.size(); j++) {
                int[] b = spots.get(j);
                int dx = b[0] - a[0], dy = b[1] - a[1];
                int g = common(dx, Math.abs(dy));
                int key = dx / g * 100003 + dy / g;
                long before = same.getOrDefault(key, 0L), u = b[2];
                bad += w * (before * u + u * (u - 1) / 2);  // viz: pair
                same.put(key, before + u);
            }
        }
        return n * (n - 1) * (n - 2) / 6 - bad;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] points = new int[n][];
        for (int i = 0; i < n; i++) points[i] = new int[] {in.nextInt(), in.nextInt()};
        System.out.println(countTriangles(points));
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
