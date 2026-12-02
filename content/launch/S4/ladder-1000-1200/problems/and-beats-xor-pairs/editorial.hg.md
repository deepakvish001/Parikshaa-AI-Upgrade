## Samasya

**Fitness codes ki `t` lists di hain. Har list ke liye wo pairs `i < j` gino jinme `a[i] AND a[j] ≥ a[i] XOR a[j]`. Ek list me `2 · 10^5` tak codes ho sakte hain, har ek 0 se 10^9 tak.**

```
Input:
2
5
4 6 1 7 2
3
0 0 5

Output:
3
1
```

List 1 me steady pairs (4, 6), (4, 7) aur (6, 7) hain. List 2 me akela steady pair 2 zeros ka hai: `0 AND 0 = 0` aur `0 XOR 0 = 0`, aur "kam se kam" barabari ko allow karta hai.

## Samasya samjho

Statement chhota hai, par poori samasya 1 comparison ke andar chhupi hai. Speed ke baare me sochne se pehle, pakka karte hain ki hum ek akele pair ko aankhon se, bina computer ke, parakh sakte hain.

Kuch codes binary me likho:

```
4 = 100
6 = 110
1 = 001
7 = 111
2 = 010
```

`4 AND 6` wo bits rakhta hai jo dono me 1 hain: `100`, yaani 4. `4 XOR 6` wo bits rakhta hai jo theek 1 me 1 hain: `010`, yaani 2. Kyunki 4 ≥ 2, pair steady hai.

`1 AND 2` hai `000` = 0, aur `1 XOR 2` hai `011` = 3. Kyunki 0 < 3, pair steady nahi.

Ab tak ye bas hisaab hai. Asli sawaal ye hai: **kya koi saral niyam hai jo kinhi bhi 2 codes ke liye bata de ki kaunsi side jeetti hai?** Agar hai, to shayad pairs dekhne ki zaroorat hi na pade.

Kuch details jo output badalti hain:

- **Har list alag hai.** Har list ka 1 number print hota hai, aur har list ke liye ginti phir 0 se shuru hoti hai.
- **Pairs positions ke hain, values ke nahi.** Agar code 5 do baar aata hai, to wo 2 players hain, aur (5, 5) ek pair hai: `5 AND 5 = 5` aur `5 XOR 5 = 0`, to ye steady hai.
- **Comparison "≥" hai, ">" nahi.** Jab AND aur XOR barabar hon, pair ginta hai.
- **0 code ke roop me allowed hai.** Ye chhoti detail lagti hai, par zyaadatar pehli koshishein yahi todti hai. Ise yaad rakho.

Hal ka dhaancha, hal jaanne se pehle:

```
for each list: read the codes -> count the steady pairs -> print the count
```

### Input ke baare me sawaal

- Kitni lists? **10^4 tak.** To jo bhi kaam hum "har list" par karein wo chhota hona chahiye, "har sambhav value" par nahi.
- Ek list kitni lambi? **2 · 10^5 tak,** aur saari lists milkar bhi zyada se zyada 2 · 10^5 codes.
- Ek code kitna bada? **0 se 10^9 tak.** Ye 2^30 = 1073741824 se kam hai, to har code 30 bits me aata hai, aur ek `int` me bhi.
- Kya code 0 ho sakta hai? **Haan.** Iske liye alag se sochna padega.

### Output ke baare me sawaal

- Ginti kitni badi ho sakti hai? **Agar saare 2 · 10^5 codes aapas me steady hain, to ginti `2 · 10^5 · (2 · 10^5 - 1) / 2` hai, lagbhag 2 · 10^10.** Ye 32-bit `int` me nahi aati (uski seema lagbhag 2.1 · 10^9 hai). C++ me `long long` aur Java me `long` chahiye.
- Agar list me 1 player ho? **Tab koi pair nahi, aur hum 0 print karte hain.**

> **Note:** Pairs ki ginti lagbhag `n^2 / 2` hoti hai. Jab bhi `n` lagbhag 65000 se aage ja sakta hai, wo ginti `int` ki seema paar kar sakti hai, chahe har input number chhota ho. Answer ka type answer ke size se tay karo, input ke size se nahi.

Ab task pata hai. Chalo niyam dhoondhte hain.

## Hal tak pahuncho

