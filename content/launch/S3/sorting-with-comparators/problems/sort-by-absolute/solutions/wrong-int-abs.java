import java.io.*;
import java.util.*;

public class Main {
    // Bug: takes Math.abs of an int. Math.abs(-2147483648) is still -2147483648 (its size does not
    // fit in an int), so that value is treated as the smallest size and printed first.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        Integer[] v = new Integer[n];
        for (int i = 0; i < n; i++) v[i] = Integer.parseInt(st.nextToken());
        Arrays.sort(v, (a, b) -> {
            int sa = Math.abs(a), sb = Math.abs(b);
            if (sa != sb) return Integer.compare(sa, sb);
            return Integer.compare(a, b);
        });
        StringBuilder out = new StringBuilder();
        for (int x : v) out.append(x).append(' ');
        out.setCharAt(out.length() - 1, '\n');
        System.out.print(out);
    }
}
