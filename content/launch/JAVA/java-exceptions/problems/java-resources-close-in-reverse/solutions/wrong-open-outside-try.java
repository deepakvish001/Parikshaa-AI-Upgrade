import java.io.*;
import java.util.*;

class Device implements AutoCloseable {
    private final String name;
    private final List<String> log;

    Device(String name, boolean broken, List<String> log) {
        if (broken) throw new IllegalStateException("broken " + name);
        this.name = name;
        this.log = log;
        log.add("+" + name);
    }

    @Override
    public void close() {
        log.add("-" + name);
    }
}

public class Main {
    static void operate(String[] names, int broken, boolean fail, List<String> log) {
        Deque<Device> on = new ArrayDeque<>();
        for (int i = 0; i < names.length; i++) on.push(new Device(names[i], i + 1 == broken, log));
        try {
            log.add("work");
            if (fail) throw new IllegalStateException("work failed");
        } finally {
            while (!on.isEmpty()) on.pop().close();
        }
    }

    static void open(String[] names, int i, int broken, boolean fail, List<String> log) {
        if (i == names.length) {
            log.add("work");
            if (fail) throw new IllegalStateException("work failed");
            return;
        }
        try (Device d = new Device(names[i], i + 1 == broken, log)) {
            open(names, i + 1, broken, fail, log);
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int k = in.nextInt();
            int broken = in.nextInt();
            boolean fail = in.nextInt() == 1;
            String[] names = new String[k];
            for (int i = 0; i < k; i++) names[i] = in.next();
            List<String> log = new ArrayList<>();
            try {
                operate(names, broken, fail, log);
            } catch (IllegalStateException e) {
                log.add("error " + e.getMessage());
            }
            out.append(String.join(" ", log)).append('\n');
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
