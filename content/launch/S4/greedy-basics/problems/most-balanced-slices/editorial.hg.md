## Samasya

**`n` letters ka ek tape, har letter `L` ya `R`, jisme utne hi `L` hain jitne `R`. Use sabse zyada tukdon (lagaatar blocks, jo poora tape dhakein) me kaato taaki har tukde me utne hi `L` hon jitne `R`. Tukdon ki ginti aur unki lengths order me print karo.**

```
Input:
8
LRRLLLRR

Output:
3
2 2 4
```

Tape `LR | RL | LLRR` me bant ta hai. Tukdon me 1 L aur 1 R, 1 L aur 1 R, aur 2 L aur 2 R hain. 4 tukdon wala koi kaatna nahi hai, to hum 3 aur lengths 2, 2 aur 4 print karte hain.

## Samasya samjho

Code me jaldi mat karo. Pehle saaf karte hain ki cut kya hai aur "balanced" ka matlab kya hai.

Ek **cut** 2 padosi letters ke beech jaata hai. Tape ko `n - 1` gaps me se kuch par kaatne se wo tukdon me bant jaata hai. Letters apna order rakhte hain; hum idhar udhar se letters nahi chun sakte. To tukda hamesha lagaatar letters ka ek block `s[l..r]` hai.

Tukda **balanced** hai jab usme utne hi `L` hon jitne `R`. Matlab uski length even hai, par sirf even length kaafi nahi: `LL` ki length 2 hai aur wo balanced nahi.

Tape khud balanced hai (statement ye wada karta hai), to "1 tukda, poora tape" hamesha ek valid jawab hai. Hume sabse zyada tukde chahiye.

Ab tape ko dekhne ka ek bahut kaam ka tareeka. Use baayen se padho aur ek **running count** rakho: har `L` par 1 jodo, har `R` par 1 ghatao. Ise balance kaho. `LRRLLLRR` ke liye har letter ke baad balance hai:

```
letter:   L  R  R  L  L  L  R  R
balance:  1  0 -1  0  1  2  1  0
```

Ek block `s[l..r]` theek tab balanced hai jab `r` ke baad ka balance `l` se pehle ke balance ke barabar ho. Ye pichhle chapters ka prefix-sum idea hai, values `+1` aur `-1` ke saath.

Hal ka dhaancha, hal jaanne se pehle:

```
read s -> running balance -> choose cuts -> print the number of pieces and their lengths
```

### Input ke baare me sawaal

- Tape kitna lamba? **2 se 2 · 10^5 letters, hamesha even.**
- Kaunse letters? **Sirf `L` aur `R`, har ek theek `n / 2`.**
- Kya tukda `R` se shuru ho sakta hai? **Haan.** `RL` bhi `LR` ki tarah balanced hai.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** Poora tape balanced hai.
- Kya 2 alag kaatne dono me sabse zyada tukde ho sakte hain? **Nahi.** Hum prove karenge ki best kaatna unique hai, to lengths tay hain.
- Kya print hota hai? **2 lines:** ginti `k`, phir baayen se `k` lengths. Lengths ka jod `n` hai.

> **Note:** Letters ko `+1` aur `-1` me badalna aur running total padhna 2 tarah ke symbols wali strings ke liye sabse kaam ki tricks me se ek hai: brackets, votes, upar neeche ke kadam. "Dono barabar" ban jaata hai "total nahi badla".

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `LRRLLLRR` → `3`, lengths `2 2 4`.

**Kyun ye example?** Isme `L` se shuru hone wale tukde hain aur ek `R` se shuru hone wala, aur ek lamba tukda. Balance beech me 0 se neeche jaata hai, jo allowed hai.

**Example 2:** `LLRLRR` → `1`, length `6`.

**Kyun ye example?** Tape 2 hisson jaisa dikhta hai, `LLR` aur `LRR`, har ek "kuch L, phir kuch R". Par `LLR` me 2 L aur 1 R hain. Balance `1 2 1 2 1 0` ant se pehle kabhi 0 par nahi lautta, to poora tape hi akela tukda hai. Ye neeche ek lalchaane wale greedy ka counter-example hai.

**Example 3:** `RLLRRL` → `3`, lengths `2 2 2`.

**Kyun ye example?** 3 me se 2 tukde `R` se shuru hote hain. Jo hal har tukde ko "pehle L, R use band karta hai" sochta hai, wo inhe chhod deta hai.

Chalo Example 1 par letter 1 se shuru karte hain aur jab bhi ho sake kaatte hain:

- Letter 1 `L`: balance 1. Abhi balanced nahi.
- Letter 2 `R`: balance 0. `LR` balanced hai. Kaato. Length 2 ka 1 tukda.
- Letter 3 `R`: balance -1 (tape ki shuruaat se ginte hue).
- Letter 4 `L`: balance 0. `RL` balanced hai. Kaato. 2 tukde.
- Letters 5 se 8 `L L R R`: balance 1, 2, 1, 0. Letter 8 par 0 hai. Kaato. 3 tukde.

