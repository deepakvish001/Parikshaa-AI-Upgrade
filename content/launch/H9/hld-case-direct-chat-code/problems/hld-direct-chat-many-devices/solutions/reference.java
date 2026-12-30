import java.io.*;
import java.util.*;

/** One message as sync returns it. */
record Message(int number, String text) {}

class Chat {
    private record Sent(String sender, String text) {}
    private record Press(String device, String key) {}

    private final Map<String, List<String>> devices;
    private final int batch;
    private final Map<String, String> owner = new HashMap<>();
    private final Map<String, Integer> saved = new HashMap<>();
    private final Map<String, Integer> seen = new HashMap<>();
    private final List<Sent> log = new ArrayList<>(); // message n is at n - 1
    private final Map<Press, Integer> numbers = new HashMap<>();

    Chat(Map<String, List<String>> devices, int batch) {
        this.devices = devices;
        this.batch = batch;
        devices.forEach((person, own) -> own.forEach(device -> owner.put(device, person)));
    }

    int send(String device, String key, String text) {
        return numbers.computeIfAbsent(new Press(device, key), press -> {
            log.add(new Sent(owner.get(device), text));
            return log.size();
        });
    }

    List<Message> sync(String device, int upto) {
        saved.merge(device, upto, Math::max);
        List<Message> part = new ArrayList<>();
        for (int i = upto; i < log.size() && part.size() < batch; i++) part.add(new Message(i + 1, log.get(i).text));
        return part;
    }

    void read(String device, int upto) {
        seen.merge(device, upto, Math::max);
        saved.merge(device, upto, Math::max);
    }

    /** The highest number that any device of this person has named. */
    private int furthest(Map<String, Integer> said, String person) {
        return devices.get(person).stream().mapToInt(device -> said.getOrDefault(device, 0)).max().orElse(0);
    }

    String mark(int number) {
        String sender = log.get(number - 1).sender;
        String other = devices.keySet().stream().filter(person -> !person.equals(sender)).findFirst().orElseThrow();
        if (furthest(seen, other) >= number) return "read";
        return furthest(saved, other) >= number ? "delivered" : "sent";
    }

    int unread(String person) {
        int count = 0;
        for (Sent message : log.subList(furthest(seen, person), log.size())) if (!message.sender.equals(person)) count++;
        return count;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        int batch = Integer.parseInt(in.readLine().trim());
        Map<String, List<String>> devices = new LinkedHashMap<>();
        for (int i = 0; i < 2; i++) {
            List<String> names = List.of(in.readLine().trim().split(" "));
            devices.put(names.get(0), names.subList(1, names.size()));
        }
        Chat chat = new Chat(devices, batch);
        StringBuilder out = new StringBuilder();
        for (int i = 3; i < q; i++) {
            String[] w = in.readLine().split(" ");
            switch (w[0]) {
                case "send" -> out.append(w[1] + " " + chat.send(w[1], w[2], w[3]) + "\n");
                case "sync" -> {
                    List<Message> got = chat.sync(w[1], Integer.parseInt(w[2]));
                    out.append(w[1]).append(got.isEmpty() ? ": -" : ":");
                    for (Message m : got) out.append(" " + m.number() + "=" + m.text());
                    out.append("\n");
                }
                case "read" -> chat.read(w[1], Integer.parseInt(w[2]));
                case "mark" -> out.append(w[1] + " " + chat.mark(Integer.parseInt(w[1])) + "\n");
                default -> out.append(w[1] + " " + chat.unread(w[1]) + "\n");
            }
        }
        System.out.print(out);
    }
}
