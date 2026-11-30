## Samasya

**`n` lights ki ek strip di hai, `0` laal aur `1` hari. Sabse kam kitni lights repaint karni padengi taaki strip pehle kuch laal lights aur phir kuch hari lights ban jaaye? Koi bhi hissa khaali ho sakta hai. Ye `t` strips ke liye batao.**

```
Input:
2
4
0101
4
1100

Output:
1
2
```

`0101` me 1 light repaint karna kaafi hai: light 1 laal karo to `0001` milta hai, ya light 2 hari karo to `0111`. `1100` me dono rang wala har shape 3 ya 4 ka padta hai, par poori strip laal karna 2 ka hai (do `1`s), aur poori hari karna bhi. To jawab 1 aur 2 hain.

## Samasya samjho

Turant code par mat koodo. "Sahi strip" kya hai, iski saaf tasveer baaki sab aasan kar deti hai.

Sahi strip hai **`0`s ka ek block, phir `1`s ka ek block**. To use poori tarah 1 number batata hai: **laal block kahan khatam hota hai**. Ise **cut** `c` kaho. Lights `0` se `c - 1` laal hain, aur lights `c` se `n - 1` hari.

- `c = 0` matlab koi laal light nahi: strip poori hari hai, `111...1`.
- `c = n` matlab koi hari light nahi: strip poori laal hai, `000...0`.
- Beech ka koi bhi `c` dono rang deta hai, jaise `n = 7` par `0001111` ke liye `c = 3`.

To `n` lights ki strip ke theek **`n + 1` sahi shapes** hain, 0 se `n` tak har cut ke liye ek. `n = 4` ke liye ye hain `1111`, `0111`, `0011`, `0001` aur `0000`.

Ab cost. 1 fixed target shape ke liye ek light tabhi repaint hoti hai jab wo target se alag ho. Aur kuch maayne nahi rakhta: ek light ko 2 baar repaint karna kabhi kaam ka nahi, aur lights ek doosre par asar nahi daalti. To **ek target ki cost un positions ki ginti hai jahan strip aur target alag hain**, aur jawab `n + 1` targets me sabse chhoti cost hai.

> **Note:** Code se pehle poochho ki jawab kis cheez se bana hai. Yahan wo hai "targets ki ek chhoti family me se sabse accha". Jaise hi family ki list (`n + 1` cuts) ban jaaye aur 1 member ki keemat jaldi nikle, problem hal hai.

Hal ka dhaancha, hal jaane se pehle:

```
read t; for each strip: read n and s -> price every cut c = 0..n -> print the smallest price
```

### Input ke sawaal

- Kitni strips? **1 se 10^4 tak.**
- 1 strip kitni lambi? **1 se 8 · 10^5 lights tak.**
- Saari strips milakar kitni lambi? **Zyada se zyada 8 · 10^5 lights.** To kul kaam kul length me lagbhag linear hona chahiye.
- Kaunse characters? **Sirf `0` aur `1`.** Strip ke andar koi space nahi.
- Kya strip me 1 light ho sakti hai? **Haan.** Tab wo pehle se sahi hai: `0` poori laal hai aur `1` poori hari.

### Output ke sawaal

- Kitni lines? **Har strip ki 1, `t` lines.**
- Range kya hai? **0 se `n / 2` tak, neeche round karke.** Saari lights ek rang karna `min(zeros, ones)` ka padta hai, aur wo kabhi `n` ke aadhe se zyada nahi. To jawab aaraam se `int` me aata hai.
- Kya jawab saaf nahi ho sakta? **Nahi.** Ye 1 number hai, minimum, aur minimum ek hi hota hai chahe kai cuts us tak pahunchein.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch strips ki keemat haath se nikaalte hain.

**Example 1:** `0101` → `1`.

**Kyun ye example?** Ye chhota hai, aur iske best cuts beech me hain (cut 1 se `0111`, cut 3 se `0001`). Sab ek rang karna 2 ka padta. To jo hal sirf "sab laal" aur "sab hara" aazmaata hai wo yahan fail hota hai.

**Example 2:** `1100` → `2`.

