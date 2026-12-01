## Samasya

**`0` (kaccha) aur `1` (pakka) aamon ki belt `s` di hai. 1 divider aise lagao ki dono hisse non-empty hon aur (left ke kacche aam) + (right ke pakke aam) sabse zyada ho. Wo score aur use paane wali sabse chhoti divider position `p` print karo.**

```
Input:
8
10010110

Output:
5 3
```

`p = 3` par achaar crate ko `100` milta hai, jisme 2 kacche aam hain, aur market crate ko `10110`, jisme 3 pakke hain. Score 2 + 3 = 5 hai. `p = 5` bhi 5 deta hai, par statement sabse chhota `p` maangta hai, to jawab `5 3` hai.

## Samasya samjho

Turant code par mat koodo. Pehle ek system: usse galti ke chhupne ki jagah kam hoti hai.

Divider ek number `p` hai: **pehle `p` aam left jaate hain** (achaar crate), **baaki `n - p` right** (market crate). Ek divider ke score ke 2 hisse hain:

- **Left me achhe:** pehle `p` characters me `0`s ki ginti.
- **Right me achhe:** aakhri `n - p` characters me `1`s ki ginti.

Left me pakka aam aur right me kaccha aam bas gine nahi jaate. Wo minus points nahi hain.

Ab wo 3 niyam jo kinaare tay karte hain:

- **Dono crates non-empty hain.** To `p` 1 se `n - 1` tak chalta hai. Divider pehle aam se pehle ya aakhri ke baad nahi baith sakta. Ye bhoolna aasan hai, aur `1111` jaisi belts par ye jawab badal deta hai.
- **Hume sabse bada score chahiye.**
- **Tie par sabse chhota `p`.** To hum left se pehla divider print karte hain jo best score paata hai.

Hal pata nahi, par dhaancha pata hai:

```
read s -> for each divider p = 1 .. n - 1: score(p) -> keep the first p with the highest score -> print best and p
```

> **Note:** Interview me code se pehle niyam dohrao: "Dono hisse non-empty hone chahiye, to p 1 se n - 1 tak jaata hai, aur tie par main sabse chhota p lautaunga." 2 chhote vaakya, aur 2 sabse aam galat jawab gayab.

### Input ke sawaal

- Belt kitni lambi? **2 se 5 · 10^5 aam tak.** 2 par theek 1 divider hai.
- Kaunse characters? **Sirf `0` aur `1`,** beech me koi space nahi.
- Kya belt saari `0` ya saari `1` ho sakti hai? **Haan.** Yahi wo belts hain jahan khaali crate lalchaata hai.

### Output ke sawaal

- Kya print hota hai? **1 line par 2 integers:** best score, phir `p`.
- Score kitna bada ho sakta hai? **0 se `n` tak.** Ye `n` hota hai jab saare kacche aam saare pakkon se pehle aate hain, jaise `0011` me, aur ye 0 ho sakta hai, jaise `10` ke liye. `int` ise aaraam se rakhta hai.
- Kya jawab unclear ho sakta hai? **Nahi.** Tie ka niyam 1 `p` chunta hai.

Kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch belts ka score haath se nikaalte hain.

**Example 1:** `s = 10010110` → `5 3`.

**Kyun ye example?** Ye mili-juli belt hai jisme koi saaf pattern nahi, ye pakke aam se shuru hoti hai, aur iska best score 2 dividers par aata hai, `p = 3` aur `p = 5`. Jo hal aakhri tie rakhe wo `5 5` print karta hai.

**Example 2:** `s = 1111` → `3 1`.

**Kyun ye example?** Har aam pakka hai. Agar achaar crate khaali ho sakta, to saare 4 pakke aam market jaate aur score 4 hota. Wo khaali nahi ho sakta, to pehla aam achaar me ek "bekaar" aam ki tarah jaata hai, aur best 3 hai `p = 1` par.

