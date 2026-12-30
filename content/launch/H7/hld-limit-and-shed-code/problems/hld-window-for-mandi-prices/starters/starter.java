import java.io.*;
import java.util.*;

class Limit {
    Limit(int limit, int window) {
        // TODO: the settings, and what you keep for each shop
    }

    boolean ask(String shop, int now) {
        return true;
    }

    int left(String shop, int now) {
        return 0;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Limit limit = new Limit(Integer.parseInt(s[0]), Integer.parseInt(s[1]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            String says = w[0].equals("left") ? "left " + limit.left(w[2], now) : limit.ask(w[2], now) ? "served" : "refused";
            out.append(w[2]).append(" ").append(says).append("\n");
        }
        System.out.print(out);
    }
}
