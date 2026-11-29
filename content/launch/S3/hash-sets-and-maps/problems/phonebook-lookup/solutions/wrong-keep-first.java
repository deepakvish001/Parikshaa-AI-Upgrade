import java.io.*;
import java.util.*;

public class Main {
    // Bug: saves with putIfAbsent, so a name keeps its FIRST number and every later update is
    // ignored. In the first sample ravi prints 9876543210 instead of 8800112233.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int q = Integer.parseInt(st.nextToken());
        HashMap<String, String> book = new HashMap<>();
        for (int i = 0; i < n; i++) {
            st = new StringTokenizer(br.readLine());
            String name = st.nextToken();
            book.putIfAbsent(name, st.nextToken());
        }
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            String num = book.get(br.readLine().trim());
            out.append(num == null ? "NOT FOUND" : num).append('\n');
        }
        System.out.print(out);
    }
}
