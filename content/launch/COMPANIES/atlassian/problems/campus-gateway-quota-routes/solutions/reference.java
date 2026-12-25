import java.io.*;
import java.util.*;

public class Main {
    static class Route {
        String service;
        long limit;
        ArrayDeque<Long> times = new ArrayDeque<>();

        Route(String service, long limit) {
            this.service = service;
            this.limit = limit;
        }
    }

    static class Node {
        HashMap<String, Node> kids = new HashMap<>();
        Route route, tail;
    }

    static class Router {
        long width;
        boolean matched;
        Node root = new Node();

        Router(long w) {
            width = w;
        }

        Node find(String[] words, int length) {
            Node node = root;
            for (int i = 1; i < length; i++) node = node.kids.computeIfAbsent(words[i], k -> new Node());
            return node;
        }

        String add(String pattern, String service, long limit) {
            String[] words = pattern.split("/");
            boolean rest = words[words.length - 1].equals("**");
            Node node = find(words, rest ? words.length - 1 : words.length);
            boolean had = (rest ? node.tail : node.route) != null;
            Route route = new Route(service, limit);
            if (rest) node.tail = route;
            else node.route = route;
            return had ? "REPLACED" : "ADDED";
        }

        String remove(String pattern) {
            String[] words = pattern.split("/");
            boolean rest = words[words.length - 1].equals("**");
            Node node = find(words, rest ? words.length - 1 : words.length);
            if ((rest ? node.tail : node.route) == null) return "ERR not_found";
            if (rest) node.tail = null;
            else node.route = null;
            return "DELETED";
        }

        String call(long t, String path) {
            matched = false;
            String got = walk(root, 1, path.split("/"), t);
            String answer = got != null ? got : (matched ? "ERR limit" : "ERR no_route");
            return answer;  // viz: call
        }

        String take(Route route, long t) {
            if (route == null) return null;
            matched = true;
            while (!route.times.isEmpty() && route.times.peekFirst() <= t - width) route.times.pollFirst();
            if (route.times.size() >= route.limit) return null;
            route.times.addLast(t);
            return route.service;
        }

        String walk(Node node, int i, String[] words, long t) {
            if (i == words.length) return take(node.route, t);
            for (String key : new String[] {words[i], "*"}) {
                Node next = node.kids.get(key);
                if (next == null) continue;
                String got = walk(next, i + 1, words, t);
                if (got != null) return got;
            }
            return take(node.tail, t);
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long w = in.nextLong();
        int q = in.nextInt();
        Router router = new Router(w);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String command = in.next();
            if (command.equals("ADD")) {
                String pattern = in.next();
                String service = in.next();
                out.append(router.add(pattern, service, in.nextLong()));
            } else if (command.equals("DEL")) {
                out.append(router.remove(in.next()));
            } else {
                long t = in.nextLong();
                out.append(router.call(t, in.next()));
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
