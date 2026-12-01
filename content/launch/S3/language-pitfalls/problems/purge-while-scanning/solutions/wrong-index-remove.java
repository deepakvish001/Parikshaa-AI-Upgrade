import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: an index loop that removes album[i] and then still does i++. After the remove, the
    // next photo has slid into position i, so the loop jumps over it without checking it.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        int t = Integer.parseInt(next());
        List<Integer> album = new ArrayList<>();
        for (int i = 0; i < n; i++) album.add(Integer.parseInt(next()));
        for (int i = 0; i < album.size(); i++) {
            int x = album.get(i);
            if (x < t || (i > 0 && album.get(i - 1) == x)) album.remove(i);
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
