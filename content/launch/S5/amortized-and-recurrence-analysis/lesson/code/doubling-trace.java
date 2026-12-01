public class Main {
    // Dry run: push 1..9 into a doubling array that starts with capacity 1.
    // Each push pays 3 coins into a bank; the real work (1 write + any copies) is paid from it.
    public static void main(String[] args) {
        long cap = 1, size = 0, bank = 0, total = 0;
        for (int x = 1; x <= 9; x++) {
            long copies = 0;
            if (size == cap) { copies = size; cap *= 2; }
            size++;
            long cost = 1 + copies;
            bank += 3 - cost;
            total += cost;
            System.out.printf("push %d: copies %d, cost %d, size %d, cap %d, bank %d%n", x, copies, cost, size, cap, bank);
        }
        System.out.printf("total cost %d, paid %d%n", total, 3 * 9);
    }
}
