## Samasya

**`n` dino ka net stock badlaav `a[1..n]` diya hai (badlaav negative ho sakte hain), aur ek target `k` (wo bhi kisi bhi sign ka). Lagaatar dino ke us sabse lambe daur ki length dhoondho jiske badlaav ka jod theek `k` ho. Agar koi nahi, to 0 print karo.**

```
Input:
8 3
1 2 -4 5 -1 2 -3 3

Output:
5
```

Din 1 se 5 stock ko `1 + 2 - 4 + 5 - 1 = 3` se badalte hain. Kai chhote daur bhi 3 jodte hain: din 1 se 2, din 2 se 4, din 4 se 7, aur akela din 8. 6 ya zyada dino ka koi daur nahi jodta, to jawab 5 hai.

## Samasya samjho

Turant code par mat koodo. Pehle task aur har tarah ka input jo aa sakta hai, pakka karte hain.

**Daur** lagaatar din `l` se `r` tak hai, jahan `l ≤ r`. Uska **net badlaav** `a[l] + a[l + 1] + ... + a[r]` hai, aur length `r - l + 1`. Un saare daur me se jinka net badlaav **theek `k`** hai, hume sabse lamba chahiye, aur hum sirf uski length print karte hain.

Shayad tum sliding-window chapter me aisa problem dekh chuke ho, jahan har value 0 ya zyada thi. Ye problem theek ek baat me alag hai, aur wo sab kuch badal deti hai: **badlaav negative ho sakte hain, aur `k` bhi.**

Wo details jo output tay karti hain:

- **Badlaav kisi bhi sign ke hain.** Ek din boriyan jod sakta hai, hata sakta hai, ya kuch nahi badalta.
- **`k` kisi bhi sign ka hai.** `k = -2` aisa daur maangta hai jisme stock kul 2 bori gira. `k = 0` aisa daur maangta hai jiske baad stock wapas wahin hai jahan shuru hua.
- **Agar koi daur `k` tak nahi pahunchta, to 0 print karo.** Ye normal jawab hai.
- **Sirf length print hoti hai.** Kai daur sabse lambe ho sakte hain; koi bhi same number deta hai.

