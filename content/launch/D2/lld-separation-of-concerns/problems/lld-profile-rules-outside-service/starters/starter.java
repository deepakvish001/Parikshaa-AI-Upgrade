import java.io.*;
import java.util.*;

class Profile {
    final String name, city;
    final int age;

    Profile(String name, int age, String city) {
        this.name = name;
        this.age = age;
        this.city = city;
    }
}

interface Rule {
    String problem(Profile profile);
}

interface ProfileStore {
    void put(Profile profile);
}

class NameRule implements Rule {
    NameRule(int least, int most) {} // TODO

    public String problem(Profile profile) { return ""; }
}

class AgeRule implements Rule {
    AgeRule(int least) {}

    public String problem(Profile profile) { return ""; }
}

class ProfileService {
    // The old service: its rules are written inside save.
    private final ProfileStore store;

    ProfileService(List<Rule> rules, ProfileStore store) { this.store = store; }

    List<String> check(Profile profile) { return new ArrayList<>(); }

    List<String> save(Profile profile) {
        if (profile.name.length() < 4) return List.of("short-name");
        if (profile.name.length() > 12) return List.of("long-name");
        if (profile.age < 21) return List.of("too-young");
        store.put(profile);
        return List.of();
    }
}

// ---- The program around your classes. ----
class CityRule implements Rule {
    private final String city;

    CityRule(String city) { this.city = city; }

    public String problem(Profile profile) { return profile.city.equals(city) ? "" : "wrong-city"; }
}

class CountingStore implements ProfileStore {
    int puts = 0;
    String last = "-";

    public void put(Profile profile) {
        puts++;
        last = profile.name;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        CountingStore store = new CountingStore();
        List<Rule> rules = new ArrayList<>();
        ProfileService service = new ProfileService(rules, store);
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            switch (name) {
                case "name" -> rules.add(new NameRule(in.nextInt(), in.nextInt()));
                case "age" -> rules.add(new AgeRule(in.nextInt()));
                case "city" -> rules.add(new CityRule(in.next()));
                case "clear" -> rules.clear();
                case "open" -> service = new ProfileService(rules, store);
                case "stored" -> out.append(store.puts).append(' ').append(store.last).append('\n');
                default -> {
                    Profile profile = new Profile(in.next(), in.nextInt(), in.next());
                    List<String> problems = name.equals("check") ? service.check(profile) : service.save(profile);
                    out.append(problems.isEmpty() ? "ok" : String.join(" ", problems)).append('\n');
                }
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
