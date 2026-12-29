import java.io.*;
import java.util.*;

interface Clock {
    int now();
}

class Drive {
    Drive(Clock clock) {} // TODO

    boolean openSpace(String user, String folder) { return false; }

    boolean addFolder(String user, String item, String folder) { return false; }

    boolean addFile(String user, String item, String folder) { return false; }

    boolean share(String user, String item, String other, String right) { return false; }

    boolean move(String user, String item, String folder) { return false; }

    boolean remove(String user, String item) { return false; }

    boolean can(String user, String item, String right) { return false; }

    List<String> namesIn(String user, String folder) { return new ArrayList<>(); }

    String makeLink(String user, String item, String right, int minutes) { return ""; }

    boolean cutLink(String user, String link) { return false; }

    boolean canByLink(String link, String item, String right) { return false; }
}

// ---- The program around your classes. ----
class HandClock implements Clock {
    int minute = 0;

    public int now() { return minute; }
}

public class Main {
    static String or(String text, String other) { return text.isEmpty() ? other : text; }

    static String word(boolean ok) { return ok ? "yes" : "no"; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        HandClock clock = new HandClock();
        Map<String, Drive> drives = new HashMap<>();
        Drive d = new Drive(clock);
        drives.put("main", d);
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), a = in.next();
            if (name.equals("drive")) {
                d = drives.computeIfAbsent(a, k -> new Drive(clock));
                continue;
            }
            if (name.equals("pass")) {
                clock.minute += Integer.parseInt(a);
                continue;
            }
            String b = in.next();
            System.out.println(switch (name) {
                case "space" -> word(d.openSpace(a, b));
                case "folder" -> word(d.addFolder(a, b, in.next()));
                case "file" -> word(d.addFile(a, b, in.next()));
                case "share" -> word(d.share(a, b, in.next(), in.next()));
                case "move" -> word(d.move(a, b, in.next()));
                case "remove" -> word(d.remove(a, b));
                case "can" -> word(d.can(a, b, in.next()));
                case "names" -> or(String.join(" ", d.namesIn(a, b)), "-");
                case "link" -> or(d.makeLink(a, b, in.next(), in.nextInt()), "denied");
                case "cut" -> word(d.cutLink(a, b));
                default -> word(d.canByLink(a, b, in.next()));
            });
        }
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
