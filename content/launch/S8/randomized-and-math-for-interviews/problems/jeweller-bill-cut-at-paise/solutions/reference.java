import java.io.*;
import java.util.*;

public class Main {
    // Return weight * rate cut to two decimals, as text.
    static String billAmount(String weight, String rate) {
        int decimals = 0;
        if (weight.indexOf('.') >= 0) decimals += weight.length() - weight.indexOf('.') - 1;
        if (rate.indexOf('.') >= 0) decimals += rate.length() - rate.indexOf('.') - 1;
        String a = weight.replace(".", "");
        String b = rate.replace(".", "");
        int[] cell = new int[a.length() + b.length()];
        for (int i = 0; i < a.length(); i++) {
            for (int j = 0; j < b.length(); j++) {
                cell[i + j + 1] += (a.charAt(i) - '0') * (b.charAt(j) - '0');  // viz: times
            }
        }
        for (int place = cell.length - 1; place > 0; place--) {
            cell[place - 1] += cell[place] / 10;
            cell[place] %= 10;
        }
        StringBuilder all = new StringBuilder();
        for (int d : cell) all.append(d);
        if (decimals < 2) {
            for (int i = decimals; i < 2; i++) all.append('0');
        } else {
            all.setLength(Math.max(0, all.length() - (decimals - 2)));
        }
        int lead = 0;
        while (lead < all.length() && all.charAt(lead) == '0') lead++;
        String text = all.substring(lead);
        while (text.length() < 3) text = "0" + text;
        return text.substring(0, text.length() - 2) + "." + text.substring(text.length() - 2);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String weight = in.next();
        String rate = in.next();
        System.out.println(billAmount(weight, rate));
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
