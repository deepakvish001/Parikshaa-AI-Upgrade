import java.io.*;
import java.util.*;

class Request {
    String user, path;

    Request(String user, String path) {
        this.user = user;
        this.path = path;
    }
}

interface Handler {
    String handle(Request request);
}

interface Filter {
    String apply(Request request, Handler next);
}

class Pipeline implements Handler {
    private final Handler end;
    private final List<Filter> filters = new ArrayList<>();

    Pipeline(Handler end) { this.end = end; }

    void use(Filter filter) { filters.add(filter); }

    public String handle(Request request) { return from(0).handle(request); }

    private Handler from(int place) {
        if (place == filters.size()) return end;
        return request -> filters.get(place).apply(request, from(place + 1));
    }
}

class Guard implements Filter {
    private final String start;

    Guard(String start) { this.start = start; }

    public String apply(Request request, Handler next) {
        if (request.user.equals("guest") && request.path.startsWith(start)) return "401";
        return next.handle(request);
    }
}

class Rename implements Filter {
    private final String from, to;

    Rename(String from, String to) {
        this.from = from;
        this.to = to;
    }

    public String apply(Request request, Handler next) {
        return next.handle(request.path.equals(from) ? new Request(request.user, to) : request);
    }
}

class Memory implements Filter {
    private final Map<String, String> known = new HashMap<>();

    public String apply(Request request, Handler next) {
        String key = request.user + " " + request.path;
        if (known.containsKey(key)) return known.get(key);
        String answer = next.handle(request);
        if (answer.startsWith("200")) known.put(key, answer);
        return answer;
    }
}

// ---- The program around your classes. ----
class Desk implements Handler {
    private final int k;
    private int calls = 0;

    Desk(int k) { this.k = k; }

    public String handle(Request request) {
        calls++;
        if (k > 0 && calls % k == 0) return "503 " + calls;
        return "200 " + request.user + " " + request.path + " " + calls;
    }
}

class Retry implements Filter {
    public String apply(Request request, Handler next) {
        String answer = next.handle(request);
        return answer.startsWith("503") ? next.handle(request) : answer;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Pipeline> pipes = new HashMap<>();
        Map<String, Filter> filters = new HashMap<>();
        Request request = null;
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "pipe" -> pipes.put(in.next(), new Pipeline(new Desk(in.nextInt())));
                case "over" -> pipes.put(in.next(), new Pipeline(pipes.get(in.next())));
                case "guard" -> filters.put(in.next(), new Guard(in.next()));
                case "rename" -> filters.put(in.next(), new Rename(in.next(), in.next()));
                case "memory" -> filters.put(in.next(), new Memory());
                case "retry" -> filters.put(in.next(), new Retry());
                case "use" -> pipes.get(in.next()).use(filters.get(in.next()));
                case "ask" -> request = new Request(in.next(), in.next());
                case "send" -> out.append(pipes.get(in.next()).handle(request)).append('\n');
                default -> out.append(request.path).append('\n');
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
