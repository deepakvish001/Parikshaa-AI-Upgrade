## Samasya

**Tumhe `n` amounts milte hain, har ek 1 se 2 · 10^9 ke beech. Unka total print karo, phir sabse bada amount aur pehli position (1 se ginti) jahan wo aata hai.**

```
Input:
6
1200 3500 800 3500 2100 950

Output:
12050
3500 2
```

Amounts jod kar 12050 bante hain. Sabse bada amount 3500 hai. Wo positions 2 aur 4 par aata hai, aur unme se pehli 2 hai.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** Ye problem bahut aasaan dikhti hai. Ek sum aur ek maximum. Jaal idea me nahi hain. Wo **types** me hain: sum kis type me hota hai, aur tie hone par kaunsi position milti hai.

Statement ko tod kar dekho:

- **Total** `a_1 + a_2 + … + a_n` hai.
- **Sabse bada amount** maximum value hai.
- **Uski pehli position** sabse chhota `i` hai jiske liye `a_i` us maximum ke barabar hai.

Hal ka dhaancha:

```
total = sum of all amounts        (in 64 bits)
best  = largest amount
pos   = first index of best, plus 1
print total, then best and pos
```

### Input ke sawaal

- Kitne amounts? **1 se 10^5.**
- 1 amount kitna bada? **2 · 10^9 tak.** 32-bit `int` 2147483647 tak rakhta hai, to 1 amount fit hota hai.
- Total kitna bada? **10^5 · 2 · 10^9 = 2 · 10^14 tak.** Ye `int` ke liye lagbhag 100000 guna zyada bada hai. 2 · 10^9 ke 2 amounts bhi ise overflow kar dete hain. Total ko C++ me `long long` aur Java me `long` chahiye.

### Output ke sawaal

- 2 lines. Total, phir sabse bada amount aur uski pehli position.

## Hal tak pahuncho

Chalo kuch cases haath se karte hain.

**Example 1:** upar wala sample → `12050`, phir `3500 2`.

**Kyun ye example?** Sabse bada amount 2 baar aata hai. Jawab pehli position 2 honi chahiye, aakhri 4 nahi.

**Example 2:** `2000000000 2000000000 1500000000` → `5500000000`, phir `2000000000 1`.

**Kyun ye example?** Har amount `int` me fit hota hai, par total nahi. Isme upar ek tie bhi hai, positions 1 aur 2 par.

**Example 3:** `2000000000 147483647` → `2147483647`, phir `2000000000 1`.

**Kyun ye example?** Total theek sabse bada `int` hai. 1 paisa aur, aur `int` total ghoom kar negative number ban jaata hai. Ye dikhata hai ki kinara kitna patla hai.

Observations:

- Dono jawabon ke liye har amount ko sirf 1 baar dekhna hai.
- Total ko pehle hi jod se 64-bit variable me rakhna hoga.
- Position ke liye, jab pehli baar sabse badi value milti hai wahi jeetti hai. Baad wali barabar values use replace nahi kar sakti.

### Brute force

Amounts ko ek ek karke 64-bit total me jodo. Phir sabse badi value ke liye scan karo. Phir pehle index ke liye dobara scan karo jisme wo hai.

```
total = 0 (64-bit); for v in a: total += v
best = a[0]; for v in a: if v > best: best = v
pos = first i with a[i] == best
```

Ye pehle se O(n) hai, aur sahi hai. Yahan brute force dheema nahi hai. Sabak ye hai ki yahi cheez library calls se likho, aur theek se jaano ki har call kya karti hai.

### Optimal

- **C++:** `<numeric>` ka `accumulate(a.begin(), a.end(), 0LL)` har value jodta hai. Iske result ka type **3rd argument ka type** hota hai. `0LL` ek `long long` hai, to har step 64 bits me hota hai. `max_element(a.begin(), a.end())` **pehli** sabse badi value ka iterator lautata hai. 0-based index ke liye `a.begin()` ghatao, phir 1 jodo.
- **Java:** `Arrays.stream(a).asLongStream().sum()` har value ko `long` me badha kar jodta hai. Saada `long total` loop bhi utna hi achha hai. Yahan stream theek hai, kyunki ye array par 1 pass hai. Contest code me streams tab dheeme hote hain jab tum bahut baar chalne wale loop ke andar naya stream banate ho. Java me `int[]` ke liye `max_element` nahi hai. `Collections.max` ko `List<Integer>` chahiye, aur wo value lautata hai, index nahi. To hum 1 loop likhte hain jo pehla sabse bada rakhta hai.
- **Python:** `sum(a)`, `max(a)` aur `a.index(best) + 1`. Python integers kabhi overflow nahi hote, aur `index` pehla match lautata hai.

