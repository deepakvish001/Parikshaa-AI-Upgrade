public class Main {
    static class Node {
        int val;
        Node prev, next;
        Node(int val, Node prev, Node next) { this.val = val; this.prev = prev; this.next = next; }
    }

    // A doubly list with two sentinel nodes. head and tail hold no data.
    // Real nodes always sit between them, so no link is ever null.
    static class DList {
        Node head = new Node(0, null, null);
        Node tail = new Node(0, null, null);
        int size = 0;

        DList() { head.next = tail; tail.prev = head; }

        // Insert a new node right after p. Four pointer updates, O(1).
        Node insertAfter(Node p, int v) {
            Node x = new Node(v, p, p.next);  // 1, 2: the new node points at both neighbours
            p.next.prev = x;                  // 3: the right neighbour points back at x
            p.next = x;                       // 4: last, p points at x
            size++;
            return x;
        }
        Node pushFront(int v) { return insertAfter(head, v); }
        Node pushBack(int v) { return insertAfter(tail.prev, v); }

        // Remove node x. We have x, so we have both neighbours. O(1).
        void remove(Node x) {
            x.prev.next = x.next;
            x.next.prev = x.prev;
            x.prev = null;   // optional in Java: helps catch use after remove
            x.next = null;
            size--;
        }

        String forward() {
            StringBuilder s = new StringBuilder("forward:");
            for (Node p = head.next; p != tail; p = p.next) s.append(" ").append(p.val);
            return s.toString();
        }
        String backward() {
            StringBuilder s = new StringBuilder("backward:");
            for (Node p = tail.prev; p != head; p = p.prev) s.append(" ").append(p.val);
            return s.toString();
        }
    }

    static void show(DList d) {
        System.out.println(d.forward() + " | " + d.backward() + " | size " + d.size);
    }

    public static void main(String[] args) {
        DList d = new DList();
        System.out.print("empty: ");
        show(d);

        Node n20 = d.pushBack(20);
        d.pushBack(30);
        Node n10 = d.pushFront(10);
        Node n40 = d.pushBack(40);
        Node n25 = d.insertAfter(n20, 25);
        System.out.print("built: ");
        show(d);

        d.remove(n25);
        System.out.print("remove 25 (middle): ");
        show(d);
        d.remove(n10);
        System.out.print("remove 10 (first): ");
        show(d);
        d.remove(n40);
        System.out.print("remove 40 (last): ");
        show(d);

        // 100000 nodes. Keep a handle to each one, then delete every even value in O(1) each.
        DList big = new DList();
        Node[] handle = new Node[100001];
        for (int v = 1; v <= 100000; v++) handle[v] = big.pushBack(v);
        for (int v = 2; v <= 100000; v += 2) big.remove(handle[v]);
        long sum = 0;
        int fwd = 0, back = 0;
        for (Node p = big.head.next; p != big.tail; p = p.next) { sum += p.val; fwd++; }
        for (Node p = big.tail.prev; p != big.head; p = p.prev) back++;
        System.out.println("big: size " + big.size + ", first " + big.head.next.val + ", last "
                + big.tail.prev.val + ", sum " + sum + ", forward count " + fwd
                + ", backward count " + back);
    }
}
