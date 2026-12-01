public class Main {
    // CP form: nodes live in arrays, and a "pointer" is an index.
    // Slot 0 is the dummy head. NIL (-1) plays the role of null.
    static final int MAXN = 1000;
    static final int NIL = -1;
    static int[] val = new int[MAXN], nxt = new int[MAXN];
    static int used = 1;                           // slot 0 is taken by the dummy

    static int newNode(int v) {
        val[used] = v;
        nxt[used] = NIL;
        return used++;
    }

    static void insertAfter(int p, int v) {        // O(1), like p.next = new Node
        int n = newNode(v);
        nxt[n] = nxt[p];
        nxt[p] = n;
    }

    static void eraseAfter(int p) {                // O(1), nothing to free
        if (nxt[p] != NIL) nxt[p] = nxt[nxt[p]];
    }

    static void show() {
        StringBuilder sb = new StringBuilder();
        for (int i = nxt[0]; i != NIL; i = nxt[i]) sb.append(val[i]).append(" -> ");
        sb.append("null");
        System.out.println(sb);
    }

    public static void main(String[] args) {
        nxt[0] = NIL;                              // empty list: dummy points to nothing
        insertAfter(0, 30);                        // insert at the front
        insertAfter(0, 10);                        // insert at the front again
        insertAfter(nxt[0], 20);                   // after the node holding 10
        show();
        eraseAfter(0);                             // delete the first real node
        show();
        eraseAfter(nxt[0]);                        // delete the node after 20
        show();
        System.out.println("slots used: " + (used - 1) + " (erased slots are not reused)");
    }
}
