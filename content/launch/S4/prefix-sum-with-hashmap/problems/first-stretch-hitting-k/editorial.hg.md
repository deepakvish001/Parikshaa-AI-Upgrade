## Samasya

**`n` rozana badlaav `a[1..n]` diye hain (kuch negative) aur ek target `k`. Lagaatar dinon ka wo stretch dhoondho jiska total theek `k` ho aur jo sabse pehle khatam hota ho. Agar us din par kai khatam hote hain, to sabse chhota lo. Uska `l` aur `r` print karo, ya `-1`.**

```
Input:
7 4
2 -2 3 -1 2 3 1

Output:
3 5
```

Din 1 se 4 par khatam hone wale kisi stretch ka total 4 nahi hai. Din 5 par do stretch aise hain: din 1 se 5 (`2 - 2 + 3 - 1 + 2 = 4`) aur din 3 se 5 (`3 - 1 + 2 = 4`). Dono din 5 par khatam hote hain, jo sabse pehla mumkin end hai, aur chhota wala din 3 se 5 hai. To hum `3 5` print karte hain.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki statement kaunsa stretch maangta hai, kyunki do niyam hain aur unka kram maayne rakhta hai.

Ek **stretch** din `l` se `r` tak hai, `l ≤ r` ke saath. Uska total `a[l] + ... + a[r]` hai. Theek `k` total wale saare stretches me se:

- **Rule 1: sabse chhota `r` jeetta hai.** Meena notebook din-ba-din padhti hai aur us pehle din par rukti hai jis par total `k` wala koi stretch khatam hota hai.
- **Rule 2: us din par sabse bada `l` jeetta hai.** Yaani din `r` par khatam hone wala sabse chhota stretch.

Kram maayne rakhta hai. Rule 1 pehle lagta hai, saare stretches par. Baad me khatam hone wala bahut chhota stretch, pehle khatam hone wale lambe stretch ko kabhi nahi harata. Example me, agar akela din 7 bhi 4 ka hota, tab bhi wo din 3 se 5 se haar jaata, kyunki 5, 7 se pehle aata hai.

Ab wo details jo output tay karti hain:

- **Values negative ho sakti hain.** Kuch dinon Meena paise nikaalti hai. To running total neeche ja sakta hai, aur ek hi total kai alag dinon par dikh sakta hai.
- **`k` 0 ya negative ho sakta hai.** 0 ka stretch wo daur hai jisme daala gaya paisa nikaale gaye paise ke barabar hai. Negative `k` `|k|` rupaye ke net nuksaan ko maangta hai.
- **Stretch kabhi khaali nahi hota.** `k = 0` par ye kehne ka mann karta hai ki "khaali daur ka total 0 hai". Wo nahi ginta: `l ≤ r`, to kam se kam 1 din.
- **Din 1 se gine jaate hain,** aur hum 1-based `l` aur `r` print karte hain.

Hal ka dhaancha, hal jaanne se pehle:

```
read a -> walk r = 1, 2, ... -> is there an l with total(l..r) == k? -> if yes, take the largest such l, print l r, stop -> if never, print -1
```

> **Note:** Jab problem me do tie ke niyam hon, to unhe "pehle X se, phir Y se" ki tarah likho aur dekho ki kaunsa pehle lagta hai. Yahan ye hai "pehle end se, phir length se". Inhe ulta karne se alag, galat jawab milta hai.

### Input ke baare me sawaal

- Kitne din? **1 se 2 · 10^5 tak.**
- Ek badlaav kitna bada? **-10^9 se 10^9 tak.** Negative, zero aur positive sab allowed hain.
- `k` kitna bada? **-10^15 se 10^15 tak.** `int` se kahin aage.
- Ek total kitna bada ho sakta hai? **Size me `2 · 10^5 · 10^9 = 2 · 10^14` tak.** To running total ko 64-bit type chahiye: C++ me `long long`, Java me `long`. 10^9 ke 3 din bhi 3 · 10^9 banate hain, jo `int` me nahi aata.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Nahi.** Agar kisi stretch ka total `k` nahi hai, to hum `-1` print karte hain.
- Kya kai output sahi ho sakte hain? **Nahi.** Do niyam theek ek stretch chunte hain.
- Kya `l` aur `r` barabar ho sakte hain? **Haan,** `k` ka akela din bhi stretch hai.

