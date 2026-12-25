import java.io.*;
import java.util.*;

interface Plate {
    long price();
    boolean ghee();
}

abstract class Served implements Plate {
    protected long price;
    private final long extra;

    Served(long price, long extra) {
        this.price = price;
        this.extra = extra;
    }

    public long price() {
        return price;
    }

    public boolean ghee() {
        if (extra == 0) return false;
        price += extra;
        return true;
    }
}

class Roti extends Served {
    Roti(int qty) {
        super(7L * (qty - qty / 6), 2L * qty);
    }
}

class Rice extends Served {
    Rice(int qty) {
        super(30L * qty, 6L * qty);
    }
}

class Chai extends Served {
    Chai(int qty) {
        super(12L * qty, 0);
    }
}

class Counter {
    static Map<String, Plate> made = new HashMap<>();

    static Plate make(String kind, int qty) {
        return made.computeIfAbsent(kind + " " + qty, key -> build(kind, qty));
    }

    static Plate build(String kind, int qty) {
        switch (kind) {
            case "roti": return new Roti(qty);
            case "rice": return new Rice(qty);
            case "chai": return new Chai(qty);
            default: return null;
        }
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        List<Plate> plates = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String cmd = in.next();
            if (cmd.equals("order")) {
                String kind = in.next();
                Plate p = Counter.make(kind, in.nextInt());
                if (p == null) {
                    out.append("no item\n");
                } else {
                    plates.add(p);
                    out.append(plates.size()).append(' ').append(p.price()).append('\n');
                }
            } else {
                int t = in.nextInt();
                if (t > plates.size()) {
                    out.append("no token\n");
                } else if (cmd.equals("ghee") && !plates.get(t - 1).ghee()) {
                    out.append("no ghee\n");
                } else {
                    out.append(plates.get(t - 1).price()).append('\n');
                }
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
