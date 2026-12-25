import java.io.*;
import java.util.*;

public class Main {
    // Return the most whole litres whose weighted average fat is at least t.
    static long mostMilk(int t, int[] litres, int[] fat) {
        long[] byFat = new long[101];
        for (int i = 0; i < fat.length; i++) byFat[fat[i]] += litres[i];
        long spare = 0, total = 0;
        for (int f = 100; f >= 0; f--) {
            long change = byFat[f] * (f - t);
            if (spare + change >= 0) {
                spare += change;
                total += byFat[f];  // viz: whole
            } else {
                total += spare / (t - f);  // viz: part
                break;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int t = in.nextInt();
        int[] litres = new int[n];
        int[] fat = new int[n];
        for (int i = 0; i < n; i++) {
            litres[i] = in.nextInt();
            fat[i] = in.nextInt();
        }
        System.out.println(mostMilk(t, litres, fat));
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
