import java.io.*;
import java.util.*;

interface MatchRule {
    long score(long distance, long trips);
}

class CabService {
    CabService(MatchRule rule) {} // TODO

    boolean addCab(String cab, int x, int y) { return false; }

    int request(String rider, int x, int y, int now) { return 0; }

    boolean arrive(int trip) { return false; }

    boolean start(int trip) { return false; }

    long finish(int trip, int x, int y) { return 0; }

    long cancel(int trip, int now) { return 0; }

    boolean giveUp(int trip, int now) { return false; }

    String show(int trip) { return ""; }

    long owes(String rider) { return 0; }
}

// ---- The program around your classes. ----
class Near implements MatchRule {
    public long score(long distance, long trips) { return distance; }
}

class Fair implements MatchRule {
    private final int k;

    Fair(int k) { this.k = k; }

    public long score(long distance, long trips) { return distance + k * trips; }
}

public class Main {
    static String word(boolean ok) { return ok ? "yes" : "no"; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        List<CabService> services = new ArrayList<>();
        CabService service = new CabService(new Near());
        services.add(service);
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("near") || name.equals("fair")) {
                service = new CabService(name.equals("near") ? new Near() : new Fair(in.nextInt()));
                services.add(service);
                continue;
            }
            if (name.equals("use")) {
                service = services.get(in.nextInt() - 1);
                continue;
            }
            switch (name) {
                case "cab" -> out.append(word(service.addCab(in.next(), in.nextInt(), in.nextInt())));
                case "request" -> out.append(service.request(in.next(), in.nextInt(), in.nextInt(), in.nextInt()));
                case "arrive" -> out.append(word(service.arrive(in.nextInt())));
                case "start" -> out.append(word(service.start(in.nextInt())));
                case "finish" -> out.append(service.finish(in.nextInt(), in.nextInt(), in.nextInt()));
                case "cancel" -> out.append(service.cancel(in.nextInt(), in.nextInt()));
                case "giveup" -> out.append(word(service.giveUp(in.nextInt(), in.nextInt())));
                case "show" -> out.append(service.show(in.nextInt()));
                default -> out.append(service.owes(in.next()));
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
