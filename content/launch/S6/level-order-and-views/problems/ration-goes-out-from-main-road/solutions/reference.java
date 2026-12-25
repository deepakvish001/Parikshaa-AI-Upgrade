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

    // Return the houses column by column from the main road outwards, west before east.
    static List<Integer> rationOrder(TreeNode root) {
        TreeMap<Integer, List<Integer>> columns = new TreeMap<>();
        ArrayList<TreeNode> nodes = new ArrayList<>();
        ArrayList<Integer> at = new ArrayList<>();
        nodes.add(root);
        at.add(0);
        for (int i = 0; i < nodes.size(); i++) {
            TreeNode node = nodes.get(i);
            int x = at.get(i);
            int rank = x < 0 ? -2 * x - 1 : 2 * x;
            columns.computeIfAbsent(rank, k -> new ArrayList<>()).add(node.val);  // viz: place
            if (node.left != null) {
                nodes.add(node.left);
                at.add(x - 1);
            }
            if (node.right != null) {
                nodes.add(node.right);
                at.add(x + 1);
            }
        }
        List<Integer> order = new ArrayList<>();
        for (List<Integer> houses : columns.values()) order.addAll(houses);
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = in.nextInt();
        TreeNode root = build(a);
        List<Integer> answer = rationOrder(root);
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
