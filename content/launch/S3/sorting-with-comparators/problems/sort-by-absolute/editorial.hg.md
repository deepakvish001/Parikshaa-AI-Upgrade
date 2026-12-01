## Samasya

**`n` amounts ko unke size, yaani absolute value, se chhote se bade sort karo. Jab ek debit aur ek credit ka size same ho, to debit (negative wala) pehle aata hai. Amounts print karo.**

```
Input:
6
4 -7 -4 0 7 2

Output:
0 2 -4 4 -7 7
```

Sizes 4, 7, 4, 0, 7 aur 2 hain. To 0 pehle aata hai, phir 2. Phir 2 amounts ka size 4 hai: −4 aur 4, aur negative wala pehle jaata hai. Phir −7 aur 7, phir se negative wala pehle.

## Samasya samjho

Sorting ek library call hai. Kaam **rule** hai, aur usme chhupa 1 number. Chalo dheere padhte hain.

- **Pehla level size hai.** −7 ka size 7 hai, 7 ka size 7 hai, aur 0 ka size 0 hai. Chhota size pehle aata hai, sign kuch bhi ho.
- **Doosra level sign hai.** Agar 2 amounts ka size same ho aur sign alag, to negative wala pehle aata hai.
- **Barabar amounts repeat ho sakte hain.** −5 ki 2 copies ek ke baad ek baithti hain. Wo ek jaisi dikhti hain, to output phir bhi unique hai.
- **Amounts 32-bit signed integers hain.** Har value −2147483648 se 2147483647 tak hai. Ye bilkul C++ aur Java me `int` ki range hai. Aur ye range symmetric nahi: −2147483648 hai, par +2147483648 nahi hai.

Hal ka dhaancha:

```
read n integers -> sort by (size, then the negative one first) -> print
```

> **Note:** Jab bhi koi problem poori `int` range use kare, sabse chhoti value, −2147483648, ko alag se dekho. Uska negative, uski absolute value aur kisi positive number se uska difference, sab `int` range se bahar chale jaate hain.

### Input ke sawaal

- Kitne amounts? **1 se 5 · 10^4 tak.**
- Kitne bade? **−2147483648 se 2147483647 tak**, poori `int` range.
- Kya koi amount 0 ho sakta hai? **Haan.** Uska size 0 hai, sabse chhota mumkin, to har 0 pehle aata hai. Integers me koi −0 nahi hai, to 0 ko khud ke khilaf tie rule ki kabhi zaroorat nahi.
- Sabse bada size kya hai? **2147483648**, −2147483648 ka size. Ye sabse bade `int` se 1 zyada hai. To size khud `int` me fit nahi hota; use C++ me `long long` ya Java me `long` chahiye.

**+2147483648 kyun nahi hai?** `int` me 32 bits hain, to uske 2^32 = 4294967296 alag bit patterns hain. 1 pattern 0 hai. Baaki 2^31 = 2147483648 negative numbers aur sirf 2^31 − 1 = 2147483647 positive numbers me bante hain, kyunki 0 "non-negative" patterns me se 1 le leta hai. Is system me kisi number ka negative lena matlab "har bit palto aur 1 jodo". −2147483648 ki bits 1 ke baad 31 zeros hain. Palatne par wo 0 ke baad 31 ones hain; 1 jodne par phir se 1 ke baad 31 zeros milte hain. To 32 bits me −2147483648 ka negative khud −2147483648 hai. `abs` isi se takraata hai.

### Output ke sawaal

- Kya print karna hai? **`n` amounts 1 line me**, spaces se alag, naye order me.
- Kya order unique hai? **Haan.** Jo 2 amounts dono levels par tie hain wo same number hain.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhoti lists haath se sort karte hain.

**Example 1:** `4 -7 -4 0 7 2` → `0 2 -4 4 -7 7`.

