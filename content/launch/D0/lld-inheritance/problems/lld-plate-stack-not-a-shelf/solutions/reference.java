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
    private final Shelf shelf = new Shelf();
    private final int limit;
    private int pushed = 0;

    PlateStack(int limit) { this.limit = limit; }

    boolean push(int plate) {
        if (room() == 0) return false;
        shelf.add(plate);
        pushed++;
        return true;
    }

    boolean pushAll(List<Integer> plates) {
        if (plates.size() > room()) return false;
        for (int plate : plates) push(plate);
        return true;
    }

    int pop() { return size() == 0 ? 0 : shelf.removeAt(size() - 1); }

    int top() { return size() == 0 ? 0 : shelf.get(size() - 1); }

    int size() { return shelf.size(); }

    int room() { return limit - size(); }

    int pushed() { return pushed; }

    List<Integer> fromTop() {
        List<Integer> all = new ArrayList<>();
        for (int i = size() - 1; i >= 0; i--) all.add(shelf.get(i));
        return all;
    }

    boolean moveTo(PlateStack other, int count) {
        if (count > size() || count > other.room()) return false;
        for (int i = 0; i < count; i++) other.push(pop());
        return true;
    }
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
