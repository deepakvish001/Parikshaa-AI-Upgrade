import java.io.*;
import java.util.*;

public class Main {
    // Bug: the comparator subtracts ints. a.start - b.start can be as big as 4 * 10^9, which does not
    // fit in an int, so it wraps around to the wrong sign and the order breaks.
    static int[] start, end;
    static String[] name;

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        start = new int[n];
        end = new int[n];
        name = new String[n];
        Integer[] idx = new Integer[n];
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            start[i] = Integer.parseInt(st.nextToken());
            end[i] = Integer.parseInt(st.nextToken());
            name[i] = st.nextToken();
            idx[i] = i;
        }
        Arrays.sort(idx, (a, b) -> {
            if (start[a] != start[b]) return start[a] - start[b];
            if (end[a] != end[b]) return end[a] - end[b];
            return name[a].compareTo(name[b]);
        });
        StringBuilder out = new StringBuilder();
        for (int i : idx) out.append(name[i]).append('\n');
        System.out.print(out);
    }
}
