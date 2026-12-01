## Samasya

**Dinon ke wo jode `i < j` gino jahan pehle ka balance baad wale ke do guna se zyada ho, `a[i] > 2 · a[j]`. Balance negative ho sakte hain, theek do guna nahi ginta, aur `2 · a[j]` `2^31 - 1` paar kar sakta hai.**

```text
Input           Output
5               6
6 -3 2 -2 1
```

6 baad ke har din ke do gune se bada hai: `-6`, `4`, `-4` aur `2` (4 jode). `-3 > 2 · (-2) = -4` (1 jodha). `2 > -4` (1 jodha). `2` aur `1` theek do guna hai, to wo nahi ginta. Kul 6.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan teen sawaal maayne rakhte hain: "kya values negative ho sakti hain?", "kya theek do guna ginta hai?" aur "`2 · a[j]` kitna bada ho sakta hai?" Har jawab code badalta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` balances ki ek list `a` milti hai, dinon ke kram me.
- Jodha do din `i < j` hai: **pehle** wala din left par.
- Jodha tab ginta hai jab `a[i] > 2 · a[j]`, **strict** `>` ke saath.
- Balance **negative** ho sakte hain. Negative numbers ke liye "do guna" **chhota** hota hai: `2 · (-2) = -4 < -2`.
- Hum **ek number** print karte hain, ginti, jo lagbhag `5 · 10^9` tak ho sakti hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long countPairs(vector<long long>& a, vector<long long>& tmp, int lo, int hi) {
    // base case: one day, no pair
    // pairs inside the left half + pairs inside the right half (leap of faith)
    // pairs across: a separate two-pointer pass over the two sorted halves
    // then a normal merge, so the caller gets a sorted part
}
```

Har line abhi nahi pata. Par ye pata hai ki dhaancha inversion counter wala hai, bas aar-paar ki ginti apne alag loop me chali gayi hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Koi jodha nahi, jawab 0.
- Kya balance negative ho sakte hain? **Haan**, `-2 · 10^9` tak. Yahi samasya ka dil hai.
- Kya balance zero ho sakta hai? **Haan.** `0 > 2 · 0` galat hai, to do zero din jodha nahi.
- Kya balance dohra sakte hain? **Haan.** Do barabar **nuksaan** jodha hain (`-1 > -2`); do barabar **munafe** nahi (`5 > 10` galat hai).
- Balance kitne bade? **Size me `2 · 10^9` tak.** Wo 32-bit `int` me aate hain (seema `2147483647` hai), par `2 · a[j]` `4 · 10^9` ho sakta hai, jo nahi aata.
- Kitne din? **`10^5` tak.**

### Jodon ke baare me sawaal

- Kya do dinon ka kram fixed hai? **Haan.** `a[i]` pehle ka din hai. `2, 5` jodha nahi (`2 > 10` galat hai), par `5, 2` hota (`5 > 4`).
- Kya din khud se jodha banata hai? **Nahi.** `i < j` strictly.
- Kya munafa baad ke nuksaan se jodha banata hai? **Hamesha.** Positive `a[i]` har us `2 · a[j]` se upar hai jahan `a[j] < 0`, aur `2 · 0 = 0` se bhi.
- Kya nuksaan baad ke munafe se jodha banata hai? **Kabhi nahi.** Negative number `2 · a[j]` se upar nahi jab `a[j] >= 0`.
- Kya nuksaan baad ke nuksaan se jodha banata hai? **Kabhi-kabhi**, aur yahin andaaza fail hota hai: `-2` se pehle `-3` ginta hai, `-2` se pehle `-5` nahi (`-5 > -4` galat hai).

### Output ke baare me sawaal

- Ginti kitni badi ho sakti hai? Jab har jodha ginta hai (jaise saare din `-1`), to `n(n-1)/2`, `10^5` dinon ke liye lagbhag `5 · 10^9`. **64 bits.**
- Kya 0 mumkin hai? **Haan**, jaise jab balance `1 2 4 8` hon: koi pehle ka din baad wale ke do gune se bada nahi.

