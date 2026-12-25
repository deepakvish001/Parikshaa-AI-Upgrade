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

enum Service {
    LETTER(12, 3),
    POSTCARD(6, 0),
    PARCEL(40, 8);

    private final int fixed;
    private final int perBlock;

    Service(int fixed, int perBlock) {
        this.fixed = fixed;
        this.perBlock = perBlock;
    }

    int cost(int grams) {
        return fixed + perBlock * ((grams + 99) / 100);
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
