import java.io.*;
import java.util.*;

public class Main {
    static long priceToPaise(String price) {
        int dot = price.indexOf('.');
        long rupees = 0;
        for (int i = 0; i < dot; i++) rupees = rupees * 10 + (price.charAt(i) - '0');
        long paise = (price.charAt(dot + 1) - '0') * 10 + (price.charAt(dot + 2) - '0');
        return rupees * 100 + paise;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long total = 0;
        for (int i = 0; i < n; i++) {
            in.next();
            long qty = in.nextLong();
            total += qty * priceToPaise(in.next());
        }
        // Wrong: total % 100 is printed as a plain number, so 5505 paise prints 55.5 instead of 55.05.
        System.out.println(total + "\n" + (total / 100) + "." + (total % 100));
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