> **Note:** Overflow ke do alag jaal hain: **ginti** (jode `n^2` ki tarah badhte hain) aur **guna** `2 · a[j]` (values `int` ki seema ke paas hain). Ek theek karne se doosra theek nahi hota. Sabse surakshit aadat hai balances ko seedhe 64-bit variables me padhna.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
5 2       ->  1
4 2       ->  0
```

**Kyun ye example?** Strict `>`. `5 > 4` ginta hai; `4 > 4` nahi. Theek do guna seema hai, aur wo nahi ginni chahiye.

```text
-3 -2     ->  1
```

**Kyun ye example?** Ye negative jaal ka sabse chhota roop hai. `-3`, `-2` se **chhota** hai, phir bhi `-3 > 2 · (-2) = -4`, to jodha ginta hai. Jo bhi idea maanta hai ki "`a[i] > 2 · a[j]` ka matlab `a[i]` bada hai", wo yahan fail hota hai.

```text
9 4 10 2 5 1   ->  7
```

**Kyun ye example?** Ye doosra sample hai: sirf positive numbers, do theek do gune ke saath (`4, 2` aur `10, 5`). Ye aam case aur seema dono saath dikhata hai.

```text
1 2 4 8   ->  0
```

**Kyun ye example?** Jawab 0. Har baad ka din pehle wale jitna ya usse bada hai, to koi pehle ka din baad wale ke do gune se bada nahi ho sakta. Dhyan do ki is list me 0 inversions bhi hain, par `3 2` jaisi list me ek inversion hai aur phir bhi koi double trouble jodha nahi (`3 > 4` galat hai).

Haath se chalane ke liye hum pehla sample lenge, kyunki isme munafe, nuksaan aur ek theek do guna sab mile hue hain.

Kuch observations:

- Inversion count ki tarah, har jodha ya to **left half ke andar** hai, ya **right half ke andar**, ya **aar-paar**. Pehli do tarah chhoti list par wahi samasya hain.
- Aar-paar ke jodon ke liye har half ke andar ka kram maayne nahi rakhta: har left din har right din se pehle hai. To dono halves pehle sort kiye ja sakte hain.
- Dono halves sorted hon to aar-paar ke jodon ki shakal saadi hai. Ek right number `a[j]` fix karo. `2 · a[j]` se upar wale left numbers sorted left half ka ek **suffix** banate hain: kisi index `i` se `mid` tak sab kuch.
- Jab `j` right jaata hai, `a[j]` badhta hai, to `2 · a[j]` badhta hai, to us suffix ki shuruaat sirf **right** ja sakti hai. Ek pointer, ek hi disha me: phir se two pointers.

Halves sort karna kyun allowed hai? Pehle sample ka left half `[6 -3 2]` aur right half `[-2 1]` lo. Aar-paar ke jode `(6, -2)`, `(6, 1)`, `(-3, -2)` aur `(2, -2)` hain: 4 jode. Ab dono halves sort karo: `[-3 2 6]` aur `[-2 1]`. Aar-paar ke jode ab bhi "koi left number, koi right number, jahan `left > 2 · right`" hain, aur original list me har left number ab bhi har right number se pehle hai. Wahi 4 jode milte hain. Sorting ne numbers ko half ke **andar** hilaya, kabhi kaat ke aar-paar nahi.

Pointer sirf right kyun jaata hai? Maan lo right half sorted hai, `a[j] <= a[j+1]`. Do guna karne se kram nahi badalta: `2 · a[j] <= 2 · a[j+1]`. Har left number jo `2 · a[j]` se upar **nahi** tha, wo bade (ya barabar) `2 · a[j+1]` se bhi upar nahi. To `a[j]` ke liye pointer ne jo numbers chhode, wo `a[j+1]` ke liye bhi chhoote rehte hain, aur pointer wahin se aage chal sakta hai. Dhyan do ki ye tark har sign ke liye chalta hai: negative number ko do guna karne se bhi kram nahi badalta (`-3 <= -2` aur `-6 <= -4`).

Ab tak ke plan ka recap:

1. Todo, aur recursion ko har half ke andar ke jode ginne aur use sort karne do.
2. Aar-paar ke jode sorted left half par ek pointer se gino, jabki `j` sorted right half par chalta hai.
3. Merge karo, taaki upar wale level ko bhi sorted hissa mile.

### Brute force

Har jodha jaancho, `2 · a[j]` 64-bit me nikaal kar:

```python
count = 0
for i in range(n):
    for j in range(i + 1, n):
        if a[i] > 2 * a[j]:
            count += 1
