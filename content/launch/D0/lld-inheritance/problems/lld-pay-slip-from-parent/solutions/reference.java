import java.io.*;
import java.util.*;

class Employee {
    private final int basic;
    private int leave = 0;

    Employee(int basic) { this.basic = basic; }

    void takeLeave(int days) { leave = Math.min(30, leave + days); }

    List<Integer> parts() {
        int left = basic / 30 * (30 - leave);
        return new ArrayList<>(List.of(left, left * 20 / 100));
    }

    int pay() {
        int sum = 0;
        for (int part : parts()) sum += part;
        return sum;
    }

    String slip() {
        StringJoiner text = new StringJoiner(" + ");
        for (int part : parts()) text.add(String.valueOf(part));
        return text + " = " + pay();
    }
}

class Manager extends Employee {
    private final int team;

    Manager(int basic, int team) {
        super(basic);
        this.team = team;
    }

    @Override
    List<Integer> parts() {
        List<Integer> all = super.parts();
        all.add(500 * team);
        return all;
    }
}

class Salesperson extends Employee {
    private final int sales;

    Salesperson(int basic, int sales) {
        super(basic);
        this.sales = sales;
    }

    @Override
    List<Integer> parts() {
        List<Integer> all = super.parts();
        all.add(sales * 2 / 100);
        return all;
    }
}

// ---- The program around your classes. ----
class Director extends Manager {
    Director(int basic, int team) { super(basic, team); }

    @Override
    List<Integer> parts() {
        List<Integer> all = new ArrayList<>(super.parts());
        all.add(5000);
        return all;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Employee> staff = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String word = in.next(), name = in.next();
            switch (word) {
                case "employee" -> staff.put(name, new Employee(in.nextInt()));
                case "manager" -> staff.put(name, new Manager(in.nextInt(), in.nextInt()));
                case "sales" -> staff.put(name, new Salesperson(in.nextInt(), in.nextInt()));
                case "director" -> staff.put(name, new Director(in.nextInt(), in.nextInt()));
                case "leave" -> staff.get(name).takeLeave(in.nextInt());
                case "parts" -> {
                    List<Integer> got = staff.get(name).parts();
                    StringJoiner text = new StringJoiner(" ");
                    for (int part : got) text.add(String.valueOf(part));
                    out.append(text).append('\n');
                    got.clear();
                }
                case "pay" -> out.append(staff.get(name).pay()).append('\n');
                default -> out.append(staff.get(name).slip()).append('\n');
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
