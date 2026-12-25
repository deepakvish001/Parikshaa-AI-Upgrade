import java.io.*;
import java.util.*;

public class Main {
    static int left = 0;

    // the two best values {first, second} of a heap of {value, place}, ignoring places before left
    static int[] two(PriorityQueue<int[]> heap) {
        while (heap.peek()[1] < left) heap.poll();
        int[] first = heap.poll();
        while (heap.peek()[1] < left) heap.poll();
        int second = heap.peek()[0];
        heap.add(first);
        return new int[] {first[0], second};
    }

    // return the number of runs that are safe after striking at most one reading
    static long safeRuns(int n, int D, int[] temp) {
        PriorityQueue<int[]> high = new PriorityQueue<>((x, y) -> Integer.compare(y[0], x[0]));
        PriorityQueue<int[]> low = new PriorityQueue<>((x, y) -> Integer.compare(y[0], x[0]));
        long count = 0;
        for (int right = 0; right < n; right++) {
            high.add(new int[] {temp[right], right});
            low.add(new int[] {-temp[right], right});
            while (right - left + 1 > 2) {
                int[] big = two(high);
                int[] small = two(low);
                if (big[1] + small[0] <= D || big[0] + small[1] <= D) break;
                left++;  // viz: cut
            }
            count += right - left + 1;  // viz: add
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), D = in.nextInt();
        int[] temp = new int[n];
        for (int i = 0; i < n; i++) temp[i] = in.nextInt();
        System.out.println(safeRuns(n, D, temp));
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