Lengths 2, 2 aur 4 hain. Ye greedy tha: **jaise hi current tukda balanced ho, kaato, aur cut kabhi wapas mat lo.**

Observations:

- **Cut sirf wahan ja sakta hai jahan balance (tape ki shuruaat se) 0 ho.** Agar cut ke baayen saare tukde balanced hain, to milkar unme utne hi `L` hain jitne `R`, to cut par balance 0 hai.
- **Balance 0 wali har jagah cut ho sakti hai.** Usse pehle ka hissa balanced hai, aur baad ka hissa bhi balanced hai, kyunki poora tape hai.
- **To sawaal sirf ye hai: kin zeros par kaatein?** Aur zyada cuts matlab zyada tukde.

### Lalchaane wala galat greedy

Lesson ne kaha tha: greedy par bharosa karne se pehle ek chhota counter-example dhoondho. Yahan ek natural pehla idea hai. "Balanced tukda `L` ke ek run ke baad `R` ke ek run jaisa dikhta hai (ya ulta). To har doosre run ke baad kaato." `LRRLLLRR` ke runs `L`, `RR`, `LLL`, `RR` hain. Unhe jodne se `LRR | LLLRR` banta hai.

Ye pehle hi balanced nahi: `LRR` me 1 L aur 2 R hain. Example 2, `LLRLRR`, par runs `LL`, `R`, `L`, `RR` hain, aur ye idea `LLR | LRR` kaatta hai, 2 tukde. **Par koi bhi tukda balanced nahi!** Sahi jawab 1 hai. Seekh: runs batate hain ki tukda kaisa dikhta hai, ye nahi ki usme har tarah ke kitne letters hain. Greedy ko asli shart, balance, check karni chahiye, uski tasveer nahi.

Doosra galat idea niyam nahi, ek darr hai: "shayad bahut jaldi nahi kaatna chahiye; lamba pehla tukda baaki ko behtar chhod sakta hai". Hum dekhenge ki jaldi kaatna kabhi nuksaan nahi karta.

Teesra jaal idea me nahi, code me hai. Agar tum har tukde ko "pehle L, aur ek R use band karta hai" sochte ho, to shayad tum sirf tab kaato jab balance **`R` par** 0 par lautta hai. Example 3 problem dikhata hai: `RL` `L` par 0 par lautta hai, aur wo cut chhoot jaata.

### Brute force

Seedha tareeka kisi greedy par bharosa nahi karta. Maan lo `best[j]` balanced tukdon ki sabse badi ginti hai jinme pehle `j` letters kaate ja sakte hain (ya "namumkin"). Tab `best[0] = 0`, aur har `j` ke liye hum har aakhri tukda `s[i..j-1]` aazmaate hain:

```
best[0] = 0
for j = 1 to n:
    bal = 0
    for i = j - 1 down to 0:
        bal = bal + (s[i] == 'L' ? 1 : -1)
        if bal == 0 and best[i] is possible:
            best[j] = max(best[j], best[i] + 1)
answer = best[n]
```

Har `j` ke liye yaad rakho kis `i` ne best value di, aur lengths paane ke liye `n` se peeche chalo. Yahi hamara `brute.py` hai. Ye saaf sahi hai, kyunki ye har possible aakhri tukda aazmaata hai, aur baaki ka best kaatna pehle se pata hai.

Ye kitna dheema hai? Har `j` ke liye ye `j` tak shuruaati points dekhta hai, to lagbhag `n^2 / 2` kadam. `n = 2 · 10^5` par ye **2 · 10^10 kadam** hain, 1 second se bahut zyada. Chhote tests ke liye ye accha checker hai.

> **Note:** Is tarah ka chhota dynamic program aksar greedy idea test karne ka sabse accha tareeka hai. Ye har chunaav aazmaata hai, to agar greedy aur DP bahut saare random tapes par match karein, to greedy bahut sambhav hai sahi hai. Phir use prove karo.

### Optimal

Haath wale run ka greedy: tape par ek baar chalo, current tukde ka balance rakho, aur **har baar 0 hone par kaato**.

Chalo Example 2, `LLRLRR`, chalate hain:

- Har letter ke baad balance: 1, 2, 1, 2, 1, 0.
- Ye sirf letter 6 ke baad 0 hai, ant par. 1 tukda, length 6.

Aur Example 3, `RLLRRL`:

- Balance: -1, 0 (letter 2 ke baad cut), 1, 0 (letter 4 ke baad cut), -1, 0 (letter 6 ke baad cut).
- Length 2 ke 3 tukde. Dekho letters 2 aur 6 ke baad ke cuts `L` par aate hain.

