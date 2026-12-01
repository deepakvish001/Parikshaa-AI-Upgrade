import java.util.*;

public class Main {
    static String show(Deque<Integer> d) {
        StringBuilder s = new StringBuilder("[");
        boolean first = true;
        for (int v : d) {                    // ArrayDeque has no get(i): walk it from the front
            if (!first) s.append(' ');
            s.append(v);
            first = false;
        }
        return s.append(']').toString();
    }

    // 1) Palindrome: compare the two ends, then remove both.
    static boolean isPalindrome(String w) {
        Deque<Character> d = new ArrayDeque<>();
        for (char c : w.toCharArray()) d.addLast(c);
        while (d.size() > 1) {
            if (!d.peekFirst().equals(d.peekLast())) return false;
            d.pollFirst();
            d.pollLast();
        }
        return true;
    }

    public static void main(String[] args) {
        for (String w : new String[]{"level", "rotor", "queue", "a", "abca"})
            System.out.println(w + ": " + (isPalindrome(w) ? "palindrome" : "not a palindrome"));

        // 2) Rotation: the front goes to the back, or the back goes to the front.
        Deque<Integer> d = new ArrayDeque<>();
        for (int i = 1; i <= 6; i++) d.addLast(i);
        System.out.println("start        " + show(d));
        for (int k = 0; k < 2; k++) d.addLast(d.pollFirst());
        System.out.println("left by 2    " + show(d));
        d.addFirst(d.pollLast());
        System.out.println("right by 1   " + show(d));
        int mid = d.size() / 2, at = 0, val = 0;
        for (int v : d) { if (at == mid) val = v; at++; }   // O(n) here, O(1) in C++
        System.out.println("middle item d[" + mid + "] = " + val);

        // 3) Keep only the 3 newest readings: new ones enter at the back,
        //    and the oldest leaves from the front when there are too many.
        Deque<Integer> recent = new ArrayDeque<>();
        for (int r : new int[]{7, 3, 9, 4, 8, 1}) {
            recent.addLast(r);
            if (recent.size() > 3) recent.pollFirst();
            int sum = 0;
            for (int v : recent) sum += v;
            System.out.println("reading " + r + " -> last 3 " + show(recent) + " sum " + sum);
        }
    }
}
