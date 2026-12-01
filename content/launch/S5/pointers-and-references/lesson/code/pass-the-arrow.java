public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val) { this.val = val; }
    }

    // p is a copy of the caller's reference. Changing the object it refers to is seen outside.
    static void changeObject(Node p) {
        p.val = 99;
    }

    // Making the copy refer somewhere else changes only the copy.
    static void reassignCopy(Node p) {
        p = new Node(-1);
    }

    // Java cannot pass "the variable itself". Return the new reference and let the caller assign it.
    static Node reassignReal(Node target) {
        return target;
    }

    public static void main(String[] args) {
        Node first = new Node(5);
        Node other = new Node(8);

        changeObject(first);
        System.out.println("after changeObject: " + first.val);
        reassignCopy(first);
        System.out.println("after reassignCopy: " + first.val);

        Node q = first;
        System.out.println("q == first (same object): " + (q == first));
        Node twin = new Node(99);
        System.out.println("twin == first: " + (twin == first));
        System.out.println("same value: " + (twin.val == first.val));

        q = reassignReal(other);
        System.out.println("q now holds " + q.val + ", first still holds " + first.val);
    }
}
