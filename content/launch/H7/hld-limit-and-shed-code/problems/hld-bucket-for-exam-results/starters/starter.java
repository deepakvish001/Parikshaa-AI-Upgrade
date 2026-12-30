import java.io.*;
import java.util.*;

class Buckets {
    Buckets(int size, int tokens, int seconds) {
        // TODO: the settings, and what you keep for each student
    }

    long ask(String user, int now, int cost) {
        return 0;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Buckets buckets = new Buckets(Integer.parseInt(s[0]), Integer.parseInt(s[1]), Integer.parseInt(s[2]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            long wait = buckets.ask(w[2], Integer.parseInt(w[1]), Integer.parseInt(w[3]));
            out.append(w[2]).append(wait == 0 ? " served" : " wait " + wait).append("\n");
        }
        System.out.print(out);
    }
}
