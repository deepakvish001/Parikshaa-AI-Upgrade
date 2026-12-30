import java.io.*;
import java.util.*;

class WakeCalls {
    private record Call(int at, int number, String seat) {}

    private final PriorityQueue<Call> heap = // dead entries too
        new PriorityQueue<>(Comparator.comparingInt(Call::at).thenComparingInt(Call::number));
    private final Map<String, Integer> live = new HashMap<>(); // seat -> the number of its present booking
    private int number = 0;

    void book(int now, String seat, int at) {
        live.put(seat, ++number);
        heap.add(new Call(at, number, seat));
    }

    boolean cancel(int now, String seat) {
        return live.remove(seat) != null;
    }

    /** The earliest live booking, or null; dead entries on the top are thrown away. */
    private Call earliest() {
        while (!heap.isEmpty() && live.getOrDefault(heap.peek().seat(), 0) != heap.peek().number()) heap.poll();
        return heap.peek();
    }

    List<String> due(int now, int limit) {
        List<String> out = new ArrayList<>();
        while (out.size() < limit) {
            Call call = earliest();
            if (call == null || call.at() > now) break;
            heap.poll();
            live.remove(call.seat());
            out.add(call.seat());
        }
        return out;
    }

    /** The method wait of the statement: the seconds to sleep, or null. */
    Integer waitTime(int now) {
        Call call = earliest();
        return call == null ? null : (Integer) Math.max(0, call.at() - now);
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        WakeCalls calls = new WakeCalls();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            if (w[0].equals("book")) {
                calls.book(now, w[2], Integer.parseInt(w[3]));
            } else if (w[0].equals("cancel")) {
                out.append(calls.cancel(now, w[2]) ? "cancelled\n" : "no booking\n");
            } else if (w[0].equals("due")) {
                List<String> seats = calls.due(now, Integer.parseInt(w[2]));
                out.append("call ").append(seats.isEmpty() ? "-" : String.join(" ", seats)).append("\n");
            } else {
                Integer seconds = calls.waitTime(now);
                out.append("sleep ").append(seconds == null ? "-" : seconds.toString()).append("\n");
            }
        }
        System.out.print(out);
    }
}
