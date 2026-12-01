import java.io.*;
import java.util.*;

public class Main {
    static DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));

    static int nextInt() throws IOException {
        int b = in.read();
        while (b < '0' || b > '9') b = in.read();
        int v = 0;
        while (b >= '0' && b <= '9') {
            v = v * 10 + (b - '0');
            b = in.read();
        }
        return v;
    }

    // Bug: a.get(i) == b.get(i) compares 2 Integer objects by reference. Java shares one cached
    // object only for -128..127, so 2 equal ids above 127 are 2 different objects: "not equal".
    public static void main(String[] args) throws IOException {
        int n = nextInt();
        List<Integer> a = new ArrayList<>(), b = new ArrayList<>();
        for (int i = 0; i < n; i++) a.add(nextInt());
        for (int i = 0; i < n; i++) b.add(nextInt());
        HashSet<Integer> inb = new HashSet<>(b);
        long same = 0, found = 0;
        for (int i = 0; i < n; i++) {
            if (a.get(i) == b.get(i)) same++;
            if (inb.contains(a.get(i))) found++;
        }
        System.out.print(same + " " + found + "\n");
    }
}
