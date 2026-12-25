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

    // Return a list with the fewest child swaps that make x the rightmost of its row.
    static List<Integer> minSwaps(TreeNode root, int x) {
        ArrayList<TreeNode> order = new ArrayList<>();
        HashMap<TreeNode, TreeNode> parent = new HashMap<>();
        HashMap<TreeNode, Integer> depth = new HashMap<>();
        HashMap<TreeNode, Integer> height = new HashMap<>();
        order.add(root);
        depth.put(root, 0);
        for (int i = 0; i < order.size(); i++) {
            TreeNode node = order.get(i);
            for (TreeNode child : new TreeNode[] {node.left, node.right})
                if (child != null) {
                    parent.put(child, node);
                    depth.put(child, depth.get(node) + 1);
                    order.add(child);
                }
        }
        height.put(null, -1);
        TreeNode target = null;
        for (int i = order.size() - 1; i >= 0; i--) {
            TreeNode node = order.get(i);
            height.put(node, 1 + Math.max(height.get(node.left), height.get(node.right)));
            if (node.val == x) target = node;
        }
        int swaps = 0;
        TreeNode below = target;
        for (TreeNode node = parent.get(target); node != null; node = parent.get(node)) {
            TreeNode other = below == node.left ? node.right : node.left;
            int need = depth.get(target) - depth.get(node) - 1;
            if (below == node.left && height.get(other) >= need) swaps++;  // viz: look
            below = node;
        }
        return Arrays.asList(swaps);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = in.nextInt();
        TreeNode root = build(a);
        int x = in.nextInt();
        List<Integer> answer = minSwaps(root, x);
        StringBuilder sb = new StringBuilder();
        for (int v : answer) sb.append(v).append(' ');
        System.out.println(sb.toString().trim());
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
