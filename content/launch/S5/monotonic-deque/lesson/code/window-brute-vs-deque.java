import java.util.*;

public class Main {
    // The maximum of every window of k elements, two ways:
    // try every window again, or keep a monotonic deque of indices.

    static long seed = 42;
    static int nextRand(int m) {  // a small random generator, the same in C++ and Java
        seed = (seed * 1103515245L + 12345) % 2147483648L;
        return (int) (seed % m);
    }

    static long steps = 0, moves = 0;

    static int[] bruteMax(int[] a, int k) {
        int[] res = new int[a.length - k + 1];
        for (int s = 0; s + k <= a.length; s++) {
            int best = a[s];
            for (int j = s; j < s + k; j++) {
                best = Math.max(best, a[j]);
                steps++;
            }
            res[s] = best;
        }
        return res;
    }

    static int[] dequeMax(int[] a, int k) {
        ArrayDeque<Integer> dq = new ArrayDeque<>();  // indices; their values fall from front to back
        int[] res = new int[a.length - k + 1];
        for (int i = 0; i < a.length; i++) {
            while (!dq.isEmpty() && a[dq.peekLast()] <= a[i]) {  // they can never be a maximum again
                dq.pollLast();
                moves++;
            }
            dq.offerLast(i);
            moves++;
            if (dq.peekFirst() <= i - k) {  // the front index has left the window
                dq.pollFirst();
                moves++;
            }
            if (i >= k - 1) res[i - k + 1] = a[dq.peekFirst()];
        }
        return res;
    }

    static String show(int[] v) {
        StringBuilder sb = new StringBuilder();
        for (int x : v) sb.append(sb.length() == 0 ? "" : " ").append(x);
        return sb.toString();
    }

    public static void main(String[] args) {
        int[] a = {4, 2, 12, 3, 8, 5, 1, 7};
        StringBuilder out = new StringBuilder();
        out.append("a = ").append(show(a)).append(", k = 3\n");
        out.append("brute: ").append(show(bruteMax(a, 3))).append("\n");
        out.append("deque: ").append(show(dequeMax(a, 3))).append("\n");

        int same = 0;
        for (int t = 0; t < 300; t++) {
            int n = 1 + nextRand(40), k = 1 + nextRand(n);
            int[] b = new int[n];
            for (int i = 0; i < n; i++) b[i] = nextRand(6);  // small values, so many ties
            if (Arrays.equals(bruteMax(b, k), dequeMax(b, k))) same++;
        }
        out.append("300 random arrays: ").append(same).append(" give the same answers\n");

        int n = 100000, k = 1000;
        int[] big = new int[n];
        for (int i = 0; i < n; i++) big[i] = nextRand(1000000);
        steps = 0;
        moves = 0;
        int[] r1 = bruteMax(big, k), r2 = dequeMax(big, k);
        out.append("n = ").append(n).append(", k = ").append(k).append(": ").append(r1.length)
           .append(" windows, same = ").append(Arrays.equals(r1, r2) ? "yes" : "no").append("\n");
        out.append("brute steps = ").append(steps).append("\n");
        out.append("deque moves = ").append(moves).append(" (at most 2n = ").append(2 * n).append(")\n");
        System.out.print(out);
    }
}
