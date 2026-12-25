import java.io.*;
import java.util.*;

// Write the class Prop here, with its static nested class Builder.
class Prop {
    static class Builder {
        Builder(String name) {}
        Builder price(int p) { return this; }
        Builder tag(String t) { return this; }
        Prop build() { return new Prop(); }
    }
    Prop withTag(String t) { return this; }
    String card() { return ""; }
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
