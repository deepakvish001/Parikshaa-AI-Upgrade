import java.io.*;
import java.util.*;

class Shelf {
    private final List<Integer> plates = new ArrayList<>();

    void add(int plate) { plates.add(plate); }

    void insertAt(int index, int plate) { plates.add(index, plate); }

    int removeAt(int index) { return plates.remove(index); }

    int get(int index) { return plates.get(index); }

    int size() { return plates.size(); }
}

class PlateStack {
    PlateStack(int limit) {} // TODO

    boolean push(int plate) { return false; }

    boolean pushAll(List<Integer> plates) { return false; }

    int pop() { return 0; }

    int top() { return 0; }

    int size() { return 0; }

    int room() { return 0; }

    int pushed() { return 0; }

    List<Integer> fromTop() { return new ArrayList<>(); }

    boolean moveTo(PlateStack other, int count) { return false; }
}

// ---- The program around your classes. ----
public class Main {
    static String sneak(Object thing, int plate) {
        if (!(thing instanceof Shelf)) return thing instanceof Collection ? "got in" : "closed";
        ((Shelf) thing).insertAt(0, plate);
        return "got in";
    }

    static String yes(boolean done) { return done ? "yes" : "no"; }

    static String show(List<Integer> got) {
        StringJoiner text = new StringJoiner(" ");
        for (int plate : got) text.add(String.valueOf(plate));
        got.clear();
        return text.length() == 0 ? "-" : text.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, PlateStack> piles = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String word = in.next(), name = in.next();
            if (word.equals("new")) {
                piles.put(name, new PlateStack(in.nextInt()));
                continue;
            }
            PlateStack pile = piles.get(name);
            String answer = switch (word) {
                case "push" -> yes(pile.push(in.nextInt()));
                case "many" -> {
                    List<Integer> plates = new ArrayList<>();
                    for (int k = in.nextInt(); k > 0; k--) plates.add(in.nextInt());
                    yield yes(pile.pushAll(plates));
                }
                case "move" -> yes(pile.moveTo(piles.get(in.next()), in.nextInt()));
                case "show" -> show(pile.fromTop());
                case "sneak" -> sneak(pile, in.nextInt());
                case "pop" -> "" + pile.pop();
                case "top" -> "" + pile.top();
                case "size" -> "" + pile.size();
                case "room" -> "" + pile.room();
                default -> "" + pile.pushed();
            };
            out.append(answer).append('\n');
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
