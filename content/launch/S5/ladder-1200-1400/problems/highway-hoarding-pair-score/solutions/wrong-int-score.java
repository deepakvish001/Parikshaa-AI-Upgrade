import java.io.*;
import java.util.*;

public class Main {
    // Wrong: adds the score in int. Two bright hoardings 10^9 each, far apart, give a score
    // near 3 * 10^9, which passes 2147483647 and wraps around.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int k = (int) in.nval;
        int[] x = new int[n], h = new int[n];
        for (int i = 0; i < n; i++) { in.nextToken(); x[i] = (int) in.nval; }
        for (int i = 0; i < n; i++) { in.nextToken(); h[i] = (int) in.nval; }
        int[] dq = new int[n];
        int head = 0, tail = 0;
        boolean found = false;
        int best = 0;
        for (int j = 0; j < n; j++) {
            while (head < tail && x[dq[head]] < x[j] - k) head++;
            if (head < tail) {
                int i = dq[head];
                int score = h[i] - x[i] + h[j] + x[j];
                if (!found || score > best) { found = true; best = score; }
            }
            while (head < tail && h[dq[tail - 1]] - x[dq[tail - 1]] <= h[j] - x[j]) tail--;
            dq[tail++] = j;
        }
        System.out.println(found ? String.valueOf(best) : "NO PAIR");
    }
}
