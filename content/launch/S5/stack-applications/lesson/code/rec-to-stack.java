import java.util.*;

public class Main {
    // A binary tree in arrays: lc[v] and rc[v] are the children of v, 0 means none.
    static int[] lc, rc;
    static long maxSize;

    static void preRec(int v, StringBuilder out) {
        if (v == 0) return;
        out.append(" ").append(v);
        preRec(lc[v], out);
        preRec(rc[v], out);
    }

    static void inRec(int v, StringBuilder out) {
        if (v == 0) return;
        inRec(lc[v], out);
        out.append(" ").append(v);  // work AFTER the first call returns
        inRec(rc[v], out);
    }

    // Preorder with our own stack: pop a node, visit it, push right first so left comes out first.
    static String preStack(int root) {
        StringBuilder out = new StringBuilder();
        Deque<Integer> st = new ArrayDeque<>();
        st.push(root);
        while (!st.isEmpty()) {
            int v = st.pop();
            if (v == 0) continue;
            out.append(" ").append(v);
            st.push(rc[v]);
            st.push(lc[v]);
        }
        return out.toString();
    }

    // Inorder with frames. A frame is (node, step): step 0 = "about to go left",
    // step 1 = "back from the left, now visit and go right". This is what the call stack stores.
    // It returns the sum of visited values and keeps the largest stack size seen.
    static long inStack(int root, StringBuilder out) {
        long sum = 0;
        int[] node = new int[16], step = new int[16];  // two parallel arrays used as one stack
        int top = 0;
        node[0] = root; step[0] = 0; top = 1;
        maxSize = 1;
        while (top > 0) {
            int v = node[top - 1];
            if (v == 0) { top--; continue; }
            if (top == node.length) { node = Arrays.copyOf(node, top * 2); step = Arrays.copyOf(step, top * 2); }
            if (step[top - 1] == 0) {
                step[top - 1] = 1;                     // remember where to resume
                node[top] = lc[v]; step[top] = 0; top++; // the "call" on the left child
            } else {
                top--;                                 // this frame is done after the right call starts
                sum += v;
                if (out != null) out.append(" ").append(v);
                node[top] = rc[v]; step[top] = 0; top++; // the "call" on the right child
            }
            maxSize = Math.max(maxSize, top);
        }
        return sum;
    }

    public static void main(String[] args) {
        //        1
        //      2   3
        //     4 5 6 7
        lc = new int[]{0, 2, 4, 6, 0, 0, 0, 0};
        rc = new int[]{0, 3, 5, 7, 0, 0, 0, 0};
        StringBuilder a = new StringBuilder(), b = new StringBuilder(), c = new StringBuilder();
        preRec(1, a);
        System.out.println("preorder, recursion:" + a);
        System.out.println("preorder, own stack:" + preStack(1));
        inRec(1, b);
        System.out.println("inorder, recursion: " + b);
        inStack(1, c);
        System.out.println("inorder, frames:    " + c);

        // A chain of 1000000 nodes, each the left child of the one before: depth 1000000.
        // Recursion this deep can overflow the call stack; our stack lives on the heap.
        int n = 1000000;
        lc = new int[n + 1];
        rc = new int[n + 1];
        for (int v = 1; v < n; v++) lc[v] = v + 1;
        long sum = inStack(1, null);
        System.out.println("chain of " + n + " nodes: inorder sum " + sum + ", largest stack " + maxSize);
    }
}
