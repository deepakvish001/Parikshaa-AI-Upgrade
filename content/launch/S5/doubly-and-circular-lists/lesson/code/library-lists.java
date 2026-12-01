import java.util.*;

public class Main {
    static String show(List<Integer> l) {
        StringBuilder s = new StringBuilder();
        for (int v : l) s.append(" ").append(v);
        return s.toString();
    }

    public static void main(String[] args) {
        // LinkedList is a doubly linked list. Remove and add through a ListIterator are O(1).
        LinkedList<Integer> l = new LinkedList<>(List.of(10, 20, 30, 40, 50));
        ListIterator<Integer> it = l.listIterator();
        it.next(); it.next(); it.next();         // walking to 30 is O(n); keep the iterator
        it.remove();                             // O(1): removes 30, the last one next() gave
        System.out.println("erase 30 by its iterator:" + show(l));
        System.out.println("the iterator to 40 still works: " + it.next());  // the same iterator goes on
        it.previous();                           // step back, so add() goes before 40
        it.add(35);                              // O(1)
        System.out.println("insert 35 before 40:" + show(l));
        l.addFirst(l.removeLast());              // O(1) at either end
        System.out.println("move 50 to the front:" + show(l));
        StringBuilder back = new StringBuilder("backward:");
        for (Iterator<Integer> r = l.descendingIterator(); r.hasNext(); ) back.append(" ").append(r.next());
        System.out.println(back);
        for (Iterator<Integer> i2 = l.iterator(); i2.hasNext(); ) {  // remove while walking: iterator.remove()
            if (i2.next() % 20 == 0) i2.remove();
        }
        System.out.println("erase multiples of 20 in one pass:" + show(l));

        LinkedList<Integer> big = new LinkedList<>();
        for (int v = 1; v <= 200000; v++) big.add(v);
        for (Iterator<Integer> i2 = big.iterator(); i2.hasNext(); ) {
            if (i2.next() % 2 == 1) i2.remove();  // O(1) each; big.remove(index) would be O(n) each
        }
        long sum = 0;
        for (int v : big) sum += v;
        System.out.println("big: 200000 -> " + big.size() + " left, sum " + sum);

        // A library LRU: LinkedHashMap in access order drops its eldest entry for us.
        final int cap = 2;
        LinkedHashMap<Integer, Integer> lru = new LinkedHashMap<>(16, 0.75f, true) {
            @Override
            protected boolean removeEldestEntry(Map.Entry<Integer, Integer> eldest) { return size() > cap; }
        };
        lru.put(1, 100); lru.put(2, 200);
        int g1 = lru.getOrDefault(1, -1);
        lru.put(3, 300);
        int g2 = lru.getOrDefault(2, -1);
        lru.put(1, 111); lru.put(4, 400);
        int g3 = lru.getOrDefault(3, -1), g4 = lru.getOrDefault(4, -1);
        List<String> recentFirst = new ArrayList<>();
        for (Map.Entry<Integer, Integer> e : lru.entrySet()) recentFirst.add(0, e.getKey() + "=" + e.getValue());
        System.out.println("library LRU gets: " + g1 + " " + g2 + " " + g3 + " " + g4 + "; order (recent first): "
                + String.join(" ", recentFirst));
    }
}
