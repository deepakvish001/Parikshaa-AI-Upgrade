import java.io.*;
import java.util.*;

class Sharing {
    /** For each partition the name of its worker from now on. */
    static List<String> share(List<String> old, List<String> workers) {
        Map<String, Integer> held = new HashMap<>();
        for (String w : old) held.merge(w == null ? "" : w, 1, Integer::sum);

        // Who holds the most now gets one of the larger counts.
        List<String> byHeld = new ArrayList<>(workers);
        byHeld.sort(Comparator.comparingInt(w -> -held.getOrDefault(w, 0)));
        int small = old.size() / workers.size(), larger = old.size() % workers.size();
        Map<String, Integer> room = new HashMap<>();
        for (String w : byHeld) room.put(w, small + (room.size() < larger ? 1 : 0));

        List<String> shared = new ArrayList<>();
        Deque<Integer> homeless = new ArrayDeque<>();
        for (String w : old) {
            boolean stays = room.getOrDefault(w, 0) > 0;
            if (stays) room.merge(w, -1, Integer::sum);
            else homeless.add(shared.size());
            shared.add(stays ? w : null);
        }

        room.forEach((w, free) -> {
            for (int i = 0; i < free; i++) shared.set(homeless.poll(), w);
        });
        return shared;
    }
}

// ---- The program around your function. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String[] sides = in.readLine().split(" \\| ");
            List<String> workers = Arrays.asList(sides[0].split(" "));
            List<String> old = new ArrayList<>();
            for (String w : sides[1].split(" ")) old.add(w.equals("-") ? null : w);
            List<String> shared = Sharing.share(new ArrayList<>(old), new ArrayList<>(workers));
            if (shared.size() != old.size() || !workers.containsAll(shared)) {
                out.append("not a sharing\n");
                continue;
            }
            int moves = 0;
            for (int p = 0; p < old.size(); p++) if (!shared.get(p).equals(old.get(p))) moves++;
            List<Integer> counts = new ArrayList<>();
            for (String w : workers) counts.add(Collections.frequency(shared, w));
            counts.sort(Comparator.reverseOrder());
            out.append("moves ").append(moves).append(" counts");
            for (int count : counts) out.append(" ").append(count);
            out.append("\n");
        }
        System.out.print(out);
    }
}
