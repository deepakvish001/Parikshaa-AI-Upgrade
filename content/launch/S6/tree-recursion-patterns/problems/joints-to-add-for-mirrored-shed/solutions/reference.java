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

    static int nodesIn(TreeNode node) {
        if (node == null) return 0;
        int total = nodesIn(node.left) + nodesIn(node.right) + 1;  // viz: count
        return total;
    }

    static int twins(TreeNode a, TreeNode b) {
        if (a == null || b == null) return 0;
        int outer = twins(a.left, b.right);
        int inner = twins(a.right, b.left);
        int both = outer + inner + 1;  // viz: twin
        return both;
    }

    // Return how many nodes must be added so that the shape is symmetric.
    static int jointsToAdd(TreeNode root) {
        return nodesIn(root) - 1 - 2 * twins(root.left, root.right);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = in.nextInt();
        TreeNode root = build(a);
        System.out.println(jointsToAdd(root));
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
