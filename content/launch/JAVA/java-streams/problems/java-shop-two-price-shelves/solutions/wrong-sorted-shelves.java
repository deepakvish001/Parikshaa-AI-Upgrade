import java.io.*;
import java.util.*;
import java.util.stream.*;

public class Main {
    record Item(String name, int price) {}

    static String shelf(String label, List<Item> part) {
        String names = part.isEmpty() ? "-" : part.stream().map(Item::name).sorted().collect(Collectors.joining(", "));
        return label + " " + part.size() + ": " + names;
    }

    static List<String> shelves(List<Item> items, int cap) {
        Map<Boolean, List<Item>> parts = items.stream()
                .collect(Collectors.partitioningBy(i -> i.price() <= cap));
        return List.of(shelf("budget", parts.get(true)), shelf("premium", parts.get(false)));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int cap = in.nextInt();
        List<Item> items = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            String name = in.next();
            items.add(new Item(name, in.nextInt()));
        }
        System.out.println(String.join("\n", shelves(items, cap)));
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
