import java.io.*;
import java.util.*;

class Person {
    Person(String name) {} // TODO

    String name() { return ""; }

    boolean follow(Person other) { return false; }

    boolean unfollow(Person other) { return false; }

    boolean block(Person other) { return false; }

    boolean unblock(Person other) { return false; }

    List<Person> following() { return new ArrayList<>(); }

    List<Person> followers() { return new ArrayList<>(); }

    List<Person> friends() { return new ArrayList<>(); }

    List<Person> suggestions() { return new ArrayList<>(); }
}

// ---- The program around your class. ----
public class Main {
    static final Map<String, Person> people = new HashMap<>();

    static Person person(String name) { return people.computeIfAbsent(name, Person::new); }

    static String word(boolean done) { return done ? "yes" : "no"; }

    static String row(List<Person> list) {
        List<String> names = new ArrayList<>();
        for (Person p : list) names.add(p.name());
        return names.isEmpty() ? "-" : String.join(" ", names);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        for (int q = in.nextInt(); q > 0; q--) {
            String what = in.next();
            Person a = person(in.next());
            out.append(switch (what) {
                case "follow" -> word(a.follow(person(in.next())));
                case "unfollow" -> word(a.unfollow(person(in.next())));
                case "block" -> word(a.block(person(in.next())));
                case "unblock" -> word(a.unblock(person(in.next())));
                case "following" -> row(a.following());
                case "followers" -> row(a.followers());
                case "friends" -> row(a.friends());
                default -> row(a.suggestions());
            }).append('\n');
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
