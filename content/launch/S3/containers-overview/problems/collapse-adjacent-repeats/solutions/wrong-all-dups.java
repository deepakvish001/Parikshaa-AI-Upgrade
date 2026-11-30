import java.io.*;
import java.util.*;

public class Main {
    // Bug: removes ALL repeats, not just neighbours. Each colour is printed once, at its first
    // place, with its total count. 3 3 8 3 should give runs 3 8 3 / 2 1 1, but this prints 3 8 / 3 1.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        int[] total = new int[100];
        ArrayList<Integer> order = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            in.nextToken();
            int v = (int) in.nval;
            if (total[v] == 0) order.add(v);
            total[v]++;
        }
        StringBuilder values = new StringBuilder();
        StringBuilder counts = new StringBuilder();
        for (int v : order) {
            values.append(v).append(' ');
            counts.append(total[v]).append(' ');
        }
        values.setCharAt(values.length() - 1, '\n');
        counts.setCharAt(counts.length() - 1, '\n');
        System.out.print(values.append(counts));
    }
}
