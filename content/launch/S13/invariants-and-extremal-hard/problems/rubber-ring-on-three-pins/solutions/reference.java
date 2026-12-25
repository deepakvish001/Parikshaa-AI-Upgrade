import java.io.*;
import java.util.*;

public class Main {
    // Pin i has the place (x[i], y[i]), i from 0. Return three pin numbers from 1.
    static int[] threePins(int[] x, int[] y, int k) {
        int n = x.length, a = 0, b = -1;
        for (int i = 1; i < n; i++) {
            if (y[i] < y[a] || (y[i] == y[a] && x[i] < x[a])) a = i;
        }
        for (int i = 0; i < n; i++) {
            if (i == a) continue;
            if (b < 0 || (x[b] - x[a]) * (y[i] - y[a]) - (y[b] - y[a]) * (x[i] - x[a]) < 0) b = i;
        }
        // the cotangent of the angle a-i-b: a wider angle gives a smaller number
        double[] wide = new double[n], order = new double[n - 2];
        int held = 0;
        for (int i = 0; i < n; i++) {
            if (i == a || i == b) continue;
            int ax = x[a] - x[i], ay = y[a] - y[i], bx = x[b] - x[i], by = y[b] - y[i];
            wide[i] = (double) (ax * bx + ay * by) / (ax * by - ay * bx) + 0.0;
            order[held++] = wide[i];  // viz: angle
        }
        Arrays.sort(order);
        for (int i = 0; i < n; i++) {
            if (i != a && i != b && wide[i] == order[k]) return new int[] {a + 1, b + 1, i + 1};
        }
        return new int[] {1, 2, 3};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] x = new int[n], y = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextInt();
            y[i] = in.nextInt();
        }
        int[] answer = threePins(x, y, k);
        System.out.println(answer[0] + " " + answer[1] + " " + answer[2]);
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
