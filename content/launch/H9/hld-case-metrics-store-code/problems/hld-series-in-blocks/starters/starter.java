import java.io.*;
import java.util.*;

/** How many points, and their sum. */
record Total(int count, long sum) {}

class Store {
    Store(int size, int most) {
        // TODO: the series, and up to where blocks are shrunk
    }

    boolean add(String name, int at, int value) {
        return true;
    }

    int shrink(int before) {
        return 0;
    }

    Total total(String name, int start, int end) {
        return new Total(0, 0);
    }

    boolean alarm(String name, int limit, int minutes, int now) {
        return false;
    }
}

// ---- The program around your class. ----
public class Main {
    static int num(String word) {
        return Integer.parseInt(word);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = num(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Store store = new Store(num(s[0]), num(s[1]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            switch (w[0]) {
                case "add" -> out.append(store.add(w[1], num(w[2]), num(w[3])) ? "stored" : "refused");
                case "shrink" -> out.append(store.shrink(num(w[1])));
                case "total" -> {
                    Total t = store.total(w[1], num(w[2]), num(w[3]));
                    out.append(t.count()).append(" ").append(t.sum());
                }
                default -> out.append(store.alarm(w[1], num(w[2]), num(w[3]), num(w[4])) ? "ring" : "quiet");
            }
            out.append("\n");
        }
        System.out.print(out);
    }
}
