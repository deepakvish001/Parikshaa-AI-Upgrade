import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] marks = new int[n];
        for (int i = 0; i < n; i++) marks[i] = in.nextInt();
        // left[i]: toffees child i needs because of the children on its left
        int[] left = new int[n], right = new int[n];
        Arrays.fill(left, 1);
        Arrays.fill(right, 1);
        for (int i = 1; i < n; i++) {
            left[i] = (marks[i] > marks[i - 1]) ? left[i - 1] + 1 : 1;   // viz: left
        }
        // right[i]: toffees child i needs because of the children on its right
        for (int i = n - 2; i >= 0; i--) {
            right[i] = (marks[i] > marks[i + 1]) ? right[i + 1] + 1 : 1;   // viz: right
        }
        // each child gets the larger of the 2 needs; the total can pass 2^31 - 1
        long total = 0;
        for (int i = 0; i < n; i++) total += Math.max(left[i], right[i]);
        System.out.println(total);
    }
}

// Reads numbers fast. You only call in.nextInt().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
