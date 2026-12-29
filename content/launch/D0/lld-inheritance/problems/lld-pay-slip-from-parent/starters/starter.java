import java.io.*;
import java.util.*;

class Employee {
    Employee(int basic) {} // TODO

    void takeLeave(int days) {}

    List<Integer> parts() { return new ArrayList<>(); }

    int pay() { return 0; }

    String slip() { return ""; }
}

class Manager extends Employee {
    Manager(int basic, int team) { super(basic); }

    @Override
    List<Integer> parts() { return new ArrayList<>(); }
}

class Salesperson extends Employee {
    Salesperson(int basic, int sales) { super(basic); }

    @Override
    List<Integer> parts() { return new ArrayList<>(); }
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
