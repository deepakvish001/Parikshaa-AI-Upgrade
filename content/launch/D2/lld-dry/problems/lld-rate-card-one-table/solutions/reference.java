import java.io.*;
import java.util.*;

class RateCard {
    private final TreeMap<Integer, Integer> fees = new TreeMap<>(Map.of(500, 40, 1000, 70, 2000, 120));

    void setSlab(int upto, int fee) { fees.put(upto, fee); }

    boolean dropSlab(int upto) { return fees.remove(upto) != null; }

    int fee(int weight) {
        var slab = fees.ceilingEntry(weight);
        return slab == null ? -1 : slab.getValue();
    }

    List<String> table() {
        List<String> rows = new ArrayList<>();
        int low = 1;
        for (var slab : fees.entrySet()) {
            var next = fees.higherEntry(slab.getKey());
            if (next != null && next.getValue().equals(slab.getValue())) continue;
            rows.add(low + "-" + slab.getKey() + ":" + slab.getValue());
            low = slab.getKey() + 1;
        }
        return rows;
    }

    int heaviest(int money) {
        for (var slab : fees.descendingMap().entrySet()) {
            if (slab.getValue() <= money) return slab.getKey();
        }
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
