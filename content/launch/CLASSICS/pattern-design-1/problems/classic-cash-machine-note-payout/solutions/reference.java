import java.io.*;
import java.util.*;

public class Main {
    static long[] values, stock;

    // The note values, from the smallest to the largest. The machine starts empty.
    static void setNotes(long[] noteValues) {
        values = noteValues.clone();
        stock = new long[noteValues.length];
    }

    // Add counts[i] notes of the i-th value.
    static void deposit(long[] counts) {
        for (int i = 0; i < counts.length; i++) {
            stock[i] += counts[i];  // viz: put
        }
    }

    // Return the notes given of each value, or null if the machine refuses.
    static long[] withdraw(long amount) {
        int m = values.length;
        long[] paid = new long[m];
        long rest = amount;
        for (int i = m - 1; i >= 0; i--) {
            paid[i] = Math.min(stock[i], rest / values[i]);
            rest -= paid[i] * values[i];
        }
        if (rest != 0) {
            return null;  // viz: refuse
        }
        for (int i = 0; i < m; i++) stock[i] -= paid[i];
        return paid;  // viz: pay
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), q = in.nextInt();
        long[] noteValues = new long[m];
        for (int i = 0; i < m; i++) noteValues[i] = in.nextLong();
        setNotes(noteValues);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            if (in.next().equals("in")) {
                long[] counts = new long[m];
                for (int i = 0; i < m; i++) counts[i] = in.nextLong();
                deposit(counts);
            } else {
                long[] paid = withdraw(in.nextLong());
                if (paid == null) {
                    out.append("-1\n");
                    continue;
                }
                for (int i = 0; i < m; i++) out.append(paid[i]).append(i + 1 < m ? ' ' : '\n');
            }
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
