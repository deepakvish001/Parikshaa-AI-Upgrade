import java.io.*;
import java.util.*;

public class Main {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int v) { val = v; }
    }

    // a is the level order, -1 for no child
    static TreeNode build(int[] a) {
        TreeNode root = new TreeNode(a[0]);
        ArrayList<TreeNode> q = new ArrayList<>();
        q.add(root);
        int i = 1;
        for (int h = 0; h < q.size(); h++) {
            TreeNode node = q.get(h);
            if (i < a.length && a[i] != -1) q.add(node.left = new TreeNode(a[i]));
            i++;
            if (i < a.length && a[i] != -1) q.add(node.right = new TreeNode(a[i]));
            i++;
        }
        return root;
    }
    static class Item {
        TreeNode node;
        long total;
        int people;
        Item(TreeNode node, long total, int people) {
            this.node = node;
            this.total = total;
            this.people = people;
        }
    }

    // Return how many employees earn at least the average salary of the bosses above them.
    static int countFair(TreeNode root) {
        ArrayDeque<Item> st = new ArrayDeque<>();
        st.push(new Item(root, 0, 0));
        int fair = 0;
        while (!st.isEmpty()) {
            Item it = st.pop();
            TreeNode node = it.node;
            fair += (long) node.val * it.people >= it.total ? 1 : 0;  // viz: take
            if (node.right != null) st.push(new Item(node.right, it.total + node.val, it.people + 1));
            if (node.left != null) st.push(new Item(node.left, it.total + node.val, it.people + 1));
        }
        return fair;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = in.nextInt();
        TreeNode root = build(a);
        System.out.println(countFair(root));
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
