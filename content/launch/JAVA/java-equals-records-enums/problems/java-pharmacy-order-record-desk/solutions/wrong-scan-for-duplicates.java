import java.io.*;
import java.util.*;

enum Dept {
    ICU(1000), WARD(600), OPD(300);

    final int limit;

    Dept(int limit) {
        this.limit = limit;
    }
}

record Order(int patient, Dept dept, int[] doses) {
    Order {
        if (patient < 1 || doses.length == 0) throw new IllegalArgumentException("bad order");
        doses = doses.clone();
        int total = 0;
        for (int d : doses) {
            if (d < 1 || d > 500) throw new IllegalArgumentException("bad dose");
            total += d;
        }
        if (total > dept.limit) throw new IllegalArgumentException("over the limit");
    }

    @Override
    public int[] doses() {
        return doses.clone();
    }

    @Override
    public boolean equals(Object o) {
        return o instanceof Order other && patient == other.patient && dept == other.dept
                && Arrays.equals(doses, other.doses);
    }

    @Override
    public int hashCode() {
        return 31 * (31 * patient + dept.ordinal()) + Arrays.hashCode(doses);
    }
}

class Pharmacy {
    private final EnumMap<Dept, ArrayDeque<Order>> queues = new EnumMap<>(Dept.class);
    private final HashSet<Order> waiting = new HashSet<>();

    Pharmacy() {
        for (Dept d : Dept.values()) queues.put(d, new ArrayDeque<>());
    }

    String submit(int patient, Dept dept, int[] doses) {
        Order order;
        try {
            order = new Order(patient, dept, doses);
        } catch (IllegalArgumentException e) {
            return "BAD";
        }
        for (Order other : queues.get(dept)) if (other.equals(order)) return "DUP";
        queues.get(dept).add(order);
        return "OK";
    }

    Order peek() {
        for (ArrayDeque<Order> line : queues.values()) {
            if (!line.isEmpty()) return line.peek();
        }
        return null;
    }

    Order serve() {
        Order order = peek();
        if (order != null) {
            queues.get(order.dept()).poll();
            waiting.remove(order);
        }
        return order;
    }
}

public class Main {
    static String show(Order o) {
        if (o == null) return "NONE";
        int total = 0;
        int[] copy = o.doses();
        for (int d : copy) total += d;
        Arrays.fill(copy, 7);
        return o.dept() + " " + o.patient() + " " + total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Pharmacy pharmacy = new Pharmacy();
        int[][] buffer = new int[9][];
        for (int k = 0; k <= 8; k++) buffer[k] = new int[k];
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("s")) {
                int patient = in.nextInt();
                Dept dept = Dept.valueOf(in.next());
                int[] doses = buffer[in.nextInt()];
                for (int i = 0; i < doses.length; i++) doses[i] = in.nextInt();
                out.append(pharmacy.submit(patient, dept, doses));
                Arrays.fill(doses, 1);
            } else {
                out.append(show(op.equals("peek") ? pharmacy.peek() : pharmacy.serve()));
            }
            out.append('\n');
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
