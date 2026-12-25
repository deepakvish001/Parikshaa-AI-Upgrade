import java.io.*;
import java.util.*;

public class Main {
    // shifts[i] = {start, end} of doctor i + 1. Return {length, doctor}.
    static int[] worstLeave(int day, int[][] shifts) {
        int n = shifts.length;
        int[][] events = new int[2 * n][];
        for (int i = 0; i < n; i++) {
            events[2 * i] = new int[] {shifts[i][0], 1, i + 1};
            events[2 * i + 1] = new int[] {shifts[i][1], -1, i + 1};
        }
        Arrays.sort(events, (a, b) -> Integer.compare(a[0], b[0]));
        int[] best = new int[n + 1];
        int count = 0, mix = 0, owner = 0, run = 0, zeros = 0, free = 0;
        int at = 0, k = 0;
        while (at < day) {
            while (k < events.length && events[k][0] == at) {
                count += events[k][1];
                mix ^= events[k][2];
                k++;
            }
            int nxt = k < events.length ? events[k][0] : day;
            int length = nxt - at;
            if (count == 0) {
                zeros += length;
                run += length;
                free = Math.max(free, zeros);
            } else if (count == 1) {
                if (owner != 0 && owner != mix) run = zeros;
                owner = mix;
                run += length;
                zeros = 0;
            } else {
                owner = run = zeros = 0;
            }
            best[owner] = Math.max(best[owner], run);
            at = nxt;  // viz: piece
        }
        int answer = -1, doctor = 0;
        for (int i = 1; i <= n; i++) {
            if (Math.max(free, best[i]) > answer) {
                answer = Math.max(free, best[i]);
                doctor = i;
            }
        }
        return new int[] {answer, doctor};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int day = in.nextInt(), n = in.nextInt();
        int[][] shifts = new int[n][2];
        for (int i = 0; i < n; i++) {
            shifts[i][0] = in.nextInt();
            shifts[i][1] = in.nextInt();
        }
        int[] answer = worstLeave(day, shifts);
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
