import java.io.*;
import java.util.*;

public class Main {
    // Bug: removes from the list while a for-each loop walks it. The hidden iterator notices
    // that the list changed under it and throws ConcurrentModificationException.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int d = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        ArrayList<Integer> list = new ArrayList<>();
        for (int i = 0; i < n; i++) list.add(Integer.parseInt(st.nextToken()));
        for (Integer x : list) {
            if (x % d == 0) list.remove(x);
        }
        int removed = n - list.size();
        for (int i = 0; i < list.size(); i++) if (list.get(i) % 2 == 0) list.set(i, list.get(i) * 2);
        StringBuilder out = new StringBuilder();
        out.append(removed).append('\n');
        out.append(list.isEmpty() ? "EMPTY" : "").append('\n');
        for (int i = 0; i < list.size(); i++) out.append(i > 0 ? " " : "").append(list.get(i));
        out.append(list.isEmpty() ? "EMPTY" : "").append('\n');
        System.out.print(out);
    }
}
