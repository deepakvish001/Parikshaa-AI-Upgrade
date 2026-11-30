import java.io.*;
import java.util.*;

public class Main {
    static int[] a;

    // First index with a[i] >= v (like C++ lower_bound).
    static int lowerBound(int v) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (a[mid] < v) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // First index with a[i] > v (like C++ upper_bound).
    static int upperBound(int v) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (a[mid] <= v) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = nextInt(in), q = nextInt(in);
        a = new int[n];
        for (int i = 0; i < n; i++) a[i] = nextInt(in);
        Arrays.sort(a);                                                        // viz: sort
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            int x = nextInt(in), y = nextInt(in);
            // Java has no equal_range; Arrays.binarySearch finds 1 copy, not the whole block.
            int cx = upperBound(x) - lowerBound(x), cy = upperBound(y) - lowerBound(y);
            out.append(cx + cy).append(cx > cy ? " YES\n" : " NO\n");          // viz: ask
        }
        System.out.print(out);
    }

    private static int nextInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c != '-' && (c < '0' || c > '9')) c = in.read();
        boolean neg = c == '-';
        if (neg) c = in.read();
        int r = 0;
        while (c >= '0' && c <= '9') {
            r = r * 10 + (c - '0');
            c = in.read();
        }
        return neg ? -r : r;
    }
}
