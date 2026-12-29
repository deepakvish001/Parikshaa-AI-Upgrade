import java.io.*;
import java.util.*;

interface Subscriber {
    void receive(String issue);
}

class Inbox implements Subscriber {
    private final List<String> issues = new ArrayList<>();

    public void receive(String issue) { issues.add(issue); }

    List<String> received() { return new ArrayList<>(issues); }
}

class Newsletter {
    private final List<Subscriber> subscribers = new ArrayList<>();

    boolean join(Subscriber subscriber) {
        if (subscribers.contains(subscriber)) return false;
        return subscribers.add(subscriber);
    }

    boolean leave(Subscriber subscriber) { return subscribers.remove(subscriber); }

    int publish(String issue) {
        for (Subscriber s : subscribers) s.receive(issue);
        return subscribers.size();
    }
}

// ---- The program around your classes. ----
class Bell implements Subscriber {
    private final String name;
    private final List<String> rung;

    Bell(String name, List<String> rung) {
        this.name = name;
        this.rung = rung;
    }

    public void receive(String issue) { rung.add(name); }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Newsletter paper = new Newsletter();
        Map<String, Subscriber> people = new HashMap<>();
        List<String> rung = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), word = in.next();
            switch (command) {
                case "inbox" -> people.put(word, new Inbox());
                case "bell" -> people.put(word, new Bell(word, rung));
                case "join" -> out.append(paper.join(people.get(word)) ? "yes\n" : "no\n");
                case "leave" -> out.append(paper.leave(people.get(word)) ? "yes\n" : "no\n");
                case "publish" -> {
                    rung.clear();
                    out.append(paper.publish(word));
                    for (String name : rung) out.append(' ').append(name);
                    out.append('\n');
                }
                default -> {
                    List<String> issues = ((Inbox) people.get(word)).received();
                    out.append(issues.isEmpty() ? "-" : String.join(" ", issues)).append('\n');
                    issues.clear();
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
