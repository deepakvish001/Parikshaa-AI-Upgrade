import java.io.*;
import java.util.*;

interface Member {
    String name();
    void receive(String from, String text);
}

interface Room {
    boolean join(Member member);
    boolean leave(String name);
    int broadcast(String from, String text);
    boolean whisper(String from, String to, String text);
}

class User implements Member {
    private final String name;
    private final Room room;
    private final List<String> inbox = new ArrayList<>();

    User(String name, Room room) {
        this.name = name;
        this.room = room;
    }

    public String name() { return name; }

    public void receive(String from, String text) { inbox.add(from + ":" + text); }

    int say(String text) { return room.broadcast(name, text); }

    boolean tell(String to, String text) { return room.whisper(name, to, text); }

    List<String> inbox() { return new ArrayList<>(inbox); }
}

class ChatRoom implements Room {
    private final Map<String, Member> members = new LinkedHashMap<>();

    public boolean join(Member member) { return members.putIfAbsent(member.name(), member) == null; }

    public boolean leave(String name) { return members.remove(name) != null; }

    public int broadcast(String from, String text) {
        if (!members.containsKey(from)) return 0;
        List<Member> others = new ArrayList<>(members.values());
        others.removeIf(m -> m.name().equals(from));
        for (Member m : others) m.receive(from, text);
        return others.size();
    }

    public boolean whisper(String from, String to, String text) {
        if (from.equals(to) || !members.containsKey(from) || !members.containsKey(to)) return false;
        members.get(to).receive(from, text);
        return true;
    }
}

// ---- The program around your classes. ----
class TapRoom implements Room {
    public boolean join(Member member) { return write("join " + member.name()); }
    public boolean leave(String name) { return write("leave " + name); }
    public int broadcast(String from, String text) {
        write("broadcast " + from + " " + text);
        return 9;
    }
    public boolean whisper(String from, String to, String text) { return write("whisper " + from + " " + to + " " + text); }
    private boolean write(String call) {
        Main.out.append("tap ").append(call).append('\n');
        return true;
    }
}

class Bot implements Member {
    private final String name;
    private final Room room;

    Bot(String name, Room room) {
        this.name = name;
        this.room = room;
    }

    public String name() { return name; }

    public void receive(String from, String text) {
        Main.out.append(name + " hears " + from + " " + text + "\n");
        if (text.equals("ping")) room.whisper(name, from, "pong");
        else if (text.equals("bye")) room.leave(name);
    }
}

public class Main {
    static final StringBuilder out = new StringBuilder();

    static String yes(boolean b) { return b ? "yes" : "no"; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        Map<String, Room> rooms = Map.of("a", new ChatRoom(), "b", new ChatRoom(), "tap", new TapRoom());
        Map<String, Member> people = new HashMap<>();
        Map<String, Room> home = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String c = in.next(), name = in.next();
            String answer;
            if (c.equals("user") || c.equals("bot")) {
                Room room = rooms.get(in.next());
                home.put(name, room);
                people.put(name, c.equals("user") ? new User(name, room) : new Bot(name, room));
            }
            if (c.equals("say")) answer = "" + ((User) people.get(name)).say(in.next());
            else if (c.equals("tell")) answer = yes(((User) people.get(name)).tell(in.next(), in.next()));
            else if (c.equals("inbox")) {
                List<String> got = ((User) people.get(name)).inbox();
                answer = got.isEmpty() ? "-" : String.join(" ", got);
                got.clear();
            } else if (c.equals("leave")) answer = yes(home.get(name).leave(name));
            else answer = yes(home.get(name).join(people.get(name)));
            out.append(answer).append('\n');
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
