import java.io.*;

public class Main {
    // House i sends a[i] to every multiple j = i, 2i, 3i, ... <= n.
    // Total steps: n/1 + n/2 + ... + n/n, about n ln n = 1.2 * 10^6 for n = 10^5.
    // b[j] is at most 128 * 10^4 (no j <= 10^5 has more than 128 divisors): int is enough.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        in.nextToken();
        int n = (int) in.nval;
        int[] a = new int[n + 1];
        int[] b = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            in.nextToken();
            a[i] = (int) in.nval;
        }
        for (int i = 1; i <= n; i++) {
            for (int j = i; j <= n; j += i) {
                b[j] += a[i];               // viz: add
            }
        }
        StringBuilder line = new StringBuilder();   // viz: done
        for (int j = 1; j <= n; j++) {
            if (j > 1) line.append(' ');
            line.append(b[j]);
        }
        line.append('\n');
        System.out.print(line);
    }
}
