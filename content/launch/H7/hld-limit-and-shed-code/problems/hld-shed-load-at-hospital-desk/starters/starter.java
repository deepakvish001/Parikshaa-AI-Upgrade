import java.io.*;
import java.util.*;

class Desk {
    Desk(int size, int patience) {
        // TODO: the settings, and the queue
    }

    String add(int now, String name, int level) {
        return null;
    }

    String take(int now) {
        return null;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Desk desk = new Desk(Integer.parseInt(s[0]), Integer.parseInt(s[1]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            if (w[0].equals("add")) {
                String name = desk.add(now, w[2], Integer.parseInt(w[3]));
                out.append(name == null ? "kept all" : "dropped " + name).append("\n");
            } else {
                String name = desk.take(now);
                out.append(name == null ? "idle" : "doing " + name).append("\n");
            }
        }
        System.out.print(out);
    }
}