**Example 3:** `s = 0011` → `4 2`.

**Kyun ye example?** Perfect belt: pehle kacche, phir pakke. Unke beech ka divider har aam ko achha banata hai, to score `n` hai.

Sochne ke liye hum Example 1 chunte hain. Ye itni lambi hai ki isme tie hai aur itni chhoti ki dimaag me rahe, aur iska pehla aam pakka hai, to ye ye bhi dikhati hai ki left side ek "bekaar" aam se shuru ho sakti hai.

### Brute force

Seedha tareeka har divider aazmata hai aur dono crates shuru se ginta hai. Chalo Example 1, `s = 1 0 0 1 0 1 1 0`, ke pehle divider se shuru karte hain:

- `p = 1`: left `1` me 0 kacche; right `0010110` me 3 pakke; score 0 + 3 = 3.
- `p = 2`: left `10` me 1 kaccha; right `010110` me 3 pakke; score 4.
- `p = 3`: left `100` me 2 kacche; right `10110` me 3 pakke; score 5.
- `p = 4`: left `1001` me 2 kacche; right `0110` me 2 pakke; score 4.
- `p = 5`: left `10010` me 3 kacche; right `110` me 2 pakke; score 5, tie, to hum `p = 3` rakhte hain.
- `p = 6`: left `100101` me 3 kacche; right `10` me 1 pakka; score 4.
- `p = 7`: left `1001011` me 3 kacche; right `0` me 0 pakke; score 3.

Best 5 hai, pehli baar `p = 3` par. Pseudocode me:

```
best = -1
for p = 1 to n - 1:
    score = (count of '0' in s[1..p]) + (count of '1' in s[p+1..n])
    if score > best: best = score, bestCut = p
print best, bestCut
```

`best` ko -1 se shuru karna pakka karta hai ki pehla divider hamesha best ban jaaye, tab bhi jab uska score 0 ho, jaise `10` ke liye.

Kya ye kaafi tez hai? `n - 1` dividers me se har ek ke liye hum saare `n` aam padhte hain, to lagbhag `n^2` steps. `n = 5 · 10^5` ke liye ye 2.5 · 10^11 hai. Computer ek second me lagbhag 10^9 simple steps karta hai, to isme minute lagte hain, aur limit 1 second hai. Brute force chhoti belts ke liye hamara checker hai, bas.

### Optimal

Haath wala run phir dekho. `p = 3` se `p = 4` par left crate `100` se `1001` bana, aur right crate `10110` se `0110`. **Sirf 1 aam khiska:** aam 4, ek pakka, right crate se left me gaya. Baaki sab wahin raha, phir bhi brute force ne sab dobara gina.

To chalo 2 counts rakhte hain aur divider khisakne par unhe update karte hain.

- Kisi divider se pehle, socho har aam right me hai. `zerosLeft = 0`, aur `onesRight` = poori belt me `1`s ki ginti.
- Divider ko `p - 1` se `p` par khisakna aam `p` ko right se left le jaata hai:
  - agar aam `p` `0` hai, to left crate ko ek achha aam milta hai: `zerosLeft += 1`;
  - agar aam `p` `1` hai, to right crate ek achha aam khota hai: `onesRight -= 1`.
- Khisakne ke baad, `score(p) = zerosLeft + onesRight`.

Ye 2 numbers theek lesson wale counts hain. `p` kadam ke baad `zerosLeft` zeros ka **prefix count** hai, `zero[p]`. `onesRight` ones ka **suffix count** hai: kul ones minus pehle `p` ke ones.

Chalo ise Example 1 par index 0 se chalate hain. Belt me chaar `1` hain, to hum `zerosLeft = 0`, `onesRight = 4` se shuru karte hain:

