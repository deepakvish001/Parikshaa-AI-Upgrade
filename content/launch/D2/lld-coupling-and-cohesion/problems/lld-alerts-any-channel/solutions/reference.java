import java.io.*;
import java.util.*;

interface Wire {
    void post(String to, String text);
}

interface Channel {
    boolean deliver(int level, String text);
}

class SmsChannel implements Channel {
    private final Wire wire;
    private final String phone;
    private final int most;

    SmsChannel(Wire wire, String phone, int most) {
        this.wire = wire;
        this.phone = phone;
        this.most = most;
    }

    public boolean deliver(int level, String text) {
        wire.post(phone, text.substring(0, Math.min(most, text.length())));
        return true;
    }
}

class MailChannel implements Channel {
    private final Wire wire;
    private final String address, tag;

    MailChannel(Wire wire, String address, String tag) {
        this.wire = wire;
        this.address = address;
        this.tag = tag;
    }

    public boolean deliver(int level, String text) {
        wire.post(address, "[" + tag + "] " + text);
        return true;
    }
}

class PagerChannel implements Channel {
    private final Wire wire;
    private final String number;
    private final int least;

    PagerChannel(Wire wire, String number, int least) {
        this.wire = wire;
        this.number = number;
        this.least = least;
    }

    public boolean deliver(int level, String text) {
        if (level < least) return false;
        wire.post(number, "L" + level + " " + text);
        return true;
    }
}

class AlertRouter {
    private final Map<String, Channel> channels = new LinkedHashMap<>();

    boolean attach(String name, Channel channel) { return channels.putIfAbsent(name, channel) == null; }

    boolean detach(String name) { return channels.remove(name) != null; }

    List<String> send(int level, String text) {
        List<String> took = new ArrayList<>();
        for (Map.Entry<String, Channel> e : channels.entrySet()) {
            if (e.getValue().deliver(level, text)) took.add(e.getKey());
        }
        return took;
    }
}

// ---- The program around your classes. ----
class DigestChannel implements Channel {
    private final Wire wire;
    private final String to;
    private final int size;
    private int seen = 0;

    DigestChannel(Wire wire, String to, int size) {
        this.wire = wire;
        this.to = to;
        this.size = size;
    }

    public boolean deliver(int level, String text) {
        if (++seen % size != 0) return false;
        wire.post(to, seen + " alerts");
        return true;
    }
}

public class Main {
    static Channel channel(Wire wire, String kind, String to, String setting) {
        return switch (kind) {
            case "sms" -> new SmsChannel(wire, to, Integer.parseInt(setting));
            case "mail" -> new MailChannel(wire, to, setting);
            case "pager" -> new PagerChannel(wire, to, Integer.parseInt(setting));
            default -> new DigestChannel(wire, to, Integer.parseInt(setting));
        };
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        Wire wire = (to, text) -> out.append(to).append(": \"").append(text).append("\"\n");
        AlertRouter router = new AlertRouter();
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] a = in.readLine().trim().split(" ", 3);
            if (a[0].equals("alert")) {
                List<String> took = router.send(Integer.parseInt(a[1]), a[2]);
                out.append("took ").append(took.isEmpty() ? "-" : String.join(" ", took));
            } else if (a[0].equals("drop")) {
                out.append(router.detach(a[1]) ? "ok" : "unknown");
            } else {
                String[] b = a[2].split(" ");
                out.append(router.attach(a[1], channel(wire, a[0], b[0], b[1])) ? "ok" : "taken");
            }
            out.append('\n');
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
