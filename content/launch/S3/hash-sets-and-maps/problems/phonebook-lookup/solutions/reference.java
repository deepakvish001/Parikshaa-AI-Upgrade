import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int q = Integer.parseInt(st.nextToken());
        // put() replaces the value of a name that is already there: the latest number wins.
        HashMap<String, String> book = new HashMap<>(2 * n);
        for (int i = 0; i < n; i++) {
            st = new StringTokenizer(br.readLine());
            String name = st.nextToken();
            String num = st.nextToken();
            book.put(name, num);                                               // viz: save
        }
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            String name = br.readLine().trim();
            // get() returns null for a missing name and adds nothing.
            String num = book.get(name);
            if (num == null) {
                out.append("NOT FOUND\n");                                     // viz: missing
            } else {
                out.append(num).append('\n');                                  // viz: found
            }
        }
        System.out.print(out);
    }
}
