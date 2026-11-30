import java.io.*;
import java.util.*;

public class Main {
    // Bug: the counts are right, but the second level is a HashMap and the program prints it in the
    // order the HashMap iterates. That order follows buckets (count mod table size), not the count:
    // with counts 16, 2 and 1 in a table of 16 buckets it prints 16 first.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int n = (int) st.nval;
        HashMap<Integer, Integer> cnt = new HashMap<>();
        for (int i = 0; i < n; i++) {
            st.nextToken();
            cnt.merge((int) st.nval, 1, Integer::sum);
        }
        HashMap<Integer, Integer> fof = new HashMap<>();
        for (int c : cnt.values()) fof.merge(c, 1, Integer::sum);
        StringBuilder out = new StringBuilder();
        for (Map.Entry<Integer, Integer> e : fof.entrySet()) {
            out.append(e.getKey()).append(' ').append(e.getValue()).append('\n');
        }
        System.out.print(out);
    }
}
