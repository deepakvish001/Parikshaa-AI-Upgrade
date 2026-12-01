import java.util.ArrayList;

public class Main {
    // Build a text of n = 1000 characters, one character at a time, and count copied characters.
    // We simulate each growth rule so the numbers are exact and the same in C++ and Java.
    static long grow(long n, long startCap, int rule) {
        long cap = startCap, size = 0, copies = 0;
        for (long i = 0; i < n; i++) {
            if (rule == 0) { copies += size; size++; continue; }  // s = s + c: a new string every time
            if (size == cap) {
                copies += size;
                cap = (rule == 1) ? cap * 2 : cap + cap / 2;         // 1: doubling, 2: about 1.5x
            }
            size++;
        }
        return copies;
    }

    public static void main(String[] args) {
        final int n = 1000;
        System.out.printf("s = s + c (new copy each time): %d%n", grow(n, 0, 0));
        System.out.printf("doubling (s += c, from 1):      %d%n", grow(n, 1, 1));
        System.out.printf("1.5x (list growth, from 10):    %d%n", grow(n, 10, 2));
        System.out.printf("reserve(n) first:               %d%n", grow(n, n, 1));

        // The real library calls: StringBuilder grows by doubling; ensureCapacity sizes the list once.
        StringBuilder sb = new StringBuilder(n);
        for (int i = 0; i < n; i++) sb.append((char) ('a' + i % 26));
        ArrayList<Integer> v = new ArrayList<>();
        v.ensureCapacity(n);
        for (int i = 0; i < n; i++) v.add(i);
        System.out.printf("built: length %d, last char %c, list size %d%n", sb.length(), sb.charAt(n - 1), v.size());
    }
}
