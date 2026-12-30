import java.io.*;
import java.util.*;

class Site {
    private record Message(int no, String text, int start) {}
    private record Promise(int last, int until) {}

    private final int opening;
    private final Map<Integer, List<Message>> results = new HashMap<>();
    private final Set<Integer> held = new HashSet<>();
    private final List<Promise> waiting = new ArrayList<>();
    private int whole = 0; // all messages from 1 to this one are here
    private int sureUntil = 0;

    Site(int opening) {
        this.opening = opening;
    }

    void put(int no, int roll, String text, int start) {
        if (!held.add(no)) return;
        results.computeIfAbsent(roll, r -> new ArrayList<>()).add(new Message(no, text, start));
        while (held.contains(whole + 1)) whole++;
        usePromises();
    }

    void promise(int last, int until) {
        waiting.add(new Promise(last, until));
        usePromises();
    }

    /** A promise counts once no message up to its number is missing; the others keep waiting. */
    private void usePromises() {
        for (Promise p : waiting) if (p.last <= whole) sureUntil = Math.max(sureUntil, p.until);
        waiting.removeIf(p -> p.last <= whole);
    }

    String ask(int now, int roll) {
        if (now < opening) return "wait";
        if (now >= sureUntil) return "origin";
        Message best = null;
        for (Message m : results.getOrDefault(roll, List.of())) {
            if (m.start > now) continue;
            if (best == null || m.start > best.start || (m.start == best.start && m.no > best.no)) best = m;
        }
        return best == null ? "unknown" : best.text;
    }
}

// ---- The program around your class: the office and the way to the sites. ----
record Written(int roll, String text, int start) {}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Site[] sites = new Site[Integer.parseInt(s[0])];
        for (int i = 0; i < sites.length; i++) sites[i] = new Site(Integer.parseInt(s[1]));
        List<Written> written = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int first = Integer.parseInt(w[1]);
            switch (w[0]) {
                case "write" -> written.add(new Written(first, w[2], Integer.parseInt(w[3])));
                case "bring" -> {
                    int no = Integer.parseInt(w[2]);
                    Written m = written.get(no - 1);
                    sites[first - 1].put(no, m.roll(), m.text(), m.start());
                }
                case "promise" -> sites[first - 1].promise(Integer.parseInt(w[2]), Integer.parseInt(w[3]));
                default -> out.append(sites[Integer.parseInt(w[2]) - 1].ask(first, Integer.parseInt(w[3]))).append('\n');
            }
        }
        System.out.print(out);
    }
}
