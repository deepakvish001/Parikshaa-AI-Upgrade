public class Main {
    // A bus row has 4 seats. For n passengers: how many rows are full, and how many people sit in the last, partly full row?
    public static void main(String[] args) {
        int[] tests = {10, 8, 3, 0};
        for (int n : tests) System.out.println(n + ": " + n / 4 + " full rows, " + n % 4 + " in the last row");
    }
}
