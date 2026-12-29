import java.io.*;
import java.util.*;

interface Listener {
    void hear(String message);
}

class Channel {
    private final List<Listener> listeners = new ArrayList<>();
    private final Deque<String> waiting = new ArrayDeque<>();
    private boolean telling = false;

    boolean join(Listener listener) { return !listeners.contains(listener) && listeners.add(listener); }

    boolean leave(Listener listener) { return listeners.remove(listener); }

    int size() { return listeners.size(); }

    void say(String message) {
        waiting.add(message);
        if (telling) return;
        telling = true;
        while (!waiting.isEmpty()) {
            String now = waiting.poll();
            for (Listener l : new ArrayList<>(listeners)) l.hear(now);
        }
        telling = false;
    }
}

class OnceListener implements Listener {
    private final Channel channel;
    private final Listener inner;

    OnceListener(Channel channel, Listener inner) {
        this.channel = channel;
        this.inner = inner;
    }

    public void hear(String message) {
        channel.leave(this);
        inner.hear(message);
    }
}

// ---- The program around your classes. ----
class Actor implements Listener {
    private final String name;
    private final Channel channel;
    private final Map<String, Listener> people;
    private final List<String> log;
    private final Map<String, List<String[]>> acts = new HashMap<>();

    Actor(String name, Channel channel, Map<String, Listener> people, List<String> log) {
        this.name = name;
        this.channel = channel;
        this.people = people;
        this.log = log;
    }

    void act(String message, String verb, String word) {
        acts.computeIfAbsent(message, k -> new ArrayList<>()).add(new String[] {verb, word});
    }

    public void hear(String message) {
        log.add(name + ":" + message);
        List<String[]> mine = acts.remove(message);
        if (mine == null) return;
        for (String[] act : mine) {
            if (act[0].equals("say")) channel.say(act[1]);
            else if (act[0].equals("join")) channel.join(people.get(act[1]));
            else channel.leave(people.get(act[1]));
        }
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Channel channel = new Channel();
        Map<String, Listener> people = new HashMap<>();
        List<String> log = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next();
            if (command.equals("size")) {
                out.append(channel.size()).append('\n');
                continue;
            }
            String word = in.next();
            switch (command) {
                case "actor" -> people.put(word, new Actor(word, channel, people, log));
                case "once" -> people.put(word, new OnceListener(channel, people.get(in.next())));
                case "act" -> ((Actor) people.get(word)).act(in.next(), in.next(), in.next());
                case "join" -> out.append(channel.join(people.get(word)) ? "yes\n" : "no\n");
                case "leave" -> out.append(channel.leave(people.get(word)) ? "yes\n" : "no\n");
                default -> {
                    log.clear();
                    channel.say(word);
                    out.append(log.isEmpty() ? "-" : String.join(" ", log)).append('\n');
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
