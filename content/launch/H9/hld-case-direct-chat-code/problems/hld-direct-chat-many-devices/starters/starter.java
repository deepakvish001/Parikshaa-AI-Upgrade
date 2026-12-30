import java.io.*;
import java.util.*;

/** One message as sync returns it. */
record Message(int number, String text) {}

class Chat {
    Chat(Map<String, List<String>> devices, int batch) {
        // TODO: the messages, and what each device has said
    }

    int send(String device, String key, String text) {
        return 0;
    }

    List<Message> sync(String device, int saved) {
        return new ArrayList<>();
    }

    void read(String device, int upto) {
    }

    String mark(int number) {
        return "sent";
    }

    int unread(String person) {
        return 0;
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