- `p = 1`, aam `1`: `onesRight = 3`; score 0 + 3 = 3. Best 3, 1 par.
- `p = 2`, aam `0`: `zerosLeft = 1`; score 1 + 3 = 4. Best 4, 2 par.
- `p = 3`, aam `0`: `zerosLeft = 2`; score 2 + 3 = 5. Best 5, 3 par.
- `p = 4`, aam `1`: `onesRight = 2`; score 2 + 2 = 4.
- `p = 5`, aam `0`: `zerosLeft = 3`; score 3 + 2 = 5. 5 se zyada nahi, to best 3 par hi rehta hai.
- `p = 6`, aam `1`: `onesRight = 1`; score 4.
- `p = 7`, aam `1`: `onesRight = 0`; score 3.

Brute force wale wahi scores, 3 4 5 4 5 4 3, aur wahi jawab `5 3`, har divider par poori ginti ki jagah 1 update.

**Ek formula, ye dekhne ke liye ki ye kyun chalta hai.** Prefix count `zero[p]` (pehle `p` me zeros) ke saath, pehle `p` me ones `p - zero[p]` hain. Agar belt me kul `T` ones hain, to

```
score(p) = zero[p] + (T - (p - zero[p])) = T + 2 * zero[p] - p
```

Example 1 ke liye `T = 4` aur `zero[0..8] = 0 0 1 2 2 3 3 3 4`. `p = 3` par: 4 + 2 · 2 - 3 = 5. `p = 7` par: 4 + 2 · 3 - 7 = 3. Formula ek pyaari baat kehta hai: `T` fixed hai, to hume wo `p` chahiye jahan `2 · zero[p] - p` = (prefix me zeros) - (prefix me ones) sabse bada ho. Har kacche aam par `+1` aur har pakke par `-1` gino, aur **best divider wahan hai jahan ye running balance peak par hai.** Ye lesson ka balance wala idea hai, aur isiliye ye problem is chapter me hai.

**Ye sahi kyun hai?** Loop se pehle `zerosLeft = zero[0] = 0` aur `onesRight = T`, "sab kuch right me" ke counts. Har kadam theek aam `p` ko divider ke paar le jaata hai aur uski apni side par uske apne rang ka count badalta hai, to kadam `p` ke baad 2 variables theek divider `p` ke 2 counts hain. Hum har allowed divider, `p = 1 .. n - 1`, dekhte hain, aur best sirf strictly bade score par badalte hain, to sabse bade score wala pehla `p` hi bachta hai.

Ab lalchaane wale galat raaste.

**Galat raasta 1: crate ko khaali hone dena.** Loop ko `p = 0` se `p = n` tak chalana natural lagta hai, "sab aazmane ke liye". **Lekin ye galat jawab hai!** `1111` par `p = 0` saare 4 pakke aam market bhejta hai aur 4 score deta hai. Statement kehta hai dono crates ko kam se kam 1 aam milta hai, aur sahi jawab `3 1` hai. `00000` par khaali right crate, `p = 5`, sahi `4 4` ki jagah 5 dega. `p` ki range statement se padho, aadat se nahi.

**Galat raasta 2: `>` ki jagah `≥`.** `if (score >= best)` likhna bekhatar lagta hai. Example 1 par ye `p = 5` ko `p = 3` ki jagah le leta hai, aur `5 5` print karta hai. `>` ke saath baad wala tie kabhi pehle wale ko nahi hatata, to sabse chhota `p` bachta hai. Agar statement sabse bada `p` maangta, to `≥` sahi hota. **Comparison ka sign hi tie ka niyam hai.**

**Galat raasta 3: crates ulta karna.** Jaldi me left me `1`s aur right me `0`s ginna aasan hai. Example 1 par ye sanyog se 5 hi print karta hai, par `p = 1` par, jo galat hai. `0011` par ye `4 2` ki jagah `1 1` print karta hai. Loop likhne se pehle likh lo ki kaunsa character kis side par achha hai.

