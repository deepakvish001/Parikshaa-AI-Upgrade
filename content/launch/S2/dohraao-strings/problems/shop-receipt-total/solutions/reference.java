import java.io.*;
import java.util.*;

public class Main {
    // Read the price as text: the digits before the dot are rupees, the two after it are paise.
    static long priceToPaise(String price) {
        int dot = price.indexOf('.');
        long rupees = 0;
        for (int i = 0; i < dot; i++) rupees = rupees * 10 + (price.charAt(i) - '0');
        long paise = (price.charAt(dot + 1) - '0') * 10 + (price.charAt(dot + 2) - '0');
        return rupees * 100 + paise;
    }

    // Paise part always with two digits: 5505 paise is 55.05, not 55.5.
    static String asRupees(long total) {
        long p = total % 100;
        return (total / 100) + "." + (p < 10 ? "0" : "") + p;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long total = 0;
        for (int i = 0; i < n; i++) {
            String item = in.next();
            long qty = in.nextLong();
            String price = in.next();
            long pricePaise = priceToPaise(price);  // viz: parse
            total += qty * pricePaise;              // viz: add
        }
        System.out.println(total + "\n" + asRupees(total));
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
