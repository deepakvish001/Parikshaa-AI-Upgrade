import java.io.*;
import java.util.*;

public class Main {
    // Return the number of runs whose XOR equals their largest number.
    static long countRuns(int n, int[] a) {
        int[] first = new int[n];
        int[] last = new int[n];
        int[] stack = new int[n];
        int[] prefix = new int[n + 1];
        Arrays.fill(last, n);
        int size = 0;
        for (int i = 0; i < n; i++) {
            while (size > 0 && a[stack[size - 1]] < a[i]) last[stack[--size]] = i;
            first[i] = size == 0 ? -1 : stack[size - 1];
            stack[size++] = i;
        }
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ a[i];
        long base = n + 1;
        long[] keys = new long[n + 1];
        for (int i = 0; i <= n; i++) keys[i] = prefix[i] * base + i;
        Arrays.sort(keys);
        long total = 0;
        for (int i = 0; i < n; i++) {
            int left = first[i], right = last[i];
            boolean shortLeft = i - left <= right - i;  // viz: pick
            if (shortLeft) {
                for (int start = left + 1; start <= i; start++) {
                    long value = prefix[start] ^ a[i];
                    total += below(keys, value * base + right + 1) - below(keys, value * base + i + 1);
                }
            } else {
                for (int end = i + 1; end <= right; end++) {
                    long value = prefix[end] ^ a[i];
                    total += below(keys, value * base + i + 1) - below(keys, value * base + left + 1);
                }
            }
        }
        return total;
    }
    static int below(long[] keys, long wanted) {
        int low = 0, high = keys.length;
        while (low < high) {
            int mid = (low + high) >>> 1;
            if (keys[mid] < wanted) low = mid + 1;
            else high = mid;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countRuns(n, a));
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
