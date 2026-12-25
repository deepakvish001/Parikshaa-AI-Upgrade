import java.io.*;
import java.util.*;

public class Main {
    // each patient is {t, d, b}
    static int mostWalkIns(long[][] patients) {
        Arrays.sort(patients, (x, y) -> Long.compare(x[1], y[1]));
        long used = 0;
        PriorityQueue<Long> walk = new PriorityQueue<>(Collections.reverseOrder());
        for (long[] p : patients) {
            long total = used + p[0];  // viz: add
            used = total;
            if (p[2] == 0) walk.add(p[0]);
            while (used > p[1] && !walk.isEmpty()) used -= walk.poll();
            if (used > p[1]) return -1;  // viz: seen
        }
        return walk.size();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[][] patients = new long[n][3];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < 3; j++) patients[i][j] = in.nextLong();
        System.out.println(mostWalkIns(patients));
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
