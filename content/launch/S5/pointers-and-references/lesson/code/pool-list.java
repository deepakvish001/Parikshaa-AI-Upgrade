public class Main {
    // CP style: no new Node per item. Nodes live in arrays and a "reference" is an index.
    static final int MAXN = 100;
    static int[] val = new int[MAXN], nxt = new int[MAXN];
    static int used = 0;            // how many nodes are taken from the pool
    static final int NIL = -1;      // plays the role of null

    static int newNode(int v, int next) {
        val[used] = v;
        nxt[used] = next;
        return used++;
    }

    public static void main(String[] args) {
        int head = NIL;
        for (int v : new int[]{30, 20, 10}) head = newNode(v, head);   // insert at the front
        StringBuilder sb = new StringBuilder();
        for (int i = head; i != NIL; i = nxt[i]) sb.append(val[i]).append(" -> ");
        sb.append("null");
        System.out.println(sb);
        System.out.println("nodes used: " + used + ", head index: " + head);
    }
}