**Ye sahi kyun hai? Ek "stays ahead" argument.** Maan lo running balance (tape ki shuruaat se) ke zeros positions `z1 < z2 < ... < zk` par hain, jahan `zk = n` ant hai. Greedy in sab par kaatta hai, to `k` tukde banata hai.

Koi bhi valid kaatna lo, cuts `p1 < p2 < ... < pm = n` par. Pehle observation se har `pj` balance ka ek zero hai. To list `p1, ..., pm` kuch zeros hain, order me. Greedy ko isse tukda dar tukda compare karo. Greedy ka pehla cut `z1` sab zeros me pehla hai, to `z1 ≤ p1`. Agar greedy ka `j`-th cut doosre ke `j`-th cut par ya usse pehle hai, to doosre ka `(j + 1)`-th cut `pj` ke baad ka zero hai, to wo `zj` ke bhi baad hai, aur greedy ka agla cut `zj` ke baad ka theek agla zero hai. To `z(j+1) ≤ p(j+1)`. **Greedy aage rehta hai:** uska `j`-th cut kabhi kisi ke `j`-th cut se baad nahi aata. To jab doosre kaatne ne `m` tukde bana kar ant chhoo liya, greedy ne bhi kam se kam `m` tukde bana liye. Koi kaatna use nahi harata.

**Wahi baat exchange argument ki tarah.** Ek best kaatna lo jo kisi zero `z` par nahi kaatta. `z` ke aas paas ka tukda balanced hai, aur uska `z` tak ka hissa bhi balanced hai (tukde se pehle aur `z` par balance dono 0 hain). Us 1 tukde ko un 2 tukdon se badlo: ab bhi valid kaatna, 1 zyada tukde ke saath. Ye "best" ke khilaaf hai. To best kaatna har zero par kaatta hai, jo theek greedy ka kaatna hai. Isse ye bhi dikhta hai ki wo **unique** hai, isliye lengths tay hain.

Chalo proof ko Example 1 par check karte hain. Balance ke zeros letters 2, 4 aur 8 ke baad hain. Har valid kaatna inme se kuch use karta hai aur ant hamesha: `{8}` (1 tukda, poora tape), `{2, 8}` (`LR | RLLLRR`), `{4, 8}` (`LRRL | LLRR`) aur `{2, 4, 8}`. Theek 4 valid kaatne hain, andar ke zeros 2 aur 4 ke har chunaav ke liye 1. Greedy ke cuts 2, 4, 8 in sabke milte cuts par ya unse pehle hain: `{4, 8}` ke saamne uska pehla cut 2, 4 se pehle hai, aur doosra cut 4, 8 se pehle. Aur exchange wala kadam `{4, 8}` ko `{2, 4, 8}` me badalta hai, `LRRL` ko letter 2 ke baad wale zero par `LR` aur `RL` me tod kar. Dono nazariye wahi vijeta dete hain.

Code me 1 aur detail hai: lengths. `start` rakho, current tukde ka pehla letter. Position `i` (0-based) ke baad cut par tukde me `i - start + 1` letters hain, aur agla tukda `i + 1` se shuru hota hai.

Balance `-n/2` aur `n/2` ke beech hai, to saada `int` kaafi hai. Output me 10^5 tak lengths ho sakti hain, to use ek string me banao aur ek baar print karo.

**C++: balance ke har zero par kaato.**

```cpp
int bal = 0, start = 0;
vector<int> sizes;
for (int i = 0; i < n; i++) {
    bal += (s[i] == 'L') ? 1 : -1;
    if (bal == 0) {
        sizes.push_back(i - start + 1);
        start = i + 1;
    }
}
```

Loop ke baad `sizes.size()` jawab hai aur `sizes` me lengths hain. Aakhri zero hamesha `i = n - 1` par hai, to aakhri tukda kabhi nahi bhoolta.

**Java: wahi, output `StringBuilder` me banate hue.**

```java
int bal = 0, start = 0, count = 0;
StringBuilder sizes = new StringBuilder();
for (int i = 0; i < n; i++) {
    bal += (s.charAt(i) == 'L') ? 1 : -1;
    if (bal == 0) {
        if (count > 0) sizes.append(' ');
        sizes.append(i - start + 1);
        count++;
        start = i + 1;
    }
}
System.out.println(count + "\n" + sizes);
```

Tape `in.next()` se padho, jo letters ka poora shabd lautaata hai.

## Code likho

Agar balance wali tasveer saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `L` 1 jodta hai aur `R` 1 ghatata hai (ya ulta, par hamesha ek jaisa)?
- Kya hum kisi bhi 0 par kaatte hain, chahe aakhri letter `L` ho ya `R`?
- Kya hum tukde ginte hain, cuts nahi? Tape ka ant bhi ek tukda hai.
- Kya tukde ki length `i - start + 1` hai, aur kya `start` `i + 1` par jaata hai?
- Kya lengths tape ke order me, 1 line par print hoti hain?

