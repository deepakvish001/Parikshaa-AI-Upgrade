import java.io.*;
import java.util.*;

interface Listener<T> {
    void on(T event);
}

class Bus<E> {
    private final Map<String, List<Listener<? super E>>> topics = new HashMap<>();

    boolean subscribe(String topic, Listener<? super E> l) {
        List<Listener<? super E>> list = topics.computeIfAbsent(topic, k -> new ArrayList<>());
        if (list.contains(l)) return false;
        list.add(l);
        return true;
    }

    boolean unsubscribe(String topic, Listener<? super E> l) {
        List<Listener<? super E>> list = topics.get(topic);
        return list != null && list.remove(l);
    }

    int publish(String topic, E event) {
        List<Listener<? super E>> now = topics.getOrDefault(topic, new ArrayList<>());
        int called = 0;
        for (int i = 0; i < now.size(); i++) {
            now.get(i).on(event);
            called++;
        }
        return called;
    }
}

public class Main {
    static final StringBuilder heard = new StringBuilder();

    static <E> Listener<E> once(Bus<E> bus, String topic, int stall) {
        return new Listener<E>() {
            public void on(E event) {
                heard.append(" !").append(stall).append('=').append(event);
                bus.unsubscribe(topic, this);
            }
        };
    }

    static <E> Listener<E> relay(Bus<E> bus, String topic, int stall, Listener<Object> next) {
        return new Listener<E>() {
            public void on(E event) {
                heard.append(" +").append(stall).append('=').append(event);
                bus.unsubscribe(topic, this);
                bus.subscribe(topic, next);
            }
        };
    }

    static <E> String run(Bus<E> bus, String op, String topic, String x, E event, List<Listener<Object>> own) {
        if (op.equals("pub")) {
            heard.setLength(0);
            int called = bus.publish(topic, event);
            return called + heard.toString();
        }
        int stall = Integer.parseInt(x);
        if (op.equals("sub")) return bus.subscribe(topic, own.get(stall)) ? "yes" : "no";
        if (op.equals("unsub")) return bus.unsubscribe(topic, own.get(stall)) ? "yes" : "no";
        if (op.equals("once")) bus.subscribe(topic, once(bus, topic, stall));
        else bus.subscribe(topic, relay(bus, topic, stall, own.get(stall)));
        return "ok";
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int s = in.nextInt(), q = in.nextInt();
        List<Listener<Object>> own = new ArrayList<>();
        for (int i = 0; i <= s; i++) {
            int stall = i;
            own.add(event -> heard.append(' ').append(stall).append('=').append(event));
        }
        Bus<String> words = new Bus<>();
        Bus<Integer> numbers = new Bus<>();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next(), b = in.next(), topic = in.next(), x = in.next();
            boolean pub = op.equals("pub");
            if (b.equals("w")) out.append(run(words, op, topic, x, x, own));
            else out.append(run(numbers, op, topic, x, pub ? Integer.valueOf(x) : null, own));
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
