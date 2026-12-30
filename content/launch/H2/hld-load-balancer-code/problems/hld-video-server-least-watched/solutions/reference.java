import java.io.*;
import java.util.*;

class LeastBusy {
    private record Lesson(int end, int server) {}

    private final List<String> names;
    private final int limit;
    private final int[] count;
    private final PriorityQueue<Lesson> running = new PriorityQueue<>(Comparator.comparingInt(Lesson::end));

    LeastBusy(List<String> names, int limit) {
        this.names = names;
        this.limit = limit;
        count = new int[names.size()];
    }

    String start(int now, int minutes) {
        while (!running.isEmpty() && running.peek().end() <= now) count[running.poll().server()]--;
        int server = 0;
        for (int i = 1; i < count.length; i++) if (count[i] < count[server]) server = i;
        if (count[server] == limit) return null;
        count[server]++;
        running.add(new Lesson(now + minutes, server));
        return names.get(server);
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        List<String> words = List.of(in.readLine().split(" "));
        LeastBusy balancer = new LeastBusy(words.subList(1, words.size()), Integer.parseInt(words.get(0)));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] word = in.readLine().split(" ");
            String name = balancer.start(Integer.parseInt(word[0]), Integer.parseInt(word[1]));
            out.append(name == null ? "full" : name).append('\n');
        }
        System.out.print(out);
    }
}
