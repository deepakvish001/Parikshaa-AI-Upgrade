import java.io.*;
import java.util.*;

public class Main {
    static int[] nextDuty(int[] starts, int[] ends) {
        int n = starts.length;
        int[][] order = new int[n][];
        for (int i = 0; i < n; i++) order[i] = new int[] {starts[i], i + 1};
        Arrays.sort(order, (a, b) -> Integer.compare(a[0], b[0]));
        int[] answer = new int[n];
        for (int i = 0; i < n; i++) {
            int low = 0, high = n;
            while (low < high) {
                int mid = (low + high) / 2;
                if (order[mid][0] < ends[i]) low = mid + 1;
                else high = mid;
            }
            answer[i] = low < n ? order[low][1] : -1;  // viz: found
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] starts = new int[n];
        int[] ends = new int[n];
        for (int i = 0; i < n; i++) {
            starts[i] = in.nextInt();
            ends[i] = in.nextInt();
        }
        int[] answer = nextDuty(starts, ends);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(i > 0 ? " " : "").append(answer[i]);
        System.out.println(out);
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
