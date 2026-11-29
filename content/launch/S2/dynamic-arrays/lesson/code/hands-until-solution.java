import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        ArrayList<Integer> v = new ArrayList<>();
        while (in.nextToken() != StreamTokenizer.TT_EOF) {
            int x = (int) in.nval;
            if (x == -1) break;
            v.add(x);
        }
        int best = v.get(0);
        for (int x : v) if (x > best) best = x;
        System.out.println(best);
    }
}
