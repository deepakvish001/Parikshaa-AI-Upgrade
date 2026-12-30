import java.io.*;
import java.util.*;

class Notes {
    Notes(Shelf shelf) {
        // TODO: keep what you need
    }

    boolean add(int now, String name, String text, int life, int views) {
        return true;
    }

    String open(int now, String name) {
        return null;
    }

    boolean keep(int now, String name, int life) {
        return false;
    }

    void sweep(int now) {
    }
}

// ---- The program around your class. ----
/** Holds texts by number. It does not look whether a text is there already. */
class Shelf {
    final Map<Integer, String> texts = new HashMap<>();
    private int last = 0;

    int put(String text) {
        texts.put(++last, text);
        return last;
    }

    /** The text, or null if it was dropped. */
    String get(int number) {
        return texts.get(number);
    }

    void drop(int number) {
        texts.remove(number);
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        Shelf shelf = new Shelf();
        Notes notes = new Notes(shelf);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            switch (w[0]) {
                case "add" -> out.append(notes.add(now, w[2], w[3], Integer.parseInt(w[4]), Integer.parseInt(w[5])) ? "added" : "busy");
                case "open" -> {
                    String text = notes.open(now, w[2]);
                    out.append(text == null ? "none" : text);
                }
                case "keep" -> out.append(notes.keep(now, w[2], Integer.parseInt(w[3])) ? "kept" : "none");
                default -> {
                    notes.sweep(now);
                    int letters = 0;
                    for (String text : shelf.texts.values()) letters += text.length();
                    out.append(shelf.texts.size()).append(' ').append(letters);
                }
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}
