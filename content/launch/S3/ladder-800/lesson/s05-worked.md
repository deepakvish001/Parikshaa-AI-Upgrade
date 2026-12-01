**Worked example 1: same-colour badges.**

*n badges have colours c_1, ..., c_n. Count the pairs i < j with c_i = c_j. 1 ≤ t ≤ 10^4, 1 ≤ n ≤ 2·10^5, 1 ≤ c_i ≤ 10^9, the sum of n is at most 2·10^5.*

- **Clue:** "count the pairs" with n up to 2·10^5; a double loop is about 2·10^10 steps.
- **Tool:** a hash map of counts. Each badge pairs with every earlier badge of its colour.
- **Trap:** with 1 colour the answer is about 2·10^10, above the `int` limit. Use `long long` / `long`.

It prints 4, 0 and 0. On a judge with hacks, sort and count runs of equal values instead.

**Worked example 2: homework before the bell.**

*n tasks take a_1, ..., a_n minutes. Print the largest number of tasks you can finish in T minutes. 1 ≤ n ≤ 2·10^5, 1 ≤ a_i ≤ 10^9, 1 ≤ T ≤ 10^18.*

- **Clue:** "the largest number" of items "within" a budget.
- **Tool:** sort and take the shortest first. Proof by swap: if a plan takes a long task and skips a shorter one, swap them; the count stays and the time does not grow.
- **Trap:** T needs `long long` / `long`. In Java, shuffle before sorting a primitive array.

It prints 2, 2, 0 and 3.

**Worked example 3: divisible by 6.**

*Each test gives a positive integer with up to 10^5 digits. Print YES if it is divisible by 6, else NO.*

- **Clue:** "up to 10^5 digits": no number type holds that.
- **Tool:** a string. Divisible by 6 means even last digit and a digit sum divisible by 3.
- **Trap:** `long long` overflows silently; Java's parser throws.

For `126`, `123`, a 28-digit number and `4` it prints YES, NO, YES and NO.
