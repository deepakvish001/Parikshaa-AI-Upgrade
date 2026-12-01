## Samasya

**`n` dino ka canteen kharch `c[1..n]` diya hai (kabhi negative nahi), aur ek budget `S`. Lagaatar dino ki sabse badi ginti dhoondho jinka total kharch zyada se zyada `S` ho. Agar ek akela din bhi fit nahi hota, to 0 print karo.**

```
Input:
8 8
3 1 4 1 5 0 2 6

Output:
4
```

Din 4 se 7 ka kharch `1 + 5 + 0 + 2 = 8` hai. Ye theek budget hai, aur "zyada se zyada `S`" ise allow karta hai. 5 dino ka koi block 8 ya usse kam ka nahi, to jawab 4 hai.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki hum kya chun rahe hain aur kya print karte hain.

Hum **lagaatar dino ka ek block** chunte hain, din `l` se din `r` tak. Uska total `c[l] + c[l + 1] + ... + c[r]` hai. Block **valid** hai jab wo total `S` se zyada na ho. Saare valid blocks me hume **sabse lamba** chahiye, aur hum sirf uski length print karte hain, `r - l + 1`.

Ab wo details jo output tay karti hain:

- **Kharch kabhi negative nahi hota.** Ek din ka kharch 0 ya usse zyada hai. Yahi ek baat tez idea ko kaam karne deti hai, to ise yaad rakho.
- **Barabar allowed hai.** Jis block ka total theek `S` hai, wo ginta hai. "Zyada se zyada" ka matlab `≤` hai, `<` nahi.
- **Jawab 0 ho sakta hai.** Agar har din akele hi `S` se zyada ka hai, to koi block valid nahi.
- **Free din kaam aate hain.** 0 kharch wala din kisi bhi block me bina total badle joda ja sakta hai.
- **Hum length print karte hain, din nahi.** Agar 2 blocks ki sabse lambi length same hai, to farak nahi padta ki humne kaunsa dhoondha.

Hal ka dhaancha, hal jaanne se pehle:

```
read c and S -> look at blocks of days -> keep the longest one whose total <= S -> print its length
```

> **Note:** Loop likhne se pehle poochho: "Jab block 1 din lamba hota hai, to total ka kya hota hai?" Yahan wo sirf same reh sakta hai ya badh sakta hai, kyunki koi kharch negative nahi. Yahi ek line poore chapter ki chaabi hai.

### Input ke baare me sawaal

- Kitne din? **1 se 2 · 10^5 tak.**
- Ek kharch kitna bada? **0 se 10^9 tak.** Free din (0) allowed hain.
- Budget kitna bada? **0 se 10^15 tak.** `S = 0` allowed hai, aur tab sirf free din fit hote hain.
- Ek total kitna bada ho sakta hai? **`2 · 10^5 · 10^9 = 2 · 10^14` tak.** Iske liye 64-bit type chahiye: C++ me `long long`, Java me `long`. 10^9 ke 3 din bhi 3 · 10^9 banate hain, jo `int` se zyada hai.

### Output ke baare me sawaal

- Kya hamesha koi valid block hai? **Nahi.** Agar har `c[i] > S`, to hum 0 print karte hain.
- Kya jawab `n` ho sakta hai? **Haan,** jab saare dino ka total `S` se zyada na ho.
- Kya kai output sahi ho sakte hain? **Nahi.** Hum ek length print karte hain, aur sabse lambi length 1 number hai.

Chhote sawaal, par har ek code badalta hai: 64-bit total, comparison `>` ya `>=`, aur jawab ki shuruaati value 0.

Ab hume kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se karte hain.

**Example 1:** `n = 8, S = 8`, kharch `3 1 4 1 5 0 2 6` → `4`.

**Kyun ye example?** Sabse accha block theek `S` ka hai, to ye us hal ko pakadta hai jo `≤` ki jagah `<` use karta hai. Best block ke andar ek free din bhi hai, aur beech me window ko ek saath 1 se zyada din chhodne padte hain.

**Example 2:** `n = 3, S = 4`, kharch `7 5 9` → `0`.

