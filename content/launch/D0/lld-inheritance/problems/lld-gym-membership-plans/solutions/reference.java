import java.io.*;
import java.util.*;

class Plan {
    private final String name;
    private int fee;

    Plan(String name, int monthlyFee) {
        this.name = name;
        this.fee = monthlyFee;
    }

    int monthlyFee() { return fee; }

    void setMonthlyFee(int fee) { this.fee = fee; }

    int price(int months) { return fee * months; }

    String describe(int months) { return name + " " + months + " " + price(months); }
}

class StudentPlan extends Plan {
    StudentPlan(String name, int monthlyFee) { super(name, monthlyFee); }

    @Override
    int price(int months) { return monthlyFee() / 2 * months; }
}

class YearlyPlan extends Plan {
    YearlyPlan(String name, int monthlyFee) { super(name, monthlyFee); }

    @Override
    int price(int months) { return monthlyFee() * (months - months / 12 * 2); }
}

// ---- The program around your classes. ----
class TrialPlan extends Plan {
    TrialPlan(String name, int monthlyFee) { super(name, monthlyFee); }

    @Override
    int price(int months) { return monthlyFee() * (months - 1); }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Plan> plans = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String word = in.next(), name = in.next();
            switch (word) {
                case "plain" -> plans.put(name, new Plan(name, in.nextInt()));
                case "student" -> plans.put(name, new StudentPlan(name, in.nextInt()));
                case "yearly" -> plans.put(name, new YearlyPlan(name, in.nextInt()));
                case "trial" -> plans.put(name, new TrialPlan(name, in.nextInt()));
                case "setfee" -> plans.get(name).setMonthlyFee(in.nextInt());
                case "fee" -> out.append(plans.get(name).monthlyFee()).append('\n');
                case "price" -> out.append(plans.get(name).price(in.nextInt())).append('\n');
                default -> out.append(plans.get(name).describe(in.nextInt())).append('\n');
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
