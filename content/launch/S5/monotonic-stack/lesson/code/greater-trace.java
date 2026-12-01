public class Main {
    // Dry run: next greater element of 5 2 4 4 7 1 3, printing the stack after each step.
    // The stack holds indices; we print them as index:value.
    public static void main(String[] args) {
        int[] a = {5, 2, 4, 4, 7, 1, 3};
        int n = a.length;
        int[] ans = new int[n], st = new int[n];
        java.util.Arrays.fill(ans, -1);
        int top = 0;
        StringBuilder out = new StringBuilder();
        out.append("a = 5 2 4 4 7 1 3\n");
        for (int i = 0; i < n; i++) {
            out.append("i=").append(i).append(" a=").append(a[i]).append(":");
            boolean popped = false;
            while (top > 0 && a[st[top - 1]] < a[i]) {
                int j = st[--top];
                ans[j] = a[i];
                out.append(popped ? "," : "").append(" pop ").append(j).append(":").append(a[j])
                   .append(" (answer ").append(a[i]).append(")");
                popped = true;
            }
            if (!popped && top > 0) out.append(" top ").append(a[st[top - 1]]).append(" is not smaller,");
            st[top++] = i;
            out.append(popped ? ";" : "").append(" push -> stack");
            for (int k = 0; k < top; k++) out.append(" ").append(st[k]).append(":").append(a[st[k]]);
            out.append("\n");
        }
        out.append("left on the stack get -1:");
        for (int k = 0; k < top; k++) out.append(" ").append(st[k]).append(":").append(a[st[k]]);
        out.append("\n");
        out.append("next greater:");
        for (int x : ans) out.append(" ").append(x);
        out.append("\n");
        System.out.print(out);
    }
}
