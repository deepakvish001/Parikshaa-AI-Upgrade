import java.io.*;
import java.util.*;

class Prop {
    private static int made = 0;

    private final int id;
    private final String name;
    private final int price;
    private final List<String> tags;

    private Prop(String name, int price, List<String> tags) {
        this.id = ++made;
        this.name = name;
        this.price = price;
        this.tags = tags;
    }

    static class Builder {
        private final String name;
        private static int price = 10;
        private final List<String> tags = new ArrayList<>();

        Builder(String name) {
            this.name = name;
        }

        Builder price(int p) {
            price = p;
            return this;
        }

        Builder tag(String t) {
            tags.add(t);
            return this;
        }

        Prop build() {
            return new Prop(name, price, new ArrayList<>(tags));
        }
    }

    Prop withTag(String t) {
        List<String> more = new ArrayList<>(tags);
        more.add(t);
        return new Prop(name, price, more);
    }

    String card() {
        return id + ":" + name + ":" + price + ":" + (tags.isEmpty() ? "-" : String.join(",", tags));
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        List<Prop.Builder> builders = new ArrayList<>();
        List<Prop> props = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("B")) {
                builders.add(new Prop.Builder(in.next()));
            } else if (op.equals("V")) {
                Prop.Builder b = builders.get(in.nextInt() - 1);
                b.price(in.nextInt());
            } else if (op.equals("T")) {
                Prop.Builder b = builders.get(in.nextInt() - 1);
                b.tag(in.next());
            } else if (op.equals("X")) {
                props.add(builders.get(in.nextInt() - 1).build());
            } else if (op.equals("W")) {
                Prop p = props.get(in.nextInt() - 1);
                props.add(p.withTag(in.next()));
            } else {
                out.append(props.get(in.nextInt() - 1).card()).append('\n');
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
