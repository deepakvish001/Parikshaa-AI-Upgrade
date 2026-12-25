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

    static int[] walk(TreeNode node) {
        int value = node.val;
        int[] down = {0, 0};
        int[] up = {0, 0};
        TreeNode[] kids = {node.left, node.right};
        for (int side = 0; side < 2; side++) {
            if (kids[side] == null) continue;
            int[] got = walk(kids[side]);
            if (kids[side].val < value) down[side] = got[0];
            else if (kids[side].val > value) up[side] = got[1];
        }
        best = Math.max(best, Math.max(down[0] + up[1], down[1] + up[0]) + 1);  // viz: join
        return new int[] {Math.max(down[0], down[1]) + 1, Math.max(up[0], up[1]) + 1};
    }

    // Return the number of nodes on the longest path whose values strictly fall from one end to the other.
    static int longestFallingRun(TreeNode root) {
        walk(root);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = in.nextInt();
        TreeNode root = build(a);
        System.out.println(longestFallingRun(root));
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
