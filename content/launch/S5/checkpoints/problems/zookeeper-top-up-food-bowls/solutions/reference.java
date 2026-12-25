import java.io.*;
import java.util.*;

public class Main {
    // Return the grams recorded by the actions of type 2.
    static List<Integer> bowlLog(int[] kind, int[] a, int[] b) {
        int[] grams = new int[kind.length], extra = new int[kind.length];
        List<Integer> taken = new ArrayList<>();
        int size = 0;
        for (int i = 0; i < kind.length; i++) {
            if (kind[i] == 1) {  // viz: action
                grams[size] = a[i];
                extra[size] = 0;
                size++;
            } else if (kind[i] == 2) {
                if (size == 0) {
                    taken.add(-1);
                    continue;
                }
                size--;
                taken.add(grams[size] + extra[size]);
                if (size > 0) extra[size - 1] += extra[size];
            } else if (size > 0) {
                extra[size - 1] += b[i];
                if (a[i] < size) extra[size - 1 - a[i]] -= b[i];
            }
        }
        return taken;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] kind = new int[q], a = new int[q], b = new int[q];
        for (int i = 0; i < q; i++) {
            kind[i] = in.nextInt();
            if (kind[i] != 2) a[i] = in.nextInt();
            if (kind[i] == 3) b[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : bowlLog(kind, a, b)) out.append(x).append('\n');
        System.out.print(out);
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
