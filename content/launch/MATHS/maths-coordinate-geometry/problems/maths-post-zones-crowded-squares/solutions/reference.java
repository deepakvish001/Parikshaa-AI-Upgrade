import java.io.*;
import java.util.*;

public class Main {
    // zones[i] is {x1, y1, x2, y2}. Return {crowded area, largest depth}.
    static int[] crowdedArea(int n, int k, int[][] zones) {
        int[][] diff = new int[1001][1001];
        for (int i = 0; i < n; i++) {
            int x1 = zones[i][0], y1 = zones[i][1], x2 = zones[i][2], y2 = zones[i][3];
            diff[y1][x1]++;  // viz: mark
            diff[y1][x2]--;
            diff[y2][x1]--;
            diff[y2][x2]++;
        }
        int area = 0, deepest = 0;
        for (int y = 0; y < 1001; y++)
            for (int x = 1; x < 1001; x++) diff[y][x] += diff[y][x - 1];
        for (int y = 0; y < 1001; y++) {
            for (int x = 0; x < 1001; x++) {
                if (y > 0) diff[y][x] += diff[y - 1][x];
                if (diff[y][x] >= k) area++;
                if (diff[y][x] > deepest) deepest = diff[y][x];
            }
        }
        return new int[] {area, deepest};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[][] zones = new int[n][4];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < 4; j++) zones[i][j] = in.nextInt();
        int[] answer = crowdedArea(n, k, zones);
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
