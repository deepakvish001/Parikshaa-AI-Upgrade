import java.io.*;
import java.util.*;
import java.util.function.Supplier;

public class Main {
    record Person(String name, boolean in, String van) {}

    record Van(String driver) {}

    static class Register {
        private final List<Person> people = new ArrayList<>();

        void sign(Person p) {
            people.removeIf(old -> old.name().equals(p.name()));
            people.add(p);
        }

        Optional<Person> find(String name) {
            return people.stream().filter(x -> x.name().equals(name)).findFirst();
        }

        String admit(String name, Map<String, Van> vans, Supplier<String> slip) {
            return find(name)
                    .filter(Person::in)
                    .map(Person::van)
                    .map(vans::get)
                    .map(Van::driver)
                    .orElseGet(slip);
        }
    }

    static int slips = 0;

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Register register = new Register();
        Map<String, Van> vans = new HashMap<>();
        Supplier<String> slip = () -> "TEMP-" + (++slips);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String kind = in.next();
            String first = in.next();
            if (kind.equals("p")) {
                boolean here = in.next().equals("in");
                String van = in.next();
                register.sign(new Person(first, here, van.equals("-") ? null : van));
            } else if (kind.equals("v")) {
                String driver = in.next();
                vans.put(first, new Van(driver.equals("-") ? null : driver));
            } else {
                out.append(register.admit(first, vans, slip)).append('\n');
            }
        }
        System.out.print(out);
        System.out.println(slips);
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