**Kyun ye example?** Isme 0 hai, jiska size sabse chhota hai, aur x aur −x jaisi 2 jodiyan. Input me 4 −4 se pehle aata hai, to us jodi ke liye input order galat hota. Output ko −4 pehle rakhna hai.

**Example 2:** `5 -5 5 -5` → `-5 -5 5 5`.

**Kyun ye example?** Har amount ka size 5 hai, to sirf doosra level faisla karta hai. Dono taraf repeats hain. −5 ki 2 copies pehle aati hain, phir 5 ki 2 copies. Jo sort barabar sizes ke liye input order rakhe wo 5 −5 5 −5 print karta.

**Example 3:** `2147483647 -2147483648 -2147483647` → `-2147483647 2147483647 -2147483648`.

**Kyun ye example?** Isme `int` range ke 2 sire hain. −2147483647 aur 2147483647 dono ka size 2147483647 hai, aur negative wala pehle jaata hai. −2147483648 ka size 2147483648 hai, sabse bada size, to wo aakhir me jaata hai. Jo code size `int` ke andar nikale wo ise galat karta hai, jaisa hum dekhenge.

Har baar humne kya kiya? Har amount ke liye humne uska **size** nikala, sizes compare kiye, aur tie par negative wala pehle liya. Ye 2 level wala rule hai, **lexicographic order** me compare kiya hua: pehle size, phir sign.

Ek pyaara observation doosre level ko aasaan bana deta hai. Agar 2 **alag** amounts ka size same ho, to wo kisi x > 0 ke liye x aur −x hi honge. Aur tab −x < x. To "negative wala pehle" bilkul "**chhoti value** pehle" jaisa hai. Poora rule pair **(size, value)** hai, dono chhota pehle. Barabar amounts ke liye dono levels tie hote hain, jo theek hai.

Observations:

- Rule pair (|a|, a) hai, level by level compare kiya hua.
- Size 64 bits me nikalna zaroori hai, kyunki |−2147483648| = 2147483648 32 bits me fit nahi hota.
- Koi level ulta nahi: dono "chhota pehle" chalte hain.

### Brute force

Rule likhe hue selection sort: jo amount pehle aana chahiye wo dhoondho, print karo, hatao, aur dohraao.

```
while amounts are left:
    best = the first amount left
    for each amount x left:
        if size(x) < size(best), or the sizes are equal and x < best:
            best = x
    print best and remove it
```

Ye saaf taur par sahi hai, par isme lagbhag n · (n − 1) / 2 comparisons lagte hain: n = 5 · 10^4 ke liye ye lagbhag 1.25 · 10^9 hain. Bahut slow, par chhote tests ke liye achha checker.

### Optimal

Library sort lagbhag n · log2(n) comparisons karta hai. n = 5 · 10^4 ke liye log2(n) lagbhag 16 hai, to lagbhag 8 · 10^5 comparisons.

**C++: `long long` size ke saath ek lambda.**

```cpp
sort(v.begin(), v.end(), [](int a, int b) {
    long long sa = llabs((long long)a), sb = llabs((long long)b);
    if (sa != sb) return sa < sb;
    return a < b;
});
```

Pehle value ko `long long` me badla jaata hai, aur sirf uske baad uski absolute value li jaati hai. Order maayne rakhta hai. −2147483648 rakhne wale `int` par `abs(a)` ko 2147483648 banana padta, jo `int` nahi rakh sakta. C++ me ye undefined behaviour hai: zyada tar machines par ye chupchaap −2147483648 wapas de deta hai, ek negative "size". Pehle cast ke saath `llabs` ek 64-bit number par kaam karta hai aur sahi size 2147483648 deta hai.

Chalo Example 1 ke 2 pairs par lambda chalate hain. 4 banaam −4 ke liye: dono sizes 4 hain, to pehla `if` return nahi karta. Aakhri line 4 < −4 return karti hai, jo false hai: 4 −4 se pehle nahi jaata. Ulta poocho, −4 banaam 4, to ye −4 < 4 return karta hai, jo true hai. To −4 pehle jaata hai. −4 banaam 7 ke liye: sizes 4 aur 7 hain, alag hain, aur 4 < 7, to −4 pehle jaata hai, aur values kabhi dekhi hi nahi jaati.