[[code-tabs]]

Saare 5 programs tape par ek baar chalte hain, balance rakhte hain, aur har 0 par kaatte hain. Wo lengths ikattha karte hain aur ant me ginti aur lengths print karte hain. Java `In` reader se padhta hai, aur C doosri line ko print se pehle ek buffer me banata hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur cuts hote dekhte hain.

[[visual:drill-dry-run]]

Balance 1, 0, -1, 0, 1, 2, 1, 0 chalta hai. Har 0 ek cut hai: letter 2, letter 4 aur letter 8 ke baad. Tukdon me 2, 2 aur 4 letters hain.

**Time complexity:** O(n). Tape par 1 pass, har letter par 1 jod aur 1 comparison. `n = 2 · 10^5` par ye 2 · 10^5 kadam hain, jabki DP me lagbhag 2 · 10^10.

**Space complexity:** tape aur output ke liye O(n). Walk ko khud sirf `bal` aur `start` chahiye.

Dilchasp observations:

- **Balanced tukde theek running balance ke zeros ke beech ke hisse hain.** Prefix-sum idea letters par bhi kaam karta hai.
- **Jaldi kaatna kabhi nuksaan nahi karta.** Exchange argument kisi bhi tukde ko andar ke zero par 2 balanced tukdon me todta hai.
- **Best kaatna unique hai.** Wo har zero use karta hai, to chunne ko kuch nahi.
- **Runs ek tasveer hain, niyam nahi.** Sirf har letter ki ginti balance tay karti hai.
- **Tukde kisi bhi letter se shuru ho sakte hain.** Balance negative ho sakta hai, aur wo theek hai.

Humne kaise test kiya:

- DP brute force ne har chhota test check kiya.
- `LLRLRR`, `RRLRLL`, `LRRL` aur `RLLR` jod kar bane tapes run counting aur "sirf R par kaato" ko pakadte hain.
- `RLRL...` tapes, jahan har tukda `R` se shuru hota hai, bhi "sirf R par kaato" ko pakadte hain.
- `LLL...RRR` jaise tapes me sirf 1 tukda hai aur wo bina jaldi wale zero ka case test karte hain.
- `n = 2 · 10^5` ke saath `LRLR...` me sabse zyada tukde hain, 10^5, aur sabse lamba output.
- 1 se zyada tukdon wala har test tukdon ki jagah cuts ki ginti print karna pakadta hai.

Aam galtiyan:

- Letters ke har doosre run ke baad kaatna.
- Sirf tab kaatna jab balance `R` par 0 ho.
- Cuts ki ginti print karna, tukdon se 1 kam.
- Lengths me off-by-one, jaise `i - start`.
- Lengths ek ek line par print karna, ya pehli line bhool jaana.

Is chapter ke related problems: `stepping-stones-reach-end` (ek running number aur "stays ahead" proof wala ek aur walk), `most-shows-one-hall` (lesson ka earliest-finish greedy exchange argument ke saath), aur `letter-boxes-split` (ek aur "sabse zyada hisson me kaato" problem, jahan har letter 1 hi hisse me rehna chahiye).

Interview follow-ups:

- **Agar tape poora balanced na ho to?** Tab koi kaatna use nahi dhakta, aur tum print karte ho ki ye namumkin hai: aakhri balance 0 nahi hai.
- **Agar sabse kam tukde chahiye to?** Wo hamesha 1 hai, poora tape, jab wo balanced ho.
- **Agar tukdon ke beech letters phenk bhi sako to?** Tab ye alag problem ban jaati hai: sabse zyada non-overlapping balanced blocks, jo pichhle cut ke baad se dekhe gaye balances ke hash map ke saath, kisi balance value ke pehle repeat par kaat kar hal hoti hai.
- **Agar 3 tarah ke letters hon jo har tukde me barabar hone chahiye?** 2 differences rakho, jaise `(#A - #B, #A - #C)`, aur jab dono 0 hon tab kaato. Wahi greedy aur wahi proof kaam karte hain.
- **Agar tukde khud bhi print karne hon to?** Lengths tumhare paas hain, to string ko lengths ke running sums par kaato.

**Revision card:** shuruaat se balance `L = +1`, `R = -1`; har 0 par kaato; zeros ki ginti jawab hai, aur unke beech ke gaps lengths hain. O(n). Proof: har valid cut ek zero par hai, aur greedy saare zeros use karta hai, to wo aage rehta hai.

**Greedy tab safe hai jab tum dikha sako ki har jaldi wala chunaav tumhe bura nahi chhodta: yahan balance ka har zero ek free cut hai, to sab le lo, aur lalchaane wali "runs" wali tasveer par bharosa karne se pehle use `LLRLRR` par test karo.**
