import java.io.*;
import java.util.*;

public class Main {
    // sleeps[i] = {a, b}. Return the longest run of minutes with nobody asleep.
    static int longestAwake(int T, int[][] sleeps) {
        ArrayList<int[]> pieces = new ArrayList<>();
        for (int[] s : sleeps) {
            if (s[0] < s[1]) {
                pieces.add(new int[] {s[0], s[1]});
            } else {
                pieces.add(new int[] {s[0], T});
                if (s[1] > 0) pieces.add(new int[] {0, s[1]});
            }
        }
        pieces.sort((x, y) -> Integer.compare(x[0], y[0]));
        int best = 0, reach = pieces.get(0)[1];
        for (int i = 1; i < pieces.size(); i++) {
            best = Math.max(best, pieces.get(i)[0] - reach);  // viz: gap
            reach = Math.max(reach, pieces.get(i)[1]);  // viz: reach
        }
        return Math.max(best, pieces.get(0)[0] + (T - reach));  // viz: around
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), T = in.nextInt();
        int[][] sleeps = new int[n][2];
        for (int[] s : sleeps) {
            s[0] = in.nextInt();
            s[1] = in.nextInt();
        }
        System.out.println(longestAwake(T, sleeps));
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
