import java.io.*;
import java.util.*;

public class Main {
    // Bug: takes k mod n (good), but then moves people one at a time with ArrayList.remove(0).
    // remove(0) shifts the whole list, so up to n - 1 moves of O(n) each: about 10^10 steps for n = 10^5.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        long k = Long.parseLong(st.nextToken());
        st = new StringTokenizer(br.readLine());
        ArrayList<Integer> q = new ArrayList<>();
        for (int i = 0; i < n; i++) q.add(Integer.parseInt(st.nextToken()));
        long moves = k % n;
        for (long step = 0; step < moves; step++) q.add(q.remove(0));
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < n; j++) {
            if (j > 0) out.append(' ');
            out.append(q.get(j));
        }
        System.out.println(out);
    }
}
