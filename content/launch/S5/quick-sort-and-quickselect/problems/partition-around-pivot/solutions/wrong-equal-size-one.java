import java.io.*;
import java.util.*;

public class Main {
    // Wrong: thinks of x as "the pivot card", one card, so it prints 1 as the size of the
    // equal group and n - less - 1 as the size of the greater group. That is right only when
    // x appears exactly once; x can be missing (size 0) or appear many times.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), x = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        StringBuilder out = new StringBuilder();
        int less = 0, k = 0;
        for (int v : a) if (v < x) { out.append(k++ > 0 ? " " : "").append(v); less++; }
        for (int v : a) if (v == x) out.append(k++ > 0 ? " " : "").append(v);
        for (int v : a) if (v > x) out.append(k++ > 0 ? " " : "").append(v);
        out.append('\n').append(less).append(" 1 ").append(n - less - 1).append('\n');
        System.out.print(out);
    }
}
