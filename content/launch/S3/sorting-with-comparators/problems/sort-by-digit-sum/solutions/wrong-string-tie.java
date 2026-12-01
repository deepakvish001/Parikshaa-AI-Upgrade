import java.io.*;
import java.util.*;

public class Main {
    // Bug: for equal digit sums it compares the numbers as strings. "109" < "19" in dictionary
    // order, but 19 < 109 as numbers, so ties of different lengths come out in the wrong order.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder all = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) all.append(line).append(' ');
        StringTokenizer st = new StringTokenizer(all.toString());
        int n = Integer.parseInt(st.nextToken());
        String[] v = new String[n];
        int[] key = new int[n];
        Integer[] idx = new Integer[n];
        for (int i = 0; i < n; i++) {
            v[i] = st.nextToken();
            for (int j = 0; j < v[i].length(); j++) key[i] += v[i].charAt(j) - '0';
            idx[i] = i;
        }
        Arrays.sort(idx, (a, b) -> key[a] != key[b] ? Integer.compare(key[a], key[b]) : v[a].compareTo(v[b]));
        StringBuilder out = new StringBuilder();
        for (int i : idx) out.append(v[i]).append(' ');
        out.setCharAt(out.length() - 1, '\n');
        System.out.print(out);
    }
}