Chhote sawaal, par har ek code badalta hai: 64-bit totals, `-1` wali branch, aur `k = 0` par dhyaan se nazar.

Ab hum task jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 7, k = 4`, badlaav `2 -2 3 -1 2 3 1` → `3 5`.

**Kyun ye example?** Isme negative values hain, aur din 5 par do alag stretch `k` tak pahunchte hain. Yahi wo haalat hai jahan Rule 2 faisla karta hai, to ye jaanchta hai ki hum chhota wala chunte hain ya nahi.

**Example 2:** `n = 4, k = 10`, badlaav `1 2 3 -5` → `-1`.

**Kyun ye example?** Koi stretch 10 tak nahi pahunchta. Sabse bada total `1 + 2 + 3 = 6` hai. Ye `-1` wali branch jaanchta hai.

**Example 3:** `n = 5, k = 0`, badlaav `5 -3 -2 0 4` → `1 3`.

**Kyun ye example?** `k = 0`, aur jawab din 1 se shuru hota hai. Dono us tez idea ke jaal hain jo hum abhi banane wale hain, jaisa hum dekhenge.

Chalo Example 1 par index 0 se shuru karte hain aur har stretch haath se jaanchte hain, end-ba-end:

- `r = 1`: din 1..1 = 2. 4 nahi.
- `r = 2`: din 2..2 = -2, din 1..2 = 0. 4 nahi.
- `r = 3`: din 3..3 = 3, din 2..3 = 1, din 1..3 = 3. 4 nahi.
- `r = 4`: din 4..4 = -1, din 3..4 = 2, din 2..4 = 0, din 1..4 = 2. 4 nahi.
- `r = 5`: din 5..5 = 2, din 4..5 = 1, din 3..5 = 4. Mil gaya!

Humne `l` ko `r` se neeche chalaya, to `r = 5` ka pehla hit sabse bada `l` hai, yaani sabse chhota stretch. Hum ruk kar `3 5` print karte hain. Aage chalte to din 1..5 = 4 bhi milta, par uski zaroorat nahi.

Observations:

- **Ends kram se aazmaaye jaate hain,** to hit wala pehla end hi jawab ka `r` hai. Hum wahin ruk sakte hain.
- **Fixed `r` ke liye hume sabse bada `l` chahiye.** `l` ko `r` se neeche chalaane par wo pehle milta hai.
- **Values negative hain, isliye sliding window kaam nahi karta.** Window tab badhti hai jab total `k` se kam ho aur tab sikudti hai jab zyada ho. Negative values ke saath ek din jodne se total chhota ho sakta hai, to "chhota hai, badhao" ab surakshit niyam nahi raha.
- **`l..r` ka total do prefixes ka fark hai:** `pre[r] - pre[l - 1]`, `pre[0] = 0` ke saath.

### Brute force

Haath wala tareeka pehle se ek program hai.

```
for r = 1 to n:
    total = 0
    for l = r down to 1:
        total = total + a[l]
        if total == k: print l, r and stop
