## Samasya

**Mandir ke step `i` par `i` diye lagte hain. `n` steps wale har sawaal ke liye 1 + 2 + … + `n` print karo. 10^5 sawaal ho sakte hain aur `n` 10^9 tak ho sakta hai.**

```
Input:
3
1
4
10

Output:
1
10
55
```

1 step ko 1 diya. 4 steps ko 1 + 2 + 3 + 4 = 10. 10 steps ko 55.

## Samasya samjho

Turant hal par mat koodo. Pehle statement dheere padho aur sawaal poochho; isse chhoti galti ka mauka kam hota hai.

> **Note:** Interview me code likhne se pehle limits ke baare me poochho. Yahan do limits hain, aur har ek ek jaal bichhati hai: sawaalon ki ginti aur `n` ka size.

Statement ko tod kar dekho:

- **Step `i` par `i` diye.** To `n` ka jawab 1 + 2 + … + `n` hai, pehle `n` poore numbers ka jod.
- **Bahut saare sawaal.** 10^5 tak, har ek ka apna `n`. Sawaal ek doosre par nirbhar nahi.
- **Har line me ek jawab.**

Hal pata nahi, par dhaancha pata hai:

```
stair_sum(n) -> 1 + 2 + ... + n
```

### Input ke sawaal

- Sabse chhota `n` kya hai? **1.** Jawab 1 hai.
- `n` kitna bada ho sakta hai? **10^9 tak.** Ye abhi bhi 32-bit `int` me aata hai (zyada se zyada 2147483647).
- Kitne sawaal? **10^5 tak.** Yaani 10^5 lines padhni hain, to dheema input asli samay kha sakta hai.

### Output ke sawaal

- Sabse bada jawab kitna? `n = 10^9` par ye 500000000500000000 hai, lagbhag 5 · 10^17. Ye `int` me **nahi** aata. Ye 64-bit `long long` (C++) ya `long` (Java) me aata hai, jo lagbhag 9.2 · 10^18 tak jaate hain.
- JavaScript me `Number` sirf 2^53 tak exact hai, lagbhag 9 · 10^15. To wahan jawab ke liye `BigInt` chahiye.

Ab dono jaal pata hain: samay aur size. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** `n = 1` → 1.

**Kyun ye example?** Ye sabse chhota input hai. Jo formula ek step se chookta hai wo yahin turant pakda jaata hai.

**Example 2:** `n = 4` → 1 + 2 + 3 + 4 = 10.

**Kyun ye example?** Itna chhota hai ki dimaag me jod sako, to kisi bhi formula ko isse jaanch sakte hain.

**Example 3:** `n = 10` → 55.

**Kyun ye example?** Trick dhoondhne ka ye classic example hai. Jod ko seedha likho, aur uske neeche wahi jod ulta:

```
 1 +  2 +  3 +  4 +  5 +  6 +  7 +  8 +  9 + 10
10 +  9 +  8 +  7 +  6 +  5 +  4 +  3 +  2 +  1
--------------------------------------------------
11 + 11 + 11 + 11 + 11 + 11 + 11 + 11 + 11 + 11
```

Har column ka jod 11 hai, aur 10 columns hain. To dono rows milkar 10 · 11 = 110. Har row wahi jod hai jo humein chahiye, to jod 110 / 2 = 55.

Yahi har `n` ke liye chalta hai. Column `i` me upar `i` hai aur neeche `n + 1 − i`. Dono milkar `n + 1` banate hain, `i` kuch bhi ho. `n` columns hain, to dono rows ka jod `n · (n + 1)` hai. Ek row uska aadha hai:

**1 + 2 + … + n = n · (n + 1) / 2.**

Jaancho: `n = 4` se 4 · 5 / 2 = 10. `n = 1` se 1 · 2 / 2 = 1. Dono milte hain.

Observations:

- 2 se division hamesha exact hai. `n` aur `n + 1` me se ek even hai, to guna even hai.
- Jawab `n^2 / 2` ki tarah badhta hai. `n` 10 guna bada ho to jawab lagbhag 100 guna bada.
- Formula `n = 4` aur `n = 10^9` dono ke liye utna hi kharch karta hai: ek guna aur ek bhaag.

### Brute force

Ek ek step jodo:

```
total = 0
for step from 1 to n:
    total = total + step
print total
```

Ye sahi hai, par kaam gino. `n = 10^9` wala ek sawaal 10^9 jod hai. Aise 10^5 sawaal 10^14 ho jaayenge. Computer C++ me har second lagbhag 10^8 simple kadam karta hai, aur Python kai guna dheema hai. To loop bahut dheema hai: Python me ek bada `n` hi ek minute se zyada leta hai. Samasya ka poora point yahi hai: har sawaal `O(n)` guna `t` sawaal bahut zyada hai, jabki har sawaal `O(1)` turant hai.

