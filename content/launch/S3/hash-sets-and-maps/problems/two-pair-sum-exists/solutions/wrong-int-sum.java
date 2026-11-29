import java.io.*;
import java.util.*;

public class Main {
    // Bug: each value fits in int, so the sum a[i] + a[j] is computed in int too. Sums near
    // +-4 * 10^9 wrap around 32 bits, so 2 pairs whose real sums differ by 2^32 look equal and a
    // false YES is printed.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        HashMap<Integer, Integer> first = new HashMap<>();
        for (int j = 0; j < n; j++)
            for (int i = 0; i < j; i++) {
                int s = a[i] + a[j];
                Integer got = first.get(s);
                if (got == null) {
                    first.put(s, i * n + j);
                    continue;
                }
                int k = got / n, l = got % n;
                if (k != i && k != j && l != i && l != j) {
                    System.out.println("YES\n" + (k + 1) + " " + (l + 1) + " " + (i + 1) + " " + (j + 1));
                    return;
                }
            }
        System.out.println("NO");
    }
}
