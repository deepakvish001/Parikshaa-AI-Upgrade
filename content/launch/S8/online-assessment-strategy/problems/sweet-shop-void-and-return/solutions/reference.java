import java.io.*;
import java.util.*;

public class Main {
    // key[i] is 'S', 'V' or 'B'; price[i] matters only for 'S'. Return the total after each key.
    static int[] billTotals(char[] key, int[] price) {
        int[] bill = new int[key.length], gone = new int[key.length], shown = new int[key.length];
        int onBill = 0, voided = 0, total = 0;
        for (int i = 0; i < key.length; i++) {
            if (key[i] == 'S') {
                bill[onBill++] = price[i];
                voided = 0;
                total += price[i];
            } else if (key[i] == 'V' && onBill > 0) {
                gone[voided++] = bill[--onBill];
                total -= gone[voided - 1];
            } else if (key[i] == 'B' && voided > 0) {
                bill[onBill++] = gone[--voided];
                total += bill[onBill - 1];
            }
            shown[i] = total;  // viz: key
        }
        return shown;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        char[] key = new char[q];
        int[] price = new int[q];
        for (int i = 0; i < q; i++) {
            key[i] = in.next().charAt(0);
            if (key[i] == 'S') price[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int v : billTotals(key, price)) out.append(v).append('\n');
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