**Kyun ye example?** Har din budget se zyada ka hai. Koi block valid nahi, aur jawab 0 hai. Jo hal maan leta hai ki "kam se kam 1 din hamesha fit hota hai", wo yahan 1 print karta hai.

**Example 3:** `n = 6, S = 0`, kharch `0 0 3 0 0 0` → `3`.

**Kyun ye example?** Budget 0 ke saath sirf free din use ho sakte hain. Free dino ke 2 silsile hain, length 2 aur 3 ke, aur jawab lamba wala hai. Ye bhi dikhta hai ki `S = 0` ek normal input hai, koi special case nahi.

Example 1 par index 0 se shuru karte hain aur din 1 se shuru hone wala har block aazmaate hain:

- Din 1 se 1: 3. Theek.
- Din 1 se 2: 4. Theek.
- Din 1 se 3: 8. Theek, ye `S` ke barabar hai.
- Din 1 se 4: 9. Bahut zyada.

Kya din 1 se 5 phir theek ho sakta hai? Nahi. Din 5 ka kharch 5 hai, aur 0 ya usse zyada ka kharch jodne se 9 kabhi chhota nahi hota. To jab din 1 se shuru hone wala block budget se upar chala jaata hai, **usi start wala har lamba block bhi upar hai.** Ye observation bahut kaam bachata hai, aur hum ise do baar use karenge.

Observations:

- **Lamba matlab mehenga (ya barabar).** Koi negative kharch nahi, to din jodne se total kabhi kam nahi hota.
- **Chhota matlab sasta (ya barabar).** Din hatane se total kabhi nahi badhta. Agar ek block valid hai, to uske andar ka har block bhi valid hai.
- **Best block kahin bhi ho sakta hai,** shuru me, beech me ya ant me. Hume sab dekhne padenge, ya saabit karna padega ki kuch chhod sakte hain.
- **`S` ke barabar total valid block hai,** to "bahut zyada" tay karte waqt code me comparison `total > S` hona chahiye.

### Brute force

Seedha tareeka har shuruaati din aazmata hai aur right chalta hai.

```
best = 0
for l = 1 to n:
    total = 0
    for r = l to n:
        total = total + c[r]
        if total > S: stop this walk
        best = max(best, r - l + 1)
print best
```

"stop this walk" pehle se hi pehla observation hai: jab `l` se total `S` ke paar jaata hai, to `l` se lambe blocks bekaar hain.

Ye saaf taur par sahi hai: har start ke liye ye pehle invalid block tak har valid block dekhta hai, aur usse lamba har block bhi invalid hai.

Ye kitna slow hai? Ye is par nirbhar hai ki har walk kitni door jaati hai. Agar budget chhota hai, to har walk 1 ya 2 din baad ruk jaati hai aur program tez hai. Par agar budget bada hai, jaise jab saare din milkar zyada se zyada `S` ke hain, to din 1 se walk din `n` tak jaati hai, din 2 se walk din `n` tak, aur aise hi aage. Ye `n + (n - 1) + ... + 1` hai, lagbhag `n^2 / 2` jod. `n = 2 · 10^5` ke liye ye **2 · 10^10 jod** hain. C++ ko bhi iske liye kai seconds chahiye, aur limit 1 second hai. Hamare tests me theek yahi case hai, poori list jo budget me fit hoti hai, to slow version sach me fail hota hai.

> **Note:** Early `break` wala brute force random tests par tez lag sakta hai. Hamesha poochho ki kaunsa input break ko kabhi hone nahi deta. Yahan wo "sab fit hota hai" hai, aur tab walks sabse lambi hoti hain.

### Optimal

Dekho brute force kya phenk deta hai. Din 1 ki walk ne paaya ki din 1 se 3 ka kharch 8 hai aur din 1 se 4 ka 9. Phir din 2 ki walk 0 se shuru hoti hai aur din 2, din 3, din 4 phir se jodti hai. Par hume din 1 se 4 ka total pehle se pata hai. Din 2 se 4 ka total usme se din 1 ghataane par hai: `9 - 3 = 6`.

