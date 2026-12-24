import java.io.*;
import java.util.*;

public class Main {
    // height[0] is field 1. Return the field number, or 0.
    static int firstHighField(int[] height) {
        for (int field = 2; field <= height.length; field++) {
            int feeder = field / 2;
            if (height[field - 1] > height[feeder - 1])  // viz: check
                return field;
        }
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int[] height = new int[in.nextInt()];
        for (int i = 0; i < height.length; i++) height[i] = in.nextInt();
        System.out.println(firstHighField(height));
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
