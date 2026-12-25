import java.io.*;
import java.util.*;

interface MessPlan {
    int meals();

    default int bill(int rate) {
        return Math.max(meals(), 10) * rate;
    }

    static int total(MessPlan[] plans, int rate) {
        int sum = 0;
        for (MessPlan p : plans) sum += p.meals();
        return Math.max(sum, 10) * rate;
    }
}

class Regular implements MessPlan {
    private final int eaten;

    Regular(int eaten) { this.eaten = eaten; }

    public int meals() { return eaten; }
}

class Scholar implements MessPlan {
    private final int eaten;

    Scholar(int eaten) { this.eaten = eaten; }

    public int meals() { return eaten; }

    @Override
    public int bill(int rate) { return eaten * rate / 2; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int rate = in.nextInt();
        MessPlan[] plans = new MessPlan[n];
        for (int i = 0; i < n; i++) {
            String kind = in.next();
            int meals = in.nextInt();
            plans[i] = kind.equals("S") ? new Scholar(meals) : new Regular(meals);
        }
        StringBuilder out = new StringBuilder();
        for (MessPlan p : plans) out.append(p.bill(rate)).append('\n');
        out.append(MessPlan.total(plans, rate));
        System.out.println(out);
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