Yahi **sliding window** hai. Hum 2 pointers rakhte hain, `l` aur `r`, aur unke beech ke dino `l..r` ka total.

- **Grow:** `r` ko ek din right khiskao aur `c[r]` total me jodo.
- **Shrink:** jab tak total `S` se upar hai, `c[l]` ghataao aur `l` ko ek din right khiskao.
- **Record:** ab window valid hai (ya khaali), to uski length `r - l + 1` ko best se compare karo.

Shrink ke baad wali window **din `r` par khatam hone wala sabse lamba valid block** kyun hai? Kyunki hum left se din sirf tab tak hatate hain jab tak total bahut bada hai. Jaise hi wo fit hota hai, hum ruk jaate hain. 1 aur din hataane se chhota block milta, aur left par 1 aur din rakhna pehle hi bahut mehenga paaya gaya, ya abhi ya kisi pehle `r` par (aur jo block tab bahut mehenga tha, wo right me aur din judne par bhi bahut mehenga hai).

Aur `l` sirf right kyun jaa sakta hai, kabhi peeche nahi? Maan lo kisi kadam par din `r` ke liye best start `l` hai. Din `r + 1` ke liye window `l..r + 1` ka kharch kam se kam `l..r` jitna hai, to `l` ke left ka start, jo `r` ke liye pehle hi bahut mehenga tha, `r + 1` ke liye bhi bahut mehenga hai. To `r + 1` ka best start `l` hai ya uske right me. Dono pointers sirf aage badhte hain.

Example 1 ko `S = 8` ke saath chalte hain. Text me din 1-based hain; window `l..r` hai.

- Din 1 judta hai: total 3. Valid. Length 1, best 1.
- Din 2 judta hai: total 4. Valid. Length 2, best 2.
- Din 3 judta hai: total 8. Valid, ye `S` ke barabar hai. Length 3, best 3.
- Din 4 judta hai: total 9. Bahut zyada. Din 1 jaata hai: total 6, window din 2 se 4. Length 3, best 3 hi rehta hai.
- Din 5 judta hai: total 11. Bahut zyada. Din 2 jaata hai: 10, abhi bhi bahut zyada. Din 3 jaata hai: 6, window din 4 se 5. Length 2.
- Din 6 judta hai: total 6. Window din 4 se 6, length 3.
- Din 7 judta hai: total 8. Valid. Window din 4 se 7, **length 4, best 4.**
- Din 8 judta hai: total 14. Din 4 jaata hai: 13. Din 5 jaata hai: 8. Window din 6 se 8, length 3.

Hum 4 print karte hain. Din 5 wala kadam dekho: window ne ek saath 2 din chhode. Isliye general template me shrink ek **`while`** hona chahiye, ek akela kadam nahi.

**Ye kitna kaam hai?** Ye loop ke andar loop jaisa dikhta hai, to O(n^2) kehne ka mann karta hai. Par gino ki har din kya karta hai. Har din window me theek ek baar **judta** hai, jab `r` us tak pahunchta hai. Har din zyada se zyada ek baar **jaata** hai, jab `l` use paar karta hai, aur `l` kabhi peeche nahi jaata. To poore run me zyada se zyada `n` judna aur `n` jaana hai: zyada se zyada `2n` kadam. Andar ka `while` "har `r` ke liye `n` kadam tak" nahi hai; wo baaki saari iterations ke saath `n` kadam ka ek hi total budget baant ta hai. Ye lesson wala **amortised O(n)** argument hai.

Ab lalchaane wale galat mod.

Pehla hai `while (total >= S)` likhna. Ye natural lagta hai: "jab tak budget khatam ho gaya, shrink karo". Example 2 par ye phir bhi 0 print karta hai. **Par ye galat jawab deta hai!** Example 1 par best block theek 8 ka hai, aur `>=` use phenk deta hai, to ye 3 print karta hai. Seekh: "zyada se zyada `S`" `≤` hai, to window sirf tab tooti hai jab `total > S`. "Toota hua" ki condition likho, aur use theek `S` ke block se check karo.