Ab lalchaane wala galat mod. C++ me student `long long total = accumulate(a.begin(), a.end(), 0);` likhta hai aur safe mehsoos karta hai, kyunki `total` `long long` hai. **Lekin ye galat jawab deta hai!** `0` ek `int` hai, to `accumulate` `int` me jodta hai. Sum call ke andar hi overflow ho jaata hai, `total` me copy hone se bahut pehle. Doosre example me asli total 5500000000 1205032704 ban kar nikalta hai. Ye 5500000000 - 4294967296 hai, 1 baar ghoomne ke baad ki value.

> **Note:** `accumulate` ka type uski starting value se aata hai, us variable se nahi jisme tum use rakhte ho. `long long` ke liye `0LL` likho aur `double` ke liye `0.0`. `partial_sum` ki koi starting value nahi hoti: wo element type me jodta hai. 64-bit prefix sums ke liye values ko pehle `vector<long long>` me rakho.

Java me yahi jaal doosre roop me hai. `int[]` par `Arrays.stream(a).sum()` ek `IntStream` sum hai. Ye `int` lautata hai, aur chupchaap overflow hota hai: na error, na warning. Sirf `asLongStream()`, ya `long` loop, safe hai.

Doosra jaal tie hai. Agar loop sabse bade ko `>=` se update karta hai, to har baad wali barabar value position ko aage khiska deti hai. Pehle sample par ye position 4 print karta hai. Strict `>` ke saath baad wali barabar value pehle wali ko replace nahi karti. To pehli position bani rehti hai.

> **Note:** `max_element` **pehla** sabse bada deta hai aur `min_element` **pehla** sabse chhota. Agar kabhi aakhri chahiye, to aam trick hai `a.rbegin(), a.rend()` par `max_element`.

## Code likho

Pehle sanity checks:

- Kya doosra example 5500000000 print karta hai, koi ghooma hua number nahi?
- Kya pehla sample position 2 print karta hai, 4 nahi?
- Kya 1 amount use 2 baar print karta hai, position 1 ke saath?

[[code-tabs]]

C++ `0LL` ke saath `accumulate` aur `max_element` use karta hai, aur iterator ko position me badalta hai. Java `asLongStream().sum()` aur strict `>` loop use karta hai. Python `sum`, `max` aur `index` use karta hai. C `long long` total ke saath 1 loop likhta hai. JavaScript bhi yahi karta hai: total zyada se zyada 2 · 10^14 hai, 2^53 se neeche, to normal `Number` use theek theek jodta hai aur `BigInt` ki zaroorat nahi.

## Jaancho aur seekho

Chalo code ko pehle sample par chalaate hain.

[[visual:festival-total-dry-run]]

**Time complexity:** O(n): padhna, jodna aur maximum dhoondhna, har ek har amount ko ek baar dekhta hai.

**Space complexity:** amounts ke liye O(n). Ek single loop ise O(1) extra space me bhi kar sakta hai, padhte padhte jodte hue.

Dilchasp observations:

- **"Har value fit hoti hai" ka matlab "sum fit hota hai" nahi.** Type chunne se pehle hamesha sabse badi value ko ginti se guna karo.
- **Library call ka bhi type hota hai.** `accumulate(…, 0)` aur `IntStream.sum()` dono `int` sums hain.
- **Ties spec ka hissa hain.** "Pehli position" `>` aur `>=` ke beech faisla karti hai.

Aam galtiyan:

- `accumulate` ko `0LL` ki jagah `0` se shuru karna.
- Java me `int[]` par `Arrays.stream(a).sum()` use karna.
- Sabse bade ko `>=` se update karna, jo aakhri tie batata hai.
- 0-based index print karna: statement 1 se ginta hai.

Is chapter ke related problems: `first-extreme-positions` (sabse chhote aur sabse bade dono ki pehli positions) aur `target-day-prefix` (`partial_sum` se running totals, jinhe isi wajah se 64 bits chahiye).

Interview follow-ups:

- **Agar amounts 10^18 tak ja sakein?** Total 10^23 tak ja sakta hai, `long long` ke paar. C++ me `__int128`, Java me `BigInteger`, ya JavaScript me `BigInt` use karo.
- **Agar sabse bade ki aakhri position chahiye?** Jaan boojh kar `>=` use karo, ya reverse iterators par `max_element`.

**Revision card:** C++ `accumulate(a.begin(), a.end(), 0LL)` aur `max_element` (pehla sabse bada). Java `Arrays.stream(a).asLongStream().sum()` ya `long` loop, aur pehle sabse bade ke liye strict `>` loop. `0` ke saath `accumulate` WA hai, `Arrays.stream(a).sum()` WA hai, `>=` aakhri tie deta hai (WA).

**Starting value sum ka type tay karti hai: 0LL likho, 0 nahi.**
