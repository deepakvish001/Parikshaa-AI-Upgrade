**C++:**

- `vector<long long> pre(n + 1, 0);` likho. `0` waise bhi default hai, par likhne se tumhara matlab saaf hota hai.
- `<numeric>` ka `partial_sum` 1 line me prefix bhar deta hai. Dhyaan do: ye apna chalta jod input ke element type me rakhta hai. Agar input `vector<int>` hai, to jod `int` me hota hai aur overflow ho sakta hai, chahe `pre` `vector<long long>` ho. Values ko `long long` me padho, ya loop likho.
- `accumulate(a.begin(), a.end(), 0)` me bhi yahi jaal hai. Shuru ki value `0` ek `int` hai, to total bhi `int` hai. `0LL` likho.
- Jab `q` 2 · 10^5 ho, input ki speed maayne rakhti hai. `ios::sync_with_stdio(false); cin.tie(nullptr);` use karo aur `"\n"` print karo, `endl` nahi.

**Java:**

- `long[] pre = new long[n + 1];` likho. Java naye array ko 0 se bharta hai, to `pre[0] = 0` pehle se sach hai.
- `long` me `int` jodna safe hai: `pre[i] = pre[i - 1] + a[i]` me Java pehle `a[i]` ko bada (widen) karta hai. Par `int s = a[l] + a[r]` 2 `int` values jodta hai aur kuch store hone se pehle hi wrap ho sakta hai.
- Java me `int` overflow koi error nahi deta. Wo chupchaap wrap hota hai, isliye bug dikhna mushkil hai.
- `Arrays.parallelPrefix(arr, Long::sum)` maujood hai. Par ye array ko wahin badal deta hai, aur isme `pre[0] = 0` nahi hota. Saada loop zyada saaf hai.
- 2 · 10^5 numbers ke liye `Scanner` dheema hai. `BufferedReader` ke saath `StringTokenizer` use karo, aur output `StringBuilder` me jama karo.

> **Note:** Dono bhashaon me indexes `l` aur `r` `int` reh sakte hain. Sirf jod ko 64 bits chahiye.
