import java.io.*;
import java.util.*;

public class Main {
    // Slow: sorts the whole list again before every round. Correct, but with 100000 bags
    // there are up to 199999 rounds, each sorting up to 100000 numbers.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        ArrayList<Long> w = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            in.nextToken();
            w.add((long) in.nval);
        }
        long rounds = 0;
        while (w.size() >= 2) {
            Collections.sort(w);
            long x = w.remove(w.size() - 1);
            long y = w.remove(w.size() - 1);
            rounds++;
            if (x != y) w.add(x - y);
        }
        System.out.println(rounds + " " + (w.isEmpty() ? 0 : w.get(0)));
    }
}
