## Samasya

**Letters ki ek strip `t` aur ek word `p` diye hain. `t` ka sabse chhota tukda (saath-saath wale letters) print karo jisme `p` ka har letter kam se kam utni baar ho jitni baar `p` me hai. Tie par sabse left wala tukda print karo, aur agar aisa koi tukda nahi to `NONE` print karo.**

```
Input:
cadcabadda
dda

Output:
add
```

Word `dda` 2 d aur 1 a maangta hai. 2 letters ka koi tukda 3 letters nahi rakh sakta, to jawab me kam se kam 3 letters hain. Length 3 ke do tukde kaam karte hain: `add` (letters 7 se 9) aur `dda` (letters 8 se 10). Dono barabar hain, aur `add` zyada left se shuru hota hai, isliye `add` print hota hai.

## Samasya samjho

Code ke baare me sochne se pehle thoda ruko aur task apne shabdon me bolo.

- **Ek tukda** `t` ke letters ki bina gap wali run hai: `t[l], t[l + 1], ..., t[r]`. Beech ka koi letter skip nahi kar sakte, kyunki Kavya strip ko cuts ki 1 jodi se kaatti hai.
- **Tukda achha hai** jab har letter `x` ke liye tukde me `x` ki kam se kam utni copies hon jitni `p` me hain. Extra letters nuksaan nahi karte. Letters ka order bilkul matter nahi karta.
- **Jawab** sabse kam letters wala achha tukda hai. Agar 2 achhe tukdon ki wahi sabse chhoti length hai, to chhote start `l` wala print karte hain.

"Kam se kam utni baar" is problem ka dil hai. Sample dekho: `p = dda`. Tukda `ad` (letters 2 se 3) me ek d aur ek a hai, to isme `p` ke letters ki **har kism** hai. Par isme sirf 1 d hai, aur `p` me 2 hain. To `ad` achha **nahi** hai. `p` ko letters ka bag maanne ke bajaay kismon ka set maanna pehla jaal hai.

Ye raha sample apni positions ke saath, statement jaisa 1-based aur code jaisa 0-based:

| letter | c | a | d | c | a | b | a | d | d | a |
|---|---|---|---|---|---|---|---|---|---|---|
| 1-based | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| 0-based | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |

Tukda `add` 0-based code me `t[6..8]` hai. Hum letters print karte hain, positions nahi, to base se output nahi badalta. Ye sirf hamare apne loops ke andar matter karta hai.

> **Note:** Code se pehle poochho "kya `p = aab` ko 2 a chahiye ya sirf 1?" aur "tie par left ya right?". Dono jawab output badalte hain. Yahan jawab hain: 2 a, aur sabse left wala tukda.

Hal ka dhaancha, hal jaane se pehle:

```
read t and p -> count the letters of p -> scan t with a window -> print the best piece or NONE
```

### Input ke sawaal

- `t` kitna lamba hai? **1 se 2 · 10^5 letters tak.**
- `p` kitna lamba hai? **Ye bhi 1 se 2 · 10^5 letters tak.** Ye `t` se lamba ho sakta hai, aur tab jawab pakka `NONE` hai.
- Kaunse letters? **Sirf chhote `a` se `z`.** Na spaces, na capitals, na digits.
- Kya `p` koi letter repeat kar sakta hai? **Haan,** jitni baar chahe. `p = kkkk` ko 4 k chahiye.
- Kya `p` me aisa letter ho sakta hai jo `t` me kabhi nahi? **Haan.** Tab koi tukda achha nahi.

### Output ke sawaal

- Kya print karte hain? **Tukda khud, letters ke roop me.** Na uski length, na uski positions.
- Jawab kitna lamba ho sakta hai? **Poore `t` tak,** yaani 1 line par 2 · 10^5 letters tak.
- Agar kuch kaam na kare? **Capitals me shabd `NONE`.** Ye kisi asli tukde se confuse nahi ho sakta, kyunki `t` me sirf chhote letters hain.
- Kya 2 sahi outputs ho sakte hain? **Nahi.** Sabse chhoti length 1 number hai, aur us length ke tukdon me sabse left wala 1 tukda hai.

Ab hume theek pata hai kya banana hai. Chalo dhoondhte hain kaise.

## Hal tak pahuncho

Chalo pehle kuch chhote cases haath se hal karte hain.

