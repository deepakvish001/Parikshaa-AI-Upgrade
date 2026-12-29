import java.io.*;
import java.util.*;

interface RandomSource {
    int next(int limit);
}

class SeededSource implements RandomSource {
    private int number;

    SeededSource(int seed) { this.number = seed; }

    public int next(int limit) {
        number = (number * 75 + 74) % 65537;
        return number % limit;
    }
}

class LuckyDraw {
    private final RandomSource source;
    private final Map<String, Integer> box = new LinkedHashMap<>();
    private final List<String> winners = new ArrayList<>();

    LuckyDraw(RandomSource source) { this.source = source; }

    int enter(String name, int coupons) {
        if (winners.contains(name)) return 0;
        return box.merge(name, coupons, Integer::sum);
    }

    String draw() {
        if (box.isEmpty()) return "-";
        int all = 0;
        for (int coupons : box.values()) all += coupons;
        int place = source.next(all);
        String winner = "-";
        for (Map.Entry<String, Integer> e : box.entrySet()) {
            winner = e.getKey();
            if (place < e.getValue()) break;
            place -= e.getValue();
        }
        box.remove(winner);
        winners.add(winner);
        return winner;
    }

    List<String> winners() { return new ArrayList<>(winners); }
}

// ---- The program around your classes. ----
class FixedSource implements RandomSource {
    private final int[] numbers;
    private int at = 0;

    FixedSource(int... numbers) { this.numbers = numbers; }

    public int next(int limit) { return numbers[at++ % 3] % limit; }
}

class NotedSource implements RandomSource {
    final List<String> asked = new ArrayList<>();
    private final RandomSource inner;

    NotedSource(RandomSource inner) { this.inner = inner; }

    public int next(int limit) {
        asked.add("" + limit);
        return inner.next(limit);
    }
}

public class Main {
    static String show(List<String> list) { return list.isEmpty() ? "-" : String.join(" ", list); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        NotedSource source = new NotedSource(new SeededSource(1));
        LuckyDraw box = new LuckyDraw(source);
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "seeded" -> {
                    source = new NotedSource(new SeededSource(in.nextInt()));
                    box = new LuckyDraw(source);
                }
                case "fixed" -> {
                    source = new NotedSource(new FixedSource(in.nextInt(), in.nextInt(), in.nextInt()));
                    box = new LuckyDraw(source);
                }
                case "enter" -> out.append(box.enter(in.next(), in.nextInt())).append('\n');
                case "draw" -> out.append(box.draw()).append('\n');
                case "winners" -> {
                    List<String> got = box.winners();
                    out.append(show(got)).append('\n');
                    got.clear();
                }
                default -> out.append(show(source.asked)).append('\n');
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
