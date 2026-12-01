public class Main {
    // Number details that decide whether a calculator gives the right answer.
    public static void main(String[] args) {
        // 1. int holds up to 2147483647. Multiply in long, not in int.
        int a = 50000, b = 70000;
        long good = (long) a * b;  // widen BEFORE multiplying
        StringBuilder sb = new StringBuilder();
        sb.append("int max: ").append(Integer.MAX_VALUE).append("\n");
        sb.append("50000 * 70000 in 64 bits: ").append(good).append("\n");

        // 2. Division and % round toward zero, in C++ and in Java alike.
        sb.append("-7 / 2 = ").append(-7 / 2).append(", -7 % 2 = ").append(-7 % 2).append("\n");
        sb.append("7 / -2 = ").append(7 / -2).append(", 7 % -2 = ").append(7 % -2).append("\n");
        sb.append("floor(-7 / 2) = ").append(Math.floorDiv(-7L, 2L)).append("\n");  // Java has it built in

        // 3. Read a long number digit by digit with Character.isDigit.
        String s = "9007199254740993";
        long v = 0;
        for (char c : s.toCharArray())
            if (Character.isDigit(c)) v = v * 10 + (c - '0');
        sb.append("parsed ").append(s).append(" -> ").append(v).append("\n");
        sb.append("same with the library parser: ").append(Long.parseLong(s)).append("\n");
        sb.append("as a double: ").append(String.format("%.0f", (double) v)).append("\n");
        System.out.print(sb);
    }
}
