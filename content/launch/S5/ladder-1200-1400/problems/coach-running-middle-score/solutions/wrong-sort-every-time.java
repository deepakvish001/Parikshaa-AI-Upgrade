import java.io.*;
import java.util.*;

public class Main {
    // Slow: adds each score to a list and sorts the whole list again to read the middle.
    // Correct, but 100000 sorts of up to 100000 numbers is far too slow.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        ArrayList<Integer> all = new ArrayList<>();
        long total = 0;
        for (int i = 0; i < n; i++) {
            in.nextToken();
            all.add((int) in.nval);
            Collections.sort(all);
            total += all.get((all.size() - 1) / 2);
        }
        System.out.println(total);
    }
}