```

Sahi hai, aur yahi checker jis par hum bharosa karte hain. Par `10^5` dinon ke liye `n(n-1)/2` checks lagbhag `5 · 10^9` hain. C++ ko iske liye kai seconds chahiye; seema ek hai.

Ab complexity ki jaanch.

- `O(n^2)`: brute force. Bahut dheema.
- `O(n log n)`: inversion counter ki shakal, agar aar-paar ke jode har merge me linear time me gine ja sakein. Aakhri observation kehta hai ki gine ja sakte hain.

To plan hai merge sort, jisme har call me ek linear aar-paar ginti ho.

### Lubhaane wala shortcut, aur wo fail kyun hota hai

Inversion counter aar-paar ke jode merge loop ke **andar** ginta tha: jab right number pehle jaata, wo `mid - i + 1` jodta. Usi loop ko dobara use karke sirf shart badalna bahut lubhaata hai:

```python
while i <= mid and j <= hi:
    if a[i] <= a[j]:
        tmp[k] = a[i]
        i += 1
    else:
        if a[i] > 2 * a[j]:
            cnt += mid - i + 1
        tmp[k] = a[j]
        j += 1
    k += 1
```

Doosre sample par ye 7 ki jagah 4 print karta hai. Sabse upar wala merge dekho, `[4 9 10]` ke saath `[1 2 5]`. Jab merge 1 leta hai, `i` 4 par hai, aur `4 > 2` 3 jodta hai. Theek. Jab wo 2 leta hai, `i` ab bhi 4 par hai, par `4 > 4` galat hai, to kuch nahi judta: jode `(9, 2)` aur `(10, 2)` kho jaate hain. Merge ka pointer `i` "`a[j]` se upar pehla left number" par rukta hai, par hume "`2 · a[j]` se upar pehla left number" chahiye, jo aur aage kahin hai. **Seekh: pointer ka matlab sirf wahi hai jo uske loop ki shart kehti hai. Merge ka `i` sawaal `a[i] <= a[j]` ka jawab deta hai; ye samasya `a[i] <= 2 · a[j]` poochhti hai. Alag sawaal, alag pointer.**

Ek zyada samajhdaar version ek doosra pointer `p` rakhta hai, use sahi shart se badhata hai, par phir bhi sirf tab ginta hai jab merge right number le:

```python
else:
    p = max(p, i)
    while p <= mid and a[p] <= 2 * a[j]:
        p += 1
    cnt += mid - p + 1
    tmp[k] = a[j]
    j += 1
```

Ye **non-negative** numbers wale har test par pass hota hai. Kyun? Agar `a[j] >= 0`, to `2 · a[j] >= a[j]`, to `2 · a[j]` se upar har left number `a[j]` se bhi upar hai, aur wahi numbers hain jo merge ne abhi tak nahi liye. `p` ko merge ke `i` se shuru karne me kuch nahi khota.

Negative `a[j]` ke saath ye toot jaata hai. `-3 -2` lo. Merge `-3 <= -2` compare karta hai, `-3` pehle leta hai, aur `-2` ke "loop me liye jaane" se pehle hi left half khaali ho jaata hai. `-2` leftover copy me nikalta hai, jahan koi nahi ginta. Par `-3 > -4`: jodha asli hai. Negative `a[j]` ke liye `2 · a[j]`, `a[j]` se **neeche** hai, to `a[j]` se neeche ke kuch left numbers (jo merge me pehle hi nikal gaye) bhi `2 · a[j]` ko haraate hain. **Seekh: "do gune se bada" ka matlab "bada" sirf non-negative numbers ke liye hai. Koi loop dobara use karne se pehle jaancho ki uski maanyataayein har sign ke liye sach hain.**

### Optimal

Hal hai loop baantna band karna. Aar-paar ke jode **merge se pehle ek alag pass** me gino, jab dono halves sorted aur achhoote hain:

```python
i = lo
for j in range(mid + 1, hi + 1):
    while i <= mid and a[i] <= 2 * a[j]:
        i += 1
    cnt += mid - i + 1
