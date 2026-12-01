import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), q = Integer.parseInt(st.nextToken());
        ArrayList<Integer> a = new ArrayList<>(n);
        st = new StringTokenizer(br.readLine());
        for (int j = 0; j < n; j++) a.add(Integer.parseInt(st.nextToken()));
        // Bug: x is an int, so a.remove(x) calls remove(int index), not remove(Object).
        // drop-value 2 removes the element at index 2, and drop-value 8 on a list of 4
        // throws IndexOutOfBoundsException.
        for (int k = 0; k < q; k++) {
            st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            int x = Integer.parseInt(st.nextToken());
            if (op.equals("drop-at")) a.remove(x - 1);
            else a.remove(x);
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < a.size(); i++) {
            if (i > 0) out.append(' ');
            out.append(a.get(i));
        }
        if (a.isEmpty()) out.append("EMPTY");
        System.out.println(out);
    }
}
