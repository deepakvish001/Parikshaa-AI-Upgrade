import java.io.*;
import java.util.*;

class Booths {
    Booths() {
        // TODO: the row, and where the turn stands
    }

    void open(String name) {
    }

    void close(String name) {
    }

    String send() {
        return null;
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
