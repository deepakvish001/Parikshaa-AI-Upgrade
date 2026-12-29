import java.io.*;
import java.util.*;

interface Notifier {
    String send(String to, String text);
}

class SmsVendor {
    final List<String> log;
    final Set<String> known = new HashSet<>();
    String trouble = "";
    int left = 0, tickets = 0;

    SmsVendor(List<String> log) { this.log = log; }

    int submit(String text, List<String> numbers) {
        log.add("submit:" + text + ":" + String.join(",", numbers));
        if (left > 0) {
            left--;
            return trouble.equals("busy") ? -2 : -7;
        }
        return known.containsAll(numbers) ? ++tickets : -1;
    }
}

class ChatError extends RuntimeException {
    final String code;

    ChatError(String code) {
        super(code);
        this.code = code;
    }
}

class ChatVendor {
    final List<String> log;
    final Set<String> known = new HashSet<>();
    String trouble = "";
    int left = 0, sessions = 0;

    ChatVendor(List<String> log) { this.log = log; }

    int open(String user) {
        log.add("open:" + user);
        if (!known.contains(user)) throw new ChatError("no-user");
        return ++sessions;
    }

    void push(int session, String text) {
        log.add("push:" + session + ":" + text);
        if (left > 0) {
            left--;
            throw new ChatError(trouble.equals("busy") ? "slow-down" : "line-cut");
        }
    }

    void close(int session) { log.add("close:" + session); }
}

class SmsNotifier implements Notifier {
    private final SmsVendor vendor;

    SmsNotifier(SmsVendor vendor) { this.vendor = vendor; }

    public String send(String to, String text) {
        int code = vendor.submit(text, List.of("+91" + to));
        if (code > 0) return "sent";
        return switch (code) {
            case -1 -> "bad-address";
            case -2 -> "busy";
            default -> "failed";
        };
    }
}

class ChatNotifier implements Notifier {
    private final ChatVendor vendor;

    ChatNotifier(ChatVendor vendor) { this.vendor = vendor; }

    public String send(String to, String text) {
        try {
            int session = vendor.open(to);
            try {
                vendor.push(session, text);
            } finally {
                vendor.close(session);
            }
            return "sent";
        } catch (ChatError error) {
            return switch (error.code) {
                case "no-user" -> "bad-address";
                case "slow-down" -> "busy";
                default -> "failed";
            };
        }
    }
}

class AlertDesk {
    private final List<Notifier> notifiers = new ArrayList<>();

    void addNotifier(Notifier notifier) { notifiers.add(notifier); }

    String alert(String to, String text) {
        String answer = "failed";
        for (Notifier notifier : notifiers) {
            answer = notifier.send(to, text);
            if (answer.equals("sent")) break;
        }
        return answer;
    }
}

// ---- The program around your classes. ----
class LetterBox implements Notifier {
    private final List<String> log;

    LetterBox(List<String> log) { this.log = log; }

    public String send(String to, String text) {
        log.add("letter:" + to + ":" + text);
        return text.length() <= 10 ? "sent" : "failed";
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        List<String> log = new ArrayList<>();
        AlertDesk desk = new AlertDesk();
        SmsVendor sms = new SmsVendor(log);
        ChatVendor chat = new ChatVendor(log);
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "new" -> {
                    log.clear();
                    desk = new AlertDesk();
                    sms = new SmsVendor(log);
                    chat = new ChatVendor(log);
                }
                case "add" -> {
                    switch (in.next()) {
                        case "sms" -> desk.addNotifier(new SmsNotifier(sms));
                        case "chat" -> desk.addNotifier(new ChatNotifier(chat));
                        default -> desk.addNotifier(new LetterBox(log));
                    }
                }
                case "know" -> {
                    if (in.next().equals("sms")) sms.known.add("+91" + in.next());
                    else chat.known.add(in.next());
                }
                case "trouble" -> {
                    if (in.next().equals("sms")) {
                        sms.trouble = in.next();
                        sms.left = in.nextInt();
                    } else {
                        chat.trouble = in.next();
                        chat.left = in.nextInt();
                    }
                }
                case "alert" -> out.append(desk.alert(in.next(), in.next())).append('\n');
                default -> {
                    out.append(log.isEmpty() ? "-" : String.join(" ", log)).append('\n');
                    log.clear();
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