```

Har right number `a[j]` ke liye, badhte kram me, `i` har us left number ko chhod deta hai jo `2 · a[j]` se upar **nahi** hai. Baaki, `a[i..mid]`, sab usse upar hain, kyunki left half sorted hai. Kyunki `2 · a[j]` kabhi ghatta nahi, `i` ko kabhi peeche nahi jaana padta. Pass har left number aur har right number ko seemit baar dekhta hai: `O(hi - lo + 1)`.

Is pass me koi sign maana nahi gaya. Ye sirf do baatein use karta hai: left half sorted hai, aur `2 · a[j]` `j` ke saath non-decreasing hai (kyunki right half sorted hai aur do guna karne se kram nahi badalta).

Phir merge bilkul saadhe merge sort ki tarah chalta hai, bina kisi ginti ke, sirf caller ko sorted hissa dene ke liye.

- **Base case:** `lo >= hi`. Ek din, koi jodha nahi. 0 lautao.
- **Recursive case:** `mid = (lo + hi) / 2`; **leap of faith** se dono calls apne halves ke andar ke jode ginti hain aur unhe sort karti hain.
- **Combine, hissa 1:** two-pointer pass aar-paar ke jode ginta hai.
- **Combine, hissa 2:** saadha merge `a[lo..hi]` ko sort karta hai.

```python
def count_pairs(a, tmp, lo, hi):
    if lo >= hi:
        return 0
    mid = (lo + hi) // 2
    cnt = count_pairs(a, tmp, lo, mid) + count_pairs(a, tmp, mid + 1, hi)
    i = lo
    for j in range(mid + 1, hi + 1):
        while i <= mid and a[i] <= 2 * a[j]:
            i += 1
        cnt += mid - i + 1
    i, j, k = lo, mid + 1, lo
    while i <= mid and j <= hi:
        if a[i] <= a[j]:
            tmp[k] = a[i]
            i += 1
        else:
            tmp[k] = a[j]
            j += 1
        k += 1
    while i <= mid:
        tmp[k] = a[i]
        i += 1
        k += 1
    while j <= hi:
        tmp[k] = a[j]
        j += 1
        k += 1
    a[lo:hi + 1] = tmp[lo:hi + 1]
    return cnt
```

Chalo pehle sample, `6 -3 2 -2 1` (indexes 0 se 4), ka recursion tree banate hain.

```text
[0..4]  6 -3 2 -2 1                    mid = 2
├── [0..2]  6 -3 2                     mid = 1
│   ├── [0..1]  6 -3                   mid = 0
│   │   ├── [0..0]  6                  base case, 0
│   │   └── [1..1]  -3                 base case, 0
│   │   across [6] vs [-3]:  6 > -6          +1   -> sorted -3 6, returns 1
│   └── [2..2]  2                      base case, 0
│   across [-3 6] vs [2]:  6 > 4             +1   -> sorted -3 2 6, returns 2
└── [3..4]  -2 1                       mid = 3
    across [-2] vs [1]:  -2 > 2? no          +0   -> sorted -2 1, returns 0
across [-3 2 6] vs [-2 1]                    +4   -> returns 2 + 0 + 4 = 6
```

Ab sabse upar wala pass, step-by-step. Left `L = [-3 2 6]`, right `R = [-2 1]`, `i` pehle left number se shuru hota hai.

```text
a[j]  2·a[j]  skip left numbers <= 2·a[j]   i points at   adds
-2    -4      none (-3 > -4 already)         -3            3 (-3, 2, 6)
1     2       skip -3 and 2 (2 <= 2)         6             1 (6)
```

Aar-paar: `3 + 1 = 4`. Kul `2 + 0 + 4 = 6`, expected output.

Pehli row dekho. Right number `-2` hai, aur teeno left numbers ginte hain, `-3` bhi, jo `-2` se chhota hai. Alag pass use isliye pakadta hai kyunki wo bilkul pehle left number se shuru hota hai, wahan se nahi jahan koi merge ruka tha. Doosri row dekho: `2 <= 2` chhoot jaata hai, to theek do guna `2, 1` nahi ginta.

Chalo doosre sample, `9 4 10 2 5 1`, ka sabse upar wala level bhi chalate hain. Halves `[9 4 10]` aur `[2 5 1]` hain. Hum har half ke andar ke jode haath se, original kram me, ginte hain, phir aar-paar ke jode pass se.

```text
left half  9 4 10:  (9, 4) 9 > 8 yes; (9, 10) no; (4, 10) no      -> 1 pair inside
right half 2 5 1:   (2, 5) no; (2, 1) 2 > 2 no; (5, 1) 5 > 2 yes   -> 1 pair inside
across, sorted L = [4 9 10], R = [1 2 5]:
a[j]  2·a[j]  i points at   adds
1     2       4             3 (4, 9, 10)
2     4       9             2 (9, 10)      4 <= 4 skipped: exact double
5     10      end           0              9 <= 10 and 10 <= 10 skipped
total 1 + 1 + 3 + 2 + 0 = 7
```

Output 7 hai. Andar ke jode haath se likhna, jaise upar, acchi aadat hai: galat kram wala jodha "dekh" lena aasan hai (`10, 4` jodha nahi: 10, 4 ke **baad** aata hai).

Ye rahe pehle sample ke stack frames, us kram me jisme calls shuru aur khatam hoti hain:

```text
call [0..4]         starts, needs [0..2] and [3..4]
  call [0..2]       starts, needs [0..1] and [2..2]
    call [0..1]     starts, needs [0..0] and [1..1]
      [0..0]        base case, returns 0
      [1..1]        base case, returns 0
    [0..1]          pass adds 1, merge -> -3 6, returns 1
      [2..2]        base case, returns 0
  [0..2]            1 + 0, pass adds 1, merge -> -3 2 6, returns 2
    call [3..4]     starts, needs [3..3] and [4..4]
      [3..3]        base case, returns 0
      [4..4]        base case, returns 0
    [3..4]          pass adds 0, merge -> -2 1, returns 0
