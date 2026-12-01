import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        Integer[] v = new Integer[n];
        for (int i = 0; i < n; i++) {
            v[i] = Integer.parseInt(st.nextToken());   // viz: read
        }
        // Math.abs on an int fails for -2147483648 (it stays negative), so the size is taken as a long.
        // Long.compare and Integer.compare never subtract; each level falls through only on 0.
        Arrays.sort(v, (a, b) -> {
            long sa = Math.abs((long) a), sb = Math.abs((long) b);
            if (sa != sb) return Long.compare(sa, sb);
            return Integer.compare(a, b);
        });   // viz: sort
        StringBuilder out = new StringBuilder();
        for (int x : v) {
            out.append(x).append(' ');   // viz: emit
        }
        out.setCharAt(out.length() - 1, '\n');
        System.out.print(out);
    }
}
