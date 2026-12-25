import java.io.*;
import java.util.*;

public class Main {
    static final int S = 224;

    static int upto(int i, int[] before, byte[] gap) {
        int j = i / S, total = before[j];
        for (int y = j * S; y <= i; y++) total += gap[y];
        return total;
    }

    // Event i is (type[i], a[i], b[i]); b[i] is 0 for types 1 and 2. Return the answers of type 3.
    static List<Integer> closestGaps(int m, int[] years, int[] type, int[] a, int[] b) {
        int[] have = new int[m + 1], block = new int[m / S + 1], before = new int[m / S + 2];
        List<Integer> out = new ArrayList<>();
        byte[] gap = new byte[m + 1];
        Arrays.fill(gap, (byte) 1);
        gap[0] = 0;
        for (int y : years) {
            have[y]++;
            gap[y] = 0;
        }
        for (int y = 1; y <= m; y++) block[y / S] += gap[y];
        for (int e = 0; e < type.length; e++) {
            int t = type[e], x = a[e], k = b[e];
            if (t == 1) {
                if (have[x] == 0) {
                    gap[x] = 0;
                    block[x / S]--;
                }
                have[x]++;  // viz: add
            } else if (t == 2) {
                have[x]--;  // viz: take
                if (have[x] == 0) {
                    gap[x] = 1;
                    block[x / S]++;
                }
            } else {
                for (int j = 0; j < block.length; j++) before[j + 1] = before[j] + block[j];
                int found = -1;
                if (before[block.length] >= k) {
                    int low = 0, high = m;
                    while (low < high) {
                        int mid = (low + high) / 2;
                        if (upto(Math.min(m, x + mid), before, gap) - upto(Math.max(0, x - mid - 1), before, gap) >= k) high = mid;
                        else low = mid + 1;
                    }
                    int d = low;
                    int inside = d > 0 ? upto(Math.min(m, x + d - 1), before, gap) - upto(Math.max(0, x - d), before, gap) : 0;
                    if (x - d >= 1 && gap[x - d] == 1 && k == inside + 1) found = x - d;
                    else found = x + d;
                }
                out.add(found);  // viz: ask
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), n = in.nextInt(), q = in.nextInt();
        int[] years = new int[n];
        for (int i = 0; i < n; i++) years[i] = in.nextInt();
        int[] type = new int[q], a = new int[q], b = new int[q];
        for (int i = 0; i < q; i++) {
            type[i] = in.nextInt();
            a[i] = in.nextInt();
            if (type[i] == 3) b[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int v : closestGaps(m, years, type, a, b)) sb.append(v).append('\n');
        System.out.print(sb);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
