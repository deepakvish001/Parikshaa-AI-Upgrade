import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        // Read numbers until a 0. We do not know how many will come.
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer in = new StreamTokenizer(br);
        ArrayList<Integer> v = new ArrayList<>();
        while (in.nextToken() != StreamTokenizer.TT_EOF) {
            int x = (int) in.nval;
            if (x == 0) break;
            v.add(x);
        }
        long sum = 0;
        for (int y : v) sum += y;
        System.out.println(v.size() + " numbers, sum " + sum);
        // Print them in reverse: now that we have them all, this is easy.
        StringBuilder sb = new StringBuilder();
        for (int i = v.size() - 1; i >= 0; i--) sb.append(v.get(i)).append(i > 0 ? " " : "");
        System.out.println(sb);
    }
}
