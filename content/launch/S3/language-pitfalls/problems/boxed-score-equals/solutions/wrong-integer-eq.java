import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: the points live in List<Integer>, and they are compared with ==. That compares
    // 2 Integer objects by reference. Java shares 1 object per value only from -128 to 127
    // (the Integer cache), so equal points of 128 or more count as different.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        List<String> nameA = new ArrayList<>(), nameB = new ArrayList<>();
        List<Integer> ptsA = new ArrayList<>(), ptsB = new ArrayList<>();
        for (int i = 0; i < n; i++) { nameA.add(next()); ptsA.add(Integer.parseInt(next())); }
        for (int i = 0; i < n; i++) { nameB.add(next()); ptsB.add(Integer.parseInt(next())); }
        int sameName = 0, samePoints = 0, sameBoth = 0;
        for (int i = 0; i < n; i++) {
            boolean nameEq = nameA.get(i).equals(nameB.get(i));
            boolean ptsEq = ptsA.get(i) == ptsB.get(i);
            if (nameEq) sameName++;
            if (ptsEq) samePoints++;
            if (nameEq && ptsEq) sameBoth++;
        }
        System.out.println(sameName + " " + samePoints + " " + sameBoth);
    }
}