**Example 1:** `t = cadcabadda`, `p = dda` → `add`.

**Kyun ye example?** Isme `p` me repeat letter hai (2 d), to set wala check yahan fail hota hai. Isme `add` aur `dda` ke beech tie bhi hai, to ye sabse left wala rule test karta hai. Aur pehla achha tukda jo milta hai, `cadcabad`, lamba hai aur uske aage extra letters bhare hain, to hume left se kaafi kaatna padta hai.

**Example 2:** `t = maharaja`, `p = aar` → `ara`.

**Kyun ye example?** Letter `r` sirf ek baar aata hai, letter 5 par, to har achhe tukde me letter 5 hona chahiye. Letter `a` 4 baar aata hai, aur `r` ke aas-paas length 3 ke tukdon me se sirf 1 me uske 2 hain. Ye dikhata hai ki "isme r aur a hai" kaafi nahi: ginti faisla karti hai.

**Example 3:** `t = kitab`, `p = kk` → `NONE`.

**Kyun ye example?** `p` ke letters ki har kism `t` me hai, phir bhi jawab `NONE` hai, kyunki `t` me 1 k hai aur `p` ko 2 chahiye. Jo hal sirf kismein check karta hai wo yahan `k` print karta hai.

**Example 4:** `t = abxba`, `p = ab` → `ab`.

**Kyun ye example?** `ab` (letters 1 se 2) aur `ba` (letters 4 se 5) dono achhe hain aur dono ki length 2 hai. Jo hal barabar length par apna best tukda badal deta hai wo `ba` print karta hai. 2 tukdon ka text alag hai, to tie rule sach me output badalta hai.

Chalo bilkul pehle letter se shuru karte hain aur Example 1 haath se hal karte hain, us dheeme tareeke se jo hamari ungliyan use karti hain. Left ungli letter 0 par rakhte hain aur right ungli tab tak chalate hain jab tak tukda achha na ho jaaye:

- `l = 0` se: `c`, `ca`, `cad`, `cadc`, `cadca`, `cadcab`, `cadcaba` achhe nahi (sirf 1 d). `cadcabad` (letters 0 se 7) me 2 d aur 3 a hain: achha, length 8.
- `l = 1` se: `adcabad` pehla achha tukda hai, length 7.
- `l = 2` se: `dcabad`, length 6.
- `l = 3` se: letter 8 tak pahunchna padta hai: `cabadd`, length 6.
- `l = 4` se: `abadd`, length 5.
- `l = 5` se: `badd`, length 4.
- `l = 6` se: `add`, length 3.
- `l = 7` se: `dda`, length 3, ek tie, aur `add` pehle shuru hua tha.
- `l = 8` aur `l = 9` se: 2 d bache hi nahi, to kuch achha nahi.

Best `add` hai. Ab dhyaan se dekho hamari right ungli ne kya kiya. `l = 0` se wo 7 tak gayi. `l = 1` aur `l = 2` se wo 7 par hi **ruki rahi**. `l = 3` se wo 8 tak gayi, aur `l = 4, 5, 6` ke liye 8 par rahi. Phir wo 9 tak gayi. **Right ungli kabhi peeche nahi gayi.** Ye kismat nahi hai. Ye raha kyun:

- Agar `t[l..r]` achha hai, to har `r' > r` ke liye `t[l..r']` bhi achha hai, kyunki letters jodne se koi letter hat-ta nahi.
- To agar start `l` se pehla achha end `r` hai, to start `l + 1` se pehla achha end kam se kam `r` hai. Tukda `t[l + 1..r - 1]` `t[l..r - 1]` ke andar hai, jo achha nahi tha, to wo bhi achha nahi.

Observations:

- **Achha hona monotone hai.** Achha tukda badhne par achha rehta hai, aur bura tukda ghatne par bura rehta hai.
- **Pehla achha end sirf right jaata hai** jaise-jaise start right jaata hai. To dono ends sirf aage badhte hain, aur ye theek lesson wali variable-size sliding window hai.
- **Ye "shortest valid window" problem hai.** Window valid hone tak right end badhao, phir left end ko **jab tak wo valid hai** chhota karo, aur har valid window record karo jo dikhe.
- **Hume tez "kya ye achha hai?" test chahiye.** Har move ke baad 26 ginti milana har baar 26 steps leta hai. Hum 1 number rakhenge jo O(1) me sawaal ka jawab de.

