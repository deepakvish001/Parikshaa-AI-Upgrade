import java.io.*;
import java.util.*;

interface MoneyFormat {
    String text(long paise, long parts);
}

class RupeeFormat implements MoneyFormat {
    public String text(long paise, long parts) { return ""; } // TODO
}

class Labels {
    // the four methods below do not use the format yet
    Labels(MoneyFormat format) {}

    String shelf(long paise) { return "Rs " + paise / 100 + "." + paise % 100; }

    String pack(long paise, long pieces) {
        long total = paise * pieces;
        return String.format("Rs %d.%02d", total / 100, total % 100);
    }

    String each(long paise, long pieces) {
        long one = paise / pieces;
        return String.format("Rs %d.%02d", one / 100, one % 100);
    }

    String sale(long paise, long percent) {
        long left = paise - paise * percent / 100;
        return "Rs " + (left + 50) / 100;
    }
}

// ---- The program around your classes. ----
class WholeRupees implements MoneyFormat {
    public String text(long paise, long parts) {
        long rupee = 100 * parts;
        return (paise + rupee - 1) / rupee + "/-";
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Labels labels = new Labels(new RupeeFormat());
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "use" -> labels = new Labels(in.next().equals("rupee") ? new RupeeFormat() : new WholeRupees());
                case "shelf" -> out.append(labels.shelf(in.nextLong())).append('\n');
                case "pack" -> out.append(labels.pack(in.nextLong(), in.nextLong())).append('\n');
                case "each" -> out.append(labels.each(in.nextLong(), in.nextLong())).append('\n');
                default -> out.append(labels.sale(in.nextLong(), in.nextLong())).append('\n');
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
