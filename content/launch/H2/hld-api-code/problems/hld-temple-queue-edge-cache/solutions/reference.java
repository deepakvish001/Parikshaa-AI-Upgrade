import java.io.*;
import java.util.*;

record Response(String body, int max_age, int swr, List<String> vary, boolean no_store) {}

record Answer(String mark, String body) {}

interface Fetch {
    Response call(String path, Map<String, String> headers);
}

interface Done {
    /** response is null when the refresh failed. */
    void call(int now, Response response);
}

interface Refresh {
    void call(String path, Map<String, String> headers, Done done);
}

class Edge {
    private static class Copy {
        final int at;
        final Response response;
        boolean refreshing = false;

        Copy(int at, Response response) {
            this.at = at;
            this.response = response;
        }
    }

    private final Fetch fetch;
    private final Refresh refresh;
    private final Map<String, List<String>> vary = new HashMap<>();
    private final Map<List<String>, Copy> copies = new HashMap<>();

    Edge(Fetch fetch, Refresh refresh) {
        this.fetch = fetch;
        this.refresh = refresh;
    }

    /** The path, then the value of each header that matters: null for a missing one. */
    private List<String> key(String path, Map<String, String> headers) {
        List<String> key = new ArrayList<>(List.of(path));
        for (String name : vary.getOrDefault(path, List.of())) key.add(headers.get(name));
        return key;
    }

    private void store(int now, List<String> key, Response response) {
        copies.remove(key);
        if (!response.no_store()) copies.put(key, new Copy(now, response));
    }

    Answer get(int now, String path, Map<String, String> headers) {
        List<String> key = key(path, headers);
        Copy copy = copies.get(key);
        if (copy != null) {
            int age = now - copy.at;
            Response old = copy.response;
            if (age < old.max_age()) return new Answer("hit", old.body());
            if (age < old.max_age() + old.swr()) {
                if (!copy.refreshing) {
                    copy.refreshing = true;
                    refresh.call(path, headers, (later, response) -> land(later, key, copy, response));
                }
                return new Answer("stale", old.body());
            }
        }
        Response response = fetch.call(path, headers);
        // Only the first response of a path tells which headers matter.
        vary.put(path, response.vary());
        store(now, key(path, headers), response);
        return new Answer("miss", response.body());
    }

    private void land(int now, List<String> key, Copy copy, Response response) {
        if (copies.get(key) != copy) return;
        copy.refreshing = false;
        if (response != null) store(now, key, response);
    }
}

// ---- The program around your class. ----
public class Main {
    record Flight(Done done, Response response) {}

    static final Map<String, String[]> origin = new HashMap<>();
    static final Deque<Flight> travelling = new ArrayDeque<>();
    static final StringBuilder calls = new StringBuilder();

    static Response respond(String path, Map<String, String> headers) {
        String[] put = origin.get(path);
        List<String> names = put[6].equals("-") ? List.of() : List.of(put[6].split(","));
        StringBuilder body = new StringBuilder(put[2]);
        for (String name : names) body.append('/').append(headers.getOrDefault(name, "-"));
        return new Response(body.toString(), Integer.parseInt(put[3]), Integer.parseInt(put[4]), names, put[5].equals("no-store"));
    }

    static Response fetch(String path, Map<String, String> headers) {
        calls.append(" fetch");
        return respond(path, headers);
    }

    static void refresh(String path, Map<String, String> headers, Done done) {
        calls.append(" refresh");
        travelling.add(new Flight(done, respond(path, headers)));
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        Edge edge = new Edge(Main::fetch, Main::refresh);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String[] word = in.readLine().split(" ");
            if (word[0].equals("put")) {
                origin.put(word[1], word);
            } else if (word[0].equals("get")) {
                Map<String, String> headers = new HashMap<>();
                for (int i = 3; i < word.length; i++) headers.put(word[i].split("=")[0], word[i].split("=")[1]);
                calls.setLength(0);
                Answer answer = edge.get(Integer.parseInt(word[1]), word[2], headers);
                out.append(answer.mark()).append(' ').append(answer.body()).append(calls).append('\n');
            } else if (!travelling.isEmpty()) {
                Flight flight = travelling.poll();
                flight.done().call(Integer.parseInt(word[1]), word[0].equals("land") ? flight.response() : null);
            }
        }
        System.out.print(out);
    }
}
