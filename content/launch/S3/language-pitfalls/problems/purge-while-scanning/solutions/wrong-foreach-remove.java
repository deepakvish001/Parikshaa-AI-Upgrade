import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: list.remove(i) inside a for-each loop over the same list. The hidden iterator notices
    // the change on its next step and throws ConcurrentModificationException.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        int t = Integer.parseInt(next());
        List<Integer> album = new ArrayList<>();
        for (int i = 0; i < n; i++) album.add(Integer.parseInt(next()));
        int i = 0;
        int last = -1;
        for (int x : album) {
            if (x < t || x == last) {
                album.remove(i);
            } else {
                last = x;
                i++;
            }
        }
        StringBuilder sb = new StringBuilder();
        sb.append(album.size()).append('\n');
        if (album.isEmpty()) sb.append("NONE");
        for (int j = 0; j < album.size(); j++) {
            if (j > 0) sb.append(' ');
            sb.append(album.get(j));
        }
        System.out.println(sb);
    }
}
