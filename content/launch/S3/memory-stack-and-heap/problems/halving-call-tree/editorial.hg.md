## Samasya

**Function `f(n)` n = 0 par turant return karta hai, warna f(n / 2) ko do baar call karta hai, whole-number division ke saath. Har diye gaye `n` ke liye print karo ki `f(n)` kul kitni calls karta hai, `f(n)` khud aur har `f(0)` ko gin kar, aur sabse gehre pal me stack par kitne frames hote hain.**

```
Input:
3
0
1
6

Output:
1 1
3 2
15 4
```

f(0) 1 call aur 1 frame hai. f(1) f(0) ko do baar call karta hai: 3 calls, aur zyada se zyada 2 frames, f(1) aur ek f(0). f(6) f(3) ko do baar call karta hai, har f(3) f(1) ko do baar, aur har f(1) f(0) ko do baar: 1 + 2 + 4 + 8 = 15 calls, 4 levels gehra.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padho aur sawaal poochho.

> **Note:** Kisi bhi recursive function ke liye do alag sawaal poochho: "kitni calls?" time tay karta hai, aur "kitna gehra?" stack tay karta hai. Ye aksar bilkul alag numbers hote hain.

Statement ko tod kar dekho:

- **Calls.** n > 0 wala f(n) 2 calls karta hai, har ek n / 2 ke saath. f(0) koi call nahi karta.
- **Kul calls.** Har call ek baar ginti hai, pehli wali aur n = 0 wali saari calls bhi.
- **Stack depth.** Ek call tab tak stack par rehti hai jab tak return na kare. Depth matlab ek saath zinda calls ki sabse badi ginti.

Hal pata nahi, par dhaancha pata hai:

```
calls_and_depth(n) -> (total calls, deepest stack)
```

### Input ke sawaal

- Kitne sawaal? **1 se 10^4 tak.**
- `n` kitna bada? **0 se 10^18 tak.** Iske liye 64-bit type chahiye.

### Output ke sawaal

- Kitni calls ho sakti hain? Hum dekhenge ki sabse bade `n` ke liye ye lagbhag 2.3 · 10^18 hai. Ye signed 64-bit type me aata hai, par bas.
- Stack kitna gehra ja sakta hai? Sirf 61 frames. Depth chhoti hai jabki calls ki ginti vishaal hai.

## Hal tak pahuncho

Chalo `n` ki kuch values haath se karte hain.

**Example 1:** `n = 0` → 1 call, depth 1.

**Kyun ye example?** Ye base case hai. Jo program f(0) ko call na gine, wo yahan 0 print karta hai.

**Example 2:** `n = 1` → f(1), f(0), f(0): 3 calls, depth 2.

**Kyun ye example?** Ye recursion wala sabse chhota case hai. Jab pehla f(0) chal raha hai, f(1) abhi intezaar me hai, to 2 frames zinda hain.

**Example 3:** `n = 6` aur `n = 7` → dono 15 calls, depth 4.

**Kyun ye example?** 6 / 2 = 3 aur 7 / 2 = 3, to dono ek hi tree shuru karte hain. Jawab `n` ki exact value se kam cheez par nirbhar hai.

Kis cheez par? Aadha karne ki chain dekho: 6 → 3 → 1 → 0, aur 7 → 3 → 1 → 0. Dono ko 0 tak pahunchne me 3 baar aadha karna padta hai. Ye ginti `n` ke **bits** ki sankhya hai. Ise b kaho: binary me 6 110 hai aur 7 111, to b = 3. n = 0 ke liye b = 0 rakhte hain.

Observations:

- Aadha karna aakhri bit hata deta hai. To jab n me b bits hain, n / 2 me theek b − 1 bits hain.
- Calls ke tree me chain ki har value ke liye ek level hai: n, n / 2, …, 0. Yani b + 1 levels.
- Har level me upar wale level se double calls hain.

### Brute force

Bas function ko ek counter ke saath chalao:

```
f(n, depth):
    calls = calls + 1
    deepest = max(deepest, depth)
    if n == 0: return
    f(n / 2, depth + 1)
    f(n / 2, depth + 1)
```

Ye saaf taur par sahi hai, aur recursion sirf lagbhag 61 levels gehra hai. Par ye har call par ek kadam leta hai. n = 10^18 ke liye ye lagbhag 2.3 · 10^18 kadam hain. 10^9 kadam per second par isme 70 saal se zyada lagenge. Ye sirf chhote `n` ke liye theek hai, jahan hum ise formulas jaanchne me use karte hain.

### Optimal

Chalo formulas sabit karte hain. Maan lo C(b) calls ki ginti hai aur D(b) depth, jab `n` me b bits hain.

- b = 0: n = 0, to C(0) = 1 aur D(0) = 1.
- b ≥ 1: f(n) 1 call hai, plus f(n / 2) ki 2 calls, aur n / 2 me b − 1 bits hain. To C(b) = 1 + 2 · C(b − 1). Sabse gehra pal f(n) plus ek bachche ka sabse gehra pal hai, to D(b) = 1 + D(b − 1).

