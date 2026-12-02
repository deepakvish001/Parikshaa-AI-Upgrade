import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), m = Integer.parseInt(st.nextToken());
        // Mistake: puts the codes in 2 sets, so it only checks WHICH sweets are in the boxes,
        // not HOW MANY of each.
        TreeSet<Integer> sa = new TreeSet<>(), sb = new TreeSet<>();
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) sa.add(Integer.parseInt(st.nextToken()));
        st = new StringTokenizer(br.readLine());
        for (int j = 0; j < m; j++) sb.add(Integer.parseInt(st.nextToken()));
        TreeSet<Integer> onlyOne = new TreeSet<>();
        for (int v : sa) if (!sb.contains(v)) onlyOne.add(v);
        for (int v : sb) if (!sa.contains(v)) onlyOne.add(v);
        if (onlyOne.isEmpty()) System.out.println("YES");
        else System.out.println("NO " + onlyOne.first());
    }
}
