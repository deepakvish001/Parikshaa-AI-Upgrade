import java.io.*;

public class Main {
    // Products reach 10^18 in size, so values and products are long.
    // hi1 >= hi2 are the two largest values so far, lo1 <= lo2 the two smallest.
    static long bestProduct(long[] a) {
        long hi1 = Math.max(a[0], a[1]), hi2 = Math.min(a[0], a[1]);
        long lo1 = hi2, lo2 = hi1;                                      // viz: init
        for (int k = 2; k < a.length; k++) {
            long x = a[k];
            if (x > hi1) {
                hi2 = hi1; hi1 = x;                                     // viz: top
            } else if (x > hi2) {
                hi2 = x;                                                // viz: top2
            }
            if (x < lo1) {
                lo2 = lo1; lo1 = x;                                     // viz: low
            } else if (x < lo2) {
                lo2 = x;                                                // viz: low2
            }
        }
        return Math.max(hi1 * hi2, lo1 * lo2);                          // viz: answer
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        long[] a = new long[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a[i] = (long) in.nval;
        }
        System.out.print(bestProduct(a) + "\n");
    }
}
