import java.io.*;
import java.util.*;

class Card {
    final int rank;
    final String suit;

    Card(int rank, String suit) {
        this.rank = rank;
        this.suit = suit;
    }
}

interface Scoring {
    int score(List<Card> cards);
}

class Deck {
    Deck(List<Card> cards) {} // TODO

    Card draw() { return null; }

    void putUnder(Card card) {}

    int left() { return 0; }
}

class Table {
    Table(List<String> names, Deck deck) {}

    boolean deal(int count) { return false; }

    boolean swap(String name, int place) { return false; }

    List<Card> hand(String name) { return new ArrayList<>(); }

    int score(String name, Scoring scoring) { return 0; }

    List<String> best(Scoring scoring) { return new ArrayList<>(); }
}

class Pips implements Scoring {
    Pips(int limit) {}

    public int score(List<Card> cards) { return 0; }
}

class BestSuit implements Scoring {
    public int score(List<Card> cards) { return 0; }
}

class WithPairs implements Scoring {
    WithPairs(Scoring inner, int bonus) {}

    public int score(List<Card> cards) { return 0; }
}

// ---- The program around your classes. ----
class Ends implements Scoring {
    public int score(List<Card> cards) {
        cards.sort(Comparator.comparingInt(card -> card.rank));
        int points = cards.isEmpty() ? 0 : cards.get(cards.size() - 1).rank - cards.get(0).rank;
        cards.clear();
        return points;
    }
}

public class Main {
    static Scoring rule(In in) throws IOException {
        switch (in.next()) {
            case "pips": return new Pips(in.nextInt());
            case "suit": return new BestSuit();
            case "ends": return new Ends();
            default:
                int bonus = in.nextInt();
                return new WithPairs(rule(in), bonus);
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Table> tables = new HashMap<>();
        Map<String, Deck> decks = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), t = in.next();
            Table table = tables.get(t);
            switch (name) {
                case "table" -> {
                    List<String> names = new ArrayList<>();
                    for (int p = in.nextInt(); p > 0; p--) names.add(in.next());
                    List<Card> cards = new ArrayList<>();
                    for (int c = in.nextInt(); c > 0; c--) {
                        String x = in.next();
                        int end = x.length() - 1;
                        cards.add(new Card(Integer.parseInt(x.substring(0, end)), x.substring(end)));
                    }
                    decks.put(t, new Deck(cards));
                    tables.put(t, new Table(names, decks.get(t)));
                    cards.clear();
                }
                case "deal" -> out.append(table.deal(in.nextInt()) ? "yes" : "no").append('\n');
                case "swap" -> out.append(table.swap(in.next(), in.nextInt()) ? "yes" : "no").append('\n');
                case "hand" -> {
                    List<Card> cards = table.hand(in.next());
                    List<String> words = new ArrayList<>();
                    for (Card card : cards) words.add(card.rank + card.suit);
                    out.append(words.isEmpty() ? "-" : String.join(" ", words)).append('\n');
                    cards.clear();
                }
                case "left" -> out.append(decks.get(t).left()).append('\n');
                case "score" -> out.append(table.score(in.next(), rule(in))).append('\n');
                default -> out.append(String.join(" ", table.best(rule(in)))).append('\n');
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
