public class Main {
    public static void main(String[] args) {
        String d = "2026-11-29";
        // substring(start, END), and END is not included
        System.out.println("year " + d.substring(0, 4));
        System.out.println("month " + d.substring(5, 7));
        System.out.println("day " + d.substring(8, 10));
        System.out.println("from 5 to the end: " + d.substring(5));
    }
}