**Pehle ek galat mod.** Sabse jaldi wala idea hai "tukda achha hai jab usme `p` ka har letter ho", to hum `p` ke letters ka set banate hain aur ginte hain ki window me set ki kitni kismein hain. Example 1 par set `{a, d}` hai. Window `t[1..2] = ad` me pehle se dono kismein hain, to wo length 2 ke saath record hoti hai, aur program `ad` print karta hai. **Par ye galat jawab deta hai!** Word `dda` ko 2 d chahiye, aur `ad` me 1 hai. Yahi galti Example 3 par `k` aur Example 2 par `ar` print karti hai. **Seekh: word letters ka bag hai, set nahi. Gino ki har letter ki kitni copies chahiye, aur window kitni copies rakhti hai.**

**Ek doosra galat mod.** Koi sahi ginta hai par loop aise likhta hai: jab window achhi ho, use record karo; phir use tootne tak chhota karo. Example 1 par window pehli baar `t[0..7]` par achhi hoti hai, length 8, aur turant record hoti hai. Phir shrink `c`, `a`, `d` hataata hai aur window toot jaati hai. Jab `r = 8` use phir achha banata hai, window `t[3..8] = cabadd` hai. Iski length 6 8 ko harati hai, to ye record hoti hai, aur phir shrink `c`, `a`, `b`, `a` hataata hai bina kuch record kiye. Baad me `r = 9` window `t[7..9] = dda` ko achha banata hai, length 3, aur wo record hoti hai. Output `dda` hai, `add` nahi. **Par ye galat jawab deta hai!** Window `add` sirf shrink ke **dauraan** ek window thi, aur wo kabhi record nahi hui. **Seekh: shortest-window problem me window shrink loop ke andar chhoti hoti hai, isliye recording usi loop ke andar honi chahiye, har step par, har letter wapas dene se pehle.**

### Brute force

Brute force hamari ungliyon ke peeche chalta hai. Har start `l` ke liye `r` ko right chalao, `t[l..r]` ke letters ki ginti `have[26]` rakho, aur har step ke baad `have` ko `need` se milao, jo `p` ki ginti hai. Pehle achhe `r` par ruko, aur agar tukda best se strictly chhota hai to use record karo.

```
best = none
for l = 0 .. n - 1:
    have = 26 zeros
    for r = l .. n - 1:
        have[t[r]]++
        if have[c] >= need[c] for all 26 letters c:
            if r - l + 1 < best length: best = (l, r)
            break
print best, or NONE
```

Ye sahi hai: har start se ye sabse chhota achha tukda dhoondhta hai, aur overall best unme sabse chhota hai, jahan strict `<` tie par sabse pehla start rakhta hai.

Ye kitna dheema hai? 2 · 10^5 random letters ki strip socho jo akele `z` par khatam hoti hai, aur ek word jisme `z` hai. Har start tukda achha hone se pehle bilkul ant tak chalta hai. Ye `n = 2 · 10^5` ke liye lagbhag `n^2 / 2 = 2 · 10^10` steps hain, aur har step 26 tak ginti bhi milata hai. 10^9 saade steps per second par bhi ye 1 second ki limit ke saamne das-bees seconds hain. Hamare hidden tests theek yahi karte hain, aur is brute force ka C++ version unpar 10 seconds se zyada chalta hai. Yahi tab hota hai jab `p` me aisa letter ho jo `t` me kabhi nahi: har start ant tak chalta hai aur kuch nahi paata.

Barbaadi kahan hai? Do cheezein. Pehli, har start khaali ginti se shuru hota hai aur wahi dobara banata hai jo pichhla start pehle se jaanta tha. Doosri, har step saare 26 letters check karta hai, jabki sirf 1 ginti badli.

### Optimal

Hum dono barbaadiyan theek karte hain.

**Fix 1: right end kabhi restart mat karo.** Humne dikhaya ki pehla achha end sirf right jaata hai. To 1 window `t[l..r]` rakho aur dono ends sirf aage badhao. Jab `r` badhta hai, 1 letter andar aata hai. Jab `l` badhta hai, 1 letter bahar jaata hai.

**Fix 2: ek counter jo "kya ye achha hai?" O(1) me bataaye.** Ye rakho:

