Ideas ek hi; niyam alag aur chhupe kharch alag.

**C++:** `sort(a.begin(), a.end(), cmp)` likho, jahan `cmp` ek lambda ya function hai jo `true` deta hai jab pehle argument ko pehle aana ho. `cmp` me `<=` likhna undefined behaviour hai: runtime error, atakna ya galat jawab. Jab barabari ko input ka kram rakhna ho to `stable_sort` lo. `sort` har input par O(n log n) hai, isliye bane hue tests use dheema nahi kar sakte.

**Java:** `Arrays.sort(int[])` (aur `long[]`, `double[]`) ek **dual-pivot quicksort** hai. Java 8 aur Java 11 par ek bana hua **anti-quicksort** test ise O(n²) tak dhakel sakta hai: n = 2 · 10^5 ke liye lagbhag 10^10 kadam, pakka Time Limit Exceeded. JDK 14 se primitive sort recursion bahut gehra hone par heap sort par chala jaata hai, to O(n log n) rehta hai; jaise JDK 21 me ye suraksha hai. Judges aksar abhi bhi Java 8 ya 11 chalate hain, isliye version jo bhi ho, ek surakshit aadat rakho:

- **pehle array shuffle karo** (random kram bana hua pattern tod deta hai), ya
- **`Integer[]` ya `List<Integer>`** sort karo: TimSort, hamesha O(n log n), par boxing time aur memory khaata hai, ya
- **`long[]` me encode karo**, jaise `value · 10^6 + index`, jo phir bhi primitive sort hai, to ise bhi shuffle karo.

`Collections.sort` aur har object sort **stable** hain. `(a, b) -> a - b` badi values par overflow karta hai: `Integer.compare(a, b)` likho. Contract todne wala comparator TimSort se "Comparison method violates its general contract!" phenkwa sakta hai.

> **Note:** `Integer` objects par Java comparator har call par unbox karta hai, isliye 10^6 `Integer` values sort karna `int[]` sort karne se kai guna dheema ho sakta hai.
