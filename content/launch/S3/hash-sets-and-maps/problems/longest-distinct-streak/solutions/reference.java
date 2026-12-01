import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = nextInt(in);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = nextInt(in);
        HashMap<Integer, Integer> last = new HashMap<>(2 * n);   // song -> the last position where it was played
        int left = 0, best = 0, start = 0;
        for (int right = 0; right < n; right++) {
            int x = a[right];
            int p = last.getOrDefault(x, -1);   // -1: never played before
            if (p >= left) {
                left = p + 1;   // viz: jump
            }
            last.put(x, right);   // viz: save
            if (right - left + 1 > best) {
                best = right - left + 1;
                start = left;   // viz: best
            }
        }
        System.out.println(best + " " + (start + 1));
    }

    private static int nextInt(DataInputStream in) throws IOException {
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
