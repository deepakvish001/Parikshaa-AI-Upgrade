import java.io.*;
import java.util.*;

interface CashRule {
    int payable(int amount);
}

class RoundUp implements CashRule {
    private int step;

    RoundUp(int step) { this.step = step; }

    void setStep(int step) { this.step = step; }

    public int payable(int amount) { return (amount + step - 1) / step * step; }
}

class LibraryDesk {
    private final CashRule cash;
    private int rate = 2;

    LibraryDesk(CashRule cash) { this.cash = cash; }

    void setRate(int rate) { this.rate = rate; }

    int fine(int days) {
        int amount = Math.max(0, days - 3) * rate;
        if (days > 14) amount += 50;
        return cash.payable(amount);
    }
}

class MessDesk {
    private final CashRule cash;
    private int freeDays = 3;

    MessDesk(CashRule cash) { this.cash = cash; }

    void setFreeDays(int days) { this.freeDays = days; }

    int fine(int days) {
        int amount = Math.min(60, Math.max(0, days - freeDays) * 2);
        return cash.payable(amount);
    }
}

// ---- The program around your classes. ----
class Counter implements CashRule {
    private final CashRule inner;
    int asked = 0;

    Counter(CashRule inner) { this.inner = inner; }

    public int payable(int amount) {
        asked++;
        return inner.payable(amount);
    }
}

class Hostel {
    final RoundUp round = new RoundUp(5);
    final Counter cash = new Counter(round);
    final LibraryDesk library = new LibraryDesk(cash);
    final MessDesk mess = new MessDesk(cash);
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Hostel> hostels = new HashMap<>();
        Hostel here = new Hostel();
        hostels.put("main", here);
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "hostel" -> here = hostels.computeIfAbsent(in.next(), name -> new Hostel());
                case "step" -> here.round.setStep(in.nextInt());
                case "rate" -> here.library.setRate(in.nextInt());
                case "free" -> here.mess.setFreeDays(in.nextInt());
                case "library" -> out.append(here.library.fine(in.nextInt())).append('\n');
                case "mess" -> out.append(here.mess.fine(in.nextInt())).append('\n');
                default -> out.append(here.cash.asked).append('\n');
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
