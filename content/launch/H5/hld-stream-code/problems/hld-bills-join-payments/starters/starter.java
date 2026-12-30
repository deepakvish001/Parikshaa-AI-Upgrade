import java.io.*;
import java.util.*;

class Matcher {
    Matcher(int before, int after, int late) {
        // TODO: the settings, the mark, and the events you still need
    }

    /** The names of the partners, or null for a refused event. */
    List<String> add(String kind, int time, String phone, String name) {
        return List.of();
    }

    int held() {
        return 0;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Matcher matcher = new Matcher(Integer.parseInt(s[0]), Integer.parseInt(s[1]), Integer.parseInt(s[2]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            List<String> partners = matcher.add(w[0], Integer.parseInt(w[1]), w[2], w[3]);
            out.append(w[3]);
            if (partners == null) {
                out.append(" late\n");
            } else {
                out.append(" pairs ").append(partners.isEmpty() ? "-" : String.join(" ", partners));
                out.append(" held ").append(matcher.held()).append("\n");
            }
        }
        System.out.print(out);
    }
}