[0..4]              2 + 0, pass adds 4, merge -> -3 -2 1 2 6, returns 6
```

> **Note:** `10^5` dinon ke liye stack me kabhi lagbhag 17 frames se zyada nahi hote. Har frame apna `cnt` rakhta hai, teen hisson se bana: left call ne kya lautaya, right call ne kya lautaya, aur uske apne pass ne kya joda. Ginti return values ke saath upar jaati hai, theek waise jaise sorted halves jaate hain.

Poora tareeka sahi kyun hai? Hisse ki lambai par induction se. Ek din ke hisse me koi jodha nahi, aur base case 0 lautata hai. Lambe hisse ke liye maan lo ki dono calls apne halves ke andar ke jode sahi ginti hain aur halves ko sorted chhodti hain (leap of faith). Hisse ka har jodha ya left half ke andar hai, ya right half ke andar, ya aar-paar, aur kabhi do me ek saath nahi. Pass har aar-paar jodhe ko theek ek baar ginta hai: jodha `(x, y)`, jahan `x` left half me aur `y` right half me hai, `y` wale step me gina jaata hai, kyunki `x`, `2 · y` se upar wale left numbers ke suffix me hai. To jod sahi hai, aur merge upar wale level ke liye poora hissa sorted chhodta hai.

### Guna ko division se bachaana?

Kuch log `2 · a[j]` se bachne ke liye bhaag karte hain: `a[i] / 2 > a[j]`. Integer division ke saath ye galat hai. `5, 2` ke liye: `5 / 2 = 2`, aur `2 > 2` galat hai, par `5 > 4` sahi hai. Negative numbers ke liye aur bura hai, kyunki C++ aur Java zero ki taraf round karte hain jabki Python neeche ki taraf, to wahi line alag languages me alag jawab deti hai. **Seekh: jab comparison me guna ho, to guna rakho aur type chauda karo; use division se mat badlo.**

### Overflow ka jaal

Java ya C++ me balances ko `int` me rakhna swabhaavik hai, kyunki wo aa jaate hain. Tab `2 * a[j]` bhi `int` me nikalta hai. `a[j] = 1500000000` ke saath sahi value `3000000000` ghoom kar `-1294967296` ban jaati hai. Ab `0 <= -1294967296` galat hai, to pointer `0` par ruk jaata hai aur `0, 1500000000` ko jodha gin leta hai, jo bekaar hai. **Seekh: jo value aa jaati hai wo bhi us pal overflow kar sakti hai jab tum uspar hisaab karo. Yahan sabse saada ilaaj balances ko 64-bit numbers me padhna hai.** C++ me `long long`, Java me `long`. Python aur JavaScript ko in sizes par koi dikkat nahi.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya balance, `2 · a[j]` aur ginti sab 64-bit hain? Haan.
- Kya aar-paar ginti ek alag loop hai, jo merge se **pehle** chalta hai, jab dono halves sorted hain? Haan.
- Kya uska pointer `i` `lo` se shuru hota hai aur sirf right jaata hai? Haan.
- Kya chhodne ki shart `a[i] <= 2 · a[j]` hai (taaki theek do guna chhoot jaaye aur na gine)? Haan.
- Kya `mid - i + 1` **har** right number ke liye juda hai, tab bhi jab wo 0 ho? Haan.
- Kya merge saadha merge hai, andar koi ginti nahi? Haan.
- Kya `tmp` `main` me ek baar banta hai? Haan.

Input ko shuru se 64-bit me padhna bugs ki ek poori kism hata deta hai: C++ me `cin >> x` ek `long long` me, Java me `in.nextLong()` ek `long[]` me, C me `scanf("%lld", ...)`. Tab balance ko chhoone wala har expression, `2 * a[j]` bhi, bina kisi cast ko yaad rakhe 64 bits me nikalta hai.

C aur JavaScript versions wahi do passes follow karte hain. JavaScript me numbers `2^53` tak exact hain, `4 · 10^9` se kahin upar, to kisi khaas dhyan ki zaroorat nahi.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par step-by-step dekhte hain: ginti wale pass me har right number ka ek frame, jo `2 · a[j]` aur use haraane wale left numbers dikhata hai, aur har poore hue merge ka ek frame.

[[visual:double-trouble-dry-run]]

### Time complexity kya hai?

Har call apne hisse par do linear passes karti hai: ginti wala pass aur merge. To recursion tree ka har level `O(n)` ka hai, aur lagbhag `log2 n` levels hain. Time complexity `O(n log n)` hai: `10^5` dinon ke liye lagbhag `2 · 1.7 · 10^6` steps, brute force ke `5 · 10^9` checks ke muqable.

### Space complexity kya hai?

Buffer `tmp` aur lagbhag 17 stack frames: `O(n)` extra space.

### Dilchasp observations

- Ginti wala pass aur merge, wahi do sorted halves par do alag two-pointer loops hain. Bas wo alag sawaal poochhte hain.
- Jab shart `a[i] > a[j]` ho (saadhe inversions), to dono sawaal ek ho jaate hain, aur ginti merge ke andar reh sakti hai. Jaise hi shart badle (`2 · a[j]`, `a[j] + k`, `3 · a[j]`), alag pass surakshit pattern hai.
- Wahi alag pass kisi bhi `c > 0` ke liye `a[i] > c · a[j]` wale jode, aur kisi bhi `d` ke liye `a[i] > a[j] + d` wale jode ginta hai. Use sirf itna chahiye ki threshold `a[j]` ke saath badhe.
- Agar `c` negative hota, to `a[j]` badhne par threshold ghatta, aur pointer ko ulti disha me chalna padta: `j` ko sabse bade right number se neeche chalao. Disha chunne se pehle hamesha jaancho ki threshold kis taraf jaata hai.
- Saare barabar nuksaan ginti ke liye sabse bura case hain: `-1 -1 -1 ...` har jodhe ko ginwata hai, kul `n(n-1)/2`.
- Zero balance kabhi zero ke do gune ko nahi haraata (`0 > 0` galat hai), par har nuksaan ke do gune ko haraata hai.

Number line negative jaal ko ek nazar me dikhati hai. `a[j] = -2` ke liye threshold `2 · a[j] = -4`, `a[j]` ke **left** me hai:

```text
 -5   -4   -3   -2   -1    0
       ^         ^
   2·a[j]      a[j]          left numbers in (-4, -2), like -3, are below a[j] but above 2·a[j]
