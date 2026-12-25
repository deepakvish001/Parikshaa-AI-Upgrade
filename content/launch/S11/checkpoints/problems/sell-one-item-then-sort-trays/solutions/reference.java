import java.io.*;
import java.util.*;

public class Main {
    // price has n prices. Return {trays, position of the sold item}.
    static int[] bestSale(int n, int[] price) {
        final int big = 2000000000;
        int[] low = new int[n + 1], second = new int[n + 1], where = new int[n + 1];
        low[n] = big;
        second[n] = big;
        for (int i = n - 1; i >= 0; i--) {
            int value = price[i];
            low[i] = low[i + 1];
            second[i] = second[i + 1];
            where[i] = where[i + 1];
            if (value < low[i]) {
                second[i] = low[i];
                low[i] = value;
                where[i] = i;
            } else if (value < second[i]) {
                second[i] = value;
            }
        }
        int[] add = new int[n + 1];
        int top = 0, nextTop = 0, topAt = -1;
        for (int cut = 1; cut < n; cut++) {
            int value = price[cut - 1];
            if (value > top) {
                nextTop = top;
                top = value;
                topAt = cut - 1;
            } else if (value > nextTop) {
                nextTop = value;
            }
            boolean whole = top <= low[cut];  // viz: cut
            // sold item on the left of the cut: positions 0 .. cut - 2
            if (whole) {
                add[0]++;
                add[cut - 1]--;
            } else if (nextTop <= low[cut] && topAt < cut - 1 && top > nextTop) {
                add[topAt]++;
                add[topAt + 1]--;
            }
            // sold item on the right of the cut: positions cut .. n - 1
            if (cut < n - 1) {
                if (whole) {
                    add[cut]++;
                    add[n]--;
                } else if (top <= second[cut] && second[cut] > low[cut]) {
                    add[where[cut]]++;
                    add[where[cut] + 1]--;
                }
            }
        }
        int best = -1, sold = 0, running = 0;
        for (int i = 0; i < n; i++) {
            running += add[i];
            if (running > best) {
                best = running;
                sold = i + 1;
            }
        }
        return new int[] {best + 1, sold};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] price = new int[n];
        for (int i = 0; i < n; i++) price[i] = in.nextInt();
        int[] answer = bestSale(n, price);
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
