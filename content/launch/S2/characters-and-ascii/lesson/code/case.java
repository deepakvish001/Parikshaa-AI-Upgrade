public class Main {
    // Change one letter's case by hand, using the gap 'a' - 'A' = 32.
    static char flipCase(char c) {
        if (c >= 'a' && c <= 'z') return (char) (c - 'a' + 'A');
        if (c >= 'A' && c <= 'Z') return (char) (c - 'A' + 'a');
        return c;   // digits, spaces and signs stay as they are
    }

    public static void main(String[] args) {
        String s = "Hello, Delhi 2026!";
        StringBuilder sb = new StringBuilder();
        for (char c : s.toCharArray()) sb.append(flipCase(c));
        System.out.println(sb);
        // The library does the same one letter at a time.
        System.out.println("" + Character.toUpperCase('q') + Character.toLowerCase('Q'));
    }
}
