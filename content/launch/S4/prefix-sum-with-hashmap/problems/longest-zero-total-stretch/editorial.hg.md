## Samasya

**`n` dino me har din mess card ke balance ka badlaav diya hai, `a[1..n]` (badlaav negative ho sakte hain). Lagaatar dino ke us sabse lambe stretch ki length dhoondho jiske badlaav ka jod 0 ho. Agar aisa koi nahi, to 0 print karo.**

```
Input:
8
5 -2 2 -3 3 -4 4 1

Output:
6
```

Din 2 se 7 ke badlaav `-2, 2, -3, 3, -4, 4` hain. Inka jod 0 hai, to un 6 dino ke baad card par theek wahi balance hai jo shuru me tha. Isse lamba koi stretch 0 nahi jodta, to jawab 6 hai.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki hum kya dhoondh rahe hain aur input kaisa dikh sakta hai.

**Stretch** lagaatar dino ka ek block hai, din `l` se din `r` tak, jahan `l ≤ r`. Uski length `r - l + 1` hai. Hume aisa stretch chahiye jiske badlaav ka jod **theek 0** ho, aur aise saare stretches me se **sabse lamba**. Hum sirf uski length print karte hain.

Meena ko isse kya? Agar din `l` se din `r` tak ke badlaav ka jod 0 hai, to din `r` ke baad ka balance din `l` se pehle ke balance ke barabar hai. Card "wapas wahin" aa gaya. Sabse lamba aisa stretch wo sabse lamba samay hai jisme uska kharch aur top-up theek barabar rahe.

Wo details jo output tay karti hain:

- **Badlaav negative, zero ya positive ho sakte hain.** Poori mushkil yahi hai. Agar har badlaav positive hota, to koi stretch 0 nahi jod sakta tha.
- **Badlaav 0 wala akela din bhi length 1 ka stretch hai.** To agar koi `a[i]` 0 hai, jawab kam se kam 1 hai.
- **Agar kuch bhi 0 nahi jodta, to 0 print karo.** Ye normal jawab hai, error nahi.
- **Sirf length print hoti hai.** Hume kabhi nahi batana ki stretch kahan hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read a -> look at every stretch that adds up to 0 -> keep the longest length -> print it (0 if none)
```

> **Note:** "Total 0 wala sabse lamba stretch" aur "same running total wale 2 pal, jitne door ho sake" ek hi baat hai. Is editorial ka zyada hissa yahi samjhaata hai ki ye 2 vaakya same kyun hain.

### Input ke baare me sawaal

- Kitne din? **1 se 2 · 10^5 tak.**
- Ek badlaav kitna bada? **-10^9 se 10^9 tak.** Negative, zero aur positive sab allowed hain.
- Running total kitna bada ho sakta hai? **Size me `2 · 10^5 · 10^9 = 2 · 10^14` tak.** Iske liye 64-bit type chahiye: C++ me `long long`, Java me `long`.
- Kya same running total kai baar aa sakta hai? **Haan.** Aur hum theek yahi dhoondhenge.

### Output ke baare me sawaal

- Kya hamesha koi stretch 0 jodta hai? **Nahi.** Tab hum 0 print karte hain.
- Kya jawab `n` ho sakta hai? **Haan,** jab saare din milkar 0 jodte hain.
- Kya kai stretches sabse lambe ho sakte hain? **Haan,** par hum sirf length print karte hain, to farak nahi padta ki kaunsa milta hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `5 -2 2 -3 3 -4 4 1` → `6`.

**Kyun ye example?** Running total 5 yahan 4 baar aata hai. Sabse lamba stretch 5 ke **pehli** aur **aakhri** baar aane se banta hai. Jo hal galat baar yaad rakhta hai, use chhota jawab milta hai.

**Example 2:** `5 -2 4 1` → `0`.

**Kyun ye example?** Koi stretch 0 nahi jodta. Jawab 0 hai, aur hal ko koi stretch ghadna nahi chahiye.

**Example 3:** `2 -3 0 4 -3` → `5`.

**Kyun ye example?** Sabse lamba stretch poori list hai, aur wo din 1 se shuru hota hai. Usse pehle compare karne ke liye koi "pichhla din" nahi hai. Ise pakadne ke liye hume ek khaas shuruaati entry chahiye hogi.

Chalo Example 1 par index 0 se shuru karke stretches haath se jodte hain. Din 1 se shuru hone wala stretch, din ba din:

- Akela din 1: 5. Din 1 se 2: 3. Din 1 se 3: 5. Din 1 se 4: 2. Kabhi 0 nahi, aur hoga bhi nahi: total baar baar 5 par lautta hai par 0 par kabhi nahi.

Din 2 se shuru:

- Akela din 2: -2. Din 2 se 3: 0. Ye length 2 ka zero stretch hai.
- Din 2 se 4: -3. Din 2 se 5: 0. Length 4.
- Din 2 se 6: -4. Din 2 se 7: 0. Length 6.
- Din 2 se 8: 1.

To sabse lamba 6 hai, din 2 se din 7 tak. Pakka hone ke liye hume har doosri shuruaat bhi aazmaani padegi, aur wo bahut kaam hai.

Observations:

- **Lagbhag `n^2 / 2` stretches hain.** `n = 2 · 10^5` ke liye ye 2 · 10^10 hain. Hum har ek ko nahi dekh sakte.
- **Stretch ka total running totals ka antar hai.** Agar `pre[i]` din 1 se `i` ka total hai (`pre[0] = 0` ke saath), to din `l` se `r` ka jod `pre[r] - pre[l - 1]` hai.
- **To ek stretch theek tab 0 jodta hai jab `pre[r] = pre[l - 1]`.** 2 barabar running totals ka matlab hai ki unke beech ke din cancel ho gaye.
- **2 barabar totals ke beech jitna bada gap, utna lamba stretch.** Fixed end `r` ke liye, sabse acchi shuruaat us **pehle** index se aati hai jahan `pre[r]` dikha.

### Brute force

Seedha tareeka har shuruaat aazmata hai aur end ko ek ek din aage badhata hai.

```
best = 0
for l = 1 to n:
    s = 0
    for r = l to n:
        s = s + a[r]
        if s == 0 and r - l + 1 > best: best = r - l + 1
