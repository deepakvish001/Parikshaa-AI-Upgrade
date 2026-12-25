import java.io.*;
import java.util.*;

public class Main {
    static final String[] ONES = {"", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
        "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"};
    static final String[] TENS = {"", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"};

    // Return the English words for 0 <= x <= 999999999999.
    static String numberInWords(long x) {
        if (x == 0) return "Zero";
        long[] values = {1000000000L, 1000000L, 1000L, 1L};
        String[] names = {"Billion", "Million", "Thousand", ""};
        StringBuilder words = new StringBuilder();
        for (int k = 0; k < 4; k++) {
            int group = (int) (x / values[k] % 1000);  // viz: group
            if (group == 0) continue;
            if (group >= 100) words.append(ONES[group / 100]).append(" Hundred ");
            int rest = group % 100;
            if (rest >= 20) {
                words.append(TENS[rest / 10]).append(' ');
                rest %= 10;
            }
            if (rest > 0) words.append(ONES[rest]).append(' ');
            if (k < 3) words.append(names[k]).append(' ');
        }
        return words.toString().trim();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder all = new StringBuilder();
        while (q-- > 0) all.append(numberInWords(in.nextLong())).append('\n');
        System.out.print(all);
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
