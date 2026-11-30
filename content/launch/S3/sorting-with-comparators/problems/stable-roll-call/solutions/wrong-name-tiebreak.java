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

    // Bug: "a tie-break is always good" - it sorts by (class, name). Inside a class the children
    // come out in dictionary order instead of the order they signed the register.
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
        Arrays.sort(p, (x, y) -> x.cls != y.cls ? Integer.compare(x.cls, y.cls) : x.name.compareTo(y.name));
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(p[i].name).append(' ').append(p[i].cls).append('\n');
        System.out.print(out);
    }
}
