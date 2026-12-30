import java.io.*;
import java.util.*;

class LeastBusy {
    LeastBusy(List<String> names, int limit) {
        // TODO: the servers, and the lessons that still run
    }

    String start(int now, int minutes) {
        return null;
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