Stock level ki tasveer sochna madad karta hai. Din 0 par level 0 maano, aur har din ke baad us din ka badlaav jodo. Din `l` se din `r` tak ke daur ka net badlaav theek tab `k` hai jab din `r` ke baad ka level din `l` se theek pehle ke level se `k` upar ho. To sawaal ban jaata hai: **level chart par 2 pal dhoondho, baad wala pehle wale se theek `k` upar, jitne door ho sake.** Sirf positive badlaav ke saath level lagaatar chadhta, aur jodiyan 2 pointers se aasaani se milti. Nuksaan ke saath level upar neeche jaata hai, purani oonchaiyon par lautta hai, aur same oonchai kai baar aa sakti hai. Yahin "oonchai" se "us oonchai ke pehle pal" tak ka map kaam aata hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, k, a -> find every run with sum k -> keep the longest length -> print it (0 if none)
```

### Input ke baare me sawaal

- Kitne din? **1 se 2 · 10^5 tak.**
- Ek badlaav kitna bada? **-10^9 se 10^9 tak.**
- Running total kitna bada ho sakta hai? **Size me `2 · 10^5 · 10^9 = 2 · 10^14` tak.** Iske liye 64-bit type chahiye.
- `k` kitna bada? **-10^15 se 10^15 tak.** Ye bhi 32-bit `int` me nahi aata. C++ me `k` ko `long long` me padho aur Java me `nextLong()` se. Kisi bhi mumkin total se bada `k` allowed hai; tab jawab bas 0 hai.
- Kya `k` 0 ho sakta hai? **Haan.** Tab task 0 jodne wala sabse lamba daur hai.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Nahi.** Agar koi daur `k` nahi jodta, to 0 print karo.
- Kya jawab `n` ho sakta hai? **Haan,** jab saare din milkar `k` jodte hain.

> **Note:** Tareeka chunne se pehle poocho "kya values negative ho sakti hain?". Yahi ek sawaal sliding window (saari values 0 ya zyada) aur hash map ke saath prefix sums (koi bhi sign) ke beech faisla karta hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `k = 3`, badlaav `1 2 -4 5 -1 2 -3 3` → `5`.

**Kyun ye example?** Kai daur 3 tak pahunchte hain, alag alag length ke, aur sabse lamba, din 1 se 5, din 1 se shuru hota hai aur beech me ek bada nuksaan rakhta hai. Sliding window yahan uljhti hai, aur galat index yaad rakhne wala hash map bhi.

**Example 2:** `k = 10`, badlaav `3 -2 4 1` → `0`.

**Kyun ye example?** Kuch bhi 10 tak nahi pahunchta. Sabse accha daur sirf 6 jodta hai. Jawab 0 hai, aur hal ko koi daur ghadna nahi chahiye.

**Example 3:** `k = -2`, badlaav `-1 -1 3 -3 0 -2` → `5`.

**Kyun ye example?** Target negative hai. Sabse lamba daur, din 1 se 5, din 1 se shuru hota hai, aur akela aakhri din, `-2`, kaafi chhota daur hai jo bhi chalta hai. Jo hal `pre - k` ki jagah `pre + k` dhoondhta hai, wo yahan sign gadbad kar deta hai.

Chalo Example 1 par index 0 se shuru karke daur haath se aazmaate hain, shuruaati din ke hisaab se:

- Din 1 se: `1`, `3` (din 1 se 2, length 2), `-1`, `4`, `3` (din 1 se 5, length 5), `5`, `2`, `5`. 2 daur 3 tak pahunchte hain; lamba wala 5 din ka hai.
- Din 2 se: `2`, `-2`, `3` (din 2 se 4, length 3), `2`, `4`, `1`, `4`.
- Din 3 se: `-4`, `1`, `0`, `2`, `-1`, `2`. Koi nahi.
- Din 4 se: `5`, `4`, `6`, `3` (din 4 se 7, length 4), `6`.
- Din 5 se: `-1`, `1`, `-2`, `1`. Din 6 se: `2`, `-1`, `2`. Din 7 se: `-3`, `0`. Din 8 se: `3` (length 1).

Sabse lamba 5 hai. 8 dino ke liye ye 36 sums the.

Observations:

- **`n (n + 1) / 2` daur hain.** 2 · 10^5 dino ke liye ye lagbhag 2 · 10^10 hain. Ek ek karke aazmaane ke liye bahut zyada.
- **Daur ka sum running totals ka antar hai.** Maano `pre[i]` din 1 se `i` ka total hai, `pre[0] = 0` ke saath. Tab din `l` se `r` ka jod `pre[r] - pre[l - 1]` hai.
- **`r` par khatam hone wala daur theek tab `k` jodta hai jab `pre[l - 1] = pre[r] - k`.** To fixed end ke liye hume `pre[r] - k` ke barabar ek pichhla running total chahiye.
- **`r` par khatam hone wale sabse lambe daur ke liye wo pichhla total jitna jaldi ho utna accha.** Sabse pehla index jeet ta hai.

### Brute force

Seedha tareeka har shuruaat aazmata hai aur end ko ek ek din aage badhata hai.

```
best = 0
for l = 1 to n:
    s = 0
    for r = l to n:
        s = s + a[r]
        if s == k and r - l + 1 > best: best = r - l + 1
