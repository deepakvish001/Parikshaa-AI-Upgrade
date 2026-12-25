import java.io.*;
import java.math.*;
import java.util.*;

public class Main {
    static String bill(String price, String qty, int people) {
        BigDecimal total = BigDecimal.valueOf(Double.parseDouble(price) * Double.parseDouble(qty)).setScale(2, RoundingMode.HALF_EVEN);
        BigDecimal p = BigDecimal.valueOf(people);
        BigDecimal share = total.divide(p, 2, RoundingMode.HALF_EVEN);
        BigDecimal left = total.subtract(share.multiply(p));
        return total.setScale(2).toPlainString() + " " + share.toPlainString() + " " + left.setScale(2).toPlainString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            String price = in.next();
            String qty = in.next();
            int people = in.nextInt();
            out.append(bill(price, qty, people)).append('\n');
        }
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
