import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = nextInt(in), k = nextInt(in);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = nextInt(in);
        HashMap<Integer, Integer> cnt = new HashMap<>(2 * k + 16);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            cnt.merge(a[i], 1, Integer::sum);
            if (i >= k) {
                int y = a[i - k];
                int c = cnt.get(y) - 1;
                if (c == 0) {
                    cnt.remove(y);   // viz: drop
                } else {
                    cnt.put(y, c);
                }
            }
            if (i >= k - 1) {
                out.append(cnt.size()).append(i == n - 1 ? '\n' : ' ');   // viz: answer
            }
        }
        System.out.print(out);
    }

    static int nextInt(DataInputStream in) throws IOException {
        int b = in.read();
        while (b < '0' || b > '9') b = in.read();
        int value = 0;
        while (b >= '0' && b <= '9') {
            value = value * 10 + (b - '0');
            b = in.read();
        }
        return value;
    }
}
