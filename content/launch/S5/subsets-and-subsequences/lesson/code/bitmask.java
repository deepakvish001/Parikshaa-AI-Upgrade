public class Main {
    public static void main(String[] args) {
        int[] a = {10, 20, 30};
        int n = a.length;
        int hits = 0;
        for (int mask = 0; mask < (1 << n); mask++) {   // 0 .. 2^n - 1
            StringBuilder bits = new StringBuilder();
            StringBuilder items = new StringBuilder("[");
            int sum = 0;
            for (int j = n - 1; j >= 0; j--) bits.append(((mask >> j) & 1) == 1 ? '1' : '0');
            for (int i = 0; i < n; i++) {
                if ((mask & (1 << i)) != 0) {             // bit i is 1: item i is taken
                    if (items.length() > 1) items.append(", ");
                    items.append(a[i]);
                    sum += a[i];
                }
            }
            items.append("]");
            System.out.println(mask + " = " + bits + " -> " + items);
            if (sum == 30) hits++;
        }
        System.out.println("subsets with sum 30: " + hits);
    }
}