Doosra galat mod hai best ko shrink se **pehle** update karna: din `r` jodo, `r - l + 1` record karo, phir shrink karo. Example 1 par jab din 8 judta hai, window din 4 se 8 hai total 14 ke saath, aur program budget se upar wale block ke liye 5 record karta hai. Ye 4 ki jagah 5 print karta hai. Niyam simple hai: **sirf tab record karo jab window valid ho**, yaani `while` ke baad.

Teesra galat mod type hai. Ek window me 10^9 ke 2 · 10^5 din ho sakte hain. Java me `int total` 2^31 - 1 ke baad ghoom jaata hai: 10^9 ke 5 din aur `S = 3 · 10^9` ke saath, 3 dino ka total ek negative number ban jaata hai, `while` kabhi nahi chalta, aur window badhti rehti hai. Program 3 ki jagah 5 print karta hai. Java me `long` aur C++ me `long long` use karo.

Curious logon ke liye ek chhota surprise bhi hai. Agar yahan `while` ko ek akele `if` se badal do, to program phir bhi sahi length print karta hai: tab window apne best se kabhi chhoti nahi hoti, bas khisakti rehti hai jab tak phir badh na sake. Ye trick sirf "longest" problems me chalti hai. Agle problem me, sabse chhota block, ek akela `if` sach me toot jaata hai. `while` rakho: wo hamesha sahi hai.

**C++: `long long` total ke saath window.**

```cpp
int best = 0, l = 0;
long long total = 0;
for (int r = 0; r < n; r++) {
    total += c[r];
    while (total > S) {
        total -= c[l];
        l++;
    }
    if (r - l + 1 > best) best = r - l + 1;
}
cout << best << "\n";
```

Kya `l`, `r` ke paar ja sakta hai? Sirf tab jab `c[r]` akela `S` se zyada ho. Tab `while` din `r` ko bhi hata deta hai, total 0 ho jaata hai, loop `l = r + 1` par rukta hai, aur length `r - l + 1` 0 hai. Kuch range ke bahar nahi jaata, kyunki total 0 hote hi loop ruk jaata hai, jo `S` se upar nahi.

**Java: wahi `long` ke saath.**

```java
int best = 0, l = 0;
long total = 0;
for (int r = 0; r < n; r++) {
    total += c[r];
    while (total > S) {
        total -= c[l];
        l++;
    }
    if (r - l + 1 > best) best = r - l + 1;
}
System.out.println(best);
```

`S` ko `nextLong()` se padho, kyunki wo 10^15 ho sakta hai, aur kharch ko `long[]` me rakho taaki har jod 64 bits me ho.

## Code likho

Agar Example 1 ka walk saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya total 64-bit hai, aur kya `S` 64-bit number ki tarah padha gaya?
- Kya shrink `while` use karta hai, aur condition `total > S` hai (`>=` nahi)?
- Kya best `while` ke **baad** record hota hai, jab window valid ho?
- Kya `best` 0 se shuru hota hai, taaki jahan kuch fit nahi hota wahan 0 print ho?
- Kya har din theek ek baar judta hai (`r` par `for`) aur zyada se zyada ek baar jaata hai (`l` sirf badhta hai)?

[[code-tabs]]

Saare 5 programs ek hi window use karte hain: din `r` jodo, jab tak total `S` se upar hai left se din hatao, phir length ko best se compare karo. C++, Java aur C total ko 64 bits me rakhte hain. JavaScript numbers 2^53 tak, lagbhag 9 · 10^15, exact hain, to 2 · 10^14 ka total aur 10^15 ka budget safe hain. Java input `In` reader se padhta hai, kyunki `Scanner` se 2 · 10^5 numbers slow honge.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur window ko right par badhte aur left par sikudte dekhte hain.

[[visual:canteen-window-dry-run]]

Window din 1 se 3 ke saath length 3 tak pahunchti hai, jab din 4 aur 5 use bahut mehenga banate hain to left se din khoti hai, aur din 4 se 7 ke saath length 4 tak pahunchti hai, jinka kharch theek 8 hai. Aakhri din use ek baar phir upar le jaata hai, aur 2 din jaate hain.

