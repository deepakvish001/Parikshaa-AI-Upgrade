import java.io.*;
import java.util.*;

enum PayResult { PAID, TRY_LATER, REFUSED }

interface PaymentGate {
    PayResult pay(String bill, long amount);
}

interface SwiftPay {
    int charge(String ref, long paise);
}

interface BankPost {
    String post(long rupees, String ref);
}

class SwiftPayGate implements PaymentGate {
    final SwiftPay api;

    SwiftPayGate(SwiftPay api) { this.api = api; }

    public PayResult pay(String bill, long amount) { return PayResult.REFUSED; } // TODO
}

class BankPostGate implements PaymentGate {
    final BankPost api;

    BankPostGate(BankPost api) { this.api = api; }

    public PayResult pay(String bill, long amount) { return PayResult.REFUSED; }
}

class Billing {
    private final PaymentGate gate;
    private final Set<String> paid = new HashSet<>();
    private long collected = 0;

    Billing(PaymentGate gate) { this.gate = gate; }

    String charge(String bill, long amount) {
        if (paid.contains(bill)) return "already";
        if (gate instanceof SwiftPayGate) {
            for (int turn = 0; turn < 3; turn++) {
                int code = ((SwiftPayGate) gate).api.charge(bill, amount * 100);
                if (code == 0) {
                    paid.add(bill);
                    collected += amount;
                    return "paid";
                }
                if (code != 91 && code != 96) return "refused";
            }
            return "later";
        }
        return "refused";
    }

    long collected() { return collected; }
}

// ---- The program around your classes. ----
class Answers {
    private final Deque<String> waiting = new ArrayDeque<>();
    final StringBuilder out = new StringBuilder();

    void add(String word) { waiting.add(word); }

    String next(String usual) { return waiting.isEmpty() ? usual : waiting.poll(); }

    void clear() { waiting.clear(); }
}

class SwiftLine implements SwiftPay {
    private final Answers answers;

    SwiftLine(Answers answers) { this.answers = answers; }

    public int charge(String ref, long paise) {
        int code = Integer.parseInt(answers.next("0"));
        answers.out.append("swift " + ref + " " + paise + ": " + code + "\n");
        return code;
    }
}

class BankLine implements BankPost {
    private final Answers answers;

    BankLine(Answers answers) { this.answers = answers; }

    public String post(long rupees, String ref) {
        String word = answers.next("done");
        answers.out.append("bank " + rupees + " " + ref + ": " + word + "\n");
        return word;
    }
}

class CashDesk implements PaymentGate {
    private final Answers answers;

    CashDesk(Answers answers) { this.answers = answers; }

    public PayResult pay(String bill, long amount) {
        String word = answers.next("paid");
        answers.out.append("cash " + bill + " " + amount + ": " + word + "\n");
        return word.equals("paid") ? PayResult.PAID
                : word.equals("later") ? PayResult.TRY_LATER : PayResult.REFUSED;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        Answers answers = new Answers();
        Billing billing = null;
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "use" -> {
                    answers.clear();
                    String kind = in.next();
                    billing = new Billing(kind.equals("swift") ? new SwiftPayGate(new SwiftLine(answers))
                            : kind.equals("bank") ? new BankPostGate(new BankLine(answers))
                            : new CashDesk(answers));
                }
                case "next" -> {
                    for (int k = in.nextInt(); k > 0; k--) answers.add(in.next());
                }
                case "charge" -> {
                    String word = billing.charge(in.next(), in.nextLong());
                    answers.out.append(word).append('\n');
                }
                default -> answers.out.append(billing.collected()).append('\n');
            }
        }
        System.out.print(answers.out);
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
