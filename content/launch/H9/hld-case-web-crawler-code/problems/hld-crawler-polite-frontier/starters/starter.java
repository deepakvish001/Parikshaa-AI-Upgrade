import java.io.*;
import java.util.*;

class Frontier {
    Frontier(int gap, int deep, int limit, Map<String, String> machine) {
        // TODO: the settings, the queues and the clocks
    }

    String add(String url, int priority, int depth) {
        return "queued";
    }

    String take(int now) {
        return null;
    }

    void done(int now, String url, boolean ok) {
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        int[] s = Arrays.stream(in.readLine().split(" ")).mapToInt(Integer::parseInt).toArray();
        Map<String, String> machine = new LinkedHashMap<>();
        Frontier frontier = null;
        Deque<String> outside = new ArrayDeque<>(); // the pages that are out, the longest first
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("host")) {
                machine.put(w[1], w[2]);
                continue;
            }
            if (frontier == null) frontier = new Frontier(s[0], s[1], s[2], machine);
            if (w[0].equals("add")) {
                out.append(frontier.add(w[1], Integer.parseInt(w[2]), Integer.parseInt(w[3]))).append('\n');
            } else if (w[0].equals("take")) {
                String url = frontier.take(Integer.parseInt(w[1]));
                if (url != null) outside.add(url);
                out.append(url == null ? "-" : url).append('\n');
            } else if (!outside.isEmpty()) {
                frontier.done(Integer.parseInt(w[1]), outside.poll(), w[0].equals("ok"));
            }
        }
        System.out.print(out);
    }
}
