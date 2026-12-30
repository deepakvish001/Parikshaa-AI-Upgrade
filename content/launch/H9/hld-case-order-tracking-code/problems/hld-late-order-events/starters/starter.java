import java.io.*;
import java.util.*;

/** What the app shows of an order. */
record Status(String status, String refund, List<Integer> refused) {}

class Orders {
    Orders(int wait, int limit) {
        // TODO: keep the settings and what must be remembered
    }

    String event(int now, int id, int order, String kind, int at) {
        return "taken";
    }

    Status status(int order) {
        return new Status("none", "no", new ArrayList<>());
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
        Orders orders = new Orders(num(s[0]), num(s[1]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("event")) {
                out.append(w[2] + " " + orders.event(num(w[1]), num(w[2]), num(w[3]), w[4], num(w[5])) + "\n");
                continue;
            }
            Status got = orders.status(num(w[1]));
            out.append("order " + w[1] + " " + got.status() + " " + got.refund());
            if (got.refused().isEmpty()) out.append(" -");
            for (int id : got.refused()) out.append(" ").append(id);
            out.append("\n");
        }
        System.out.print(out);
    }
}
