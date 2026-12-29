import java.io.*;
import java.util.*;

class RateCard {
    void setSlab(int upto, int fee) {} // TODO

    boolean dropSlab(int upto) { return false; }

    int fee(int weight) {
        if (weight <= 500) return 40;
        if (weight <= 1000) return 70;
        if (weight <= 2000) return 120;
        return -1;
    }

    List<String> table() { return new ArrayList<>(List.of("1-500:40", "501-1000:70", "1001-2000:120")); }

    int heaviest(int money) {
        if (money >= 120) return 2000;
        if (money >= 70) return 1000;
        if (money >= 40) return 500;
        return 0;
    }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, RateCard> cards = new HashMap<>();
        RateCard card = new RateCard();
        cards.put("main", card);
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "card" -> card = cards.computeIfAbsent(in.next(), name -> new RateCard());
                case "set" -> card.setSlab(in.nextInt(), in.nextInt());
                case "drop" -> out.append(card.dropSlab(in.nextInt()) ? "yes" : "no").append('\n');
                case "fee" -> out.append(card.fee(in.nextInt())).append('\n');
                case "heaviest" -> out.append(card.heaviest(in.nextInt())).append('\n');
                default -> {
                    List<String> rows = card.table();
                    out.append(rows.isEmpty() ? "-" : String.join(" ", rows)).append('\n');
                    rows.clear();
                }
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