print best
```

Ye saaf taur par sahi hai: `s` din `l` se `r` ka sum hai, aur har daur check hota hai.

Ye kitna dheema hai? Har `l` ke liye andar ka loop `n - l + 1` baar chalta hai, to kul `n (n + 1) / 2` kadam. `n = 2 · 10^5` ke liye ye lagbhag **2 · 10^10 jod aur comparisons** hain. Tez C++ program ek second me lagbhag 10^9 simple kadam karta hai, to isme lagbhag 15 second lagte hain, jabki limit 1 second hai. Hamare sabse bade tests theek yahi karwaate hain. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

Doosra lalchaane wala idea non-negative version wali **sliding window** hai: ek window `[l, r]` aur uska sum rakho; din `r` jodo; jab tak sum `k` se upar hai, baayen se din `l` hatao; agar sum `k` ke barabar hai, length record karo. Non-negative values ke saath ye sahi hai, kyunki din jodne se sum kabhi kam nahi hota aur din hataane se kabhi badhta nahi, to ek baar sum bahut bada ho gaya to left end safely daayen ja sakta hai aur use kabhi wapas nahi aana padta.

Chalo ise Example 1 par chalaate hain, `k = 3`:

- `r = 1`: sum 1. `r = 2`: sum 3, `k` ke barabar: length 2.
- `r = 3`: sum -1. `r = 4`: sum 4, `k` se upar, to din 1 hatao: sum 3, length 3 (din 2 se 4).
- `r = 5`: sum 2. `r = 6`: sum 4, din 2 hatao: sum 2. `r = 7`: sum -1. `r = 8`: sum 2.

Ye 3 print karta hai. **Par ye galat jawab deta hai!** Sahi jawab 5 hai, din 1 se 5. Window ne `r = 4` par din 1 hata diya, kyunki sum 4 bahut bada tha, par `r = 5` par din 5 ke nuksaan ne sum wapas neeche la diya, aur din 1 phir se chahiye tha. Negative values ke saath "abhi bahut bada" ka matlab "hamesha bahut bada" nahi. **Window ke paas left end hilaane ka koi safe niyam nahi.** Yahi is chapter ki seekh hai: negative numbers sliding windows tod dete hain, aur hash map ke saath prefix sums kaam sambhaalte hain.

### Optimal

Chalo Example 1 ke running totals likhte hain, "din 1 se pehle" ke liye `pre[0] = 0` ke saath:

```
index:   0   1   2   3   4   5   6   7   8
pre:     0   1   3  -1   4   3   5   2   5
```

Har end `r` ke liye hume sabse pehla index `j < r` chahiye jahan `pre[j] = pre[r] - k = pre[r] - 3`:

- `r = 2`: `pre = 3`, chahiye 0. Index 0 par mila: din 1 se 2, length 2.
- `r = 4`: `pre = 4`, chahiye 1. Index 1 par mila: din 2 se 4, length 3.
- `r = 5`: `pre = 3`, chahiye 0. Index 0 par mila: din 1 se 5, length 5.
- `r = 7`: `pre = 2`, chahiye -1. Index 3 par mila: din 4 se 7, length 4.
- `r = 8`: `pre = 5`, chahiye 2. Index 7 par mila: din 8, length 1.

Best 5 hai. 3 jodne wala har daur theek ek baar dikhta hai, "ek end `r` aur ek pichhla barabar total" ke roop me.

Ise ek pass me karne ke liye, dino par baayen se daayen chalo aur ek hash map `first` rakho jo har running total ko **us pehle index se jodta hai jahan wo dikha**. Har din:

1. Badlaav ko `pre` me jodo.
2. `pre - k` dhoondho. Agar wo map me index `j` par hai, to `j` ke baad se ab tak ke din `k` jodte hain. Length ko best se compare karo.
3. Agar `pre` abhi map me nahi hai, to use current index ke saath store karo. Agar pehle se hai, to chhod do: purana index behtar hai.

0-based code me "din 0 se pehle" index -1 hai, to map **`{0: -1}`** se shuru hota hai, aur `j + 1` se `i` tak ke daur ki length `i - j` hai.

Chalo map ke saath Example 1 phir chalaate hain, 0-based:

- Shuru: `first = {0: -1}`, `best = 0`.
- `i = 0`: `pre = 1`, chahiye -2: nahi. `first[1] = 0` store karo.
- `i = 1`: `pre = 3`, chahiye 0: -1 par, length 2. Best 2. `first[3] = 1` store karo.
- `i = 2`: `pre = -1`, chahiye -4: nahi. `first[-1] = 2` store karo.
- `i = 3`: `pre = 4`, chahiye 1: 0 par, length 3. Best 3. `first[4] = 3` store karo.
- `i = 4`: `pre = 3`, chahiye 0: -1 par, length 5. Best 5. `first[3]` pehle se 1 hai: wahi rakho.
- `i = 5`: `pre = 5`, chahiye 2: nahi. `first[5] = 5` store karo.
- `i = 6`: `pre = 2`, chahiye -1: 2 par, length 4. Behtar nahi. `first[2] = 6` store karo.
- `i = 7`: `pre = 5`, chahiye 2: 6 par, length 1. Behtar nahi. `first[5]` 5 hi rehta hai.

Hum 5 print karte hain. `i = 4` wale step par dhyaan do: jawab shuruaati entry `{0: -1}` se aaya. Iske bina din 1 se shuru hone wala daur dikhta hi nahi.

Example 3 sign check karta hai. `k = -2`, badlaav `-1 -1 3 -3 0 -2`, totals `-1, -2, 1, -2, -2, -4`. `i = 1` par `pre = -2`, chahiye `-2 - (-2) = 0`: -1 par, length 2 (din 1 se 2). `i = 3` par `pre = -2`, phir chahiye 0: length 4. `i = 4` par wahi: length 5. `i = 5` par `pre = -4`, chahiye -2: pehli baar index 1 par dikha, length 4. Best 5 hai. Negative `k` ghataane se `pre` me jud jaata hai, aur ye theek hai: formula `pre - k` ko sign se farak nahi padta.

Example 2 dikhata hai ki loop ke andar "koi jawab nahi" kaisa dikhta hai. `k = 10`, badlaav `3 -2 4 1`, totals `3, 1, 5, 6`. Lookups `3 - 10 = -7`, `1 - 10 = -9`, `5 - 10 = -5` aur `6 - 10 = -4` ke liye hain. Inme se koi map me nahi, jo kabhi sirf 0, 3, 1, 5 aur 6 rakhta hai. To `best` 0 rehta hai aur hum 0 print karte hain. Is case ke liye kuch khaas nahi chahiye: jab koi daur nahi milta, `best` ki shuruaati value hi sahi jawab hai.

**Ye sahi kyun hai?** Daur `j + 1 .. i` (0-based) `pre at i` minus `pre at j` jodta hai, jahan "pre at -1" 0 hai. Ye theek tab `k` jodta hai jab `pre at j = pre at i - k`. Fixed end `i` ke liye sabse lambe aise daur ka `j` sabse chhota hai, aur map `i` se pehle dekhe gaye har total ka theek sabse chhota index rakhta hai, khaali shuruaat samet. Loop har end aazmata hai, to `best` saare daur me sabse lamba hai.

Ab lalchaane wale galat mod.

Pehla sliding window hai, jise humne fail hote dekh liya.

Doosra hai har din `first[pre] = i` likhna. Ye map ko taaza rakhne jaisa lagta hai. Example 1 par ye bach jaata hai, par `k = 1` aur badlaav `3 -1 1 -1 1 -1 0 0` lo. Totals `3, 2, 3, 2, 3, 2, 2, 2` hain. `i = 4` par `pre = 3`, chahiye 2. Pehla 2 index 1 par hai, to sahi daur din 3 se 5 hai, length 3. Overwrite karne wale map ne 2 ko index 3 par khiska diya, aur length 1 naapta hai. Print hua jawab 3 ki jagah 1 hai. **Sabse lambe daur ke liye sabse pehla index rakhne layak hai.**

Teesra sign ki chook hai: `pre - k` ki jagah `pre + k` dhoondhna. Dono formula jaise "lagte" hain. Numbers se check karo: agar daur `j + 1 .. i` `k` jodta hai, to `pre at i = pre at j + k`, to `pre at j = pre at i - k`. `pre + k` ke saath program aise daur dhoondhta hai jo `-k` jodte hain. Example 1 par ye 5 ki jagah 1 print karta hai. Ye sirf `k = 0` par kismat se chalta hai, aur isi wajah se sirf `k = 0` wala test set ise pakad nahi paata.

Chautha `k` ka type hai. `k` 10^15 ho sakta hai, to `int k` padhte waqt fail hota hai (Java exception throw karta hai) ya chupchaap number kaat deta hai (C++ me `int` me `cin` error ke saath ruk jaata hai). Aur `pre - k` 64 bits me nikalna chahiye.

> **Note:** Aadat ke taur par dhoondhne ke **baad** store karo. Yahan to farak bhi nahi padta, kyunki `putIfAbsent` kabhi index nahi khiskata aur `k = 0` ke saath `pre - k` dhoondhne par zyada se zyada current index milta aur length 0 aati. Is problem ke ginti wale version me pehle store karna asli bug hai. Ek aadat dono ko sambhaal leti hai.

**C++: har jagah `long long`, pehla index rakhne ke liye `emplace`.**

```cpp
unordered_map<long long, int> first;
first[0] = -1;
long long pre = 0;
int best = 0;
for (int i = 0; i < n; i++) {
    pre += a[i];
    auto it = first.find(pre - k);
    if (it != first.end()) {
        int length = i - it->second;
        if (length > best) best = length;
    }
    first.emplace(pre, i);
}
cout << best << "\n";
```

`emplace` sirf tab insert karta hai jab key missing ho, to pehle dekha gaya total apna pehla index rakhta hai. `first[pre] = i` use overwrite kar deta.

**Java: `putIfAbsent` ke saath `HashMap<Long, Integer>`.**

```java
HashMap<Long, Integer> first = new HashMap<>();
first.put(0L, -1);
long pre = 0;
int best = 0;
for (int i = 0; i < n; i++) {
    pre += a[i];
    Integer j = first.get(pre - k);
    if (j != null) {
        int length = i - j;
        if (length > best) best = length;
    }
    first.putIfAbsent(pre, i);
}
System.out.println(best);
```

`pre - k` ek `long` hai, to wo `Long` me box hota hai aur map ki keys se match karta hai. `putIfAbsent` `emplace` ka Java judwa hai.

## Code likho

Plan tay hai. Chalaane se pehle sanity checks:

- Kya `k`, har badlaav aur `pre` 64-bit hain?
- Kya map total 0 ko index -1 par rakh kar shuru hota hai?
- Kya tum `pre - k` dhoondhte ho, `pre + k` nahi aur `k - pre` nahi?
- Kya tum `pre` sirf naya hone par store karte ho, taaki pehla index rahe?
- Kya length `i - j` hai, bina `+ 1` ke?
- Kya tum 0 print karte ho jab koi daur nahi mila?

[[code-tabs]]

Python, C++, Java aur JavaScript upar wala plan follow karte hain. Agar koi test fail ho, to Example 1 par har din ke baad map print karo aur pichhle section ke walk se compare karo: map ko `{0: -1, 1: 0, 3: 1, -1: 2, 4: 3, 5: 5, 2: 6}` par khatam hona chahiye. Index 4 par store hua 3, ya index 7 par store hua 5, matlab code ne pehla index overwrite kiya. JavaScript numbers 2^53 tak exact hain, lagbhag 9 · 10^15, aur yahan har total aur `pre - k` lagbhag 1.2 · 10^15 se neeche rehta hai, to saade numbers `Map` keys ki tarah safe hain. C program me hash map nahi hai, to wo running totals `pre[0..n]` ko unke indexes ke saath sort karta hai. Har end `r` ke liye wo total `pre[r] - k` wali pehli entry binary search se dhoondhta hai; kyunki barabar totals index se sorted hain, us entry ka index sabse chhota hai, aur agar wo `r` se pehle hai, to `r` par khatam hone wala sabse lamba daur deta hai. Ye O(n log n) hai, aaram se tez.

Java program 2 · 10^5 numbers `In` reader se padhta hai. `Scanner` ke saath sirf padhne me hi time limit ka zyada hissa ja sakta hai.

## Jaancho aur seekho

Chalo Example 1 par code chalaate hain aur dekhte hain ki har din `pre - k` kaise dhoondhta hai.

[[visual:target-run-dry-run]]

Har din wo total nikaalta hai jo use chahiye. Din 2 shuruaati entry paata hai (length 2), din 4 index 0 paata hai (length 3), aur din 5 phir shuruaati entry paata hai (length 5). Baad ke matches chhote hain, to 5 rehta hai.

**Time complexity:** average me O(n). Har din 1 jod, 1 ghataav, 1 lookup aur zyada se zyada 1 insert karta hai. `n = 2 · 10^5` ke liye ye das laakh se kam map operations hain, jabki brute force ke 2 · 10^10 kadam: C++ brute force hamare sabse bade tests par apni limit se 10 guna se zyada chalta hai.

**Space complexity:** map ke liye O(n), zyada se zyada `n + 1` totals.

Dilchasp observations:

- **Sum `k` ka matlab "`pre - k` ka ek pichhla total".** Target lookup key me chala jaata hai, aur map khud nahi badalta.
- **Shuruaati entry khaali prefix hai.** `{0: -1}` daur ko din 1 se shuru hone deta hai.
- **Sabse lamba matlab sabse pehla.** Pehla index rakho; sabse chhote daur ke liye tum sabse naya rakhoge.
- **Negative values window ko maarti hain, map ko nahi.** Prefix-sum idea ne signs ke baare me kabhi kuch maana hi nahi.
- **`k = 0` sign bugs chhupa deta hai.** Wahan `pre + k` aur `pre - k` same hain, to tests ko dono sign ke non-zero `k` chahiye.

Humne ise kaise test kiya:

- Brute force ne har chhota test check kiya.
- Negative badlaav wale tests, aur ek test jahan sabse lamba daur nuksaan se shuru hota hai, sliding window ko pakadte hain.
- Wo tests jahan ek total kai baar repeat hota hai, aakhri index rakhne wale map ko pakadte hain.
- Positive aur negative `k` wale tests `pre + k` ko pakadte hain.
- Wo tests jahan best daur din 1 se shuru hota hai, missing `{0: -1}` ko pakadte hain.
- 3 · 10^9, lagbhag 10^12 aur -10^15 wale `k` ke tests 32-bit `k` ko pakadte hain.
- `n = 2 · 10^5` wale tests brute force se lagbhag 2 · 10^10 kadam karwaate hain.

Zyada tar bade tests ek generator se aate hain jo pehle dino ko random badlaav se bharta hai aur phir dino ka 1 block aise dobara likhta hai ki wo theek `k` jode. Isse ek lamba jawab pakka hota hai, aksar `n` ka bada hissa, to jo hal pehle match par ruk jaata hai ya galat index rakhta hai wo kaafi chhota number print karta hai. Doosre bade tests "wapas kheenchi gayi" random walk use karte hain: jab bhi running total 0 se bahut door jaata hai, agla badlaav use 0 ki taraf dhakelta hai. Tab same totals hazaaron baar lautte hain, aur kisi total ki pehli aur aakhri visit ke beech ka gap bahut bada hota hai, jo theek pehle index ko aakhri se alag karta hai. In me se sabse bade test par C++ brute force ko hamari machine par lagbhag 14 second lagte hain, apni limit ka 14 guna.

Aam galtiyan:

- Jab values negative ho sakti hain tab sliding window use karna.
- Kisi total ka pehla index overwrite karna.
- `pre + k` dhoondhna.
- Shuruaati entry `{0: -1}` bhoolna.
- `k` ko `int` me padhna.
- Length me 1 jodna: daur `j + 1 .. i` me `i - j` din hain.

Is chapter ke related problems: `longest-zero-total-stretch` (`k = 0` ke saath wahi idea), `first-stretch-hitting-k` (wahi lookup, par map aakhri index rakhta hai taaki sabse pehle khatam hone wala aur sabse chhota daur mile), aur `longest-divisible-stretch` (key total modulo `k` ban jaati hai).

Interview follow-ups:

- **Agar daur khud print karna ho?** Jab `best` behtar ho, `j + 1` aur `i` save karo; 1-based dino ke liye unme 1 jod kar print karo.
- **Agar sum `k` wala sabse chhota daur chahiye?** Har total ka **sabse naya** index rakho: har din overwrite karo. Upar wala galat mod sahi jawab ban jaata hai.
- **Agar sum `k` wale daur ki ginti chahiye?** Indexes ki jagah counts store karo, `{0: 1}` se shuru karo, aur har din `count[pre - k]` jodo.
- **Agar saari values 0 ya zyada hon?** Tab sliding window O(1) extra memory ke saath chalti hai. Map bhi chalta hai, par window halki hai.
- **Agar koi aise tests banaye jo `unordered_map` ko dheema kar dein?** Default hash ke khilaaf collisions jaan boojh kar banaaye ja sakte hain. Custom hash (jaise random seed ke saath splitmix64) ya C solution wala sorting tareeka isse bachata hai.
- **Agar din ek ek karke aayein aur malik har din ke baad jawab chahe?** Loop pehle se aise hi kaam karta hai: din `i` ke baad `best` din 1 se `i` ke andar ka sabse lamba daur hai. Naya din aane par kuch dobara nikaalna nahi padta; map har din zyada se zyada 1 total se badhta hai.

**Revision card:** running total `pre`; map total → pehla index, `{0: -1}` se shuru; har din `pre - k` dhoondho (length `i - j`), phir `pre` sirf naya hone par store karo; 64-bit `pre` aur `k`; O(n). Negatives ke saath sliding window nahi.

**Jab values negative ho sakti hain, to windows hilaana band karo aur totals yaad rakhna shuru karo: sum `k` wala har daur ek current total hai jo theek `k` chhote ek pichhle total se milta hai.**
