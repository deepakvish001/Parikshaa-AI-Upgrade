import java.util.*;

public class Main {
    // A look ahead at S7. Stones 0 .. n-1 hold coins (some are fines, so negative).
    // You start on stone 0, must end on stone n-1, and each jump goes 1 to k stones forward.
    // best[i] = coins[i] + the largest best[j] for j in i-k .. i-1.
    // That "largest in the last k" is a window maximum, so a deque makes it O(n).

    static long seed = 7;
    static int nextRand(int m) {
        seed = (seed * 1103515245L + 12345) % 2147483648L;
        return (int) (seed % m);
    }

    static long steps = 0;

    static long slowBest(int[] c, int k) {
        int n = c.length;
        long[] best = new long[n];
        best[0] = c[0];
        for (int i = 1; i < n; i++) {
            long m = Long.MIN_VALUE;
            for (int j = Math.max(0, i - k); j < i; j++) {
                m = Math.max(m, best[j]);
                steps++;
            }
            best[i] = c[i] + m;
        }
        return best[n - 1];
    }

    static long fastBest(int[] c, int k) {
        int n = c.length;
        long[] best = new long[n];
        int[] dq = new int[n];  // an int[] deque of indices j: head is the front, tail is one past the back
        int head = 0, tail = 0;
        best[0] = c[0];
        dq[tail++] = 0;
        for (int i = 1; i < n; i++) {
            if (dq[head] < i - k) head++;  // too far back to jump from
            best[i] = c[i] + best[dq[head]];
            while (tail > head && best[dq[tail - 1]] <= best[i]) {
                tail--;
                steps++;
            }
            dq[tail++] = i;
            steps++;
        }
        return best[n - 1];
    }

    public static void main(String[] args) {
        StringBuilder out = new StringBuilder();
        int[] coins = {3, -8, -2, 5, -9, -9, 4, 2};
        out.append("coins = 3 -8 -2 5 -9 -9 4 2, k = 2: slow ").append(slowBest(coins, 2))
           .append(", fast ").append(fastBest(coins, 2)).append("\n");

        int n = 100000, k = 1000;
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = nextRand(201) - 100;  // -100 .. 100
        steps = 0;
        long a = slowBest(c, k);
        long s1 = steps;
        steps = 0;
        long b = fastBest(c, k);
        out.append("n = ").append(n).append(", k = ").append(k).append(": slow ").append(a).append(" in ")
           .append(s1).append(" steps, fast ").append(b).append(" in ").append(steps).append(" steps\n");
        System.out.print(out);
    }
}
