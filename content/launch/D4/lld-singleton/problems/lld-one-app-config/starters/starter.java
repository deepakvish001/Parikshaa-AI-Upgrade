import java.io.*;
import java.util.*;

class AppConfig {
    static AppConfig getInstance() { return new AppConfig(); } // TODO

    void set(String key, String value) {}

    String get(String key) { return ""; }

    int count() { return 0; }
}

// ---- The program around your classes. ----
public class Main {
    private static final Map<String, AppConfig> desks = new HashMap<>();

    private static AppConfig configOf(String desk) {
        return desks.computeIfAbsent(desk, d -> AppConfig.getInstance());
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            AppConfig config = configOf(in.next());
            switch (name) {
                case "set" -> config.set(in.next(), in.next());
                case "get" -> out.append(config.get(in.next())).append('\n');
                case "count" -> out.append(config.count()).append('\n');
                default -> out.append(config == configOf(in.next()) ? "yes" : "no").append('\n');
            }
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
