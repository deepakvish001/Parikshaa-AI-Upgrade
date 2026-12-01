import java.util.*;

public class Main {
    // After each new letter, print the earliest letter that has come exactly once
    // so far, or '#'. A queue keeps the letters in arrival order; the front is
    // thrown away while it has been seen more than once.
    static long pops = 0;

    static String firstUnique(String s) {
        int[] count = new int[26];
        ArrayDeque<Character> q = new ArrayDeque<>();
        StringBuilder out = new StringBuilder();
        for (char c : s.toCharArray()) {
            count[c - 'a']++;
            q.addLast(c);
            while (!q.isEmpty() && count[q.peekFirst() - 'a'] > 1) {   // peekFirst is null when empty
                q.pollFirst();
                pops++;
            }
            out.append(q.isEmpty() ? '#' : q.peekFirst());
        }
        return out.toString();
    }

    public static void main(String[] args) {
        System.out.println("aabcbcd -> " + firstUnique("aabcbcd"));
        System.out.println("zz -> " + firstUnique("zz"));
        System.out.println("abcabc -> " + firstUnique("abcabc"));

        // A long stream: each letter enters the queue once and leaves at most once.
        StringBuilder big = new StringBuilder();
        int x = 12345;
        for (int i = 0; i < 200000; i++) {
            x = x * 1103515245 + 12345;
            big.append((char) ('a' + Integer.remainderUnsigned(x >>> 16, 26)));
        }
        pops = 0;
        String r = firstUnique(big.toString());
        long hashes = r.chars().filter(ch -> ch == '#').count();
        System.out.println("200000 letters: " + hashes + " times '#', " + pops + " pops");
    }
}
