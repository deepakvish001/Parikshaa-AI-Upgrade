Template aur greedy dono languages me same hain. Jaal number types me hain, aur is baat me ki tum check ko kaise aage dete ho.

| zaroorat | C++ | Java |
|---|---|---|
| 64-bit jawab, jod ya ginti | `long long` | `long` |
| bada constant | `1000000000000000000LL` | `1000000000000000000L` |
| check se "namumkin" | `LLONG_MAX` | `Long.MAX_VALUE` |
| check ek function ki tarah | plain function, ya `[&]` wala lambda | `static` method, ya `LongPredicate` |
| input ek baar sort | `sort(a.begin(), a.end())` | `long[]` ya `int[]` par `Arrays.sort(a)` |
| 10^5 numbers ke liye fast input | `ios::sync_with_stdio(false); cin.tie(nullptr);` | `StringTokenizer` ya `StreamTokenizer` ke saath `BufferedReader` |

**C++: har tukde ka type.** `long long paid = 0; paid += a[i] * x;` me product pehle compute hota hai, `a[i]` aur `x` ke type me. Agar dono `int` hain, to wo `paid` tak pahunchne se pehle overflow ho jaata hai. Input bhi `long long` me rakho, ya `1LL * a[i] * x` likho. Aur jab `hi` 2 · 10^18 ke paas ho sakta hai, to yaad rakho ki `hi + 1` aur `mid + 1` bhi fit hone chahiye: 2 · 10^18 + 1 fit hota hai, 9.2 · 10^18 + 1 nahi.

**C++: check ke liye lambda.** `auto ok = [&](long long x) { ... };` apne aas-paas ke arrays dekhta hai, to search loop chhota rehta hai. Hands-on task ise try karne ki acchi jagah hai. Bade vectors function ko `const&` se do, value se kabhi nahi: check ke andar copy har probe par O(n) leti hai.

**Java: `long lo, hi`, aur check me cap.** `int` 2147483647 par ruk jaata hai, to `[1, 10^14]` jaisi range ko `long lo`, `long hi`, `long mid` aur `long ans` chahiye. Jab `long` 9.2 · 10^18 paar karta hai to Java warning nahi deta: wo ghoom kar negative number ban jaata hai, aur negative jod tab kaafi chhota lagta hai, to check haan keh deta hai jab use nahi kehna chahiye. Jaise hi jod limit paar kare, lautao, aur wo ghoomna kabhi nahi ho sakta.

**Java: mixed types par `Math.min` aur `Math.max`.** `int` array aur `long x` ke saath `Math.min(a[i], x)` ek `long` lautata hai, jo theek hai. Par `int total = Math.min(...)` compile nahi hota, jo acchi baat hai: har jod `long` rakho.

**Dono: integer division.** "size p ke packets" ke liye ginti poore numbers ke saath `(a + p - 1) / p` hai, `double` par `ceil(a / p)` kabhi nahi: 10^18 `double` me theek-theek fit nahi hota.
