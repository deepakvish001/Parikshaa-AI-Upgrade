import java.io.*;
import java.util.*;

public class Main {
    // Wrong: compares every value with a[0] instead of with its left neighbour.
    // "Nothing is smaller than the first value" is not the same as sorted: 1 5 3 passes.
    static int firstDrop(long[] a, int i) {
        if (i + 1 >= a.length) return -1;
        if (a[0] > a[i + 1]) return i;
        return firstDrop(a, i + 1);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            int n = Integer.parseInt(br.readLine().trim());
            StringTokenizer st = new StringTokenizer(br.readLine());
            long[] a = new long[n];
            for (int i = 0; i < n; i++) a[i] = Long.parseLong(st.nextToken());
            int d = firstDrop(a, 0);
            out.append(d == -1 ? "SORTED" : String.valueOf(d)).append('\n');
        }
        System.out.print(out);
    }
}
