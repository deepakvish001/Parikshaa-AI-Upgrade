import java.io.*;
import java.util.*;

class Notes {
    private static class Note {
        int end, views; // views 0: no limit
        final int number; // of its text on the shelf

        Note(int end, int views, int number) {
            this.end = end;
            this.views = views;
            this.number = number;
        }
    }

    private record End(int when, String name) {}

    private final Shelf shelf;
    private final Map<String, Note> notes = new HashMap<>();
    private final Map<String, Integer> numbers = new HashMap<>(); // text -> its number on the shelf
    private final Map<Integer, Integer> users = new HashMap<>(); // number -> how many notes point to it
    private final PriorityQueue<End> ends = new PriorityQueue<>(Comparator.comparingInt(End::when)); // some are out of date

    Notes(Shelf shelf) {
        this.shelf = shelf;
    }

    /** Takes the note out; its text leaves the shelf with the last note that uses it. */
    private void letGo(String name) {
        int number = notes.remove(name).number;
        if (users.merge(number, -1, Integer::sum) == 0) {
            users.remove(number);
            numbers.remove(shelf.get(number));
            shelf.drop(number);
        }
    }

    /** The live note with this name, or null. A note found past its end is let go. */
    private Note live(int now, String name) {
        Note note = notes.get(name);
        if (note == null || note.end > now) return note;
        letGo(name);
        return null;
    }

    boolean add(int now, String name, String text, int life, int views) {
        if (live(now, name) != null) return false;
        int number = numbers.computeIfAbsent(text, shelf::put);
        users.merge(number, 1, Integer::sum);
        notes.put(name, new Note(now + life, views, number));
        ends.add(new End(now + life, name));
        return true;
    }

    String open(int now, String name) {
        Note note = live(now, name);
        if (note == null) return null;
        String text = shelf.get(note.number);
        if (note.views > 0 && --note.views == 0) letGo(name);
        return text;
    }

    boolean keep(int now, String name, int life) {
        Note note = live(now, name);
        if (note == null) return false;
        note.end = now + life;
        ends.add(new End(note.end, name));
        return true;
    }

    void sweep(int now) {
        while (!ends.isEmpty() && ends.peek().when <= now) live(now, ends.poll().name);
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