Statement kabhi nahi batata ki ye kis tarah ka tool hai. Clues statement me hi hain: **2 bitwise operations ek doosre se compare hote hain**, **values 10^9 tak (30 bits)** aur **`n` 2 · 10^5 tak, pairs ki ginti ke saath**. `n = 2 · 10^5` ke saath pairs ki ginti kehti hai "pairs par loop mat chalao". Size se compare hote bitwise operations kehte hain "sabse oonchi bit dekho, kyunki sabse oonchi bit tay karti hai kaunsa number bada hai". Ye 2 clues milkar S4 ke bit manipulation basics chapter ke tools ki taraf ishaara karte hain: sabse oonchi set bit dhoondhna, aur phir ginna.

Chalo pehle examples nikaalte hain.

**Example 1:** `4 6 1 7 2` → 3.

**Kyun ye example?** Isme binary me alag lambai ke codes mile hain (1 bit, 2 bits, 3 bits). 3 steady pairs saare 3-bit codes 4, 6 aur 7 ke beech hain. Yahi pattern hume khojna hai.

**Example 2:** `1 2 4 8` → 0.

**Kyun ye example?** Har code alag power of two hai. Har AND 0 hai aur har XOR positive, to kuch steady nahi. Jo niyam codes ko "1 bits ki ginti" jaisi cheez se group karta, wo sabko galat jod deta, kyunki har ek me theek 1 one bit hai.

**Example 3:** `0 0 5` → 1.

**Kyun ye example?** Isme code 0 do baar hai. `0 AND 0 = 0 = 0 XOR 0`, to barabari pair ko steady banati hai. Aur `0` ke saath `5` steady nahi. Jo bhi niyam milega use 0 ko sahi sambhaalna hoga.

Chalo Example 1 par index 0 se shuru karke saare 10 pairs haath se check karte hain, AND aur XOR likhte hue:

- (4, 6): AND 4, XOR 2. Steady.
- (4, 1): AND 0, XOR 5. Steady nahi.
- (4, 7): AND 4, XOR 3. Steady.
- (4, 2): AND 0, XOR 6. Steady nahi.
- (6, 1): AND 0, XOR 7. Steady nahi.
- (6, 7): AND 6, XOR 1. Steady.
- (6, 2): AND 2, XOR 4. Steady nahi.
- (1, 7): AND 1, XOR 6. Steady nahi.
- (1, 2): AND 0, XOR 3. Steady nahi.
- (7, 2): AND 2, XOR 5. Steady nahi.

3 steady pairs. (6, 2) dekho: dono ek 1 bit share karte hain (`110` aur `010` beech wali bit share karte hain), phir bhi pair steady nahi. To "koi bit share karna" niyam nahi hai. 4, 6 aur 7 me aisa kya common hai jo 1 aur 2 me nahi? **Sabka sabse baaya 1 ek hi jagah par hai, 4 wali bit par.**

Observations:

- **Number ka sabse baaya 1 pehle uska size tay karta hai.** Jis number ka sabse baaya 1 bit `k` par hai, wo kam se kam `2^k` hai aur `2^(k+1)` se kam.
- **Agar 2 codes ka sabse baaya 1 ek hi bit `k` par hai,** to AND me wo bit hai (dono me hai), aur XOR me nahi (dono me 1 hai, to XOR 0 deta hai). AND kam se kam `2^k` hai. XOR me sirf neeche ki bits hain, to wo `2^k` se kam hai. **AND jeetta hai.**
- **Agar sabse baaye 1 alag bits par hain, maan lo ek ka `k` par aur doosre ka neeche,** to XOR me bit `k` hai (sirf 1 code me hai), to XOR kam se kam `2^k` hai. AND me bit `k` ya usse upar kuch nahi ho sakta, to wo `2^k` se kam hai. **XOR jeetta hai.**
- **Code 0 me koi 1 hai hi nahi.** Doosre 0 ke saath: AND 0, XOR 0, barabar, steady. Kisi positive code ke saath: AND 0, XOR wahi code, steady nahi. To 0 apne alag group jaisa vyavhaar karta hai.

To niyam ye hai: **pair theek tab steady hai jab dono codes ki bit length same ho**, jahan 0 ki bit length 0 hai. Bit length binary digits ki ginti hai, sabse baaye 1 tak aur usse milakar: 1 ki length 1, 2 aur 3 ki length 2, 4 se 7 ki length 3, aur aise hi.

### Brute force

Seedha tareeka har pair check karta hai.

```
for each list:
    ans = 0
    for i = 0 to n - 1:
        for j = i + 1 to n - 1:
            if (a[i] & a[j]) >= (a[i] ^ a[j]): ans = ans + 1
    print ans
```

