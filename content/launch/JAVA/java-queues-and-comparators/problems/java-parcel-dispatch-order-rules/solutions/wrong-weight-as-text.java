import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        TreeSet<Parcel> waiting = new TreeSet<>(Dispatch.dispatchOrder());
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("add")) {
                int id = in.nextInt();
                String city = in.next();
                int priority = in.nextInt();
                int weight = in.nextInt();
                waiting.add(new Parcel(id, city, priority, weight));
            } else {
                Parcel p = waiting.pollFirst();
                out.append(p == null ? "-" : String.valueOf(p.id())).append('\n');
            }
        }
        StringJoiner left = new StringJoiner(" ");
        left.setEmptyValue("-");
        for (Parcel p : waiting) left.add(String.valueOf(p.id()));
        System.out.println(out.append(left));
    }
}

class Parcel {
    private final int id, priority, weight;
    private final String city;

    Parcel(int id, String city, int priority, int weight) {
        this.id = id;
        this.city = city;
        this.priority = priority;
        this.weight = weight;
    }

    int id() { return id; }
    String city() { return city; }
    int priority() { return priority; }
    int weight() { return weight; }
}

class Dispatch {
    static Comparator<Parcel> dispatchOrder() {
        return Comparator.comparingInt(Parcel::priority)
                .thenComparing(Parcel::city)
                .thenComparing(p -> String.valueOf(p.weight()))
                .thenComparingInt(Parcel::id);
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