**Kyun ye example?** Ye ulta kram hai, pehle hara. Beech ka har cut kinaaron se bura hai: best targets `0000` aur `1111` hain, cut 4 aur cut 0. Jo hal sirf cuts 1 se `n - 1` aazmaata hai wo yahan 3 print karta hai.

**Example 3:** `000` → `0`, aur `100001` → `1`.

**Kyun ye example?** `000` khaali hare hisse ke saath pehle se sahi hai, to jawab 0 hona chahiye, aur sirf cut `n = 3` 0 deta hai. `100001` me agar aakhri light hari rakhein to sirf pehli light dikkat hai: best target `000001` hai, cut 5. "Pehle `1` par cut karo" jaisa niyam cut 0 chunega aur 4 dega.

**Example 4:** `001101011` → `2`.

**Kyun ye example?** Ye itna lamba hai ki jawab ek nazar me nahi dikhta. Best cut 2 hai: left hissa `00` theek hai, aur right hissa `1101011` me 2 laal lights theek karni hain. Sab ek rang karna 4 (zeros) ya 5 (ones) ka padta.

Chalo index 0 se shuru karte hain aur Example 1, `s = 0101`, ke har cut ki keemat target se light-light milakar nikaalte hain:

- Cut 0, target `1111`: light 0 `0` hai (alag), light 1 `1` hai (same), light 2 `0` hai (alag), light 3 `1` hai (same). Cost 2.
- Cut 1, target `0111`: sirf light 2 alag hai. Cost 1.
- Cut 2, target `0011`: light 1 alag hai (`1` jahan laal chahiye) aur light 2 alag hai (`0` jahan hara chahiye). Cost 2.
- Cut 3, target `0001`: sirf light 1 alag hai. Cost 1.
- Cut 4, target `0000`: lights 1 aur 3 alag hain. Cost 2.

Sabse chhoti 1 hai. Dekho har line me "alag" ka matlab kya tha. Cut ke left me light tab alag hai jab wo `1` ho. Cut ke right me light tab alag hai jab wo `0` ho. To:

```
cost(c) = (number of '1' in s[0..c-1]) + (number of '0' in s[c..n-1])
```

Observations:

- **Sirf `n + 1` candidates hain.** Har sahi strip apne cut se tay hoti hai, to saare cuts aazmaana poora hai: kuch chhoot nahi sakta.
- **Cost 2 gintiyon me bant jaati hai.** Left ke ones plus right ke zeros. Dono ek range par ginti hain, aur range par ginti ke liye hi prefix sums bane hain.
- **Jawab kam se kam 0 aur zyada se zyada `min(ones, zeros)` hai.** Cut 0 ki cost zeros ki ginti hai aur cut `n` ki cost ones ki ginti, to ye 2 ek aasan upper bound dete hain.
- **Kinaare asli candidates hain.** Cut 0 aur cut `n` "ek hissa khaali" wale cases hain. Statement inhe allow karta hai, aur Examples 2 aur 3 ko inki zaroorat hai.

**Pehle ek galat raasta.** Cut ko greedy tareeke se tay karne ka mann karta hai: "laal hissa wahan khatam ho jahan pehli hari light hai". To `100001` me pehla `1` index 0 par hai, hum 0 par cut karte hain, aur uske baad ka har `0` repaint karte hain: 4 repaints. **Lekin ye galat jawab hai!** Jawab 1 hai: wo pehla `1` repaint karo aur 5 par cut karo. Ek shuru ki hari light ne cut ko bilkul aage kheench liya. **Seekh: jab chunaav "kahan todein" ka ho, to 1 light greedy niyam ko bhatka sakti hai; har split ki keemat nikaalo, jab har keemat O(1) ho to ye sasta hai.**

Doosra lubhaane wala shortcut hai "poori strip us rang me rang do jisme kam repaints lagein", yaani `min(zeros, ones)`. Ye `1100` aur `100001` par chalta hai, to kuch der sahi lagta hai. `0101` par ye 2 deta hai, par `0111` sirf 1 ka hai. Shortcut `n + 1` me se sirf 2 cuts aazmaata hai.

### Brute force

Seedha tareeka bilkul haath wala hai: har cut ke liye strip chalo aur gino.

```
best = n
for c in 0..n:
    cost = 0
    for i in 0..c-1:   if s[i] == '1': cost += 1
    for i in c..n-1:   if s[i] == '0': cost += 1
    best = min(best, cost)
print best
```

