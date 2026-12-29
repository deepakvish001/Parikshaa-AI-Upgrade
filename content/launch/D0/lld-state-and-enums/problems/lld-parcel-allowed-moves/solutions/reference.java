import java.io.*;
import java.util.*;

enum Status { BOOKED, PICKED, HUB, OUT, DELIVERED, RETURNED, CANCELLED }

class Parcel {
    private static final Map<Status, List<Status>> ALLOWED = Map.of(
        Status.BOOKED, List.of(Status.PICKED, Status.CANCELLED),
        Status.PICKED, List.of(Status.HUB),
        Status.HUB, List.of(Status.OUT),
        Status.OUT, List.of(Status.HUB, Status.DELIVERED, Status.RETURNED));

    private Status status = Status.BOOKED;
    private int moves = 0;

    Status status() { return status; }

    boolean moveTo(Status wanted) {
        if (!allowed().contains(wanted)) return false;
        status = wanted;
        moves++;
        return true;
    }

    int moves() { return moves; }

    List<Status> nextStatuses() { return new ArrayList<>(allowed()); }

    boolean isClosed() { return allowed().isEmpty(); }

    private List<Status> allowed() { return ALLOWED.getOrDefault(status, List.of()); }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Parcel> parcels = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), name = in.next();
            Parcel parcel = parcels.get(name);
            switch (command) {
                case "new" -> parcels.put(name, new Parcel());
                case "move" -> out.append(parcel.moveTo(Status.valueOf(in.next())) ? "yes\n" : "no\n");
                case "status" -> out.append(parcel.status()).append(' ').append(parcel.moves()).append('\n');
                case "closed" -> out.append(parcel.isClosed() ? "yes\n" : "no\n");
                default -> {
                    List<Status> got = parcel.nextStatuses();
                    StringJoiner words = new StringJoiner(" ").setEmptyValue("-");
                    for (Status s : got) words.add(s.name());
                    out.append(words).append('\n');
                    got.clear();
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