- `need[x]`: window ko `x` ki abhi aur kitni copies chahiye. `p` ki ginti se shuru karo. Jab `x` window me aaye, `need[x]--`. Jab `x` jaaye, `need[x]++`. 0 se neeche value ka matlab hai window `x` ki extra copies rakhti hai, jo theek hai.
- `missing`: `p` ke kul letters, repeats gin kar, jo window abhi cover nahi karti. `missing = |p|` se shuru karo.

`missing` kaise badalta hai? Jab `x` aata hai, wo ek missing letter tabhi cover karta hai **jab decrement se pehle `need[x] > 0` ho**. Agar `need[x]` pehle se 0 ya neeche hai, ye copy extra hai, aur `missing` nahi badalta. Jab `y` jaata hai, `need[y]++`, aur agar nayi value 0 se upar hai, to window me ab `y` ki ek copy kam hai, to `missing++`.

Window theek tab achhi hai jab `missing == 0`. Alphabet ka har doosra letter pehle se `need` ke andar sambhla hua hai, to hum 26 ginti phir kabhi nahi milate.

Loop:

```
need = counts of p, missing = |p|, best = none, l = 0
for r = 0 .. n - 1:
    x = t[r]
    if need[x] > 0: missing--
    need[x]--
    while missing == 0:              # t[l..r] is good
        if r - l + 1 < best length: best = (l, length)
        y = t[l]
        need[y]++
        if need[y] > 0: missing++
        l++
```

`while` ke andar window achhi hai, to wo ek candidate hai, aur agar strictly chhoti hai to hum use record karte hain. Phir `t[l]` wapas dete hain aur `l` badhate hain. Agar wo letter zaroori tha, window toot jaati hai aur `while` ruk jaata hai. Agar wo extra tha, window abhi bhi achhi hai aur `while` turant ek chhoti window record karta hai.

Chalo Example 1 index 0 se chalate hain. `need` `d: 2, a: 1` se shuru hota hai, baaki har letter 0, aur `missing = 3`.

- `r = 0`, `c`: `need[c]` 0 hai, to ye extra hai. `need[c] = -1`. `missing = 3`.
- `r = 1`, `a`: `need[a] = 1 > 0`, to `missing = 2`. `need[a] = 0`.
- `r = 2`, `d`: `need[d] = 2 > 0`, to `missing = 1`. `need[d] = 1`.
- `r = 3` se `r = 6` tak `c`, `a`, `b`, `a` aate hain: sab extra. `missing` 1 hi rehta hai.
- `r = 7`, `d`: `need[d] = 1 > 0`, to `missing = 0`. Window `t[0..7] = cadcabad` achhi hai.
  - `l = 0` par length 8 record. `c` wapas do: `need[c] = 0`, 0 se upar nahi, abhi bhi achhi. `l = 1`.
  - `l = 1` par length 7 record. `a` wapas do: `need[a]` -2 se -1 hota hai, abhi bhi achhi. `l = 2`.
  - `l = 2` par length 6 record. `d` wapas do: `need[d] = 1 > 0`, to `missing = 1`. Tooti. `l = 3`.
- `r = 8`, `d`: `need[d] = 1 > 0`, to `missing = 0`. Window `t[3..8] = cabadd` achhi hai.
  - Length 6 6 se neeche nahi, koi record nahi. `c` wapas do. `l = 4`.
  - `l = 4` par length 5 record. `a` wapas do: `need[a]` -1 se 0 hota hai, abhi bhi achhi. `l = 5`.
  - `l = 5` par length 4 record. `b` wapas do. `l = 6`.
  - `l = 6` par length 3 record: tukda `add`. `a` wapas do: `need[a] = 1 > 0`, to `missing = 1`. `l = 7`.
- `r = 9`, `a`: `missing = 0`. Window `t[7..9] = dda` achhi hai, length 3. **3 3 se neeche nahi**, to `add` rehta hai. `d` wapas do: tooti. `l = 8`.

Best `l = 6`, length 3 hai: `add`. Ye dheeme haath wale run se milta hai, aur isme `r` ke 10 steps aur `l` ke 8 steps lage.

**Strict `<` sabse left wala tukda kyun deta hai?** Har `r` ke liye `while` `r` par khatam hone wali sabse chhoti achhi window record karta hai. Jaise `r` badhta hai, same length ke tukde baad me shuru hote hain. To best length tak pehli baar pahunchna us length ka sabse left wala tukda hai, aur strict `<` use rakhta hai. `<=` ke saath `r = 9` par window `dda` use replace kar deti.