Ye saaf taur par sahi hai, kyunki ye har sahi shape ki keemat uski definition se nikaalta hai.

Par har cut poori strip chalta hai, `n` steps, aur `n + 1` cuts hain. `n = 8 · 10^5` lights ki 1 strip ke liye ye lagbhag `8 · 10^5 · 8 · 10^5 = 6.4 · 10^11` steps hain. 10^9 simple steps per second par bhi ye 10 minute se zyada hai, aur limit 1 second hai. Chhoti strips ke liye ye accha checker hai, aur hum ise checker ki tarah use karte hain.

Barbaadi kahan hai? Cut 3 aur cut 4 lagbhag sab kuch share karte hain: unke left hisse 1 light se alag hain. Phir bhi brute force cut 4 ka left hissa shuru se ginta hai. Pados ke cuts ki gintiyan lagbhag same hain, to dobara ginna nahi chahiye.

### Optimal

Ones ko ek baar gino, prefix count ki tarah.

**Step 1: prefix count.** `pre[c]` ko pehli `c` lights, `s[0..c-1]`, me `1` ki ginti maano. Tab `pre[0] = 0`, aur

```
pre[i + 1] = pre[i] + (s[i] == '1' ? 1 : 0)
```

Array me `n + 1` entries hain, `pre[0]` se `pre[n]` tak, har cut ke liye ek. `pre[n]` poori strip ke ones ki ginti hai; ise `ones` kaho.

**Step 2: ek cut ki 2 gintiyan O(1) me.**

- Cut `c` ke left ke ones: ye theek `pre[c]` hai.
- Right ke zeros: right hissa `s[c..n-1]` me `n - c` lights hain. Unme se `ones - pre[c]` ones hain (saare ones minus left ke ones). Baaki zeros hain: `(n - c) - (ones - pre[c])`.

To

```
cost(c) = pre[c] + (n - c) - (ones - pre[c])
```

**Step 3: minimum.** `c` ko 0 se `n` tak chalao, sabse chhoti cost rakho, print karo.

Chalo Example 1, `s = 0101`, `n = 4`, chalaate hain:

| c | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| pre[c] | 0 | 0 | 1 | 1 | 2 |
| left ke ones | 0 | 0 | 1 | 1 | 2 |
| right ke zeros | 2 | 1 | 1 | 0 | 0 |
| cost | 2 | 1 | 2 | 1 | 2 |

`ones = pre[4] = 2`. Cut 2 ke liye right hisse me `4 - 2 = 2` lights hain, unme `2 - 1 = 1` one hai, to `2 - 1 = 1` zero hai, aur cost `1 + 1 = 2` hai. Row ka minimum 1 hai, jaisa haath se mila tha.

Aur Example 2, `s = 1100`: `pre = 0 1 2 2 2`, `ones = 2`. Costs hain `0 + 2 = 2`, `1 + 2 = 3`, `2 + 2 = 4`, `2 + 1 = 3` aur `2 + 0 = 2`. Minimum 2 hai, aur wo dono kinaaron par hai, cut 0 aur cut 4. 1 se `n - 1` tak ka loop ise kabhi nahi dekhta.

Ab Example 4, `s = 001101011`, `n = 9`, jahan best cut beech me chhupa hai. `pre = 0 0 0 1 2 2 3 3 4 5` aur `ones = 5`, to strip me `9 - 5 = 4` zeros hain.

| c | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| pre[c] | 0 | 0 | 0 | 1 | 2 | 2 | 3 | 3 | 4 | 5 |
| cost | 4 | 3 | 2 | 3 | 4 | 3 | 4 | 3 | 4 | 5 |

Jab tak cut pehle 2 zeros paar karta hai costs ghat-ti hain, phir har light par 1 se upar-neeche hoti hain. Sabse chhoti 2 hai, cut 2 par, aur kinaare 4 aur 5 dete hain. Dhyaan do ki costs "pehle girti, phir badhti" nahi hain: wo hilti-dulti hain, kai chhote gaddhon ke saath (cut 5 aur cut 7 ki cost 3). To hum pehle gaddhe par ruk nahi sakte, na cut par binary search kar sakte hain. Sabko dekhna padega, aur har cut O(1) ho to ye sasta hai.

