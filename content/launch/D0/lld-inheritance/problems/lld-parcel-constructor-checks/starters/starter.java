import java.io.*;
import java.util.*;

interface Desk {
    int nextNumber();
}

class Parcel {
    Parcel(Desk desk, int weight) {} // TODO

    int number() { return 0; }

    int charge() { return 0; }
}

class FragileParcel extends Parcel {
    FragileParcel(Desk desk, int weight, int layers) { super(desk, weight); }

    @Override
    int charge() { return 0; }
}

class ColdParcel extends Parcel {
    ColdParcel(Desk desk, int weight, int hours) { super(desk, weight); }

    @Override
    int charge() { return 0; }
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
