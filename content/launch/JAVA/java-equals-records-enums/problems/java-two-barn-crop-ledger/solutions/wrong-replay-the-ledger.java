import java.io.*;
import java.util.*;

enum Crop { WHEAT, RICE, BAJRA, MAIZE, GRAM, MUSTARD }

class Barn {
    private final ArrayList<Crop> crops = new ArrayList<>();
    private final ArrayList<Long> amounts = new ArrayList<>();

    private EnumMap<Crop, Long> total() {
        EnumMap<Crop, Long> m = new EnumMap<>(Crop.class);
        for (int i = 0; i < crops.size(); i++) {
            if (amounts.get(i) == null) m.remove(crops.get(i));
            else m.merge(crops.get(i), amounts.get(i), Long::sum);
        }
        return m;
    }

    void add(Crop c, long x) {
        crops.add(c);
        amounts.add(x);
    }

    boolean take(Crop c, long x) {
        Long have = total().get(c);
        if (have == null || have < x) return false;
        add(c, -x);
        return true;
    }

    void clear(Crop c) {
        crops.add(c);
        amounts.add(null);
    }

    void pourInto(Barn other) {
        for (Map.Entry<Crop, Long> e : total().entrySet()) other.add(e.getKey(), e.getValue());
        crops.clear();
        amounts.clear();
    }

    String report() {
        EnumMap<Crop, Long> stock = total();
        if (stock.isEmpty()) return "EMPTY";
        StringBuilder sb = new StringBuilder();
        for (Map.Entry<Crop, Long> e : stock.entrySet()) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(e.getKey()).append('=').append(e.getValue());
        }
        return sb.toString();
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Barn[] barns = {null, new Barn(), new Barn()};
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int b = in.nextInt();
            if (op.equals("add")) {
                Crop c = Crop.valueOf(in.next());
                barns[b].add(c, in.nextLong());
            } else if (op.equals("take")) {
                Crop c = Crop.valueOf(in.next());
                out.append(barns[b].take(c, in.nextLong()) ? "OK" : "NO").append('\n');
            } else if (op.equals("clear")) {
                barns[b].clear(Crop.valueOf(in.next()));
            } else if (op.equals("pour")) {
                barns[b].pourInto(barns[in.nextInt()]);
            } else {
                out.append(barns[b].report()).append('\n');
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