```

`a[j] = 2` ke liye threshold `4`, `a[j]` ke **right** me hai, aur jaal gayab ho jaata hai. Isiliye is tarah ka har bug sirf positive numbers wale tests par pass hota hai.

### Aam galtiyan

- Merge ke andar merge ke pointer se ginna: jode kho jaate hain.
- Merge ke andar ek doosre pointer se ginna jo merge ke `i` se shuru ho: non-negative numbers ke liye sahi, nuksaan ke liye galat.
- 32-bit `int` me `2 * a[j]`: `|a[j]| > 1073741823` par ghoom jaata hai.
- `>` ki jagah `>=`: theek do gune gine jaate hain.
- Har `j` ke liye `i` ko `lo` par reset karna: phir bhi sahi, par har right number par `O(n)`, jo worst case me `O(n^2)` wapas le aata hai.
- Ginti wala pass merge ke **baad** karna: tab tak `a[lo..hi]` ek sorted list hai, aur tum nahi bata sakte ki kaunse numbers left half se aaye.

### Brute force se jaanch

Brute force par bharosa karna aasan hai, to wo stress test ka sahi saathi hai. `-3` se `3` tak ki values (har jagah nuksaan, zero, theek do gune) wali bahut si chhoti lists banao aur compare karo. Merge-pointer bug turant fail hota hai. "Merge ke `i` se doosra pointer" wale bug ko ek nuksaan ke baad zero ke zyada paas wala nuksaan chahiye, jaise `-3 -2`; `-3` se `3` tak ki values me ye zyadatar runs me aata hai. Hamare bade tests is bug ke liye sirf nuksaan wali ek list, `int` bug ke liye ek list jiske aadhe numbers size me `1.1 · 10^9` se upar hain, aur brute force ke liye `10^5` dinon ki lists jodte hain.

### Bade tests kaise bane

Har galat idea ko ek aisa test chahiye jo use chot pahunchaaye. Merge-pointer bug lagbhag kisi bhi random list par fail hota hai. "Merge ke `i` se doosra pointer" wala bug sirf tab fail hota hai jab baad ka nuksaan pehle wale se zero ke zyada paas ho, to ek bade test me `10^5` nuksaan hain jo `-30` phir `-20` jaise jodon me bane hain. `int` bug sirf tab fail hota hai jab koi `|a[j]|` lagbhag `1.07 · 10^9` se upar ho, to ek bade test ke aadhe numbers size me `1.1 · 10^9` aur `2 · 10^9` ke beech hain. Brute force sahi hai, to use time se pakda jaata hai: har bade test me kam se kam `7 · 10^4` din hain, aur zyadatar me `10^5`. 11 characters wale `10^5` numbers ki file hamari test files ki 900 KB seema paar kar jaati, to `10^5` dinon wale tests me balance `10^6` tak hain, aur sabse bade balances wale tests me `7 · 10^4` din hain.

### Edge cases jo hamare tests jaanchte hain

Ek din, do gune se zara upar ka jodha aur theek do gune ka jodha, sabse bada munafa sabse bade nuksaan se pehle, do barabar sabse bade nuksaan, `1500000000` se pehle `0` (`int` ka jaal), `-3 -2`, sirf theek do gune, saare zero, saare barabar nuksaan, badhte nuksaan, dono taraf badi values, dono signs ke saath do ki powers wali lists, "chhota phir zero ke paas" jodon me nuksaan wali lists, `10^5` dinon ki sorted aur ulti lists, aur 8 din jahan har jodha ginta hai.

### Interview follow-ups

- "`a[i] > 3 · a[j]` wale jode gino." Wahi code, threshold badlo. Poochho ki kya multiplier negative ho sakta hai.
- "`a[i] > 2 · a[j]` **aur** `i, j` zyada se zyada `w` din door wale jode gino." Window saaf bantwara tod deti hai: kaat ke aar-paar wale jodhe ko `j - i <= w` bhi chahiye. Iske liye alag auzaar chahiye; merge sort ko zabardasti lagaane ki jagah ye bolo.
- "`a[i] + a[j] > 0`, `i < j` wale jode gino." Is shart ke liye kram maayne nahi rakhta, to ek baar sort karo aur dono siron se two pointers lagao: bina merge sort ke `O(n log n)`.
- "Balance rupaye aur paise me hain, jaise `12.50`." Sab ko 100 se guna karke poore numbers par kaam karo; floating point me decimals ke do gune compare karna theek do gune wali seema par rounding galtiyon ko bulaata hai.
- "Har din ke liye lautao ki wo baad ke kitne dinon ke do gune ko haraata hai." Ab ginti har element ki rakhni hogi, yaani yaad rakhna hoga ki har sorted number kis original din se aaya. Agli samasya saadhi shart ke liye theek yahi karti hai.

**Reflection ek naye idea ko purane se jodta hai: inversion counter ka bantwara (andar + andar + aar-paar) kisi bhi aisi shart ke liye chalta hai jo sirf ek left number ko ek right number se compare kare, par jab bhi shart merge ka apna comparison na ho, ginti ko apna alag two-pointer pass chahiye.**
