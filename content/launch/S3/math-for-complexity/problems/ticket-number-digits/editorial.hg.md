## Samasya

**Kavita ek ticket number `n` ko aise stamp se chhaapti hai jisme har digit ke liye ek wheel hai. `t` numbers me se har ek ke liye print karo ki `n` me kitne decimal digit hain. `n` 10^18 tak bada ho sakta hai.**

```
Input:
4
7
10
4096
99999

Output:
1
2
4
5
```

Number 7 ko 1 wheel chahiye. Number 10 pehla number hai jise 2 wheel chahiye. Number 4096 ko 4 wheel chahiye, aur 99999 sabse bada number hai jo abhi bhi 5 wheel par aata hai.

## Samasya samjho

Turant hal par mat koodo. Pehle statement dheere padho aur sawaal poochho; isse chhoti galti ka mauka kam hota hai.

> **Note:** Interview me code likhne se pehle input ke baare me poochho. "n kitna bada ho sakta hai?" type ka faisla karta hai, aur yahan ye bhi batata hai ki kaunse tools safe hain.

Statement ko tod kar dekho:

- **Har digit ka ek wheel.** Matlab jawab `n` ke decimal digits ki ginti hai. Aage ke zero nahi chhapte, isliye 4096 me 4 digit hain, 5 nahi.
- **`n` kam se kam 1 hai.** Hame kabhi tay nahi karna ki 0 me kitne digit hain.
- **`t` sawaal.** Har line me ek jawab.

Hal pata nahi, par dhaancha pata hai:

```
digits(n) -> how many decimal digits n has
```

### Input ke sawaal

- `n` kitna chhota ho sakta hai? **1.** Jawab 1 hai.
- `n` kitna bada ho sakta hai? **10^18 = 1000000000000000000**, jisme 19 digit hain.
- Kya 10^18 32-bit `int` me aata hai? **Nahi.** Iske liye `long long` (C++) ya `long` (Java) chahiye.
- Kitne sawaal? **1 se 100.**

### Output ke sawaal

- Sabse chhota jawab kya hai? **1**, `n` 1 se 9 tak ke liye.
- Sabse bada jawab kya hai? **19**, aur sirf `n = 10^18` ko milta hai.

Jawab chhota hai. Khatra input me hai: wo bahut bada hai, aur kuch tools chupchaap uske aakhri digit kho dete hain.

## Hal tak pahuncho

Chalo pehle 10^k table banate hain. Ye is poore chapter ki chaabi hai.

| digits | sabse chhota number | sabse bada number |
|---|---|---|
| 1 | 1 | 9 |
| 2 | 10 | 99 |
| 3 | 100 | 999 |
| 4 | 1000 | 9999 |
| d | 10^(d−1) | 10^d − 1 |

To `n` me theek `d` digit tab hain jab **10^(d−1) ≤ n < 10^d**. Har row ek power of 10 se shuru hoti hai. Har row agli power of 10 se theek pehle khatam hoti hai.

Chalo kuch examples haath se karte hain.

**Example 1:** `n = 7` → 1 digit.

**Kyun ye example?** Ye pehli row me hai. Jo program ginti 0 se shuru kare aur jaldi ruk jaaye, wo yahan 0 print karta hai.

**Example 2:** `n = 10` → 2 digit.

**Kyun ye example?** Ye doosri row ka pehla number hai. Har power of 10 nayi row shuru karti hai, isliye off-by-one bugs yahin dikhte hain.

**Example 3:** `n = 999999999999999999` (18 nines) → 18 digit.

**Kyun ye example?** Ye row 18 ka aakhri number hai. Ye 10^18 ke bilkul paas hai, aur `double` dono me fark nahi kar paata.

**Example 4:** `n = 10^18` → 19 digit.

**Kyun ye example?** Ye sabse bada input hai. Isse pata chalta hai ki type 64-bit hai.

Ab walk. `n = 4096` lo aur 10 se integer division karke aakhri digit kaato:

- Shuru: `n = 4096`, digits = 0.
- `4096 / 10 = 409`. digits = 1.
- `409 / 10 = 40`. digits = 2.
- `40 / 10 = 4`. digits = 3.
- `4 / 10 = 0`. digits = 4.
- `n` 0 hai, to ruko. Jawab 4.

Har division theek 1 digit hatata hai. Jab kuch nahi bachta, divisions ki ginti hi digits ki ginti hai. Ye 10^k table me ek-ek row neeche chalne jaisa hi hai.

Observations:

- `d` digit wale number ko theek `d` baar 10 se divide karna padta hai.
- Loop zyada se zyada 19 baar chalta hai, kyunki `n ≤ 10^18`. Yahi logarithm ka kamaal hai: `n` ke digits lagbhag log10(n) hain, isliye kaam bahut dheere badhta hai.
- Loop ka koi bhi kadam `n` se bada nahi hota, isliye kuch overflow nahi ho sakta.

### Brute force

Number ko text banao aur characters gino. Python me `len(str(n))` sahi hai, kyunki Python input ko exact integer ki tarah padhta hai. C++ me `n` ko `string` ki tarah padh kar uski length print kar sakte ho.

