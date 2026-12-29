import java.io.*;
import java.util.*;

class Person {
    private final String name;
    private final List<Person> following = new ArrayList<>();
    private final List<Person> followers = new ArrayList<>();
    private final List<Person> blocked = new ArrayList<>();

    Person(String name) { this.name = name; }

    String name() { return name; }

    boolean follow(Person other) {
        if (other == this || following.contains(other) || apart(other)) return false;
        following.add(other);
        other.followers.add(this);
        return true;
    }

    boolean unfollow(Person other) {
        if (!following.remove(other)) return false;
        other.followers.remove(this);
        return true;
    }

    boolean block(Person other) {
        if (other == this || blocked.contains(other)) return false;
        blocked.add(other);
        unfollow(other);
        other.unfollow(this);
        return true;
    }

    boolean unblock(Person other) { return blocked.remove(other); }

    List<Person> following() { return new ArrayList<>(following); }

    List<Person> followers() { return new ArrayList<>(followers); }

    List<Person> friends() {
        List<Person> both = following();
        both.retainAll(followers);
        return both;
    }

    List<Person> suggestions() {
        Map<Person, Integer> votes = new HashMap<>();
        for (Person friend : friends())
            for (Person p : friend.following)
                if (p != this && !following.contains(p) && !apart(p)) votes.merge(p, 1, Integer::sum);
        List<Person> found = new ArrayList<>(votes.keySet());
        found.sort((a, b) -> votes.get(a).equals(votes.get(b))
            ? a.name.compareTo(b.name) : votes.get(b) - votes.get(a));
        return found;
    }

    private boolean apart(Person other) { return blocked.contains(other) || other.blocked.contains(this); }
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
