import java.io.*;
import java.util.*;

class Booths {
    private final List<String> row = new ArrayList<>();
    private int turn = 0;

    void open(String name) {
        if (!row.contains(name)) row.add(name);
    }

    void close(String name) {
        int place = row.indexOf(name);
        if (place < 0) return;
        row.remove(place);
        if (place < turn) turn--;
        if (turn == row.size()) turn = 0;
    }

    String send() {
        if (row.isEmpty()) return null;
        String name = row.get(turn);
        turn = (turn + 1) % row.size();
        return name;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        Booths booths = new Booths();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String[] word = in.readLine().split(" ");
            switch (word[0]) {
                case "open" -> booths.open(word[1]);
                case "close" -> booths.close(word[1]);
                default -> {
                    String name = booths.send();
                    out.append(name == null ? "wait" : name).append('\n');
                }
            }
        }
        System.out.print(out);
    }
}