**Ye sahi kyun hai?** Asli jawab `t[a..b]` lo. Pehla, jab loop `r = b` tak pahunchta hai, left end zyada se zyada `a` hai. Left end `a` ke aage sirf kisi pehle `r' < b` par `while` ke andar ja sakta hai, aur sirf tab jab `t[a..r']` achha ho. Par tab `t[a..r']` jawab se chhota achha tukda hota, jo namumkin hai. Doosra, `r = b` hone par window `t[l..b]` me `t[a..b]` hai, to wo achhi hai, aur `while` use har baar 1 letter se chhota karta hai, har step par record karte hue. Wo `l` ke `a` tak pahunchne se pehle toot nahi sakti, kyunki raaste ki har window me `t[a..b]` abhi bhi hai. To `t[a..b]` khud record hota hai. Aur har record hui window achhi hai, to usse chhota kuch kabhi record nahi hota.

**Ye tez kyun hai?** `r` `n` baar badhta hai. `l` bhi saare `while` loops me milakar zyada se zyada `n` baar badhta hai, kyunki wo sirf badhta hai aur kabhi `r + 1` ke aage nahi jaata. Har move O(1) kaam karta hai. To poora scan O(n) hai, plus `p` ginne ke liye O(m). `t` ka har letter window me ek baar aata hai aur zyada se zyada ek baar jaata hai. Ye lesson wala amortised argument hai.

> **Note:** `while` kabhi khaali window ke saath nahi chalta. Jab `l` `r` ke aage jaata hai, window khaali hai aur koi letter nahi rakhti, par `p` me kam se kam 1 letter hai, to `missing` 0 se upar hai aur loop pehle hi ruk chuka hai. Isiliye code ko `l <= r` check nahi chahiye.

**C++.**

```cpp
int need[128] = {0};
for (char x : p) need[(int)x]++;
int missing = p.size(), bestLen = n + 1, bestL = 0, l = 0;
for (int r = 0; r < n; r++) {
    int x = t[r];
    if (need[x] > 0) missing--;
    need[x]--;
    while (missing == 0) {
        if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
        int y = t[l];
        need[y]++;
        if (need[y] > 0) missing++;
        l++;
    }
}
if (bestLen > n) cout << "NONE\n";
else cout << t.substr(bestL, bestLen) << '\n';
```

Character code se index hone wala `int need[128]` ek `unordered_map<char, int>` se seedha aur tez hai: 128 cells har ASCII letter cover karte hain, aur hashing nahi chahiye. `bestLen = n + 1` ka matlab hai "kuch nahi mila", kyunki koi asli tukda `n` se lamba nahi.

**Java.**

```java
int[] need = new int[128];
for (int i = 0; i < p.length(); i++) need[p.charAt(i)]++;
int missing = p.length(), bestLen = n + 1, bestL = 0, l = 0;
for (int r = 0; r < n; r++) {
    int x = t.charAt(r);
    if (need[x] > 0) missing--;
    need[x]--;
    while (missing == 0) {
        if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
        int y = t.charAt(l);
        need[y]++;
        if (need[y] > 0) missing++;
        l++;
    }
}
System.out.println(bestLen > n ? "NONE" : t.substring(bestL, bestL + bestLen));
```

Java me `char` seedha array index ki tarah use hota hai. Yahan `int[128]` `HashMap<Character, Integer>` ko bade farak se harata hai: map har ginti ko `Integer` object me box karta hai, aur boxed values ke 4 · 10^5 updates dheeme hain aur kachra banate hain. Scan ke dauraan hum sirf `bestL` aur `bestLen` rakhte hain aur substring ant me ek baar kaatte hain, to loop ke andar koi string nahi banti.

**Complexity boxes.** Brute force O(n^2 · 26) hai. Kya sorting madad karegi? Nahi: letters apne order me rehne chahiye, kyunki tukda strip ki run hai. Kya length par binary search madad karega? Kar sakta hai, kyunki agar length `L` ka achha tukda hai to `L` se upar har length ka achha tukda hai; fixed window se 1 length check karna O(n) leta hai, to ye O(n log n) deta hai. Ye chalta hai, par zyada code hai aur akeli sliding window se dheema hai, jo O(n + m) hai.

## Code likho