**Time complexity:** O(n). Har din window me ek baar judta hai aur zyada se zyada ek baar jaata hai, to kul zyada se zyada `2n` kadam hain, sabse bade input ke liye lagbhag 4 · 10^5, jabki sab fit hone par brute force ke 2 · 10^10.

**Space complexity:** kharch rakhne ke liye O(n); window ko sirf 3 numbers chahiye: `l`, `r` aur total.

Dilchasp observations:

- **Window isliye kaam karti hai kyunki kharch kabhi negative nahi.** Din jodne se total sirf badh sakta hai, hatane se sirf ghat sakta hai. Negative kharch ke saath ye galat hai, aur window ka idea toot jaata hai.
- **Left pointer kabhi peeche nahi jaata.** Yahi loop ke andar loop ko O(n) banata hai.
- **"Sabse lamba valid" ka matlab: toota ho tab tak shrink, baad me record.** `while` niyam waapas laata hai; record valid window par hota hai.
- **Limit ke barabar classic jaal hai.** "Zyada se zyada `S`" `≤` hai, to "toota hua" `> S` hai.

Humne ise kaise test kiya:

- Brute force ne, har block ko shuru se jodkar, har chhota test check kiya.
- Jin tests me best block theek `S` ka hai, wo shrink me `>=` pakadte hain.
- Jin tests me koi din fit nahi hota wo jawab 0 check karte hain, aur jin me sab fit hota hai wo jawab `n`.
- Free dino aur `S = 0` wale tests check karte hain ki zero baaki kharch jaise hi sambhale jaate hain.
- 10^9 ke 5 din aur `S = 3 · 10^9` wale tests 32-bit total pakadte hain.
- `n = 2 · 10^5` wale tests jahan poori list fit hoti hai, brute force se lagbhag 2 · 10^10 jod karwaate hain.

Aam galtiyan:

- `total >= S` use karna aur theek `S` wale blocks kho dena.
- Shrink se pehle, budget se upar wali window par `r - l + 1` record karna.
- Total ko `int` me rakhna.
- Har din se phir shuru karna, jo O(n^2) hai.
- Jab koi din fit nahi hota tab default 1 print karna.

Is chapter ke related problems: `shortest-stretch-reach-target` (ulti tasveer: sabse chhota block jiska total kam se kam ek target ho), `longest-ones-after-k-flips` (wahi template, par window kharch jodne ki jagah zero ginti hai), aur `longest-at-most-two-kinds` (window kinds ka ek chhota map rakhti hai).

Interview follow-ups:

- **Agar kuch kharch negative ho sakte hain to?** Tab lamba block sasta ho sakta hai, aur window galat hai. Prefix sums use karo aur har `r` ke liye sabse pehla `l` dhoondho jahan `pre[r] - pre[l - 1] ≤ S`; iske liye sorting ya monotonic structure chahiye, seedhi window nahi.
- **Agar best block ka pehla din bhi print karna ho to?** Jab bhi best behtar ho, `l + 1` save karo. `>` ke saath us length ka sabse pehla block jeet ta hai.
- **Agar kai budgets ka jawab dena ho to?** Har budget ke liye window O(n) hai. Prefix sums aur binary search se tum "`l` se shuru hone wala sabse lamba block" bhi O(log n) me de sakte ho.
- **Kul kitne valid blocks hain?** Har `r` ke liye `l` se `r` tak har start valid hai, to 64-bit counter me `r - l + 1` jodo. Wo ginti lagbhag 2 · 10^10 tak ja sakti hai.

**Revision card:** har `r` ke liye `c[r]` jodo; jab tak `total > S`, `c[l]` hatao aur `l` khiskao; phir `best = max(best, r - l + 1)`. 64-bit total. O(n), kyunki har din ek baar judta hai aur ek baar jaata hai.

**Jab jodna kabhi ghatata nahi aur hatana kabhi badhata nahi, to sirf aage badhne wale do pointers har zaroori block dekh lete hain: right par badhao, toota ho tab tak left par sikodo, aur sirf valid window record karo.**
