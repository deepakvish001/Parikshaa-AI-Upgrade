import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = readInt(in);
        int d = readInt(in);
        ArrayList<Integer> list = new ArrayList<>(n);
        for (int i = 0; i < n; i++) list.add(readInt(in));
        // removeIf marks the items to drop, then moves the kept ones forward in 1 pass: O(n).
        // list.remove(x) inside a for-each throws ConcurrentModificationException, and
        // Iterator.remove() is correct but shifts the rest of the list each time: O(n) per remove.
        list.removeIf(x -> x % d == 0);   // viz: filter
        int removed = n - list.size();
        StringBuilder out = new StringBuilder();
        out.append(removed).append('\n');   // viz: emit
        show(list, out);   // viz: emit
        // A for-each variable is a copy of the item, so change items through their index.
        for (int i = 0; i < list.size(); i++) {
            int x = list.get(i);
            if (x % 2 == 0) {
                list.set(i, x * 2);   // viz: double
            }
        }
        show(list, out);   // viz: emit
        System.out.print(out);
    }

    static void show(ArrayList<Integer> list, StringBuilder out) {
        if (list.isEmpty()) out.append("EMPTY");
        for (int i = 0; i < list.size(); i++) {
            if (i > 0) out.append(' ');
            out.append(list.get(i));
        }
        out.append('\n');
    }

    // Reads one whole number (no minus sign in this problem).
    static int readInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0' || c > '9') c = in.read();
        int value = 0;
        while (c >= '0' && c <= '9') {
            value = value * 10 + (c - '0');
            c = in.read();
        }
        return value;
    }
}
