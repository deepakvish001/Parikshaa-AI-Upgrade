import java.io.*;
import java.util.*;

public class Main {
    // ground is the list of rows. Return {dancers, last minute}.
    static int[] danceFloor(String[] ground) {
        int r = ground.length, c = ground[0].length(), w = c + 2;
        int size = w * (r + 2);
        int[] need = new int[size], minute = new int[size], seen = new int[size], order = new int[size];
        int tail = 0;
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) {
                char x = ground[i].charAt(j);
                int u = (i + 1) * w + j + 1;
                if (x == 'D') order[tail++] = u;
                else if (x != '.') need[u] = x - '0';
            }
        for (int head = 0; head < tail; head++) {
            int u = order[head];
            for (int v : new int[] {u - w, u - 1, u + 1, u + w}) {
                if (need[v] > 0) {
                    seen[v]++;  // viz: tell
                    if (seen[v] == need[v]) {
                        minute[v] = minute[u] + 1;
                        order[tail++] = v;
                    }
                }
            }
        }
        return new int[] {tail, tail == 0 ? 0 : minute[order[tail - 1]]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        in.nextInt();
        String[] ground = new String[r];
        for (int i = 0; i < r; i++) ground[i] = in.next();
        int[] answer = danceFloor(ground);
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