### Optimal

Har sawaal ke liye formula `n · (n + 1) / 2` lo. Ab khatra size ka hai, samay ka nahi.

C++ ya Java me ise likhne ka ek lalchane wala tareeka hai `int n; ... long long total = n * (n + 1) / 2;`. Result `long long` me rakha hai, to safe lagta hai. **Lekin ye galat jawab deta hai!** `n` ek `int` hai, isliye `n * (n + 1)` pehle 32 bit me nikalta hai, aur uske baad hi `long long` banta hai. `n = 46341` par asli guna 2147534622 hai, 2147483647 se zara upar. 32-bit guna ghoom kar negative ho jaata hai, aur program 1073767311 ki jagah -1073716337 print karta hai.

Ilaaj: guna se pehle `n` ko 64-bit banao: use `long long` (C++) ya `long` (Java) me padho, ya `1LL * n * (n + 1) / 2` likho. Tab guna, zyada se zyada lagbhag 10^18, aaram se aata hai.

> **Note:** C++ aur Java me `n * (n + 1)` ka type `n` tay karta hai, wo variable nahi jo result leta hai. Guna ki ek side 64-bit banao, warna overflow assignment se pehle hi ho jaata hai.

Ek aur aam galti hai `n / 2 * (n + 1)`. Ye jaldi overflow nahi karta, par odd `n` par `n / 2` ek aadha phenk deta hai. `n = 3` par ye 6 ki jagah 1 · 4 = 4 deta hai. Pehle guna, phir bhaag.

## Code likho

Agar examples aur pseudocode saaf hain, to ye hissa aasan hai. Pehle sanity checks:

- Kya guna **64 bit** (`long long`, `long`) me hai? JavaScript me kya ye `BigInt` hai?
- Kya pehle guna, phir 2 se bhaag hai?
- Kya input tez padha ja raha hai? C++ me `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)`. Java me `BufferedReader` ke saath `StreamTokenizer`, `Scanner` kabhi nahi.
- Kya output ek string (`string` ya `StringBuilder`) me banakar ek baar print hota hai?

[[code-tabs]]

> **Note:** 10^5 lines ke saath dheema I/O asli kaam se zyada samay le sakta hai. `endl` ke saath line by line print karna har baar flush karta hai; pehle output banao aur ek baar print karo.

## Jaancho aur seekho

Chalo code ko teen sawaalon, `n = 1`, `n = 4` aur `n = 100`, par chalate hain aur guna aur uska aadha dekhte hain.

[[visual:stair-sum-dry-run]]

**Time complexity (samay):** har sawaal O(1), to kul O(t), input padhne ke alawa.

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Formula ek loop ko ek kadam bana deta hai.** Loop O(n) hai; formula O(1). `n = 10^9` par ye ek minute aur ek microsecond ka fark hai.
- **Tez hona safe hona nahi hai.** Samay ka jaal hatne ke baad bhi size ka jaal wahin tha.
- **Ye jod har jagah hai.** Double loop `for i, for j < i` `n · (n − 1) / 2` baar chalta hai, usi tarah ka jod. Isi liye aise loops ko O(n^2) kehte hain.

Aam galtiyan:

- Har sawaal ke liye 1 se `n` tak loop chalana.
- `n * (n + 1)` ko 32-bit `int` me nikalna.
- `n / 2 * (n + 1)` likhna, jo odd `n` par galat hai.
- 10^5 lines ke liye dheema input aur output.

Is chapter ke related sawaal: `ticket-range-sums` (range `a` se `b` ka jod, jo `b` tak ka jod minus `a − 1` tak ka jod hai) aur `jar-of-doubling-coins` (chhote formula wala ek aur jod, is baar powers of two ka).

Interview follow-ups:

- `a` se `b` tak ka jod? Ye `b · (b + 1) / 2 − (a − 1) · a / 2` hai.
- Agar `n` 10^18 tak ho aur jawab 10^9 + 7 ke modulo me chahiye? Tab `n · (n + 1)` 64 bit me bhi nahi aata. Pehle `n` aur `n + 1` ka prime se modulo lo, guna karo, aur bhaag ki jagah 2 ke inverse (jo 500000004 hai) se guna karo.

**Revision card:** 1 + 2 + … + n = n · (n + 1) / 2, pehle step ko aakhri ke saath jodne se; guna 64 bit me karo; har sawaal ek O(1) kadam.

**Jab loop bahut dheema ho, to jodiyan banane wala pattern dhoondho, aur phir jaancho ki jawab abhi bhi type me aata hai.**
