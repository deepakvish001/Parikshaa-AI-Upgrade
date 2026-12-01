import java.util.*;

public class Main {
    // The same window maximum with the library deque and with a plain array deque.
    // Each index enters once, so an array of n slots with head and tail is enough.

    static long seed = 99;
    static int nextRand(int m) {
        seed = (seed * 1103515245L + 12345) % 2147483648L;
        return (int) (seed % m);
    }

    static long withLibrary(int[] a, int k) {
        ArrayDeque<Integer> dq = new ArrayDeque<>();  // peekFirst/peekLast, pollFirst/pollLast
        long sum = 0;
        for (int i = 0; i < a.length; i++) {
            while (!dq.isEmpty() && a[dq.peekLast()] <= a[i]) dq.pollLast();
            dq.offerLast(i);
            if (dq.peekFirst() <= i - k) dq.pollFirst();
            if (i >= k - 1) sum += a[dq.peekFirst()];
        }
        return sum;
    }

    static long withArray(int[] a, int k) {
        int n = a.length;
        int[] dq = new int[n];
        int head = 0, tail = 0;  // the deque is dq[head .. tail-1]
        long sum = 0;
        for (int i = 0; i < n; i++) {
            while (tail > head && a[dq[tail - 1]] <= a[i]) tail--;  // pop back
            dq[tail++] = i;                                         // push back
            if (dq[head] <= i - k) head++;                          // pop front
            if (i >= k - 1) sum += a[dq[head]];
        }
        return sum;
    }

    public static void main(String[] args) {
        int n = 1000000, k = 1000;
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = nextRand(1000000000);
        StringBuilder out = new StringBuilder();
        out.append("n = ").append(n).append(", k = ").append(k).append("\n");
        out.append("library deque: sum of window maxima = ").append(withLibrary(a, k)).append("\n");
        out.append("array deque:   sum of window maxima = ").append(withArray(a, k)).append("\n");
        System.out.print(out);
    }
}
