import java.io.*;
import java.util.*;
import java.util.function.*;

class Booth {
    /** Sends one reading; returns the status of the last call. */
    static String deliver(Supplier<String> call, IntConsumer sleep, IntSupplier jitter, int base, int cap, int limit) {
        String status = call.get();
        int full = Math.min(base, cap);
        for (int calls = 1; calls < limit && (status.equals("busy") || status.equals("lost")); calls++) {
            sleep.accept(full * jitter.getAsInt() / 100);
            full = Math.min(2 * full, cap);
            status = call.get();
        }
        return status;
    }
}

// ---- The program around your function. ----
public class Main {
    static long clock = 0;
    static int used = 0;

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        int base = Integer.parseInt(s[0]), cap = Integer.parseInt(s[1]), limit = Integer.parseInt(s[2]);
        String[] numbers = in.readLine().split(" ");
        IntConsumer sleep = ms -> clock += ms;
        IntSupplier jitter = () -> Integer.parseInt(numbers[used++ % numbers.length]);
        StringBuilder out = new StringBuilder();
        for (int i = 2; i < q; i++) {
            String[] plan = in.readLine().split(" "); // the name, then the calls
            List<Long> begins = new ArrayList<>();
            Supplier<String> call = () -> {
                begins.add(clock);
                String[] now = plan[Math.min(begins.size(), plan.length - 1)].split(":");
                clock += Integer.parseInt(now[1]);
                return now[0];
            };
            String status = Booth.deliver(call, sleep, jitter, base, cap, limit);
            out.append(plan[0]).append(" ").append(status).append(" calls");
            for (long begin : begins) out.append(" ").append(begin);
            out.append(" end ").append(clock).append("\n");
        }
        System.out.print(out);
    }
}
