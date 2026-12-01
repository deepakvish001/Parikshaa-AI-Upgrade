import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the subtree sizes are kept in an int array. treeSize[44] = 2269806339 is
    // already past 2147483647, so from there the sizes wrap around to wrong (even negative)
    // values, and for n >= 45 the walk takes the wrong child.
    static int[] treeSize = new int[86];

    static int kthCall(int n, long k) {
        while (n >= 2 && k > 1) {
            int left = treeSize[n - 1];
            if (k - 1 <= left) {
                k = k - 1;
                n = n - 1;
            } else {
                k = k - 1 - left;
                n = n - 2;
            }
        }
        return n;
    }

    public static void main(String[] args) throws IOException {
        treeSize[0] = 1;
        treeSize[1] = 1;
        for (int m = 2; m <= 85; m++) treeSize[m] = 1 + treeSize[m - 1] + treeSize[m - 2];
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int n = Integer.parseInt(st.nextToken());
            long k = Long.parseLong(st.nextToken());
            out.append(kthCall(n, k)).append('\n');
        }
        System.out.print(out);
    }
}
