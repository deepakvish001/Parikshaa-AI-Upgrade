import java.io.*;
import java.util.*;

class Tariff {
    static int mb, mk, bb, bk;
}

interface Metro {
    default long fare(int km) {
        return Tariff.mb + (long) Tariff.mk * km;
    }

    default String line() {
        return "METRO";
    }
}

interface Bus {
    default long fare(int km) {
        return Tariff.bb + (long) Tariff.bk * km;
    }

    default String line() {
        return "BUS";
    }
}

class SmartCard implements Metro, Bus {
    private final ArrayList<Long> paid = new ArrayList<>();

    @Override
    public long fare(int km) {
        return Math.min(Metro.super.fare(km), Bus.super.fare(km));
    }

    @Override
    public String line() {
        return Metro.super.line() + "+" + Bus.super.line();
    }

    String cheaper(int km) {
        return Metro.super.fare(km) <= Bus.super.fare(km) ? Metro.super.line() : Bus.super.line();
    }

    void ride(int km) {
        long f = fare(km);
        paid.add(f);
    }

    long total() {
        long spent = 0;
        for (long x : paid) spent += x;
        return spent;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        Tariff.mb = in.nextInt();
        Tariff.mk = in.nextInt();
        Tariff.bb = in.nextInt();
        Tariff.bk = in.nextInt();
        int q = in.nextInt();
        SmartCard card = new SmartCard();
        Metro asMetro = card;
        Bus asBus = card;
        StringBuilder out = new StringBuilder();
        out.append(card.line()).append('\n');
        while (q-- > 0) {
            int kind = in.nextInt();
            if (kind == 2) {
                out.append(card.total()).append('\n');
                continue;
            }
            int km = in.nextInt();
            if (kind == 1) {
                card.ride(km);
            } else {
                out.append(card.cheaper(km)).append(' ').append(asMetro.fare(km)).append(' ').append(asBus.fare(km)).append('\n');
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
