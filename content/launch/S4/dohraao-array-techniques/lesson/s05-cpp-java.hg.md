Ye jaal is module ke har chapter me waapas aate hain. Neeche ka program unme se 3 ka safe roop dikhaata hai.

**C++:**

- **Prefix sums `long long` me.** 10^9 ki 200000 values ka jod 200000000000000 hai. 32-bit prefix 552894464 print karta hai. `1000000000LL` bhi likho: `int * int` store hone se pehle hi overflow ho jaata hai.
- **`size()` unsigned hai.** 3 values wale `v` aur k = 5 ke liye `v.size() - k` -2 nahi hai. Wo 18446744073709551614 ban jaata hai, aur loop ant se bahut aage padhta hai. `i + k <= (int)v.size()` likho.
- **In-place swap ka kram.** Write pointer `w` ke saath pehle `swap(a[w], a[i])`, phir `w++`. `w` pehle badhaya to value 1 slot aage chali jaati hai, aur ek 0 aage hi reh jaata hai.
- **Kadane ka `best` `a[0]` se shuru hota hai**, 0 se nahi, jab saari values negative ho sakti hain.

**Java:**

- **Prefix sums `long` me.** `long[] pre`, aur constant par `1000000000L`.
- **Window me `HashMap<Integer, Integer>` dheema hai.** Har `get` aur `put` ek `int` ko `Integer` object me box karta hai. Jab values chhoti hon, maan lo 1 se 10^5, to `int[] cnt = new int[100001]` lo.
- **`int[]` vs `Integer[]`.** `Integer[]` objects rakhta hai: wo dheema hai, uska default `null` hai, aur 2 `Integer` values par `==` references compare karta hai, jo 127 ke upar fail hota hai. Data ke liye `int[]` rakho.
- **Swap ko ek temporary chahiye.** `int t = a[w]; a[w] = a[i]; a[i] = t;` theek isi kram me.

> **Note:** Java me unsigned `size()` nahi hai, to jaal 2 wahan nahi hota. Par `i + k <= n` dono bhashaon me safe roop hai, to use har jagah lo.
