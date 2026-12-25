import java.io.*;
import java.util.*;

public class Main {
    // h holds the heights from left to right. Return the pole numbers (from 1), 0 for none.
    static int[] wirePoles(int[] h, int d) {
        int n = h.length;
        int[] answer = new int[n];
        int[] stack = new int[n];
        int size = 0;
        for (int i = 0; i < n; i++) {
            int need = h[i] + d;
            int low = 0, high = size;
            while (low < high) {
                int mid = (low + high) / 2;
                if (h[stack[mid]] >= need) low = mid + 1;
                else high = mid;
            }
            if (low > 0) answer[i] = stack[low - 1] + 1;
            while (size > 0 && h[stack[size - 1]] <= h[i]) size--;
            stack[size++] = i;  // viz: push
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int d = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        int[] answer = wirePoles(h, d);
        StringBuilder out = new StringBuilder();
        for (int x : answer) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