Ye saaf taur par sahi hai: statement ka comparison har pair par ek baar lagata hai. Yahan bhi 1 jaal hai: C++ aur Java me `&` aur `^` ki precedence `>=` se **kam** hai. Bina brackets ke `a[i] & a[j] >= a[i] ^ a[j]` likhne ka matlab hai `a[i] & (a[j] >= a[i]) ^ a[j]`, jo bekaar hai. Brackets zaroori hain.

Ye kitna dheema hai? `n` codes ki list me `n · (n - 1) / 2` pairs hain. `n = 2 · 10^5` ke liye ye lagbhag **2 · 10^10 pair checks** hain. 10^9 saral kadam prati second par bhi ye 20 seconds hain, aur limit 1 second hai. Hamare tests me 2 · 10^5 codes ki ek akeli list hai, to brute force wahan sach me fail hota hai. Chhoti lists par ye hamara checker hai, `brute.py`.

### Optimal

Niyam ke saath hume kabhi pair dekhne ki zaroorat nahi. Bas ye jaanna hai ki har bit length ke kitne codes hain. Agar `c` codes ki bit length same hai, to unke beech har pair steady hai aur bahar ke code ke saath koi pair nahi. Wo `c · (c - 1) / 2` steady pairs dete hain.

Yahan sirf 31 sambhav bit lengths hain: 0 (code 0 ke liye) se 30 tak (2^30 se neeche ke codes). To size 32 ka array `cnt` kaafi hai.

Khatam karne ke 2 barabar tareeke hain:

1. Pehle gino, phir har group ke liye `c · (c - 1) / 2` jodo.
2. Codes par ek baar chalo. Bit length `b` wale har naye code ka har pichhle length `b` wale code ke saath steady pair banta hai, yaani `cnt[b]` pairs. To `ans += cnt[b]` karo, phir `cnt[b]++`.

Dono same total dete hain, kyunki `0 + 1 + 2 + ... + (c - 1) = c · (c - 1) / 2`. Code me hum doosra use karte hain, kyunki ye kabhi guna nahi karta aur ginti kadam dar kadam dikhata hai.

Chalo Example 1 ko doosre tareeke se chalaate hain. `cnt` saare zero se shuru, `ans = 0`.

- Code 4, binary `100`, bit length 3. `cnt[3]` 0 hai, to `ans` 0 rehta hai. Ab `cnt[3] = 1`.
- Code 6, `110`, length 3. `cnt[3]` 1 hai: 6 ka jod 4 se. `ans = 1`, `cnt[3] = 2`.
- Code 1, `1`, length 1. `cnt[1]` 0 hai. `ans = 1`, `cnt[1] = 1`.
- Code 7, `111`, length 3. `cnt[3]` 2 hai: 7 ka jod 4 aur 6 se. `ans = 3`, `cnt[3] = 3`.
- Code 2, `10`, length 2. `cnt[2]` 0 hai. `ans = 3`, `cnt[2] = 1`.

Hum 3 print karte hain, wahi jo saare 10 pairs ki haath wali jaanch ne diya.

Phir Example 3, list `0 0 5`:

- Code 0, length 0. `cnt[0]` 0 hai. `ans = 0`, `cnt[0] = 1`.
- Code 0, length 0. `cnt[0]` 1 hai: 2 zeros steady hain. `ans = 1`.
- Code 5, `101`, length 3. `cnt[3]` 0 hai (nayi list naye `cnt` se shuru hoti hai). `ans = 1`.

Hum 1 print karte hain.

**Bit length kaise nikaalein?** Har language me tez tareeka hai:

- Python: `x.bit_length()`, aur `(0).bit_length()` 0 hai.
- Java: `32 - Integer.numberOfLeadingZeros(x)`, jo `x = 0` ke liye 0 hai, kyunki `numberOfLeadingZeros(0)` 32 hai.
- C++: `x > 0` ke liye `32 - __builtin_clz(x)`. **`__builtin_clz(0)` undefined behaviour hai**, to 0 ko pehle ek `if` se sambhaalo.
- Koi bhi language: number ko right shift karte raho jab tak 0 na ho jaaye, aur shifts gino. Har code par zyada se zyada 30 shifts.

**Ye sahi kyun hai?** Upar humne saabit kiya ki pair theek tab steady hai jab dono codes ki bit length same ho (0 apni alag length). To steady pairs theek wahi pairs hain jo barabar length ke groups ke andar hain. Jab code `i` process hota hai, `cnt[b]` me uske group ke pichhle codes ki ginti hai, aur use jodne se group ke andar har pair theek ek baar ginta hai, us pal jab uska doosra sadasya aata hai. Har pair ek baar ginta hai, aur sirf steady pairs gine jaate hain.