Formula ko dekhne ka ek pyaara tareeka hai. Ise kholo: `pre[c] + (n - c) - (ones - pre[c]) = 2 · pre[c] - c + (n - ones)`. Aakhri hissa, zeros ki ginti, har cut ke liye same hai. To **best cut wo hai jiska `2 · pre[c] - c` sabse chhota ho**. Shabdon me: cut se pehle ka har `1` theek karne me 1 lagta hai, aur cut se pehle ka har `0` wo 1 bachata hai jo warna right me dena padta. Example 4 ke liye `2 · pre[c] - c` hai 0, -1, -2, -1, 0, -1, 0, -1, 0, 1, aur iska minimum -2 plus 4 zeros phir se 2 deta hai.

> **Note:** `n + 1` size ke `pre` me index `c` ka matlab hai "pehli `c` lights", to `pre[c]` `s[0..c-1]` ko dhakta hai. Isiliye cuts 0 se `n` tak chalte hain, dono shaamil, aur loop `c <= n` hai, `c < n` nahi. "Pehli `c` lights" ko "index `c` tak" se milaana is chapter ki classic off-by-one galti hai.

**C++.**

```cpp
vector<int> pre(n + 1, 0);
for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + (s[i] == '1');
int ones = pre[n];
int best = n;
for (int c = 0; c <= n; c++) {
    int leftOnes = pre[c];
    int rightZeros = (n - c) - (ones - pre[c]);
    best = min(best, leftOnes + rightZeros);
}
```

C++ me `(s[i] == '1')` ek `bool` hai, aur ise `int` me jodne par 1 ya 0 judta hai. `best` `n` se shuru hota hai: koi cut `n` repaints se zyada ka nahi ho sakta, to pehla cut hi asli value de deta hai.

**Java.**

```java
int[] pre = new int[n + 1];
for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + (s.charAt(i) == '1' ? 1 : 0);
int ones = pre[n];
int best = n;
for (int c = 0; c <= n; c++) {
    int leftOnes = pre[c];
    int rightZeros = (n - c) - (ones - pre[c]);
    best = Math.min(best, leftOnes + rightZeros);
}
```

Java `boolean` ko `int` me nahi jodta, isliye hum `? 1 : 0` likhte hain. `new int[n + 1]` zeros se bhara hota hai, to `pre[0] = 0` muft me milta hai.

**Ye sahi kyun hai?** Har sahi strip "kisi cut tak laal, uske baad hari" hai, aur loop 0 se `n` tak har cut par jaata hai, to har sahi strip ki keemat nikalti hai. Ek fixed cut ke liye repaint hone wali lights theek left ke ones aur right ke zeros hain, aur formula theek unhe ginta hai: `pre[c]` definition se left ke ones hai, aur right ke zeros right ki length minus right ke ones hain. Saare candidates par minimum hi jawab hai.

**Aur bhi halka version.** Dekho cut `c` se cut `c + 1` par cost kaise badalti hai. Light `c` right hisse se left hisse me aa jaati hai. Agar wo `1` hai, to right me theek thi aur ab left me galat hai: cost 1 badhti hai. Agar wo `0` hai, to right me galat thi aur ab left me theek hai: cost 1 ghat-ti hai. To `cost(0) = zeros` se shuru karo, aur strip chalo, har `1` par `+1` aur har `0` par `-1` jodte hue, minimum rakhte hue. Isme koi array nahi chahiye, sirf 2 numbers. Ye wahi idea hai: `+1` aur `-1` values ka prefix sum. Code me hum `pre` array rakhte hain kyunki wo 2 gintiyan saaf dikhata hai, aur dono O(n) hain.

Ab baaki galat raaste, jo lagbhag sahi dikhte hain.

**Galat digit ginna.** Koi zeros ka prefix count banata hai aur likhta hai "left ke zeros plus right ke ones". **Lekin ye galat jawab hai!** Wo formula strip `1...10...0` ki keemat nikaalta hai, pehle hara. `0101` par ye 1 ki jagah 2 deta hai, aur `1100` par 0, kyunki `1100` pehle se "hara phir laal" hai. Wahan hamara jawab 2 hai. **Seekh: formula likhne se pehle shabdon me bolo ki har taraf kaunsi lights galat hain: laal taraf hari wali, hari taraf laal wali.**

