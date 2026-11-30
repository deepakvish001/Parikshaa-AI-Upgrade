import java.io.*;
import java.util.*;

public class Main {
    // Bug: pop() returns null for "empty". That works for String, but for the amounts the
    // caller writes int x = nums.pop(); unboxing null throws a NullPointerException.
    static class Stack<T> {
        private final ArrayList<T> items = new ArrayList<>();

        void push(T item) { items.add(item); }
        T pop() { return items.isEmpty() ? null : items.remove(items.size() - 1); }
        int size() { return items.size(); }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        Stack<Integer> nums = new Stack<>();
        Stack<String> words = new Stack<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String[] parts = br.readLine().trim().split(" ");
            if (parts[0].equals("pushn")) nums.push(Integer.parseInt(parts[1]));
            else if (parts[0].equals("pushw")) words.push(parts[1]);
            else if (parts[0].equals("popn")) {
                int x = nums.pop();
                out.append(x).append('\n');
            } else if (parts[0].equals("popw")) {
                String s = words.pop();
                out.append(s == null ? "EMPTY" : s).append('\n');
            } else out.append(nums.size()).append(' ').append(words.size()).append('\n');
        }
        System.out.print(out);
    }
}
