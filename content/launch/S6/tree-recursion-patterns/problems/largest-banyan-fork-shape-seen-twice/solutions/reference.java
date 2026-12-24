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

    static HashMap<Long, Integer> shapes = new HashMap<>();
    static int best = 0;

    static int[] label(TreeNode node) {
        if (node == null) return new int[] {0, 0};
        int[] a = label(node.left);
        int[] b = label(node.right);
        long key = Math.min(a[0], b[0]) * 100000L + Math.max(a[0], b[0]);
        int size = a[1] + b[1] + 1;
        if (shapes.containsKey(key)) best = Math.max(best, size);
        else shapes.put(key, shapes.size() + 1);
        int mine = shapes.get(key);  // viz: fork
        return new int[] {mine, size};
    }

    // Return the size of the largest subtree shape (sides may swap) that occurs at two different nodes, or 0.
    static int largestTwinBranch(TreeNode root) {
        shapes.clear();
        best = 0;
        label(root);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m0 = in.nextInt();
        int[] a0 = new int[m0];
        for (int i = 0; i < m0; i++) a0[i] = in.nextInt();
        TreeNode root = build(a0);
        System.out.println(largestTwinBranch(root));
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
