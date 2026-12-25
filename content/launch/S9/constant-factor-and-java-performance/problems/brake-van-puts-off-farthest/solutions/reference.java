import java.io.*;
import java.util.*;

public class Main {
    static long[] heap = new long[60001];
    static int size = 0;

    static void push(long v) {
        int i = ++size;
        while (i > 1 && heap[i >> 1] < v) {
            heap[i] = heap[i >> 1];
            i >>= 1;
        }
        heap[i] = v;
    }

    static long pop() {
        long top = heap[1], v = heap[size--];
        int i = 1;
        while (2 * i <= size) {
            int c = 2 * i;
            if (c < size && heap[c + 1] > heap[c]) c++;
            if (heap[c] <= v) break;
            heap[i] = heap[c];
            i = c;
        }
        heap[i] = v;
        return top;
    }

    // weight[i] and dest[i] belong to the parcel of station i, i = 1..n. Return {arrived, total weight}.
    static long[] brakeVanLoad(int n, long cap, int[] weight, int[] dest) {
        long[] far = new long[120001];
        long load = 0, total = 0, arrived = 0;
        for (int i = 1; i <= n; i++) {
            load -= far[i];
            push(((long) dest[i] << 17) | i);  // viz: board
            far[dest[i]] += weight[i];
            load += weight[i];
            arrived++;
            total += weight[i];
            while (load > cap) {
                int j = (int) (pop() & 131071);  // viz: off
                load -= weight[j];
                far[dest[j]] -= weight[j];
                arrived--;
                total -= weight[j];
            }
        }
        return new long[] {arrived, total};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long cap = in.nextLong();
        int[] weight = new int[n + 1], dest = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            weight[i] = in.nextInt();
            dest[i] = in.nextInt();
        }
        long[] answer = brakeVanLoad(n, cap, weight, dest);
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
