import java.io.*;
import java.util.*;
import java.util.stream.*;

public class Main {
    record Entry(String name, int minutes) {}

    static List<String> lateNames(List<Entry> register, int limit) {
        return register.stream()
                .filter(e -> e.minutes() > limit)
                .map(e -> e.name().toUpperCase()).distinct()
                .collect(Collectors.toList());
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int limit = in.nextInt();
        List<Entry> register = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            String name = in.next();
            register.add(new Entry(name, in.nextInt()));
        }
        List<String> late = lateNames(register, limit);
        System.out.println(late.isEmpty() ? "NONE" : String.join(" ", late));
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