print best
```

Ye saaf taur par sahi hai: ye har stretch check karta hai, aur running sum `s` din `l` se `r` ka total hai.

Ye kitna dheema hai? Har `l` ke liye andar ka loop `n - l + 1` baar chalta hai, to kul `n + (n - 1) + ... + 1 = n (n + 1) / 2` kadam. `n = 2 · 10^5` ke liye ye lagbhag **2 · 10^10 jod** hain. Tez C++ ek second me shayad 10^9 simple kadam karta hai, to isme lagbhag 20 second lagenge, jabki limit 1 second hai. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

Kya sliding window madad karega? Window tab badhti hai jab sum bahut chhota ho aur tab sikudti hai jab bahut bada ho. Ye sirf tab chalta hai jab har value positive ho: tab ek din jodne se sum hamesha badhta hai. Yahan ek din negative ho sakta hai, to din jodne se sum chhota bhi ho sakta hai. **Window ke paas koi niyam nahi ki kab hile.** Isi wajah se ye chapter hai: negative numbers ke saath prefix sums aur map kaam sambhaalte hain.

### Optimal

Chalo Example 1 ke running totals likhte hain, "din 1 se pehle" ke liye `pre[0] = 0` ke saath:

```
index:   0   1   2   3   4   5   6   7   8
pre:     0   5   3   5   2   5   1   5   6
```

Barabar values dhoondho. Total 5 index 1, 3, 5 aur 7 par aata hai. Inme se har jodi ek zero stretch deti hai: index 1 aur 3 din 2 se 3 dete hain, index 1 aur 7 din 2 se 7. Sabse door wali jodi 1 aur 7 hai, aur stretch din `1 + 1 = 2` se 7 tak hai, length `7 - 1 = 6`.

To task ban jaata hai: **2 barabar running totals dhoondho, jitne door ho sake.**

Ab hum ise ek pass me kar sakte hain. Baayen se daayen chalo, running total rakhte hue. Har total ke liye ek hash map me yaad rakho **wo pehla index jahan wo dikha**. Har naye index par:

- Agar current total map me pehle se index `j` par hai, to `j` ke baad se ab tak ke din 0 jodte hain. Length "ab minus `j`" hai. Use best se compare karo.
- Agar wo map me nahi hai, to use current index ke saath store karo.

Sirf pehla index kyun? Fixed end ke liye stretch tab sabse lamba hai jab uski shuruaat jitni jaldi ho sake, aur sabse jaldi shuruaat us total ke pehli baar dikhne se aati hai. Usi total ka baad wala index sirf chhota stretch dega. To **ek baar total map me aa gaya, to hum use kabhi overwrite nahi karte.**

Code me hum 0-based din lete hain. Din `i` (0-based) ke baad running total `pre` hai. "Din 0 se pehle" index -1 hai, aur wahan total 0 hai. To map **`{0: -1}`** se shuru hota hai. Phir agar `pre` pehli baar index `j` par dikha tha, to din `j + 1` se `i` ka jod 0 hai, aur unki ginti `i - j` hai.

Chalo map ke saath Example 1 chalaate hain, 0-based:

- Shuru: `first = {0: -1}`, `best = 0`.
- `i = 0`, badlaav 5: `pre = 5`. Naya. `first[5] = 0` store karo.
- `i = 1`, badlaav -2: `pre = 3`. Naya. `first[3] = 1` store karo.
- `i = 2`, badlaav 2: `pre = 5`. 0 par dikha tha, to length `2 - 0 = 2`. Best 2 ban jaata hai.
- `i = 3`, badlaav -3: `pre = 2`. Naya. `first[2] = 3` store karo.
- `i = 4`, badlaav 3: `pre = 5`. 0 par dikha tha, to length `4 - 0 = 4`. Best 4 ban jaata hai.
- `i = 5`, badlaav -4: `pre = 1`. Naya. `first[1] = 5` store karo.
- `i = 6`, badlaav 4: `pre = 5`. 0 par dikha tha, to length `6 - 0 = 6`. Best 6 ban jaata hai.
- `i = 7`, badlaav 1: `pre = 6`. Naya.

Hum 6 print karte hain. Ye haath ki ginti se milta hai, jo formula ka accha self-check hai.

Ab Example 3, `2 -3 0 4 -3`, ye dekhne ke liye ki shuruaati entry kyun zaroori hai:

- `i = 0`: `pre = 2`, naya. `i = 1`: `pre = -1`, naya. `i = 2`: `pre = -1`, 1 par dikha tha, length 1 (badlaav 0 wala akela din).
- `i = 3`: `pre = 3`, naya. `i = 4`: `pre = 0`. Kya 0 map me hai? Haan, index -1 par, kyunki humne use shuru me wahan rakha. Length `4 - (-1) = 5`.

Hum 5 print karte hain. **Entry `{0: -1}` ke bina, `i = 4` par total 0 bilkul naya lagta, aur hum 1 print karte.** Shuruaati entry ka matlab hai "din 1 se pehle ki khaali list", jiska total 0 hai. Din 1 se shuru hone wala har stretch isi se naapa jaata hai.

**Ye sahi kyun hai?** Din `l..r` (0-based) ka har stretch `pre at r` minus `pre at l - 1` jodta hai, jahan "pre at -1" 0 hai. Ye theek tab 0 hai jab ye 2 totals barabar hon. Har end `r` ke liye, wahan khatam hone wala sabse lamba zero stretch us pehle index ke theek baad shuru hota hai jahan `pre at r` dikha tha, aur map theek wahi rakhta hai. Loop har end par ek baar jaata hai aur sabse lamba rakhta hai. To `best` saare zero stretches me sabse lamba hai.

Ab lalchaane wale galat mod.

Pehla hai har din `first[pre] = i` likhna, chahe total naya ho ya nahi. Ye "map ko update rakhna" lagta hai. Example 1 par, `i = 2` par total 5 index 0 par milta hai, length 2, aur phir `first[5]` 2 par khisak jaata hai. `i = 4` par total 5 index 2 se naapa jaata hai, phir length 2, aur `first[5]` 4 par khisakta hai. `i = 6` par wo 4 se naapa jaata hai: phir se length 2. **Par ye galat jawab deta hai!** Ye 6 ki jagah 2 print karta hai. `1 -1 7 1 -1 0` par bhi yahi hota hai: totals 1, 0, 7, 8, 7, 7 hain, aur sahi jawab aakhri 7 ko index 2 se naapta hai (din 4 se 6, length 3), jabki overwrite wala version use index 4 se naapta hai aur 2 print karta hai. Seekh: **sabse lambe** stretch ke liye **pehla** index rakho. (Stretches **ginne** ke liye, jaise is chapter ke agle problem me, tum count rakhte ho, aur **sabse chhote** ke liye aakhri index rakhoge. Map ki value sawaal ke saath badalti hai.)

Doosra galat mod hai khaali map se shuru karna. Ye Example 1 paas kar leta hai par Example 3 par fail hota hai, aur har us test par jahan best stretch din 1 se shuru hota hai.

Teesra galat mod hai `int` running total. 10^9 ke 4 din hi 2^31 - 1 paar kar jaate hain. Java me `int` chupchaap wrap ho jaata hai, to totals modulo 2^32 rakhe jaate hain. Tab ek stretch jiska asli sum 4294967296 hai, jaise `1000000000 1000000000 1000000000 1000000000 294967296`, zero stretch jaisa dikhta hai. Wahan asli jawab 0 hai, kyunki har badlaav positive hai.

> **Note:** Map key exact running total honi chahiye. Agar type bahut chhota hai, to 2 alag totals ek key share kar sakte hain, aur map aise stretches "dhoondh" leta hai jo exist hi nahi karte. C++ me `long long` aur Java me `HashMap<Long, Integer>` use karo.

**C++: running total `long long` me, total se pehle index tak ka hash map.**

```cpp
unordered_map<long long, int> first;
first[0] = -1;
long long pre = 0;
int best = 0;
for (int i = 0; i < n; i++) {
    pre += a[i];
    auto it = first.find(pre);
    if (it != first.end()) {
        int length = i - it->second;
        if (length > best) best = length;
    } else {
        first[pre] = i;
    }
}
cout << best << "\n";
```

Total dhoondhne ke liye hum `first[pre]` ki jagah `find` use karte hain, kyunki missing key par `first[pre]` use chupchaap value 0 ke saath insert kar deta, jo galat index hai.

**Java: wahi `HashMap<Long, Integer>` ke saath.**

```java
HashMap<Long, Integer> first = new HashMap<>();
first.put(0L, -1);
long pre = 0;
int best = 0;
for (int i = 0; i < n; i++) {
    pre += a[i];
    Integer at = first.get(pre);
    if (at != null) {
        int length = i - at;
        if (length > best) best = length;
    } else {
        first.put(pre, i);
    }
}
System.out.println(best);
```

Na dekhe gaye total ke liye `first.get(pre)` `null` lautaata hai, to hum default value ki jagah `null` se compare karte hain. Key `0L` par dhyaan do: `first.put(0, -1)` likhne se `Integer` key 0 store hoti, aur `Long` 0 se lookup use kabhi nahi dhoondh paata.

## Code likho

Ye blank-file problem hai: poora program tum likhte ho, input padhna bhi. Pehle sanity checks:

- Kya tum `n` padhte ho aur phir `n` numbers, 64-bit values ki tarah?
- Kya running total 64-bit hai, aur kya map ki key wahi 64-bit total hai?
- Kya map total 0 ko index -1 par rakh kar shuru hota hai?
- Kya tum total ko store karne ka faisla karne se **pehle** dhoondhte ho, aur sirf naya hone par store karte ho?
- Kya length `i - first[pre]` hai, `i - first[pre] + 1` nahi?
- Kya tum 0 print karte ho jab koi total kabhi repeat nahi hota?

[[code-tabs]]

Python, C++, Java aur JavaScript programs upar jaisa hi hash map use karte hain. JavaScript numbers 2^53 tak exact hain, lagbhag 9 · 10^15, to 2 · 10^14 ke totals `Map` keys ki tarah safe hain. C me built-in hash map nahi hai, to C program yahi kaam doosre tareeke se karta hai: wo har running total ko uske index ke saath store karta hai, shuru wala 0 bhi, in jodiyon ko (total, index) se sort karta hai, aur barabar totals ke har group ke liye aakhri index minus pehla index leta hai. Ye O(n log n) hai, phir bhi tez.

## Jaancho aur seekho

Chalo Example 1 par code chalaate hain aur dekhte hain ki map sirf pehle index kaise yaad rakhta hai.

[[visual:zero-stretch-dry-run]]

Totals 5, 3, 5, 2, 5, 1, 5, 6 hain. Total 5 ek baar store hota hai, index 0 par, aur 5 par har wapsi wahin se naapi jaati hai: lengths 2, 4 aur 6. Baaki totals har baar naye hain, to wo bas store ho jaate hain.

**Time complexity:** average me O(n). Har din ek jod, ek map lookup aur zyada se zyada ek insert karta hai, aur hash map ye average me O(1) me karta hai. `n = 2 · 10^5` ke liye ye kuch laakh map operations hain, jabki brute force ke 2 · 10^10 jod.

**Space complexity:** map ke liye O(n), jo zyada se zyada `n + 1` alag totals rakhta hai.

Dilchasp observations:

- **Zero total matlab barabar running totals.** `pre[r] - pre[l - 1] = 0` aur `pre[r] = pre[l - 1]` ek hi baat hai.
- **Sabse lamba matlab pehla.** Stretch ko lamba banane ke liye use jitna jaldi ho sake shuru karo: har total ka pehla index rakho.
- **Shuruaati entry khaali prefix hai.** `{0: -1}` stretch ko din 1 se shuru hone deta hai.
- **Map ki value sawaal par nirbhar hai.** Sabse lambe ke liye pehla index, "kitne" ke liye count, sabse chhote ke liye aakhri index.
- **Negative numbers window todte hain, prefix sums nahi.** Sliding window ko har value positive chahiye; running total wale idea ko farak nahi padta.

Humne ise kaise test kiya:

- Brute force ne, har stretch aazma kar, har chhota test check kiya.
- Wo tests jahan ek total kai baar repeat hota hai, index overwrite karne wale map ko pakadte hain.
- Wo tests jahan best stretch din 1 se shuru hota hai, missing `{0: -1}` ko pakadte hain.
- 2^32 jodne wale blocks se bane tests `int` running total ko pakadte hain.
- Wo tests jahan har din positive hai, check karte hain ki jawab 0 print ho, aur jahan har din 0 hai, wo jawab `n` check karte hain.
- `n = 2 · 10^5` wale tests brute force se lagbhag 2 · 10^10 jod karwaate hain.

Aam galtiyan:

- `first[pre]` ko baad wale index se overwrite karna.
- Shuruaati entry `{0: -1}` bhoolna.
- Length me 1 jodna: `j + 1` se `i` tak ke stretch me `i - j` din hain.
- C++ me dhoondhne ke liye `first[pre]` use karna, jo missing keys insert kar deta hai.
- Running total ko `int` me rakhna, ya Java me `Long` lookups ke saath `Integer` keys.
- Sliding window aazmana, jise positive values chahiye.

Is chapter ke related problems: `equal-vowel-consonant-stretches` (wahi "barabar totals" idea, par sabse door wali jodi ki jagah har jodi ginna), `longest-target-stretch-signed` (total 0 ki jagah diya hua `k` hona chahiye, to tum `pre - k` dhoondhte ho), aur `longest-even-team-line` (`B`/`G` ki line jo +1 aur -1 me badal jaati hai).

Interview follow-ups:

- **Agar sirf length nahi, stretch kahan hai ye bhi print karna ho?** Jab `best` update karo, `first[pre] + 1` aur `i` bhi save karo. 0-based dino ke saath, 1-based din print karne ke liye dono me 1 jodo.
- **Agar sabse lambe ki jagah zero stretches ki ginti chahiye?** Har total kitni baar dikha ye store karo, `{0: 1}` se shuru karo, aur har index par wo count jodo. Ye agle problem ka idea hai.
- **Agar total 0 ki jagah `k` hona chahiye?** `pre` ki jagah `pre - k` dhoondho. Map aur shuruaati entry wahi rehte hain.
- **Agar values sirf -1, 0 aur 1 hain, aur `n` bahut bada hai?** Running total `-n` aur `n` ke beech rehta hai, to size `2n + 1` ka saada array hash map ki jagah le sakta hai.
- **Agar memory bahut tight hai?** C wala idea, totals ko unke indexes ke saath sort karna, sirf arrays use karta hai aur phir bhi O(n log n) me chalta hai.

**Revision card:** running total `pre`; map total → pehla index, `{0: -1}` se shuru; index `i` par, agar `pre` map me hai to length `i - first[pre]`, warna store karo; kabhi overwrite nahi; 64-bit totals; O(n).

**0 jodne wala stretch bas ek running total hai jo wapas aata hai: yaad rakho har total pehli baar kahan dikha, aur sabse lamba stretch sabse door ki wapsi hai.**
