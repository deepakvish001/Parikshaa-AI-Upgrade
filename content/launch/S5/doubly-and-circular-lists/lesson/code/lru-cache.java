import java.util.*;

public class Main {
    // LRU cache: a hash map from key to node, plus a doubly list ordered by use.
    // Most recent is right after head; least recent is right before tail.
    static class LRUCache {
        static class Node {
            int key, val;
            Node prev, next;
            Node(int key, int val) { this.key = key; this.val = val; }
        }
        int cap;
        Map<Integer, Node> where = new HashMap<>();  // key -> its node in the list
        Node head = new Node(0, 0), tail = new Node(0, 0);
        int evictions = 0;

        LRUCache(int capacity) { cap = capacity; head.next = tail; tail.prev = head; }

        void unlink(Node x) {            // O(1): we hold x, so we hold both neighbours
            x.prev.next = x.next;
            x.next.prev = x.prev;
        }
        void addFront(Node x) {          // O(1): insert right after head
            x.prev = head;
            x.next = head.next;
            head.next.prev = x;
            head.next = x;
        }

        int get(int key) {
            Node x = where.get(key);
            if (x == null) return -1;
            unlink(x);                   // a use: move it to the front
            addFront(x);
            return x.val;
        }

        void put(int key, int val) {
            Node x = where.get(key);
            if (x != null) {             // update, and it counts as a use
                x.val = val;
                unlink(x);
                addFront(x);
                return;
            }
            if (where.size() == cap) {   // full: drop the least recent
                Node old = tail.prev;
                unlink(old);
                where.remove(old.key);   // this is why the node stores its key
                evictions++;
            }
            x = new Node(key, val);
            addFront(x);
            where.put(key, x);
        }

        String order() {
            StringBuilder s = new StringBuilder("[");
            for (Node p = head.next; p != tail; p = p.next)
                s.append(p == head.next ? "" : " ").append(p.key).append("=").append(p.val);
            return s.append("]").toString();
        }
    }

    // A slow cache for checking: a list, most recent first. O(capacity) per call.
    static class SlowCache {
        int cap;
        ArrayList<int[]> v = new ArrayList<>();
        SlowCache(int cap) { this.cap = cap; }
        int get(int key) {
            for (int i = 0; i < v.size(); i++)
                if (v.get(i)[0] == key) { int[] e = v.remove(i); v.add(0, e); return e[1]; }
            return -1;
        }
        void put(int key, int val) {
            for (int i = 0; i < v.size(); i++)
                if (v.get(i)[0] == key) { v.remove(i); break; }
            if (v.size() == cap) v.remove(v.size() - 1);
            v.add(0, new int[]{key, val});
        }
    }

    public static void main(String[] args) {
        LRUCache c = new LRUCache(2);
        c.put(1, 100); System.out.println("put(1, 100)  -> " + c.order());
        c.put(2, 200); System.out.println("put(2, 200)  -> " + c.order());
        int g = c.get(1); System.out.println("get(1) = " + g + "   -> " + c.order());
        c.put(3, 300); System.out.println("put(3, 300)  -> " + c.order() + "  (2 was least recent: evicted)");
        g = c.get(2); System.out.println("get(2) = " + g + "    -> " + c.order());
        c.put(1, 111); System.out.println("put(1, 111)  -> " + c.order() + "  (update moves 1 to the front)");
        c.put(4, 400); System.out.println("put(4, 400)  -> " + c.order() + "  (3 evicted)");
        g = c.get(3); System.out.println("get(3) = " + g + "    -> " + c.order());
        g = c.get(4); System.out.println("get(4) = " + g + "  -> " + c.order());

        // 200000 calls with capacity 100 and keys 0..299, checked against the slow cache.
        LRUCache fast = new LRUCache(100);
        SlowCache slow = new SlowCache(100);
        long x = 2024, checksum = 0;
        int hits = 0, misses = 0;
        boolean agree = true;
        for (int i = 0; i < 200000; i++) {
            x = (x * 1103515245L + 12345) % 2147483648L;
            long y = x >> 8;  // the low bits of this generator are weak
            int key = (int) (y % 300);
            if (y / 300 % 3 == 0) {     // about one call in three is a put
                fast.put(key, i);
                slow.put(key, i);
            } else {
                int a = fast.get(key), b = slow.get(key);
                if (a != b) agree = false;
                if (a == -1) misses++; else { hits++; checksum = (checksum * 31 + a) % 1000000007; }
            }
        }
        System.out.println("big: hits " + hits + ", misses " + misses + ", evictions " + fast.evictions
                + ", checksum " + checksum + ", slow cache agrees: " + (agree ? "yes" : "no"));
    }
}