**Galat raasta 4: index ka khisakna.** 0-based string me, divider `p` par jaate waqt jo aam paar jaata hai wo `s[p - 1]` hai, `s[p]` nahi. `s[p]` galat aam khiskaata hai, aur scores yahan-wahan 1 se bhatak jaate hain. `p = 1` par jaancho: pehla aam, `s[0]`, khisakna chahiye.

> **Note:** 2 running counts wala loop ek prefix array hai jise tum sirf ek baar, order me, padhte ho. `zero[0..n]` store karne ki zaroorat nahi, kyunki loop `zero[p]` sirf kadam `p` par maangta hai. Agar tumhe `zero[p]` kisi bhi order me, kai sawaalon ke liye, chahiye hota, to tum poora array rakhte.

Jo mila uska recap:

1. `onesRight` = saare ones, `zerosLeft = 0`, `best = -1`.
2. `p = 1 .. n - 1` ke liye: 1 count update karke aam `p` ko left le jao, phir `score = zerosLeft + onesRight`.
3. Best sirf tab badlo jab `score > best`.

Chalo ise C++ me likhte hain:

```cpp
int onesRight = 0;
for (char c : s) onesRight += (c == '1');
int zerosLeft = 0, best = -1, bestCut = 0;
for (int p = 1; p < n; p++) {
    if (s[p - 1] == '0') zerosLeft++;
    else onesRight--;
    int score = zerosLeft + onesRight;
    if (score > best) { best = score; bestCut = p; }
}
cout << best << ' ' << bestCut << '\n';
```

Aur wahi Java me:

```java
int onesRight = 0;
for (int i = 0; i < n; i++) if (s.charAt(i) == '1') onesRight++;
int zerosLeft = 0, best = -1, bestCut = 0;
for (int p = 1; p < n; p++) {
    if (s.charAt(p - 1) == '0') zerosLeft++;
    else onesRight--;
    int score = zerosLeft + onesRight;
    if (score > best) { best = score; bestCut = p; }
}
System.out.println(best + " " + bestCut);
```

Loop ki condition `p < n` hi non-empty ka niyam hai: aakhri aazmaaya divider `p = n - 1` hai, right me theek 1 aam ke saath.

## Code likho

Agar haath wala run saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `onesRight` saare `1`s ki ginti se shuru hota hai, aur `zerosLeft` 0 se?
- Kya `p` 1 se `n - 1` tak chalta hai, kabhi 0 nahi aur kabhi `n` nahi?
- Kya kadam `p` 0-based string ka character `s[p - 1]` khiskaata hai?
- Kya `0` `zerosLeft` badhata hai, aur `1` `onesRight` ghataata hai?
- Kya best sirf `score > best` par badalta hai, `best` -1 se shuru hokar?
- Kya string 1 token ki tarah padhi jaati hai, character-character nahi?

[[code-tabs]]

5 programs wahi 2 passes chalte hain: ones gino, phir divider ko left se right khisko, har kadam par 1 update. Counts 5 · 10^5 se neeche rehte hain, to har jagah `int` kaafi hai. C++ poori belt `cin >> s` se padhta hai, Java use `In` reader se 1 token ki tarah padhta hai, aur C use `scanf("%s")` se 5 · 10^5 + 5 characters ke buffer me padhta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain. Hum divider ko khisakte aur 2 counts ko badalte dekhte hain, aur dekhte hain ki best sirf tab update hota hai jab score sach me badhe.

[[visual:divider-dry-run]]

Scores 3, 4, 5, 4, 5, 4, 3 hain. Best pehle 3, phir 4, phir `p = 3` par 5 banta hai, aur `p = 5` wala doosra 5 use nahi hatata. Output `5 3` hai.

**Time complexity:** ones ginne ka 1 pass aur dividers par 1 pass, har kadam O(1), to O(n). `n = 5 · 10^5` ke liye ye lagbhag 10^6 steps hain, brute force ke 2.5 · 10^11 ke muqable.

