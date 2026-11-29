import java.io.*;

public class Main {
    // Bug: starts the multiples at 2i, so house i never adds its own a[i].
    // Every number divides itself, so every b[j] misses a[j].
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
        for (int i = 1; i <= n; i++)
            for (int j = 2 * i; j <= n; j += i) b[j] += a[i];
        StringBuilder line = new StringBuilder();
        for (int j = 1; j <= n; j++) {
            if (j > 1) line.append(' ');
            line.append(b[j]);
        }
        System.out.println(line);
    }
}
