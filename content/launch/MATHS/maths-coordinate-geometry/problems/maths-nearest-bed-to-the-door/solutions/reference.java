import java.io.*;
import java.util.*;

public class Main {
    // beds[i] is {x, y}. Return {bed number, count}.
    static int[] nearestBed(long px, long py, long[][] beds) {
        long best = -1;
        int first = 0, total = 0;
        for (int i = 0; i < beds.length; i++) {
            long dx = beds[i][0] - px, dy = beds[i][1] - py;
            long square = dx * dx + dy * dy;  // viz: bed
            if (best < 0 || square < best) {
                best = square;
                first = i + 1;
                total = 1;
            } else if (square == best) {
                total++;
            }
        }
        return new int[] {first, total};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long px = in.nextLong(), py = in.nextLong();
        long[][] beds = new long[n][2];
        for (int i = 0; i < n; i++) {
            beds[i][0] = in.nextLong();
            beds[i][1] = in.nextLong();
        }
        int[] answer = nearestBed(px, py, beds);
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