**Ye strict weak ordering kyun hai?** Har amount ko pair (size, value) ki tarah socho. Lambda in pairs ko level by level compare karta hai, har level par `<` ke saath, aur doosre level par sirf tab jaata hai jab sizes barabar hon. Koi amount khud se pehle nahi jaata, kyunki barabar numbers ke liye dono levels `false` dete hain. Ye transitive hai, kyunki numbers ki fixed list ko level by level compare karna dictionary order ki tarah kaam karta hai. Aur 2 amounts tabhi tie hote hain jab size aur value dono barabar hon, yaani wo same number hain. To `sort` is lambda par bharosa kar sakta hai.

**Java: wahi rule ek `Comparator` ki tarah, `long` sizes ke saath.**

```java
Arrays.sort(v, (a, b) -> {
    long sa = Math.abs((long) a), sb = Math.abs((long) b);
    if (sa != sb) return Long.compare(sa, sb);
    return Integer.compare(a, b);
});
```

Java bure case ke liye tay karta hai ki kya hoga, aur wo phir bhi jaal hai: `Math.abs(Integer.MIN_VALUE)` `Integer.MIN_VALUE` return karta hai, jo −2147483648 hai. Sabse negative amount ka size negative nikalta hai, to comparator use sabse chhota size samajhta hai. Pehle `long` me cast karna, `Math.abs((long) a)`, 2147483648 deta hai. Array `Integer[]` hai kyunki Java ka `Arrays.sort` comparator sirf objects ke arrays ke liye leta hai, `int[]` ke liye nahi.

> **Note:** Java me `int` x ke liye `Math.abs(x)` negative hota hai jab x `Integer.MIN_VALUE` ho. C++ me `abs(INT_MIN)` undefined hai. Dono languages me absolute value lene se **pehle** 64 bits me badlo.

**Subtraction wale jaal ka kya?** Ek aam comparator hai `return Math.abs(a) - Math.abs(b);`. Agar amounts ka size sirf 10^9 tak hota, to 2 sizes ka difference zyada se zyada 10^9 hota, jo `int` me fit hota hai, aur wo line safe hoti. Yahan sizes 2147483648 tak jaate hain, to `long` sizes bhi subtract karke wapas `int` me cast karne par wrap ho sakte hain. Jaise, sa = 2147483648 aur sb = 0 ke saath `(int) (sa - sb)` `(int) 2147483648` hai, jo wrap hokar −2147483648 ban jaata hai. Negative result ka matlab "a pehle jaata hai", to sabse bada size aage kood jaata. `Long.compare` aur `Integer.compare` kabhi subtract nahi karte, to kabhi overflow nahi karte. Isiliye hum unhe use karte hain.

**Ek aur tareeka: stable sort ke saath 2 passes.** Pehle saare amounts value se sort karo, chhote se bade; ab har negative amount same size wale har positive se pehle khada hai. Phir dobara sirf size se sort karo, stable sort ke saath: C++ me `stable_sort`, ya Python ka `sort`. Stable sort barabar sizes ko unke pichhle order me rakhta hai, jo value ka order hai, to negative wala pehle hi rehta hai. Result pair (size, value) jaisa hi hai. Isme 1 ki jagah 2 sorts lagte hain, par ye dikhata hai ki "stable" kis kaam ka hai: ye pehle ke order ko tie ka rule bana deta hai.

**Python aur JavaScript.** Python integers ki koi size limit nahi, to `abs(-2147483648)` 2147483648 hai, aur key `(abs(value), value)` ke saath `rows.sort()` hi poora solution hai. JavaScript me har number ek `double` hai, aur hamari saari values aur sizes 2^53 se bahut neeche hain, to `Math.abs` exact hai aur `sa - sb` safe hai.

