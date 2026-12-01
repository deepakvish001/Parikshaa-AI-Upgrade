import java.io.*;
import java.util.*;

public class Main {
    // One stack, written once, for any item type T. Java generics work only with objects,
    // so the amounts live in a Stack<Integer>: each int is boxed into an Integer on push.
    // Up to 10^5 boxed values is a few megabytes, which is fine here.
    static class Stack<T> {
        private final ArrayList<T> items = new ArrayList<>();   // new T[n] is not allowed in Java

        void push(T item) { items.add(item); }
        T pop() { return items.remove(items.size() - 1); }       // call only when not empty
        boolean isEmpty() { return items.isEmpty(); }
        int size() { return items.size(); }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        Stack<Integer> nums = new Stack<>();
        Stack<String> words = new Stack<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String line = br.readLine().trim();
            int space = line.indexOf(' ');
            String op = space < 0 ? line : line.substring(0, space);
            if (op.equals("pushn")) {
                int x = Integer.parseInt(line.substring(space + 1));
                nums.push(x);   // viz: pushn
            } else if (op.equals("pushw")) {
                String s = line.substring(space + 1);
                words.push(s);   // viz: pushw
            } else if (op.equals("popn")) {
                out.append(nums.isEmpty() ? "EMPTY" : String.valueOf(nums.pop())).append('\n');   // viz: popn
            } else if (op.equals("popw")) {
                out.append(words.isEmpty() ? "EMPTY" : words.pop()).append('\n');   // viz: popw
            } else {
                out.append(nums.size()).append(' ').append(words.size()).append('\n');   // viz: sizes
            }
        }
        System.out.print(out);
    }
}
