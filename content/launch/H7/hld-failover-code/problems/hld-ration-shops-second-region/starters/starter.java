import java.io.*;
import java.util.*;

class Router {
    Router(int slow, int badFor, int goodFor, int hold) {
        // TODO: the settings, and what you know of each region
    }

    String route(int now, Integer home, Integer second) {
        return "home";
    }
}

// ---- The program around your class. ----
public class Main {
    private static Integer result(String word) {
        return word.equals("x") ? null : Integer.valueOf(word);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Router router = new Router(Integer.parseInt(s[0]), Integer.parseInt(s[1]), Integer.parseInt(s[2]), Integer.parseInt(s[3]));
        String before = "home";
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            String region = router.route(Integer.parseInt(w[0]), result(w[1]), result(w[2]));
            out.append(w[0]).append(" ").append(region).append(region.equals(before) ? "\n" : " moved\n");
            before = region;
        }
        System.out.print(out);
    }
}
