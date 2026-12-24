import java.io.*;
import java.util.*;

public class Main {
    // grid has r strings. Return {row, column, steps}, rows and columns from 1.
    static int[] farthestSpot(int r, int c, String[] grid) {
        int wide = c + 2;
        int total = wide * (r + 2);
        char[] flat = new char[total];
        Arrays.fill(flat, '#');
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) flat[(i + 1) * wide + j + 1] = grid[i].charAt(j);
        int[] dist = new int[total];
        int[] queue = new int[total];
        Arrays.fill(dist, -1);
        int size = 0;
        for (int p = 0; p < total; p++) {
            if (flat[p] == 'H') {
                dist[p] = 0;
                queue[size++] = p;
            }
        }
        for (int head = 0; head < size; head++) {
            int p = queue[head];
            for (int q : new int[] {p - 1, p + 1, p - wide, p + wide}) {
                if (flat[q] != '#' && dist[q] < 0) {
                    dist[q] = dist[p] + 1;
                    queue[size++] = q;  // viz: reach
                }
            }
        }
        int worst = -1;
        int[] answer = {0, 0, 0};
        for (int p = 0; p < total; p++) {
            if (flat[p] != '.') continue;
            int value = dist[p] >= 0 ? dist[p] : total;
            if (value > worst) {
                worst = value;
                answer = new int[] {p / wide, p % wide, dist[p]};
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        String[] grid = new String[r];
        for (int i = 0; i < r; i++) grid[i] = in.next();
        int[] answer = farthestSpot(r, c, grid);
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
