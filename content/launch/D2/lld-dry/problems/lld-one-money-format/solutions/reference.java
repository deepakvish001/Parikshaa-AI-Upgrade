import java.io.*;
import java.util.*;

interface MoneyFormat {
    String text(long paise, long parts);
}

class RupeeFormat implements MoneyFormat {
    public String text(long paise, long parts) {
        long whole = (2 * paise + parts) / (2 * parts);
        return String.format("Rs %d.%02d", whole / 100, whole % 100);
    }
}

class Labels {
    private final MoneyFormat format;

    Labels(MoneyFormat format) { this.format = format; }

    String shelf(long paise) { return format.text(paise, 1); }

    String pack(long paise, long pieces) { return format.text(paise * pieces, 1); }

    String each(long paise, long pieces) { return format.text(paise, pieces); }

    String sale(long paise, long percent) { return format.text(paise * (100 - percent), 100); }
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