Ab lubhaane wale galat mod.

Pehla hai zero. Sabse oonchi bit dhoondhne ka ek bahut aam tareeka upar se scan karna hai:

```
for b = 29 down to 0:
    if bit b of x is 1: cnt[b]++, stop
```

Example 1 par ye chalta hai. **Par ye galat jawab deta hai!** Example 3 par code 0 me koi bit set nahi, to scan kisi bhi cheez par nahi rukta, aur 0 kisi group me nahi jaata. 2 zeros kabhi gine nahi jaate, aur program 1 ki jagah 0 print karta hai. Seekh: jab tumhara tareeka "pehla 1" dhoondhta hai, poochho ki jab koi 1 hi na ho tab kya hota hai. Yahan 0 ko apna group chahiye, aur wo group asli hai, kyunki `0 ≥ 0`.

Doosra galat mod type ka hai. Grouping ke baad learner likhta hai `int c = cnt[b]; ans += c * (c - 1) / 2;`. `ans` `long` hai, to safe lagta hai. Par `c * (c - 1)` jodne se pehle `int` me compute hota hai. `c = 2 · 10^5` par guna lagbhag 4 · 10^10 hai, 2.1 · 10^9 se bahut upar, aur ghoom kar galat number ban jaata hai. Fix hai guna ko 64-bit banana: `(long) c * (c - 1) / 2`, ya `cnt` ko `long` me rakho, ya "chalte chalte jodo" wala tareeka use karo, jo sirf jodta hai.

> **Note:** Java aur C++ me `long ans = c * (c - 1)` guna ko 64-bit **nahi** banata. Right side pehle `int` me compute hoti hai, aur sirf ghooma hua result bada hota hai. Cast ek factor par lagao: `(long) c * (c - 1)`.

Teesra galat mod galat cheez se group karna hai. "1 bits ki ginti" (popcount) ek natural andaaza lagta hai. Example 2 use khatam kar deta hai: 1, 2, 4 aur 8 sabme 1 one bit hai, phir bhi koi pair steady nahi. Andaaze wale niyam ko mutthi bhar pairs par test karna, jaise humne upar kiya, ise pakadne ka sabse tez tareeka hai.

**C++: har bit length ki ginti, 64-bit answer, `__builtin_clz` se pehle 0 sambhala.**

```cpp
long long cnt[32] = {0};
long long ans = 0;
for (int i = 0; i < n; i++) {
    unsigned int x = (unsigned int)a[i];
    int b = (x == 0) ? 0 : 32 - __builtin_clz(x);
    ans += cnt[b];
    cnt[b]++;
}
cout << ans << "\n";
```

Array `cnt` lists wale loop ke andar declare hota hai, to har list zeros se shuru hoti hai. Agar tum use ek baar bahar declare karte ho, to har list ke liye clear karna padega, warna alag lists ke pairs mil jaayenge.

**Java: wahi `long` ke saath.**

```java
long[] cnt = new long[33];
long ans = 0;
for (int i = 0; i < n; i++) {
    int x = a[i];
    int b = 32 - Integer.numberOfLeadingZeros(x);
    ans += cnt[b];
    cnt[b]++;
}
out.append(ans).append('\n');
```

Java me koi `if` nahi chahiye: `Integer.numberOfLeadingZeros(0)` 32 hai, to code 0 ko `b = 0` milta hai, uska apna group.

## Code likho

Pehle sanity checks:

- Kya answer 64-bit integer hai, `long long` ya `long`?
- Kya code 0 ko apna group milta hai, aur kya wo group gina jaata hai?
- Kya har list ke liye `cnt` taaza (saare zeros) hai?
- Kya 0 ki bit length bina `__builtin_clz(0)` ke nikalti hai?
- Kya hum har list ki 1 line print karte hain, 1 player wali list ki bhi?

[[code-tabs]]

Saare 5 programs har list padhte hain, har code ki bit length nikaalte hain, aur same length wale pichhle codes ki ginti jodte hain. C++ aur C `long long` use karte hain, Java `long`. C version right shift karke bit length nikaalta hai, jise 0 ke liye koi special case nahi chahiye. JavaScript `Math.clz32` use karta hai, aur uske numbers 2^53 tak exact rehte hain, 2 · 10^10 se bahut upar. Java `In` reader se padhta hai, kyunki `Scanner` se 2 · 10^5 numbers dheeme ho sakte hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur groups ko bharte dekhte hain.

[[visual:steady-pairs-dry-run]]

