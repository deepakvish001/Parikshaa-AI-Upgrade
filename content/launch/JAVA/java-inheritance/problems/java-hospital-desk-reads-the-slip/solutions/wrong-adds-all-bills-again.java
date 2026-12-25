import java.io.*;
import java.util.*;

public class Main {
    static class Patient {
        final int age;
        Patient(int age) { this.age = age; }
    }

    static class Child extends Patient {
        Child(int age) { super(age); }
    }

    static class Desk {
        protected long money;
        java.util.LinkedList<Long> bills = new java.util.LinkedList<>();

        long fee(Patient p) {
            long cost = 100 + p.age;
            money += cost;
            bills.add(cost);
            return cost;
        }

        long fee(Child c) {
            long cost = 40 + c.age;
            money += cost;
            bills.add(cost);
            return cost;
        }

        long collected() {
            long sum = 0;
            for (int i = 0; i < bills.size(); i++) sum += bills.get(i);
            return sum + (money - sum);
        }
    }

    static class NightDesk extends Desk {
        @Override
        long fee(Patient p) {
            long cost = super.fee(p) + 50;
            money += 50;
            return cost;
        }

        @Override
        long fee(Child c) {
            long cost = super.fee(c) + 20;
            money += 20;
            return cost;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Desk day = new Desk();
        Desk night = new NightDesk();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            if (in.next().equals("t")) {
                out.append(day.collected()).append(' ').append(night.collected()).append('\n');
                continue;
            }
            Desk desk = in.next().equals("D") ? day : night;
            String slip = in.next();
            int age = in.nextInt();
            long cost;
            if (slip.equals("C")) {
                Child c = new Child(age);
                cost = desk.fee(c);
            } else {
                Patient p = slip.equals("H") ? new Child(age) : new Patient(age);
                cost = desk.fee(p);
            }
            out.append(cost).append('\n');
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
