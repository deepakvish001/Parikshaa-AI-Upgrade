import java.util.*;

public class Main {
    // Mixed example 3: keep each different letter exactly once, keep their order,
    // and make the result the smallest in dictionary order.
    // Tools: a monotonic stack plus a greedy rule (pop only if the letter comes again).

    static String smallestOnce(String s) {
        int[] last = new int[26];
        for (int i = 0; i < s.length(); i++) last[s.charAt(i) - 'a'] = i;
        boolean[] inStack = new boolean[26];
        StringBuilder st = new StringBuilder();     // a StringBuilder used as a stack: the last char is the top
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (inStack[c - 'a']) continue;         // already placed at its best spot
            // Pop a bigger top only if that letter appears again later.
            while (st.length() > 0 && st.charAt(st.length() - 1) > c
                    && last[st.charAt(st.length() - 1) - 'a'] > i) {
                inStack[st.charAt(st.length() - 1) - 'a'] = false;
                st.deleteCharAt(st.length() - 1);
            }
            st.append(c);
            inStack[c - 'a'] = true;
        }
        return st.toString();
    }

    public static void main(String[] args) {
        String[] words = {"dcbadcb", "mango", "banana", "zyxzyx", "abacb"};
        for (String w : words) System.out.println(w + " -> " + smallestOnce(w));
    }
}
