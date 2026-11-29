public class Main {
    // A tank holds c litres. A pipe fills a litres per hour and a leak loses b litres per hour.
    // After how many whole hours is it full? If it never fills, print NEVER.
    static String hoursToFill(long c, long a, long b) {
        long net = a - b;
        if (net <= 0) return "NEVER";
        long hours = (c + net - 1) / net;   // round up: a part hour counts as an hour
        return Long.toString(hours);
    }

    public static void main(String[] args) {
        System.out.println(hoursToFill(10, 4, 1));   // net 3: 3, 6, 9, 12 -> 4 hours
        System.out.println(hoursToFill(12, 4, 1));   // exactly 4 hours
        System.out.println(hoursToFill(10, 2, 2));   // net 0: never
    }
}
