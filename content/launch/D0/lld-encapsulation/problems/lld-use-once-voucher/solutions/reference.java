import java.io.*;
import java.util.*;

class Voucher {
    private final String code;
    private final int worth;
    private String state = "fresh";
    private int wrong = 0;

    Voucher(String code, int worth) {
        this.code = code;
        this.worth = worth;
    }

    int redeem(String attempt) {
        if (!state.equals("fresh")) return 0;
        if (attempt.equals(code)) {
            state = "used";
            return worth;
        }
        if (++wrong == 3) state = "blocked";
        return 0;
    }

    String state() { return state; }

    String label() {
        int hidden = code.length() - 2;
        return "*".repeat(hidden) + code.substring(hidden);
    }

    boolean sameCode(Voucher other) { return code.equals(other.code); }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Voucher> vouchers = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), who = in.next();
            if (name.equals("make")) {
                vouchers.put(who, new Voucher(in.next(), in.nextInt()));
                continue;
            }
            Voucher voucher = vouchers.get(who);
            switch (name) {
                case "redeem" -> out.append(voucher.redeem(in.next()));
                case "same" -> out.append(voucher.sameCode(vouchers.get(in.next())) ? "yes" : "no");
                case "state" -> out.append(voucher.state());
                default -> out.append(voucher.label());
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
