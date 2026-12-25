import java.io.*;
import java.util.*;

class Pack {
    private final int goods;
    private final int weight;

    Pack(int goods, int grams) {
        this.goods = goods;
        this.weight = grams;
    }

    int cost() {
        return goods;
    }

    int grams() {
        return weight;
    }

    String label() {
        return "item";
    }
}

class BoxPack extends Pack {
    BoxPack(int goods, int grams) {
        super(goods, grams);
    }

    @Override
    int cost() {
        return super.cost() + 15;
    }

    @Override
    int grams() {
        return super.grams() + 200;
    }

    @Override
    String label() {
        return super.label() + "+box";
    }
}

class GiftBox extends BoxPack {
    private final int card;

    GiftBox(int goods, int grams, int card) {
        super(goods, grams);
        this.card = card;
    }

    @Override
    int cost() {
        int box = super.cost();
        return box + card + (box + card) / 10;
    }

    @Override
    int grams() {
        return super.grams() + 50;
    }

    @Override
    String label() {
        return super.label() + "+gift";
    }
}

class CourierBox extends GiftBox {
    private final int km;

    CourierBox(int goods, int grams, int card, int km) {
        super(goods, grams, card);
        this.km = km;
    }

    @Override
    int cost() {
        return super.cost() + km * ((grams() + 499) / 500);
    }

    @Override
    String label() {
        return super.label() + "+post";
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            int type = in.nextInt(), goods = in.nextInt(), grams = in.nextInt();
            Pack p;
            if (type == 0) p = new Pack(goods, grams);
            else if (type == 1) p = new BoxPack(goods, grams);
            else if (type == 2) p = new GiftBox(goods, grams, in.nextInt());
            else p = new CourierBox(goods, grams, in.nextInt(), in.nextInt());
            out.append(p.label()).append(' ').append(p.cost()).append(' ').append(p.grams()).append('\n');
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
