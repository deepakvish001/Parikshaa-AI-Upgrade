import java.io.*;
import java.util.*;

// Mistake: keeps the counts, the additions and the rates in int. d * times alone can be
// 10^5 * 10^5 = 10^10, which wraps around.
public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = readInt(in), m = readInt(in), k = readInt(in);
        int[] a = new int[n + 1];
        for (int i = 1; i <= n; i++) a[i] = readInt(in);
        int[] ol = new int[m + 1], orr = new int[m + 1], od = new int[m + 1];
        for (int j = 1; j <= m; j++) {
            ol[j] = readInt(in);
            orr[j] = readInt(in);
            od[j] = readInt(in);
        }
        int[] use = new int[m + 2];
        for (int b = 0; b < k; b++) {
            int x = readInt(in), y = readInt(in);
            use[x]++;
            use[y + 1]--;
        }
        int[] add = new int[n + 2];
        int times = 0;
        for (int j = 1; j <= m; j++) {
            times += use[j];
            add[ol[j]] += od[j] * times;
            add[orr[j] + 1] -= od[j] * times;
        }
        StringBuilder out = new StringBuilder();
        int run = 0;
        for (int i = 1; i <= n; i++) {
            run += add[i];
            out.append(a[i] + run).append(i == n ? '\n' : ' ');
        }
        System.out.print(out);
    }

    static int readInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0' || c > '9') c = in.read();
        int x = 0;
        while (c >= '0' && c <= '9') {
            x = x * 10 + (c - '0');
            c = in.read();
        }
        return x;
    }
}