List 1 me sirf bit length 3 wale codes (4, 6 aur 7) kuch jodte hain: 0, phir 1, phir 2. List 2 me doosra 0 1 jodta hai, aur 5 kuch nahi.

**Time complexity:** har list ke liye O(n), aur har bit length nikaalne ka O(1) kaam (shift wale loop ke saath O(30)). Saari lists par lagbhag 2 · 10^5 kadam, brute force ke 2 · 10^10 ke saamne.

**Space complexity:** input ke alawa O(1): 32 counters.

Dilchasp observations:

- **Sabse oonchi bit comparisons tay karti hai.** Jab bhi 2 bitwise results size se compare hon, wo sabse oonchi bit dekho jahan wo alag ho sakte hain.
- **Same top bit matlab AND jeetta hai, alag top bit matlab XOR jeetta hai.** Teesra case nahi, siwaay dono codes ke 0 hone ke.
- **Groups ke andar pairs ki ginti `c · (c - 1) / 2` hai, ya "group ki ab tak ki ginti jodo".** Doosra roop kabhi guna nahi karta, to guna me kabhi overflow nahi hota.
- **Yahan 0 ek asli group hai.** "Pehla 1" dhoondhne wala tareeka use chupchaap gira deta hai.

Humne kaise test kiya:

- Brute force ne, har pair check karke, har chhota test jaancha.
- Sirf zeros wali lists, ya 1s ke saath mile zeros, chhoota hua zero pakadti hain.
- Same bit length ke 2 · 10^5 codes ki ek akeli list answer ko lagbhag 2 · 10^10 banati hai, jo `int` ginti aur `int` guna `c * (c - 1)` pakadti hai.
- Wahi list pair loop se lagbhag 2 · 10^10 checks karwaati hai, to wo time out hota hai.
- Powers of two popcount niyam pakadte hain. 536870911 aur 536870912 jaise codes bit length ka kinara check karte hain.
- 1 input me 10^4 chhoti lists check karti hain ki har list taaze `cnt` se shuru ho aur apni line print kare.

Aam galtiyan:

- **Code 0 ko gira dena.** Upar se neeche pehle 1 ka scan use kabhi jagah nahi deta. Ye bit-manipulation-basics ka jaal hai: hamesha poochho ki tumhari bit trick 0 ke liye kya karti hai.
- **Overflow.** Ginti, ya `c * (c - 1)`, 32 bits me. Ye stage ki 10 aam galtiyon me pehli hai, aur `(long) a * b` placement wali galti: cast ek factor par hona chahiye, result par nahi.
- **C++ me `__builtin_clz(0)`.** Ye undefined hai, to pehle `x == 0` test karo.
- **Brackets bhoolna.** `a & b >= a ^ b` pehle compare karta hai aur baad me AND.
- **Lists ke beech `cnt` dobara use karna** bina clear kiye.
- **1 example se niyam ka andaaza.** Popcount kuch lists par sahi lagta hai aur powers of two par fail hota hai.

Is ladder ki related problems: `double-triple-equal-scores` (ek aur problem jahan numbers ko ek core hisse tak chheel kar compare karte ho) aur `same-parity-coach-split` (jahan ek parity check, 1-bit ka sawaal, sab kuch tay karta hai).

Interview follow-ups:

- **Agar niyam AND > XOR hota, strictly?** Tab zero group koi pair nahi deta, kyunki `0 > 0` false hai. Baaki har group waisa hi rehta hai.
- **Agar AND ≤ XOR wale pairs ginne hote?** Wo har pair minus steady wale hain, plus wo pairs jahan dono barabar hain (sirf zero pairs). Kul pairs `n · (n - 1) / 2` hain.
- **OR aur XOR ka kya?** `a OR b ≥ a XOR b` hamesha sach hai, kyunki OR me har wo bit hai jo XOR me hai. Jawab saare pairs hain.
- **Agar codes 64-bit hote?** Wahi niyam, 65 groups ke saath. C++ me `64 - __builtin_clzll(x)` aur Java me `Long.numberOfLeadingZeros` use karo.
- **Agar 1 steady pair print bhi karna hota?** Har group ka pehla dekha hua index rakho. Jo group pehle 2 codes tak pahunche wo ek pair deta hai.

**Revision card:** steady ⇔ same bit length; 0 apna group hai aur 0 ke saath jodta hai; har length ki ginti, `cnt[b]++` se pehle `cnt[b]` jodo; 64-bit answer; O(n).

**Jab 2 bitwise results size se compare hon, sabse oonchi bit faisla karti hai: use dhoondho, usse group karo, aur groups ke andar pairs gino.**