Depth har bit par 1 badhti hai: **D(b) = b + 1**. Calls ke liye pehle kuch dekho: C(0) = 1, C(1) = 3, C(2) = 7, C(3) = 15. Har ek power of two se ek kam hai: **C(b) = 2^(b + 1) − 1**. Jaancho ki ye niyam par baithta hai: 1 + 2 · (2^b − 1) = 2^(b + 1) − 1. Sahi. Ye level ka jod 1 + 2 + 4 + … + 2^b bhi hai.

To kaam sirf `n` ke bits ginna hai, jisme zyada se zyada 60 baar aadha karna hai. n = 10^18 ke liye b = 60, to jawab 2^61 − 1 = 2305843009213693951 calls aur depth 61 hai.

Lalchane wala galat raasta shift hai. Java me tum likhte ho `long calls = (1 << (b + 1)) - 1;`. Ye har sample par chalta hai. **Lekin ye galat jawab deta hai!** `1` ek `int` hai, to shift 32 bit me hota hai. b = 31 se shift fit nahi hota, aur Java shift count ko modulo 32 bhi le leta hai: `1 << 32` 1 hai, to program 0 calls print karta hai.

> **Note:** C++ me `1LL << (b + 1)` aur Java me `1L << (b + 1)` likho. Shift ka type uske left side ka type hota hai.

Doosri aasan galti hai bhoolna ki f(0) bhi ek call hai. Tab 2^b − 1 calls aur depth b milte hain, aur har jawab chhota aata hai. Statement har f(0) ginta hai, aur sabse gehre point par stack sach me ek f(0) frame rakhta hai.

## Code likho

Pehle sanity checks:

- Kya `n` 64-bit (`long long`, `long`) me padha gaya?
- Kya n = 0 par b = 0 aata hai, to jawab 1 1 hai?
- Kya shift 64 bit me hua?
- JavaScript me kya `n` aur calls ki ginti `BigInt` hain? Dono 2^53 se aage jaate hain.

[[code-tabs]]

> **Note:** b ko C++ me `64 - __builtin_clzll(n)` ya Java me `64 - Long.numberOfLeadingZeros(n)` se bhi nikaal sakte ho (Java me n = 0 par ye 0 deta hai; C++ me pehle n = 0 jaancho, kyunki `__builtin_clzll(0)` undefined hai). Loop zyada saaf hai aur kaafi tez hai.

## Jaancho aur seekho

Chalo code ko pehle sample par chalate hain aur bit count dekhte hain.

[[visual:call-tree-dry-run]]

**Time complexity (samay):** har sawaal O(log n), zyada se zyada 60 baar aadha karna.

**Space complexity:** O(1). Hamare program me koi recursion hai hi nahi; wo sirf `f` ke recursion ko describe karta hai.

Dilchasp observations:

- **Calls aur depth alag naap hain.** f(10^18) lagbhag 2.3 · 10^18 calls karta hai par kabhi 61 se zyada frames nahi rakhta. Ye recursion dheema hai, gehra nahi.
- **Aadha karne wala recursion uthla hota hai.** Jo bhi recursion apna input aadha karta hai wo lagbhag log₂ n gehra hai, to stack kabhi overflow nahi hota. Khatra us recursion me hai jo 1 ghataata hai.
- **Har level par do calls, har level ka kaam double.** Har level par ek call hoti to kul sirf b + 1 calls hoti.

Humne kaise test kiya:

- Brute force ne har chhota `n` jaancha, 0 aur 1 bhi.
- Powers of two aur unse ek kam, jahan bit count badalta hai.
- 31 se 60 bits wale bahut saare `n`, 32-bit shift pakadne ke liye.

Aam galtiyan:

- Calls ko simulate karna (bahut dheema).
- f(0) ko na ginna.
- 64-bit shift ki jagah `1 << (b + 1)` use karna.

Is chapter ke related sawaal: `iterative-total` (jahan recursion gehra hai, chauda nahi) aur `deep-chain-walk` (tree me depth).

Interview follow-ups:

- Agar f khud ko 3 baar call kare? Tab C(b) = 1 + 3 · C(b − 1), to C(b) = (3^(b + 1) − 1) / 2, aur depth abhi bhi b + 1.
- Agar f f(n − 1) ki sirf 1 call kare? Tab n + 1 calls hain aur depth n + 1. n = 10^18 ke liye wo recursion dheema bhi hai aur namumkin had tak gehra bhi.

**Revision card:** b = n ke bits; depth = b + 1; calls = 2^(b + 1) − 1; `1LL << (b + 1)` use karo.

**Recursion chalane se pehle do cheezein gino: kitni calls, aur kitna gehra. Dono ki apni limit hai.**
