import java.io.*;
import java.util.*;
import java.util.stream.*;

public class Main {
    record Slip(String name, int amount) {}

    static List<String> ledger(List<Slip> slips) {
        TreeMap<String, Long> book = slips.stream()
                .collect(Collectors.toMap(Slip::name, s -> (long) s.amount(), (a, b) -> (long) (int) (a + b), TreeMap::new));
        List<String> out = new ArrayList<>();
        long total = 0;
        for (Map.Entry<String, Long> e : book.entrySet()) {
            total += e.getValue();
            if (e.getValue() != 0) out.add(e.getKey() + " " + e.getValue());
        }
        out.add("total " + total);
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        List<Slip> slips = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            String name = in.next();
            slips.add(new Slip(name, in.nextInt()));
        }
        System.out.println(String.join("\n", ledger(slips)));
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
