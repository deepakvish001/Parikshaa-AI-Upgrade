import java.io.*;
import java.util.*;

public class Main {
    // Mistake: groups correctly, but prints the shelves in the order they were first seen and the
    // cards in input order, instead of sorting both.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        LinkedHashMap<String, List<String>> shelves = new LinkedHashMap<>();
        for (int i = 0; i < n; i++) {
            String w = st.nextToken();
            char[] c = w.toCharArray();
            Arrays.sort(c);
            shelves.computeIfAbsent(new String(c), k -> new ArrayList<>()).add(w);
        }
        StringBuilder out = new StringBuilder();
        out.append(shelves.size()).append('\n');
        for (List<String> g : shelves.values()) out.append(String.join(" ", g)).append('\n');
        System.out.print(out);
    }
}
