import java.io.*;
import java.util.*;

public class Main {
    // Bug: looks ids up in a HashSet, but walks the ORIGINAL lists, so an id that appears
    // 2 times in A is printed 2 times and counted 2 times.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int n = (int) st.nval;
        st.nextToken();
        int m = (int) st.nval;
        int[] a = new int[n], b = new int[m];
        for (int i = 0; i < n; i++) { st.nextToken(); a[i] = (int) st.nval; }
        for (int i = 0; i < m; i++) { st.nextToken(); b[i] = (int) st.nval; }
        HashSet<Integer> sa = new HashSet<>(), sb = new HashSet<>();
        for (int x : a) sa.add(x);
        for (int x : b) sb.add(x);
        List<Integer> both = new ArrayList<>(), onlyA = new ArrayList<>(), onlyB = new ArrayList<>();
        for (int x : a) (sb.contains(x) ? both : onlyA).add(x);
        for (int x : b) if (!sa.contains(x)) onlyB.add(x);
        StringBuilder out = new StringBuilder();
        for (List<Integer> ids : List.of(both, onlyA, onlyB)) {
            Collections.sort(ids);
            out.append(ids.size());
            for (int x : ids) out.append(' ').append(x);
            out.append('\n');
        }
        System.out.print(out);
    }
}
