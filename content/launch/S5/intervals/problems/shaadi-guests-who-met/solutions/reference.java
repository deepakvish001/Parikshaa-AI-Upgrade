import java.io.*;
import java.util.*;

public class Main {
    // How many values in the sorted array arr are <= x.
    static int countAtMost(int[] arr, int x) {
        int lo = 0, hi = arr.length;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (arr[mid] <= x) lo = mid + 1; else hi = mid;
        }
        return lo;
    }

    // How many values in the sorted array arr are < x.
    static int countBelow(int[] arr, int x) {
        int lo = 0, hi = arr.length;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (arr[mid] < x) lo = mid + 1; else hi = mid;
        }
        return lo;
    }

    // Guest j does NOT meet guest i only if b_j <= a_i or a_j >= b_i (touching is not meeting).
    // met[i] = (n - 1) - (ends <= a_i) - (starts >= b_i). Returns {pairs, best guest, best count}.
    static long[] meetings(int[] sa, int[] sb) {
        int n = sa.length;
        int[] starts = sa.clone(), ends = sb.clone();
        Arrays.sort(starts);
        Arrays.sort(ends);
        long total = 0;  // pairs can pass 2^31
        int bestGuest = 0, best = -1;
        for (int i = 0; i < n; i++) {
            int a = sa[i], b = sb[i];
            int gone = countAtMost(ends, a);
            int later = n - countBelow(starts, b);
            int met = n - 1 - gone - later;  // viz: guest
            total += met;
            if (met > best) {
                best = met; bestGuest = i + 1;  // viz: best
            }
        }
        return new long[] {total / 2, bestGuest, best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n], b = new int[n];
        for (int k = 0; k < n; k++) {
            a[k] = in.nextInt();
            b[k] = in.nextInt();
        }
        long[] r = meetings(a, b);
        System.out.print(r[0] + "\n" + r[1] + " " + r[2] + "\n");
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
