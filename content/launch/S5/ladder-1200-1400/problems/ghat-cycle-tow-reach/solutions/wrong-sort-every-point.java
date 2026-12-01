import java.io.*;
import java.util.*;

public class Main {
    // Correct but slow: at every point it sorts all the climbs so far again to decide whether
    // the point can be reached. About n * n log n work on a long climbing road.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long E = in.nextLong();
        int k = in.nextInt();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        ArrayList<Long> climbs = new ArrayList<>();
        int far = 0;
        long need = 0;
        for (int p = 1; p < n; p++) {
            long d = h[p] - h[p - 1];
            if (d > 0) climbs.add(d);
            ArrayList<Long> s = new ArrayList<>(climbs);
            Collections.sort(s, Collections.reverseOrder());
            need = 0;
            for (int j = k; j < s.size(); j++) need += s.get(j);
            if (need <= E && far == p - 1) far = p;
        }
        System.out.println(far + " " + need);
    }
}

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
