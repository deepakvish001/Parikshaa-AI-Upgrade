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

    static int best = 0;

    static int[] sizes(TreeNode node, int w) {
        if (node == null) return new int[] {0, 0};
        int[] a = sizes(node.left, w);
        int[] b = sizes(node.right, w);
        int zero = 0, one = 1 + a[0] + b[0];
        if (node.val <= w) {
            zero = 1 + a[0] + b[0];
            one = 1 + Math.max(a[1] + b[0], a[0] + b[1]);
        }
        best = Math.max(best, one);  // viz: junction
        return new int[] {zero, one};
    }

    // Return the largest connected group of nodes with value at most w, when one other node may be repaired.
    static int largestSafeGroup(TreeNode root, int w) {
        best = 0;
        sizes(root, w);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m0 = in.nextInt();
        int[] a0 = new int[m0];
        for (int i = 0; i < m0; i++) a0[i] = in.nextInt();
        TreeNode root = build(a0);
        int w = in.nextInt();
        System.out.println(largestSafeGroup(root, w));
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
