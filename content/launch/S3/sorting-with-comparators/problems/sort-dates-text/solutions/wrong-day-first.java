import java.io.*;
import java.util.*;

public class Main {
    // Bug: parses the date, but builds the key in reading order, day first: DD * 10^6 + MM * 10^4
    // + YYYY. So all files from the 1st of any month come before all files from the 2nd.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        int[] key = new int[n];
        String[] line = new String[n];
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String date = st.nextToken();
            line[i] = date + " " + st.nextToken();
            int day = Integer.parseInt(date.substring(0, 2));
            int month = Integer.parseInt(date.substring(3, 5));
            int year = Integer.parseInt(date.substring(6, 10));
            key[i] = day * 1000000 + month * 10000 + year;
        }
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (i, j) -> Integer.compare(key[i], key[j]));
        StringBuilder out = new StringBuilder();
        for (int i : order) out.append(line[i]).append('\n');
        System.out.print(out);
    }
}