print -1
```

Ye sahi hai: ends sabse chhote se aazmaaye jaate hain, aur har end ke liye starts sabse bade se, to pehla hit dono niyam maanta hai.

Ye kitna dheema hai? Jab jawab nahi hota, andar ka loop har `r` ke liye `r` baar chalta hai: `1 + 2 + ... + n = n(n + 1) / 2`. `n = 2 · 10^5` ke liye ye lagbhag **2 · 10^10 jod** hai. C++ ko bhi kai second chahiye. Chhote tests par ye achha checker hai, aur yahi hamara `brute.py` hai.

### Optimal

Chalo prefixes wala observation use karte hain. `pre[i] = a[1] + ... + a[i]` aur `pre[0] = 0` ke saath:

```
total(l..r) = pre[r] - pre[l - 1] = k   <=>   pre[l - 1] = pre[r] - k
```

To fixed end `r` ke liye sawaal "kya koi start `l` hai?" ban jaata hai **"kya value `pre[r] - k` pehle ke kisi prefix `pre[d]` ke roop me dikhi thi, `0 ≤ d ≤ r - 1` ke saath?"** Agar haan, to `l = d + 1`. Ye prefix value se din tak ke hash map me ek lookup hai, O(1) me.

Ab tie ka niyam. Fixed `r` ke liye hume sabse bada `l` chahiye, yaani sabse bada `d`. Agar value `pre[r] - k` kai dinon par dikhi, to hume **aakhri** din chahiye. To map har prefix value ke liye **wo aakhri din rakhta hai jab wo dikhi**. Jab bhi koi value dobara dikhe, hum uska din overwrite karte hain. Ye is chapter ke "sabse lamba stretch" wale problems ka ulta hai, jahan hum pehla din rakhte hain aur kabhi overwrite nahi karte.

Teen details ise theek banati hain:

1. **Shuruaati entry `{0: 0}`.** `pre[0] = 0` "din 0" ka hai, kisi badlaav se pehle. Din 1 se shuru hone wale stretch ka `l - 1 = 0` hai, aur wo tabhi milta hai jab map me pehle se din 0 par 0 ho.
2. **Store karne se pehle dhoondho.** `r` ke liye hume din `0..r - 1` me dhoondhna hai. Agar hum pehle `pre[r]` store kar dein, to `k = 0` par lookup `pre[r] - 0 = pre[r]` khud din `r` ko dhoondh lega, aur hum `l = r + 1` print karenge, ek khaali stretch.
3. **Pehle hit par ruko.** Ends kram se dekhe jaate hain, to hit wala pehla `r` Rule 1 maanta hai. Hum print karke ruk jaate hain.

Chalo Example 1 ko `k = 4` ke saath chalate hain. Map `{0: 0}` se shuru hota hai.

- `r = 1`: `pre = 2`, chahiye `2 - 4 = -2`. Map me nahi. `2 → 1` store karo.
- `r = 2`: `pre = 0`, chahiye `-4`. Nahi hai. `0 → 2` store karo. **0 ka din 0 se badal kar 2 ho jaata hai.**
- `r = 3`: `pre = 3`, chahiye `-1`. Nahi hai. `3 → 3` store karo.
- `r = 4`: `pre = 2`, chahiye `-2`. Nahi hai. `2 → 4` store karo, din 1 ko overwrite karke.
- `r = 5`: `pre = 4`, chahiye `0`. Map kehta hai `0 → 2`. To `l = 3`, aur hum `3 5` print karte hain.

`r = 2` wala kadam dekho. Prefix 0 pehli baar din 0 par dikha aur dobara din 2 par. Kyunki hum aakhri din rakhte hain, din 5 ka lookup 2 lautata hai, jo din 3..5 deta hai. Agar hum pehla din rakhte, to lookup 0 lautata, jo din 1..5 deta: total sahi, par lamba stretch.

Example 3 baaki do details dikhata hai. Badlaav `5 -3 -2 0 4` hain aur `k = 0`. Prefixes `5, 2, 0, 0, 4` hain. `r = 1` par hume `5 - 0 = 5` chahiye. Map me sirf `{0: 0}` hai, to hit nahi, aur phir hum `5 → 1` store karte hain. `r = 2` par hume 2 chahiye: nahi. `r = 3` par prefix 0 hai aur hume 0 chahiye: map me `0 → 0` hai, to `l = 1` aur hum `1 3` print karte hain. Shuruaati entry ke bina ye chhoot jaata, aur agla hit `r = 4` par hota, chahiye 0 aur `0 → 3`, jo galat `4 4` deta. Aur "lookup se pehle store" ke saath, `r = 1` par hi map me `5 → 1` hota aur chahiye 5 use dhoondh leta, `2 1` print karke, jo stretch hi nahi hai.

**Ye sahi kyun hai?** Jis pal hum end `r` ke liye dhoondhte hain, map me theek din `0..r - 1` ke prefixes hain, har ek apne aakhri din ke saath. Total `k` wala stretch `l..r` theek tab hai jab `pre[r] - k` unme ho, aur sabse bada sahi `l - 1` us value ka aakhri din hai. Hum `r = 1, 2, ...` kram se aazmaate hain aur pehle hit par rukte hain, to `r` wo sabse chhota end hai jiska koi stretch hai, aur `l` uske liye sabse bada start. Agar kabhi hit nahi hota, to kisi stretch ka total `k` nahi, aur hum `-1` print karte hain.

Ab lalchaane wale galat raaste.

Pehla hai "sabse lamba stretch" wale problem se map copy karna, jahan har prefix apna **pehla** din rakhta hai: `if pre not in map: map[pre] = r`. Example 1 par ye din 1..5 deta hai. **Lekin ye galat jawab hai!** Total sahi hai, par stretch sabse chhota nahi. Seekh: "pehli ya aakhri occurrence" trick ki koi chhoti detail nahi hai, yahi tareeka hai jisse map tie ka niyam likhta hai. Sabse lamba sabse pehla `l - 1` chahta hai, to pehla rakho. Sabse chhota sabse baad wala chahta hai, to aakhri rakho.

Doosra hai `{0: 0}` bhool jaana. Example 1 par sab theek dikhta hai, kyunki uska jawab din 1 se shuru nahi hota. Ye tab tootta hai jab jawab poora prefix ho, jaise Example 3 me.

Teesra hai map ki do lines ka kram. "Store, phir lookup" Example 1 aur Example 2 paas kar leta hai. Ye sirf `k = 0` par fail hota hai, isiliye `k = 0` wala example hamari list me hai.

> **Note:** Har "prefix + map" loop ke liye zor se bolo ki lookup ke pal map me kaunse din hain. Yahan wo din `0..r - 1` hone chahiye: din 0 shuruaati entry se, aur din `r` nahi. Teen classic bugs me se do isi ek sawaal ke galat jawab hain.

**C++: 64-bit prefix, value se aakhri din tak `unordered_map`.**

```cpp
unordered_map<long long, int> last;
last[0] = 0;
long long pre = 0;
for (int r = 1; r <= n; r++) {
    pre += a[r];
    auto it = last.find(pre - k);
    if (it != last.end()) {
        cout << it->second + 1 << " " << r << "\n";
        return 0;
    }
    last[pre] = r;
}
cout << -1 << "\n";
```

`last[pre] = r` purane din ko overwrite karta hai, jo theek "aakhri rakho" wala niyam hai. `find` kuch insert nahi karta, to miss par map waisa hi rehta hai.

**Java: wahi `HashMap<Long, Integer>` ke saath.**

```java
HashMap<Long, Integer> last = new HashMap<>();
last.put(0L, 0);
long pre = 0;
for (int r = 1; r <= n; r++) {
    pre += a[r];
    Integer d = last.get(pre - k);
    if (d != null) {
        System.out.println((d + 1) + " " + r);
        return;
    }
    last.put(pre, r);
}
System.out.println(-1);
```

Key ka type `Long` hai, aur `pre` aur `k` `long` hain. Shuruaati entry `0L` likho, `0` nahi: `last.put(0, 0)` key ko `Integer` me box karega, aur `Long` wala lookup kabhi `Integer` key se match nahi karta. Miss par `get` `null` lautata hai, to `null` se compare karo, 0 se nahi, kyunki din 0 ek asli jawab hai.

## Code likho

Agar upar wala walk saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya `pre` 64-bit hai, aur kya `k` 64-bit me padha gaya?
- Kya map din 0 par value 0 wali entry se shuru hota hai?
- Kya `pre - k` ka lookup din `r` ke `pre` ko store karne se pehle hota hai?
- Kya map dobara dikhne wali value ka din overwrite karta hai (aakhri occurrence)?
- Kya hum pehle hit par rukte hain, aur `-1` sirf loop ke baad print karte hain?
- Kya print hua `l` store hue din plus 1 hai?

[[code-tabs]]

Saare 5 programs running prefix ke saath dinon par ek baar chalte hain, `pre - k` dhoondhte hain, aur pehle hit par ruk jaate hain. C++ `unordered_map` use karta hai aur Java `HashMap<Long, Integer>`. C version ki apni chhoti hash table hai, open addressing ke saath. JavaScript me har prefix size me zyada se zyada 2 · 10^14 hai, aur `pre - k` 2^53 se neeche rehta hai, to number keys wala saada `Map` exact hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur map ko badalte dekhte hain.

[[visual:gullak-dry-run]]

Din 1 se 4 me se har ek ko aisi value chahiye jo kabhi prefix nahi thi: -2, -4, -1, -2. Is beech map 2 seekhta hai, phir din 2 par dobara 0, phir 3, phir din 4 par dobara 2. Din 5 par chahiye 0 hai, jo aakhri baar din 2 par dikha, to jawab din 3 se 5 hai.

**Time complexity:** O(n). Har din ek jod, ek lookup aur zyada se zyada ek store karta hai, har ek average me O(1). `n = 2 · 10^5` ke liye ye lagbhag 6 · 10^5 map steps hain, brute force ke 2 · 10^10 ke muqable.

**Space complexity:** map ke liye O(n): zyada se zyada `n + 1` alag prefix values.

Dilchasp observations:

- **Stretch par sum ki shart do prefixes ki barabari hai.** `total(l..r) = k` ban jaata hai `pre[l - 1] = pre[r] - k`, ek lookup.
- **Pehli ya aakhri occurrence hi tie ka niyam hai.** Sabse lambe stretch ke liye pehla rakho, sabse chhote ke liye aakhri.
- **Jaldi rukna allowed hai** kyunki ends usi kram me dekhe jaate hain jo tie ka niyam chahta hai.
- **Negative values hi wajah hain ki hume map chahiye.** Sirf positive values ke saath sliding window bhi chalta, kyunki har prefix ek hi baar dikhta.

Humne kaise test kiya:

- Brute force ne, har end ke liye har start chalaakar, har chhota test jaancha.
- Bahut zeros wale arrays ek prefix value ko der tak dohraate hain, to pehla din rakhne se lamba stretch milta hai. Ye first-occurrence map ko pakadte hain.
- Jin tests ka jawab din 1 se shuru hota hai, wo shuruaati entry ke bina wale map ko pakadte hain.
- `k = 0` wale tests "lookup se pehle store" ko pakadte hain.
- 10^9 ke paas ki values aur 2^31 se upar `k` 32-bit prefix ko pakadte hain.
- Even values aur odd `k`, ya `k = 10^15`, wale tests ka jawab nahi hota aur ye `-1` jaanchte hain.

Aam galtiyan:

- Har prefix ki pehli occurrence rakhna.
- Shuruaati entry `{0: 0}` bhool jaana.
- Lookup se pehle `pre[r]` store karna.
- `pre` ko `int` me rakhna, ya Java map me shuruaati entry ko `Integer` key ke roop me daalna.
- "Kya ye maujood hai" jaanchne ki jagah map ke din ko 0 se compare karna.
- 0-based `l` print karna.

Is chapter ke related problems: `longest-zero-total-stretch` (wahi lookup, pehli occurrence, 0 ke sabse lambe stretch ke liye), `longest-target-stretch-signed` (`k` ka sabse lamba stretch), aur `stretches-divisible-by-k` (ek dhoondhne ki jagah stretches gino).

Interview follow-ups:

- **Agar wo stretch chahiye jo sabse pehle shuru hota hai?** Notebook ulta padho suffix sums ke saath, aur "end" aur "start" badal kar wahi idea lagta hai.
- **Agar kahin bhi sabse chhota stretch chahiye, sirf sabse pehle end par nahi?** Pehle hit par mat ruko. Har `r` ke liye `r - last[pre - k]` nikaalo aur sabse chhota rakho. Phir bhi O(n).
- **Agar total `k` wale saare stretches chahiye?** Har prefix value ke liye dinon ki list rakho. Jawabon ki ginti lagbhag `n^2 / 4` ho sakti hai, to output khud bahut bada ho sakta hai.
- **Agar saari values positive hon?** Tab har prefix value ek baar dikhti hai, aur two pointers O(1) extra memory me jawab dhoondh lete hain.
- **Agar har sawaal par `k` badle?** Har sawaal ek nayi O(n) pass leta hai; alag targets ke beech map baantne ka koi saada tareeka nahi hai.

**Revision card:** `last = {0: 0}`; `r = 1..n` ke liye: `pre += a[r]`; agar `pre - k` `last` me hai → `last[pre - k] + 1, r` print karo aur ruko; warna `last[pre] = r`; loop ke baad `-1` print karo. O(n), 64-bit.

**Stretch ka total do prefixes ka fark hai, isliye stretch dhoondhna ek prefix dhoondhna hai: aur map pehla din rakhta hai ya aakhri, isi se wo tie ka niyam maanta hai.**
