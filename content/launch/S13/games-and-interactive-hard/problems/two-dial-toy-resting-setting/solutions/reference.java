import java.io.*;
import java.util.*;

public class Main {
    static int[][] rules;
    static int presses = 0;

    // one press of the button from the setting (x, y); returns the two new numbers
    static int[] ask(int x, int y) {
        if (presses == 900) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        presses++;
        int left = 1, right = 1;
        for (int[] r : rules) {
            if (x >= r[0] && y >= r[1]) {
                left = Math.max(left, r[2]);
                right = Math.max(right, r[3]);
            }
        }
        return new int[] {left, right};
    }

    // Return {x, y}, a setting that ask leaves as it is. Call ask at most 900 times.
    static int[] findResting(int n) {
        int xLow = 1, xHigh = n, yLow = 1, yHigh = n;
        while (true) {
            int y = (yLow + yHigh) / 2;
            int low = xLow, high = xHigh, x;
            int[] now;
            while (true) {
                x = (low + high) / 2;
                now = ask(x, y);  // viz: press
                if (now[0] == x) break;
                if (now[0] > x) low = x + 1;
                else high = x - 1;
            }
            if (now[1] == y) return new int[] {x, y};
            if (now[1] > y) {
                xLow = x;
                yLow = y + 1;
            } else {
                xHigh = x;
                yHigh = y - 1;
            }
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        rules = new int[k][4];
        for (int[] r : rules)
            for (int i = 0; i < 4; i++) r[i] = in.nextInt();
        int[] answer = findResting(n);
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