**Kinaare bhoolna.** `for (int c = 1; c < n; c++)` likhna natural lagta hai, kyunki "cut 2 lights ke beech hota hai". Par statement kehta hai ki koi bhi hissa khaali ho sakta hai. `1100` par ye loop 2 ki jagah 3 deta hai, aur 1 light ki strip par loop chalta hi nahi aur shuru wali value print hoti hai. Cut 0 aur cut `n` family ka hissa hain.

> **Note:** Statement me "koi bhi hissa khaali ho sakta hai" ek mazboot ishaara hai ki `c = 0` aur `c = n` haath se check karo. Bahut se split problems apna sabse mushkil test khaali hisse me chhupaate hain.

**Complexity ke dabbe.** Brute force har strip par O(n^2) hai. Behtar kya hoga? O(n log n) ka matlab sorting ya binary search hota, par lights ko apne kram me rehna hai, to sorting problem hi khatam kar deti hai. O(n) ka matlab 1 pass jisme har cut par O(1) kaam, aur prefix count theek yahi deta hai. O(n) se behtar nahi ho sakta, kyunki har light jawab badal sakti hai, to har light padhni padegi.

## Code likho

Agar formula aur haath wala run saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `pre` ka size `n + 1` hai, `pre[0] = 0` ke saath?
- Kya `pre[c]` ka matlab pehli `c` lights, `s[0..c-1]`, ke ones hai?
- Kya cut loop 0 se `n` tak chalta hai, dono shaamil?
- Kya right ke zeros `(n - c) - (ones - pre[c])` hain, na ki `n - pre[c]` ya usse milta-julta kuch?
- Kya `best` aisi value se shuru hai jo har cost jitni ya badi ho (`n` chalta hai)?
- Kya har strip 1 token ki tarah padhi jaati hai, aur saare jawab 1 output string me jamaa hote hain?

**1 input me kai strips.** Har strip ek nayi problem hai, to jo kuch strip ka hai wo loop ke andar banta hai: `pre`, `ones` aur `best`. Pichhli strip se bacha `best`, ya bina `pre[0]` reset kiye dobara use hua `pre` array, sirf doosri ya baad ki strip par galat jawab deta hai, aur Sample 1 me theek isi wajah se 2 strips hain. Har strip ke liye `n + 1` size ka naya `pre` banana theek hai: lengths ka jod zyada se zyada 8 · 10^5 hai, to saare arrays milakar zyada se zyada 8 · 10^5 + 10^4 entries hain. "Sum of n" limit yahi vaada karti hai. Iske bina 10^4 strips, har ek 8 · 10^5 lights ki, 8 · 10^9 lights hoti, padhne ke liye bhi bahut zyada.

[[code-tabs]]

C++ aur Java code kadam-kadam milte hain: `t` padho, aur har strip ke liye `n` aur string padho, `pre` banao, har cut ki keemat nikaalo, aur sabse chhoti keemat output me jodo. C++ `ios::sync_with_stdio(false)` ke baad `cin` se padhta hai, aur Java chhoti `In` class se (ek `BufferedReader` aur ek `StringTokenizer`), kyunki 8 · 10^5 characters aur 10^4 strips par dheema reader samay barbaad karta hai. C version sabse lambi strip ke liye 1 buffer rakhta hai aur har strip ke liye use dobara use karta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain, strips `0101` aur `1100`. Hum har cut ki keemat nikalte dekhte hain, aur har strip ka jawab.

[[visual:cuts-dry-run]]

`0101` ke liye cuts 0 se 4 ki costs 2, 1, 2, 1, 2 hain, to jawab 1 hai. `1100` ke liye wo 2, 3, 4, 3, 2 hain, to jawab 2 hai, jo 2 kinaaron par mila. Output `1` aur `2` hai.

**Time complexity:** `pre` banana O(n) leta hai aur `n + 1` cuts ki keemat O(n), to har strip O(n) ki hai. Saari strips par ye O(sum of n) hai, 8 · 10^5 lights ke liye lagbhag 1.6 · 10^6 simple steps.