Agar `need` aur `missing` ke rules saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `need` scan se pehle `p` se bhara hai, har copy ki 1 ginti, har kism ki 1 nahi?
- Kya `missing` `|p|` se shuru hota hai, `p` ki length se, alag letters ki ginti se nahi?
- Kya `missing--` sirf tab hota hai jab decrement se **pehle** `need[x] > 0` ho?
- Kya `missing++` sirf tab hota hai jab increment ke **baad** `need[y] > 0` ho?
- Kya best `while` ke **andar** record hota hai, `t[l]` wapas dene se pehle?
- Kya comparison strict hai, `<`, taaki tie pehle wala tukda rakhe?
- Kya "kuch nahi mila" asli jawab se alag pehchana jaata hai (`bestLen = n + 1`), aur kya `NONE` capitals me print hota hai?

**Input ke size ke baare me.** Strip aur word dono zyada se zyada 2 · 10^5 letters ke hain, kul lagbhag 400 KB. 2 tokens padhna har language me sasta hai, par C++ phir bhi `ios::sync_with_stdio(false)` se sync band karta hai, aur Java `BufferedReader` se padhta hai. Output 2 · 10^5 letters tak ki 1 line hai, ek baar print hoti hai.

**`need` negative kyun ho sakta hai.** Bahut si pehli koshishein `need[x]` ko 0 par rok deti hain ("hume 0 se kam copies nahi chahiye"). Tab window bhool jaati hai ki wo kitni extra copies rakhti hai. Jab extra copy jaati, `need[x]` 0 se 1 ho jaata aur `missing` badh jaata, jabki window ke paas abhi bhi kaafi copies hain. Negative values wo hisaab hain jo "ek extra copy gayi" ko "ek zaroori copy gayi" se alag batati hain.

**Ise brute force se jaancho.** Is loop par bharosa karne ka sabse tez tareeka stress test hai: 3 letters par 12 letters tak ki random strips banao, 4 letters tak ke random words, aur window hal ko brute force se milao. Sirf 3 letters ke saath repeats aur ties lagbhag har test me aate hain. Aisa loop `<=` tie bug, set bug aur record-before-shrink bug har ek ko kuch hi koshishon me pakad leta hai.

[[code-tabs]]

C++ aur Java code line dar line milte hain: `p` ko `need` me gino, `r` ko `t` par chalao, `while` se chhota karo, aur `NONE` ya tukda print karo. Python version `need` ke liye dictionary use karta hai, taaki neeche ka dry run sirf zaroori letters dikhaye, aur `need.get(x, 0)` un letters ke liye 0 deta hai jo usne nahi dekhe. C version dono strings fixed buffers me padhta hai aur jawab `fwrite` se print karta hai, aur JavaScript `need` ko `Int32Array(128)` me rakhta hai.

## Jaancho aur seekho

Chalo code Sample 1 par chalate hain. Dekho kaise har baar window achhi hone par left end aage koodta hai, aur kaunsi windows naya best banti hain.

[[visual:puzzle-cutout-dry-run]]

Best tukda length 8 se 7 aur 6 tak chhota hota hai, window `d` par tootti hai, phir 5 se 4 se 3 tak `add` par chhoti hoti hai. Aakhri achhi window, `dda`, ki bhi length 3 hai aur wo use replace nahi karti.

**Time complexity:** O(n + m), jahan `n = |t|` aur `m = |p|`. `p` ginna O(m) hai. Scan me `r` `n` baar badhta hai aur `l` kul milakar zyada se zyada `n` baar, har ek O(1) kaam ke saath. `n = m = 2 · 10^5` ke liye ye 10^6 se kam saade steps hain, brute force ke lagbhag 2 · 10^10 ke saamne.

**Space complexity:** O(1) extra: `need` table me 128 cells hain chahe input kitna bhi bada ho. Strings khud O(n + m) leti hain.

Dilchasp observations:

- **1 counter 26 comparisons ki jagah leta hai.** `missing` poori table ki haalat ko jod kar rakhta hai, aur har move par zyada se zyada 1 badalta hai, theek tab jab zaroori copy aati ya jaati hai.
- **0 se neeche `need` jaankari hai.** Ye window ki extra copies ginta hai. Ise 0 par rokna shrink step tod deta hai.
- **Longest aur shortest windows me farak hai ki record kahan hota hai.** Longest valid window ke liye hum window tooti hone tak shrink karte hain aur shrink ke baad record karte hain. Shortest valid window ke liye hum window valid hone tak shrink karte hain aur shrink ke andar record karte hain.
- **Ties comparison operator tay karta hai.** `r` badhne ke saath `<` sabse left wala rakhta hai aur `<=` sabse right wala. Code ka 1 character output tay karta hai.
- **Window ko kabhi `l <= r` nahi chahiye.** Khaali window me `p` ke letters nahi hote, to shrink khud ko khaali karne se pehle ruk jaata hai.

