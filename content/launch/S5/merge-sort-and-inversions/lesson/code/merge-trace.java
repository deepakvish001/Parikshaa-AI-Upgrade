public class Main {
    public static void main(String[] args) {
        int[] L = {3, 7, 9}, R = {1, 4, 8};          // two sorted halves
        int[] out = new int[L.length + R.length];
        int i = 0, j = 0, k = 0;
        long inv = 0;
        while (i < L.length && j < R.length) {
            if (L[i] <= R[j]) {
                System.out.println("take " + L[i] + " from left, inv = " + inv);
                out[k++] = L[i++];
            } else {
                inv += L.length - i;                     // every item left in L is bigger
                System.out.println("take " + R[j] + " from right, +" + (L.length - i) + ", inv = " + inv);
                out[k++] = R[j++];
            }
        }
        while (i < L.length) { System.out.println("copy " + L[i] + " from left"); out[k++] = L[i++]; }
        while (j < R.length) { System.out.println("copy " + R[j] + " from right"); out[k++] = R[j++]; }
        StringBuilder sb = new StringBuilder("merged:");
        for (int v : out) sb.append(" ").append(v);
        System.out.println(sb.append(", inversions = ").append(inv));
    }
}
