import java.io.*;
import java.util.*;

class Retrier {
    Retrier(int first, int cap, int tries) {
        // TODO: the settings, the waiting cards and the parked ones
    }

    void add(int now, String name) {
    }

    String take(int now) {
        return null;
    }

    void result(int now, String name, String what) {
    }

    List<String> parked() {
        return List.of();
    }

    void again(int now) {
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Retrier retrier = new Retrier(Integer.parseInt(s[0]), Integer.parseInt(s[1]), Integer.parseInt(s[2]));
        Deque<String> taken = new ArrayDeque<>();
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            switch (w[0]) {
                case "add" -> retrier.add(now, w[2]);
                case "take" -> {
                    String name = retrier.take(now);
                    if (name != null) taken.add(name);
                    out.append("try ").append(name == null ? "-" : name).append("\n");
                }
                case "parked" -> {
                    List<String> names = retrier.parked();
                    out.append("parked ").append(names.isEmpty() ? "-" : String.join(" ", names)).append("\n");
                }
                case "again" -> retrier.again(now);
                default -> {
                    if (!taken.isEmpty()) retrier.result(now, taken.poll(), w[0]);
                }
            }
        }
        System.out.print(out);
    }
}
