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
        r = grid.length;
        c = grid[0].length();
        int[] gap = new int[r * c], queue = new int[r * c], moves = new int[r * c];
        Arrays.fill(gap, -1);
        int size = 0;
        for (int i = 0; i < r * c; i++)
            if (grid[i / c].charAt(i % c) == 'W') {
                gap[i] = 0;
                queue[size++] = i;
            }
        spread(gap, queue, size, null, 0);
        int low = 1, high = r + c, safety = -1, length = -1;
        while (low <= high) {
            int mid = (low + high) / 2;
            int got = -1;
            if (gap[0] >= mid) {
                Arrays.fill(moves, -1);
                moves[0] = 0;
                queue[0] = 0;
                got = spread(moves, queue, 1, gap, mid);  // viz: try
            }
            if (got >= 0) {
                safety = mid; length = got; low = mid + 1;  // viz: up
            } else {
                high = mid - 1;
            }
        }
        return new int[] {safety, length};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int rows = in.nextInt();
        in.nextInt();
        String[] grid = new String[rows];
        for (int i = 0; i < rows; i++) grid[i] = in.next();
        int[] answer = safestRoute(grid);
        System.out.println(answer[0] + " " + answer[1]);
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
