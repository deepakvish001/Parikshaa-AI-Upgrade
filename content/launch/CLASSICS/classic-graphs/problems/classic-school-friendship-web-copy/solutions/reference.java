import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int val;
        List<Node> neighbors = new ArrayList<>();

        Node(int val) {
            this.val = val;
        }
    }

    // Return the copy of this node; every node reachable from it must be copied.
    static Node cloneGraph(Node node) {
        Map<Integer, Node> copies = new HashMap<>();
        copies.put(node.val, new Node(node.val));
        List<Node> order = new ArrayList<>();
        order.add(node);
        for (int at = 0; at < order.size(); at++) {
            Node old = order.get(at);
            for (Node friend : old.neighbors) {
                if (!copies.containsKey(friend.val)) {
                    copies.put(friend.val, new Node(friend.val));
                    order.add(friend);  // viz: make
                }
                copies.get(old.val).neighbors.add(copies.get(friend.val));  // viz: link
            }
        }
        return copies.get(node.val);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        Node[] nodes = new Node[n + 1];
        Set<Node> originals = new HashSet<>();
        for (int i = 0; i <= n; i++) {
            nodes[i] = new Node(i);
            originals.add(nodes[i]);
        }
        for (int k = 0; k < m; k++) {
            int a = in.nextInt(), b = in.nextInt();
            nodes[a].neighbors.add(nodes[b]);
            nodes[b].neighbors.add(nodes[a]);
        }
        Node copy = cloneGraph(nodes[1]);
        Node[] found = new Node[n + 1];
        List<Node> order = new ArrayList<>();
        boolean good = copy != null && !originals.contains(copy) && copy.val == 1;
        if (good) {
            found[1] = copy;
            order.add(copy);
        }
        for (int at = 0; good && at < order.size(); at++) {
            for (Node y : order.get(at).neighbors) {
                if (y == null || originals.contains(y) || y.val < 1 || y.val > n || (found[y.val] != null && found[y.val] != y)) {
                    good = false;
                    break;
                }
                if (found[y.val] == null) {
                    found[y.val] = y;
                    order.add(y);
                }
            }
        }
        if (!good || order.size() != n) {
            System.out.println("not a deep copy");
            return;
        }
        StringBuilder out = new StringBuilder();
        for (int i = 1; i <= n; i++) {
            int[] values = new int[found[i].neighbors.size()];
            for (int j = 0; j < values.length; j++) values[j] = found[i].neighbors.get(j).val;
            Arrays.sort(values);
            out.append(values.length);
            for (int v : values) out.append(' ').append(v);
            out.append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