**Space complexity:** `pre` ke liye O(n) (running-cost version me O(1)).

Dilchasp observations:

- **"Kuch A, phir kuch B" ka matlab "har cut aazmao".** Targets ki family chhoti hai, `n + 1` members, to har ek ki keemat nikaal sakte hain.
- **Prefix count har keemat ko O(1) bana deta hai.** Left ke ones seedhe `pre` se aate hain; right ke zeros length minus right ke ones se.
- **Pados ke cuts 1 light se alag hain.** Isiliye cost theek +1 ya -1 badalti hai, aur ek running value kaafi hai.
- **Kinaare maayne rakhte hain.** Sab laal aur sab hara sahi strips hain, aur kuch strips ko inki zaroorat hai.
- **Ek built-in self-check hai.** Ek hi cut ke liye "laal phir hara" ki cost plus "hara phir laal" ki cost theek `n` hai, kyunki har light 2 targets me se theek 1 me galat hai. Agar tumhare 2 formulas jodkar `n` nahi dete, to ek galat hai.

Humne kaise test kiya:

- Brute force ne, har cut shuru se ginkar, har chhota test check kiya.
- Sab laal ya sab hari strips, aur `1110000` jaisi strips, us loop ko pakadti hain jo cut 0 ya cut `n` chhodta hai.
- `0101` jaisi strips aur noisy sorted strips "sab ek rang karo" ko pakadti hain.
- Pehle hari wali strips ulta formula pakadti hain, left ke zeros aur right ke ones.
- 8 · 10^5 lights ki 1 strip O(n^2) recount pakadti hai, aur 10^4 chhoti strips check karti hain ki pichhli strip se kuch bacha na rahe.
- 1 light ki strips sabse chhota case check karti hain.

Aam galtiyan:

- 1 se `n - 1` tak ka cut loop, jo khaali hisse bhool jaata hai.
- Left ke zeros aur right ke ones ginna, ulta kram.
- `pre[c]` ko "index `c` tak, use milakar, ke ones" maanna aur phir 1 light se chookna.
- Har cut ke liye left aur right hisse dobara ginna.
- `best` ko 0 se shuru karna, taaki minimum kabhi na badle.

Is chapter ke related problems: `split-zeros-ones-score` (wahi split, doosri taraf se score: left ke zeros plus right ke ones, maximum), `equal-weight-split-point` (prefix sum aur total se mila split point) aur `even-readings-in-range` (haan/na property ke prefix counts).

Interview follow-ups:

- **Kya extra array ke bina kar sakte ho?** Haan: running cost rakho, zeros ki ginti se shuru karo, cut ke right jaate hue har `1` par 1 jodo aur har `0` par 1 ghatao, aur minimum rakho.
- **Agar laal se hara repaint `a` ka ho aur hara se laal `b` ka?** Left hissa apne ones ko laal karta hai, har ek `b` ka, aur right hissa apne zeros ko hara, har ek `a` ka. To `cost(c) = b · pre[c] + a · zerosRight(c)`, phir bhi har cut O(1). Agar `a`, `b` aur `n` bade hon to 64-bit use karo.
- **Agar aakhri strip bhi print karni ho?** Sabse chhoti cost wala cut yaad rakho, phir `c` zeros aur `n - c` ones print karo.
- **Agar 3 rang hon jo kram 0, 1, 2 me aane chahiye?** Ab 2 cuts hain. Doosra cut fix karo aur har rang ke prefix counts se best pehla cut rakho, ya 3 states (hum kis rang me hain) wala chhota DP lo, jo O(n) hai.
- **Agar strip gol ho?** Tab sahi strip circle par har rang ka 1 block hai. Strip ko double karo aur prefix counts se length `n` ki har window aazmao.

**Revision card:** har cut `c = 0..n` aazmao; `cost(c) = pre[c] + (n - c) - (pre[n] - pre[c])`; jawab = minimum; har strip O(n); `c = 0` aur `c = n` mat chhodo, digits ulte mat karo, har cut par dobara mat gino.

**Jab jawab "todne ki sabse acchi jagah" ho, to har split ki list banao aur har keemat O(1) karo: prefix count theek yahi karta hai.**