Humne kaise test kiya:

- Brute force ne har chhota test jaancha, jisme letters alphabet ke sirf 3 se 10 letters se liye gaye taaki repeats aur ties aam hon.
- Samples 1 se 3 set wali galti pakadte hain (`ad`, `ar`, `k`). Sample 1 `<=` tie rule (`dda`) aur shrink se pehle record (`dda`) bhi pakadta hai.
- Edge tests me alag text wala tie (`abxba`), aage se kaatni padne wali extra copy (`aaab`), poori strip jawab (`abba`), kaafi copies nahi (`aabb` ke saath `bbbb`), aur `t` se lamba `p` hai.
- Bade tests jinme akela `z` ant me hai, ya `z` hai hi nahi, start-dar-start walk ko 10 seconds se zyada chalaate hain.
- 2 · 10^5 letters ki strip jiske aage `a` aur ant me `c` hai poori strip print karti hai, sabse lamba possible output.

Aam galtiyan:

- `p` ke letters ka set use karna, to repeat letters sirf ek baar chahiye hote hain.
- `missing` ko alag letters ki ginti se shuru karna par har copy par ghataana.
- Window ko shrink loop se pehle record karna, ya sirf uske baad.
- `<=` se compare karna, jo tie par sabse right wala tukda chunta hai.
- `NONE` case bhool jaana, aur khaali line ya length `n + 1` ka bacha hua `substr` print karna.
- Java me garam loop ke andar `HashMap<Character, Integer>` use karna, jo sahi hai par `int[128]` se kaafi dheema.

Is chapter ke related problems: `shortest-with-all-kinds` (wahi shortest-window loop, par har kism ek baar chahiye aur kismein bade numbers hain, to table hash map ban jaati hai), `shortest-k-ones-window` (exact ginti wali shortest window, jahan ties tukde ke text se toot-te hain) aur `shortest-stretch-reach-target` (shortest window jahan "achha" matlab ek sum target tak pahunchta hai).

Interview follow-ups:

- **Agar letters bade aur chhote dono ho sakein to?** Kuch nahi badalta: `need[128]` pehle se har ASCII code cover karta hai. Unicode text ke liye code point se ginti ka hash map use karo.
- **Agar sabse chhota nahi, achhe tukdon ki ginti chahiye to?** Har `r` ke liye aakhri achhe `l` tak har start kaam karta hai, to shrink ke baad count me `l` jodo (jitne starts achhe the). 64-bit use karo, kyunki ye lagbhag `n^2 / 2` tak pahunch sakta hai.
- **Agar letters ka order bhi milna chahiye, subsequence ki tarah, to?** Tab ginti kaafi nahi. Ek aam tareeka aage scan karke `p` ka subsequence ki tarah match dhoondhta hai aur phir uske end se peeche scan karke start kasta hai, jo worst case me O(n · m) hai.
- **Agar tukda ghoom sakta hai, kyunki strip ek ring par chhapi hai, to?** `t` ko khud se jodo, doubled string par wahi loop chalao, aur `n` se lambe tukde chhod do.
- **Agar Kavya ko 1 fixed strip ke liye bahut se words `p` ka jawab dena ho to?** Is loop se har word O(n + m) leta hai. Har letter ki positions pehle se nikaalna sirf khaas cases me madad karta hai, to ye saaf bolo aur poochho kitne words hain.

**Revision card:** `p` se `need`, `missing = |p|`; `r` badhao (`missing--` sirf agar pehle `need[x] > 0`); jab tak `missing == 0`, strict `<` se record, `t[l]` wapas do (`missing++` agar `need` 0 se upar jaaye), `l++`; O(n + m); kuch record na ho to `NONE`.

**Shortest valid window ke liye "kya ye valid hai?" test 1 counter me rakho, aur jawab us loop ke andar record karo jo window chhoti karta hai, har letter wapas dene se pehle.**
