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

    static final int NONE = -1000000000;

    static int[] plan(TreeNode node) {
        if (node == null) return new int[] {NONE, NONE, 0};
        int[] a = plan(node.left);
        int[] b = plan(node.right);
        int aOff = Math.max(a[1], a[2]);
        int bOff = Math.max(b[1], b[2]);
        int take = node.val + a[2] + b[2];
        int child = Math.max(a[0] + bOff, b[0] + aOff);
        int free = aOff + bOff;  // viz: point
        return new int[] {take, child, free};
    }

    // Return the largest total of chosen values when every two chosen nodes are at least 3 edges apart.
    static int mostWater(TreeNode root) {
        int[] top = plan(root);
        return Math.max(top[0], Math.max(top[1], top[2]));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m0 = in.nextInt();
        int[] a0 = new int[m0];
        for (int i = 0; i < m0; i++) a0[i] = in.nextInt();
        TreeNode root = build(a0);
        System.out.println(mostWater(root));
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
