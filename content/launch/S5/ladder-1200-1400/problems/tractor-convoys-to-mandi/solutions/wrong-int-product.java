import java.io.*;
import java.util.*;

public class Main {
    // Wrong: compares the fractions with int products. A distance times a speed can reach 10^18,
    // far beyond 2147483647, so the products wrap around and the comparison is often wrong.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int D = (int) in.nval;
        int[][] t = new int[n][2];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            t[i][0] = (int) in.nval;
            in.nextToken();
            t[i][1] = (int) in.nval;
        }
        Arrays.sort(t, (a, b) -> Integer.compare(a[0], b[0]));
        int[] sd = new int[n], sv = new int[n], sz = new int[n];
        int top = 0;
        for (int[] x : t) {
            int d = D - x[0], v = x[1], size = 1;
            while (top > 0 && sd[top - 1] * v <= d * sv[top - 1]) {
                size += sz[top - 1];
                top--;
            }
            sd[top] = d;
            sv[top] = v;
            sz[top] = size;
            top++;
        }
        StringBuilder out = new StringBuilder();
        out.append(top).append('\n');
        for (int i = top - 1; i >= 0; i--) out.append(sz[i]).append(i > 0 ? " " : "\n");
        System.out.print(out);
    }
}
