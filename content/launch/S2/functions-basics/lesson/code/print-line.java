public class Main {
    // Prints ch n times, then a new line. Gives nothing back.
    static void printLine(int n, char ch) {
        for (int i = 0; i < n; i++) System.out.print(ch);
        System.out.println();
    }

    public static void main(String[] args) {
        printLine(5, '*');
        printLine(3, '=');
        printLine(5, '*');
    }
}
