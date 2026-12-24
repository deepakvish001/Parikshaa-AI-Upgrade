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
        if (node == null) return new int[] {0, 0};
        int[] a = walk(node.left);
        int[] b = walk(node.right);
        int left = a[0], right = b[0];
        int size = a[1] + b[1] + 1;  // viz: part
        if (left < 0 || right < 0 || Math.abs(left - right) > 1) return new int[] {-1, size};
        best = Math.max(best, size);
        return new int[] {Math.max(left, right) + 1, size};
    }

    // Return the size of the largest subtree that is height balanced everywhere.
    static int largestLevelPart(TreeNode root) {
        walk(root);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = in.nextInt();
        TreeNode root = build(a);
        System.out.println(largestLevelPart(root));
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