Chalo rule ko Example 3 par check karte hain. Pairs (2147483647, 2147483647), (2147483648, −2147483648) aur (2147483647, −2147483647) hain. Size 2147483647 wale 2 pairs pehle aate hain, aur unme chhoti value, −2147483647, pehle jaati hai. Phir size 2147483648 wala pair. Output −2147483647 2147483647 −2147483648 hai. Sahi.

Ab lalchane wale galat mod.

Pehla galat mod hai sirf size se sort karna. Python me `vals.sort(key=abs)` poora dikhta hai. **Lekin ye galat jawab deta hai!** Python ka sort stable hai, to barabar sizes wale amounts apna input order rakhte hain. Example 1 me jodi 4, −4 4 −4 ki tarah aati hai, aur Example 2 me output 5 −5 5 −5 hai. Statement kehta hai negative wala pehle jaata hai, to sign key ka hissa hona chahiye. C++ me plain `sort` to stable bhi nahi, to aise ties ka order kuch bhi ho sakta hai.

Doosra galat mod hai tie rule ulta likhna: barabar sizes par `return a > b;`. Ye sochna aasaan hai ki "barabar sizes ke liye bada wala". Ye 4 ko −4 se pehle rakhta hai. Statement ek baar aur padho: debit, negative wala, pehle hai.

Teesra galat mod `int` absolute value hai. Java me `Integer.compare(Math.abs(a), Math.abs(b))` savdhaan dikhta hai: kahin subtraction nahi. Par −2147483648 ke liye `Math.abs` −2147483648 return karta hai. Ise Example 3 par follow karo. Jo 3 "sizes" ye nikalta hai wo 2147483647, −2147483648 aur 2147483647 hain. Beech wala negative hai, to wo har asli size se chhota hai, amount 0 ke size 0 se bhi chhota. Wo code −2147483648 ko pehle print karta hai, jaise wo sabse chhota amount ho, aur output galat hai. Ye bug har us test par chhup jaata hai jisme ye 1 value na ho, isiliye hamare tests me ye hamesha hoti hai.

## Code likho

Pehle sanity checks:

- Kya size 64 bits me nikalta hai, absolute value se **pehle** cast ke saath?
- Kya levels **size, phir value** hain, dono chhota pehle?
- Barabar sizes par kya negative wala pehle aata hai?
- C++ me kya lambda dono levels par `<` use karta hai, kabhi `<=` nahi?
- Java me kya tum `Long.compare` aur `Integer.compare` se compare karte ho, kabhi subtract karke nahi?
- Kya output 1 string me banakar ek baar print hota hai?

[[code-tabs]]

C++ aur Java solutions milte hain: integers padho, 2 level wale rule se sort karo jiska pehla level 64-bit size hai, aur print karo. C++ reader minus sign haath se sambhalta hai. Java me values ek `Integer[]` me rehti hain, taaki `Arrays.sort` comparator le sake. C solution har value ko `long long` me padhta hai, to size hamesha safe hai, aur uska `qsort` compare function har level par −1, 0 ya 1 return karta hai.

## Jaancho aur seekho

Chalo code ko 5 amounts par chalate hain: `-3 2 3 -1 0`. Hum dekhte hain har pair (size, value) kaise banta hai, sort, aur output.

[[visual:absolute-dry-run]]

Pairs (3, −3), (2, 2), (3, 3), (1, −1) aur (0, 0) hain. Sorted: (0, 0), (1, −1), (2, 2), (3, −3), (3, 3). To output 0 −1 2 −3 3 hai. Size 3 wale 2 amounts value se lagte hain, jo negative wale ko pehle rakhta hai.

**Time complexity:** sort ke liye O(n log n) comparisons, n = 5 · 10^4 ke liye lagbhag 8 · 10^5, har ek O(1). Padhna aur print karna O(n) hai.

**Space complexity:** values aur output ke liye O(n).

Dilchasp observations:

