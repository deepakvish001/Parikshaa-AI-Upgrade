import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] count = new int[Service.values().length];
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            String name = in.next();
            int grams = in.nextInt();
            try {
                Service service = Service.valueOf(name);
                count[service.ordinal()]++;
                out.append(service.cost(grams)).append('\n');
            } catch (IllegalArgumentException e) {
                out.append("unknown\n");
            }
        }
        for (Service service : Service.values()) {
            out.append(service).append(' ').append(count[service.ordinal()]).append('\n');
        }
        System.out.print(out);
    }
}

// Write the enum Service here: three constants with their charges and the method cost(int grams).
enum Service {
    NONE;
    int cost(int grams) { return 0; }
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
