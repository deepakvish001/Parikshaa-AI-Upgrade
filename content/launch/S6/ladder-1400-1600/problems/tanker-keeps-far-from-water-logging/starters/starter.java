import java.io.*;
import java.util.*;

public class Main {
    static int r, c;

    static int spread(int[] dist, int[] queue, int size, int[] gap, int k) {
        for (int i = 0; i < size; i++) {
            int cell = queue[i];
            int[] to = {cell - c, cell + c, cell % c > 0 ? cell - 1 : -1, cell % c + 1 < c ? cell + 1 : -1};
            for (int t : to) {
                if (t < 0 || t >= r * c || dist[t] >= 0 || (gap != null && gap[t] < k)) continue;
                dist[t] = dist[cell] + 1;
                queue[size++] = t;
            }
        }
        return dist[r * c - 1];
    }

    static int[] safestRoute(String[] grid) {
        // TODO: your code here
        return new int[] {-1, -1};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
