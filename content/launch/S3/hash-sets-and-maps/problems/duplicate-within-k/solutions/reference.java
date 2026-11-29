import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = nextInt(in), k = nextInt(in);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = nextInt(in);
        // last.get(v) = the index of the most recent scan of pass v, before the current one.
        HashMap<Integer, Integer> last = new HashMap<>(2 * n + 16);
        for (int j = 0; j < n; j++) {
            Integer prev = last.get(a[j]);   // null when the pass was never seen
            if (prev != null && j - prev <= k) {
                System.out.print("YES\n" + (prev + 1) + " " + (j + 1) + "\n");   // viz: found
                return;
            }
            last.put(a[j], j);   // viz: store
        }
        System.out.print("NO\n");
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
