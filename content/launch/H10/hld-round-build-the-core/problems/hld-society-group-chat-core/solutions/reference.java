import java.io.*;
import java.util.*;

interface Push {
    void send(String user, String group, int number, String text);
}

class Chat {
    private final Push push;
    private final Map<String, Group> groups = new TreeMap<>();
    private final Set<String> awake = new HashSet<>();

    private record Message(String user, String text) {}

    private static class Marks {
        int got, read;

        Marks(int last) { got = read = last; }
    }

    private static class Group {
        final List<Message> log = new ArrayList<>(); // message n at place n - 1
        final Map<String, Marks> members = new HashMap<>();
        final Map<List<String>, Integer> given = new HashMap<>(); // user and id: number

        /** The numbers of all messages by others above a mark. */
        List<Integer> above(String user, int mark) {
            List<Integer> out = new ArrayList<>();
            for (int n = mark + 1; n <= log.size(); n++) if (!log.get(n - 1).user.equals(user)) out.add(n);
            return out;
        }
    }

    Chat(Push push) { this.push = push; }

    private Group group(String name) { return groups.computeIfAbsent(name, g -> new Group()); }

    void join(String group, String user) {
        Group g = group(group);
        g.members.putIfAbsent(user, new Marks(g.log.size()));
    }

    void leave(String group, String user) { group(group).members.remove(user); }

    int post(String group, String user, String id, String text) {
        Group g = group(group);
        if (!g.members.containsKey(user)) return 0;
        Integer before = g.given.get(List.of(user, id));
        if (before != null) return before;
        g.log.add(new Message(user, text));
        int number = g.log.size();
        g.given.put(List.of(user, id), number);
        for (String member : g.members.keySet())
            if (!member.equals(user) && awake.contains(member)) push.send(member, group, number, text);
        return number;
    }

    void online(String user) {
        awake.add(user);
        groups.forEach((name, g) -> {
            Marks marks = g.members.get(user);
            if (marks != null) for (int n : g.above(user, marks.got)) push.send(user, name, n, g.log.get(n - 1).text);
        });
    }

    void offline(String user) { awake.remove(user); }

    void got(String user, String group, int number) {
        Group g = group(group);
        Marks marks = g.members.get(user);
        if (marks != null) marks.got = Math.max(marks.got, Math.min(number, g.log.size()));
    }

    void read(String user, String group, int number) {
        got(user, group, number);
        Group g = group(group);
        Marks marks = g.members.get(user);
        if (marks != null) marks.read = Math.max(marks.read, Math.min(number, g.log.size()));
    }

    Map<String, Integer> unread(String user) {
        Map<String, Integer> counts = new HashMap<>();
        groups.forEach((name, g) -> {
            Marks marks = g.members.get(user);
            int count = marks == null ? 0 : g.above(user, marks.read).size();
            if (count > 0) counts.put(name, count);
        });
        return counts;
    }
}

// ---- The program around your class: it plays the phones and the network. ----
public class Main {
    record Sent(String user, String line) {}

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<Sent> pushes = new ArrayList<>();
        Chat chat = new Chat((user, group, number, text) -> pushes.add(new Sent(user, user + " " + group + " " + number + " " + text)));
        StringBuilder out = new StringBuilder();
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] w = in.readLine().split(" ");
            switch (w[0]) {
                case "join" -> chat.join(w[1], w[2]);
                case "leave" -> chat.leave(w[1], w[2]);
                case "online" -> chat.online(w[1]);
                case "offline" -> chat.offline(w[1]);
                case "got" -> chat.got(w[1], w[2], Integer.parseInt(w[3]));
                case "read" -> chat.read(w[1], w[2], Integer.parseInt(w[3]));
                case "post" -> {
                    int number = chat.post(w[1], w[2], w[3], w[4]);
                    out.append(number == 0 ? "refused" : w[1] + " " + number).append("\n");
                    pushes.sort(Comparator.comparing(Sent::user));
                }
                default -> {
                    StringJoiner counts = new StringJoiner(" ").setEmptyValue("nothing");
                    new TreeMap<>(chat.unread(w[1])).forEach((group, count) -> counts.add(group + "=" + count));
                    out.append(w[1]).append(" ").append(counts).append("\n");
                }
            }
            for (Sent push : pushes) out.append("  to ").append(push.line()).append("\n");
            pushes.clear();
        }
        System.out.print(out);
    }
}
