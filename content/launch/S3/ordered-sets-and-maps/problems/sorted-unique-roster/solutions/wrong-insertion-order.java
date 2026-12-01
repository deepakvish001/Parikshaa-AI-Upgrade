import java.io.*;
import java.util.*;

public class Main {
    // Bug: a LinkedHashSet keeps each name once, but in the order the names were added, not in
    // sorted order. The first sample prints "riya aman kabir" instead of "aman kabir riya".
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(br.readLine().trim());
        LinkedHashSet<String> roster = new LinkedHashSet<>();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            if (op.equals("show")) {
                out.append(roster.isEmpty() ? "EMPTY" : String.join(" ", roster)).append('\n');
                continue;
            }
            String name = st.nextToken();
            if (op.equals("add")) roster.add(name);
            else roster.remove(name);
        }
        System.out.print(out);
    }
}