**Space complexity:** khud string ke liye O(n). Uske alawa sirf 5 integers.

Dilchasp observations:

- **Divider khisakna 1 element khiskaata hai.** Jab bhi split point 1 se khiske, poochho kya badla. Aksar 1 element, to score O(1) me badalta hai.
- **Left counts prefix counts hain, right counts suffix counts.** Suffix count total minus prefix count hai, to 1 prefix idea dono deta hai.
- **Score ek running balance hai.** `score(p) = T + 2 * zero[p] - p`, to best divider +1/-1 walk ka peak hai.
- **Comparison ka sign tie ka niyam rakhta hai.** `>` pehla best rakhta hai, `≥` aakhri.
- **Allowed range problem ka hissa hai.** `p = 1 .. n - 1` statement ka niyam hai, aur `1111` aur `00000` jaisi belts use test karti hain.

Humne kaise test kiya:

- Brute force ne, har split shuru se ginkar, har chhoti belt check ki.
- Sirf pakke ya sirf kacche aamon ki belts khaali crate pakadti hain.
- `010101` aur `101010` jaisi alternating belts me kai tied dividers hain aur wo `≥` pakadti hain.
- Sorted belts (`0001111`), ulti belts (`1110000`) aur lambe blocks wali belts score `n` aur sabse bura order check karti hain.
- 5 · 10^5 aamon ki belts har split dobara ginne wala brute force pakadti hain.
- `10` best score 0 check karta hai, aur `000111` best score `n`.

Aam galtiyan:

- `p = 0` ya `p = n` aazmana, to crate khaali hota hai.
- `≥` lagaana, to aakhri tied divider jeetta hai.
- Left me `1`s aur right me `0`s ginna.
- 0-based string me `s[p - 1]` ki jagah `s[p]` khiskaana.
- `best` ko 0 aur `bestCut` ko 0 se shuru karna, to `10` jaisi belt `0 0` print karti hai, jo divider hi nahi.
- Har divider ke liye dono crates dobara ginna.

Is chapter ke related problems: `equal-weight-split-point` (ek aur best split, prefix sum se), `even-readings-in-range` (range sawaalon ke jawab dete prefix counts) aur `min-flips-sorted-signal` (wahi split idea, par un aamon ki ginti jinhe palatna padega).

Interview follow-ups:

- **Agar crate khaali ho sakta?** `p` ko 0 se `n` tak chalao. Wahi loop chalta hai; bas `p = 0` se score `T` ke saath shuru karo.
- **Agar har best divider chahiye, sirf sabse chhota nahi?** Loop rakho, aur doosre pass me har wo `p` ikattha karo jiska score aakhri best ke barabar ho.
- **Agar har aam ka weight ho, aur score ginti ki jagah weights jode?** `+1` aur `-1` ki jagah aam ka weight lagao. Running sums weights ke prefix sums hain, aur kuch nahi badalta.
- **Agar 2 dividers aur 3 crates hon (achaar, juice, market)?** Har split ko prefix counts se score karo, aur beech wale crate ke liye ab tak ke best pehle divider ka prefix maximum use karo. Ye tab bhi O(n) hai.
- **Agar worker `k` aam palat bhi sake?** Galat side ka har palta aam score me 1 jodta hai, to jawab `min(n, best + k)` hai, jab tak utne mismatched aam hon.

**Revision card:** `onesRight` = saare ones, `zerosLeft = 0`; `p = 1 .. n - 1` ke liye: `s[p - 1]` `0` hai ? `zerosLeft++` : `onesRight--`; `score = zerosLeft + onesRight`; update sirf `>` par; O(n). Jaal: khaali crate, `≥`, crates ulta, dobara ginna.

**Jab split point 1 se khiskta hai, sirf 1 element side badalta hai: left aur right counts ko prefix aur suffix counts ki tarah rakho, aur unhe O(1) me update karo.**
