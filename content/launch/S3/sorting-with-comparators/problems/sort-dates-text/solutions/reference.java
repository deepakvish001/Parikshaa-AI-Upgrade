import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        int[] key = new int[n];
        String[] line = new String[n];
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String date = st.nextToken();
            String code = st.nextToken();
            line[i] = date + " " + code;
            int day = Integer.parseInt(date.substring(0, 2));
            int month = Integer.parseInt(date.substring(3, 5));
            int year = Integer.parseInt(date.substring(6, 10));
            key[i] = year * 10000 + month * 100 + day;   // viz: parse
        }
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        // Arrays.sort on objects is stable (a merge sort), so equal keys keep input order.
        Arrays.sort(order, (i, j) -> Integer.compare(key[i], key[j]));   // viz: sort
        StringBuilder out = new StringBuilder();
        for (int i : order) {
            out.append(line[i]).append('\n');   // viz: emit
        }
        System.out.print(out);
    }
}