Is samasya ke liye ye theek jawab hai. Par chapter ka maksad ye dekhna hai ki digits aur powers of 10 kaise jude hain, isliye maths wala tareeka bhi dekhte hain.

Ek lalchane wala shortcut hai formula `digits = floor(log10(n)) + 1`. C++ me log `(int)log10((double)n) + 1` likhte hain. Idea sahi hai: log10 batata hai ki 10^k table me kaunsi row. **Lekin ye galat jawab deta hai!** `double` sirf lagbhag 15 se 16 decimal digit rakhta hai. Number 999999999999999999 me 18 nines hain. `double` banne par ye theek 1e18 ho jaata hai. Phir log10 theek 18 deta hai, aur program 19 print karta hai. Normal compiler par 15, 16 aur 17 nines ke saath bhi yahi hota hai.

> **Note:** `double` ke digits ke liye 53 bits hote hain. 2^53 lagbhag 9·10^15 hai. Usse upar ka koi bhi poora number `double` banne par round ho sakta hai. Java ke `Math.log10` me bhi yahi dikkat hai, aur `StreamTokenizer` se input padhne me bhi, jo har number ko `double` me rakhta hai.

### Optimal

`n` ko 10 se tab tak divide karo jab tak wo 0 na ho jaaye, aur divisions gino:

```
digits = 0
while n > 0:
    n = n / 10      (integer division)
    digits = digits + 1
print digits
```

Ye hamesha sahi kyun hai? Maan lo `n` me `d` digit hain, yaani 10^(d−1) ≤ n < 10^d. 1 division ke baad 10^(d−2) ≤ n < 10^(d−1): number table me 1 row upar aa gaya. `d − 1` divisions ke baad wo row 1 me hai, 1 se 9 tak ka number. Ek aur division use 0 bana deta hai. To loop theek `d` baar chalta hai.

Doosra integer tareeka table ko seedha use karta hai: `p = 1` se shuru karo aur jab tak `p ≤ n` hai, 10 se guna karo. C++ aur Java me dhyan do: `n = 10^18` par `p` 10^19 tak pahunch sakta hai, aur 10^19 signed 64-bit type me nahi aata. Division wale loop me ye dikkat kabhi nahi hoti, isliye reference code wahi use karta hai.

## Code likho

Agar table aur loop saaf hain, to ye hissa aasan hai. Pehle sanity checks:

- Kya `n` **64-bit** me padha gaya (`long long`, `long`)? Java me kya `Long.parseLong` se padha, `Integer.parseInt` se nahi aur `StreamTokenizer` se nahi?
- Kya loop `n > 0` tak chalta hai, `n >= 10` tak nahi?
- Kya ginti **0** se shuru hoti hai?
- JavaScript me kya `n` ek `BigInt` hai? 10^18 2^53 se bahut upar hai.

[[code-tabs]]

> **Note:** Kahin bhi `log10`, `pow` ya `double` nahi. Jab jawab exact chahiye, integers ke saath raho.

## Jaancho aur seekho

Chalo code ko do numbers, 7 aur 4096, par chalate hain aur dekhte hain ki `n` har kadam par ek digit kaise khota hai.

[[visual:digits-dry-run]]

**Time complexity (samay):** har sawaal O(digits ki ginti), yaani O(log n): zyada se zyada 19 kadam, to kul zyada se zyada 19 · 100 kadam.

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Digits ki ginti 10^k table ki row hai.** 10^(d−1) ≤ n < 10^d matlab `n` me `d` digit hain.
- **10 se divide karna aisa log10 hai jo kabhi round nahi karta.** Loop ki ginti floor(log10(n)) + 1 hai, exact integers se nikali hui.
- **`double` ka jaal 10^15 ke aas paas shuru hota hai.** Usse neeche log10 formula aksar chal jaata hai, isliye chhote tests ise nahi pakadte.

Aam galtiyan:

- `double` par `log10` lagana (999999999999999999 par galat).
- `n >= 10` tak loop chalana aur ginti 0 se shuru karna (har jawab 1 kam).
- `n` ko `int` me padhna (2147483647 se upar crash ya overflow).

Is chapter ke related sawaal: `halving-steps` (wahi loop, par 2 se divide) aur `doubling-to-reach` (table wala idea, upar ki taraf banaya hua).

Interview follow-ups:

- `n` me kitne binary digit hain? 10 ki jagah 2 se divide karo. C++ me `64 - __builtin_clzll(n)` ek kadam me karta hai; Java me `64 - Long.numberOfLeadingZeros(n)`.
- Agar `n` me 10^5 digit hon? Tab wo kisi type me nahi aata: use string ki tarah padho aur length print karo.

**Revision card:** `n` me `d` digit jab 10^(d−1) ≤ n < 10^d; 0 hone tak 10 se divide karo aur gino; 10^18 ke paas `double` par kabhi `log10` nahi.

**Jab jawab exact chahiye, integers se gino aur floating point ko chhod do.**
