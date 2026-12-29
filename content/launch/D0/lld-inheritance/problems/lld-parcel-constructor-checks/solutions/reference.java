import java.io.*;
import java.util.*;

interface Desk {
    int nextNumber();
}

class Parcel {
    private final int weight, number;

    Parcel(Desk desk, int weight) {
        if (weight < 1 || weight > 30) throw new IllegalArgumentException("weight");
        this.weight = weight;
        this.number = desk.nextNumber();
    }

    int number() { return number; }

    int charge() { return 40 * weight; }
}

class FragileParcel extends Parcel {
    private final int layers;

    FragileParcel(Desk desk, int weight, int layers) {
        super(desk, weight);
        if (layers < 2) throw new IllegalArgumentException("layers");
        this.layers = layers;
    }

    @Override
    int charge() { return super.charge() + 15 * layers; }
}

class ColdParcel extends Parcel {
    private final int hours;

    ColdParcel(Desk desk, int weight, int hours) {
        super(desk, weight);
        if (hours < 1 || hours > 48) throw new IllegalArgumentException("hours");
        this.hours = hours;
    }

    @Override
    int charge() { return super.charge() + 5 * hours; }
}

// ---- The program around your classes. ----
class CountingDesk implements Desk {
    int given = 0;

    public int nextNumber() { return ++given; }
}

class GiftParcel extends FragileParcel {
    GiftParcel(Desk desk, int weight, int layers, int ribbon) {
        super(desk, weight, layers);
        if (ribbon < 1 || ribbon > 9) throw new IllegalArgumentException("ribbon");
    }

    @Override
    int charge() { return super.charge() + 10; }
}

public class Main {
    static Parcel make(String word, In in, Desk desk) throws IOException {
        int weight = in.nextInt();
        if (word.equals("plain")) return new Parcel(desk, weight);
        int second = in.nextInt();
        if (word.equals("fragile")) return new FragileParcel(desk, weight, second);
        if (word.equals("cold")) return new ColdParcel(desk, weight, second);
        return new GiftParcel(desk, weight, second, in.nextInt());
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        CountingDesk desk = new CountingDesk();
        for (int q = in.nextInt(); q > 0; q--) {
            String word = in.next();
            if (word.equals("given")) {
                out.append(desk.given).append('\n');
                continue;
            }
            try {
                Parcel parcel = make(word, in, desk);
                out.append(parcel.number()).append(' ').append(parcel.charge()).append('\n');
            } catch (IllegalArgumentException error) {
                out.append("refused ").append(error.getMessage()).append('\n');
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
