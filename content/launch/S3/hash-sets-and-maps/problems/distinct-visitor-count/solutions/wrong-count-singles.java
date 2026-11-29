import java.io.*;
import java.util.*;

public class Main {
    // Bug: reads "different visitors" as "visitors who came only once". It counts the ids whose
    // count is exactly 1. In the first sample only 940 came once, so it prints 1 instead of 4.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        HashMap<Integer, Integer> count = new HashMap<>();
        for (int i = 0; i < n; i++) {
            in.nextToken();
            count.merge((int) in.nval, 1, Integer::sum);
        }
        int singles = 0;
        for (int c : count.values())
            if (c == 1) singles++;
        System.out.print(singles + "\n");
    }
}
