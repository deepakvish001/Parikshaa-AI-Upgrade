import java.io.*;
import java.util.*;

public class Main {
    static class Child {
        final String name;
        final int cls;

        Child(String name, int cls) {
            this.name = name;
            this.cls = cls;
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer("");
        while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        Child[] p = new Child[n];
        for (int i = 0; i < n; i++) {
            while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
            String name = st.nextToken();
            while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
            p[i] = new Child(name, Integer.parseInt(st.nextToken()));
        }
        // Arrays.sort on objects is a stable merge sort (TimSort): equal classes keep the input order.
        // (Arrays.sort on an int[] is not stable, but for plain ints that cannot be seen.)
        Arrays.sort(p, (x, y) -> Integer.compare(x.cls, y.cls));               // viz: sorted
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            out.append(p[i].name).append(' ').append(p[i].cls).append('\n');   // viz: put
        }
        System.out.print(out);
    }
}