- **"Negative pehle" bas "chhoti value pehle" hai.** Same size wale alag amounts me negative wala hamesha chhota hota hai, to key (size, value) sab keh deti hai.
- **`int` range symmetric nahi hai.** Isme positive numbers se 1 negative number zyada hai, to −2147483648 ke size ke rehne ke liye koi `int` nahi.
- **Na subtraction, na baad me cast.** Pehle bada type, phir absolute value, phir compare.
- **Stable sort tie ka rule utha sakta hai.** Value se sort karke phir size se stable sort karna same order deta hai, kyunki doosra sort wo rakhta hai jo pehle ne tay kiya.

Humne kaise test kiya:

- Brute force, rule likha hua ek selection sort, ne har chhota test check kiya.
- x aur −x ki jodiyon se bane tests, aksar positive wala input me pehle, sirf size wale sort aur ulte tie rule ko pakadte hain.
- Jin tests me hamesha −2147483648 hota hai, 2147483647 aur −2147483647 ke saath, wo `int` absolute value ko pakadte hain.
- Zeros aur ±1 se bhare tests sabse chhote sizes check karte hain.

Aam galtiyan:

- Sirf size se sort karna aur ties ke liye input order par bharosa karna.
- Tie par positive wala pehle rakhna.
- Aise `int` ka `abs` lena jo −2147483648 ho sakta hai.
- Java comparator se `Math.abs(a) - Math.abs(b)` return karna.
- Java me comparator ke saath `int[]` use karna, jo compile nahi hota; `Integer[]` use karo.

Is chapter ke related problems: `parity-then-value` (ek aur 2 level wali key jiska pehla level value se nikalta hai) aur `sort-heights-desc` (ek akeli key jo bade se chhote jaati hai).

Interview follow-ups:

- **Kya ek akele number ko key bana kar sort kar sakte ho?** Haan. a < 0 ho to a ko 2 · |a| − 1 par bhejo, aur a ≥ 0 ho to 2 · |a| par, 64 bits me. Tab −4 → 7, 4 → 8, −7 → 13, 7 → 14, 0 → 0. Is 1 key se sort karna bilkul hamara order deta hai, aur alag amounts ke liye ye kabhi tie nahi hoti.
- **Wo akeli key kyun kaam karti hai?** Sizes poore numbers hain, to 2 alag sizes s < t zyada se zyada 2s aur kam se kam 2t − 1 wali keys dete hain, aur 2s < 2t − 1 kyunki t ≥ s + 1. To size phir bhi pehle faisla karta hai. Same size s > 0 ke liye negative wale ko 2s − 1 aur positive wale ko 2s milta hai, to negative wala pehle aata hai.
- **Agar tie par positive wala pehle aana chahiye?** Sirf doosra level badlo: C++ me `a > b`, ya Java me `Integer.compare(b, a)`. Python me key `(abs(value), -value)` use karo.
- **Agar 0 ke sabse paas ke k amounts chahiye?** C++ me usi comparator ke saath `partial_sort` ya `nth_element` use karo, ya size k ka heap, lagbhag O(n log k) me.
- **Agar amounts koi bhi 64-bit value ho sakte hain?** Tab sabse chhote `long long` ka size bhi 64 bits me fit nahi hota. Sizes ko nikale bina compare karo: 2 negative numbers me chhote wale ka size bada hai; alag signs ko unsigned arithmetic ke saath `a` banaam `−b` compare kar sakte ho, ya Python aur uske unlimited integers ke saath.

**Revision card:** key (|a|, a), |a| ko bade type me badalne ke baad 64 bits me nikalo; barabar sizes tab negative wale ko apne aap pehle rakhte hain. `<`, `Long.compare` aur `Integer.compare` se compare karo, kabhi subtract karke nahi, aur kabhi aise `int` ka `abs` mat lo jo −2147483648 ho sakta hai.

**Absolute value lene se pehle type bada karo, aur pair (size, value) ko poora rule uthane do.**
