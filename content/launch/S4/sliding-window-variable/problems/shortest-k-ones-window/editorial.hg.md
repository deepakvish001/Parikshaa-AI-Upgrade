## Samasya

**`0`s aur `1`s ki ek string `s` aur ek number `k` diya hai. Un sabse chhote substrings ko dekho jinme theek `k` characters `1` hain. Unme se wo print karo jo dictionary order me sabse chhota hai, ya `NONE` agar `s` me `k` se kam ones hain.**

```
Input:
13 3
0101010011001

Output:
10011
```

Jalte diye (`1`s) jagah 2, 4, 6, 9, 10 aur 13 par hain. Theek 3 jalte diyon wale jitna ho sake kase hisse `10101`, `101001`, `10011` aur `11001` hain. Sabse chhoti length 5 hai, jo `10101`, `10011` aur `11001` ki hai, aur inme dictionary order me sabse chhota `10011` hai.

## Samasya samjho

Is problem me 2 niyam ek ke upar ek rakhe hain, aur niyamon ka order matter karta hai. Chalo inhe alag karte hain.

- **Niyam 1, ginti:** hisse me **theek** `k` jalte diye dikhne chahiye. Kam se kam `k` nahi, zyada se zyada `k` nahi: theek `k`.
- **Niyam 2, length:** niyam 1 paas karne wale saare hisson me sirf **sabse chhote** allowed hain.
- **Niyam 3, tie-break:** sabse chhoton me wo pattern chuno jo **dictionary order me pehle** aata hai, jahan `0` `1` se pehle aata hai.

Niyam 3 sirf **same length** wale hisson ko compare karta hai. Ye zaroori hai: dictionary order me `1001` `11` se pehle aata hai, par `11` chhota hai, to niyam 2 `1001` ko pehle hi bahar kar chuka hai. Pehle length, phir text.

Same length ke 2 patterns par dictionary order kaise chalta hai? Dono ko left se padho. Pehli jagah jahan wo alag hain, wahan jiske paas `0` hai wo chhota hai. `10101` aur `10011` ke liye: dono `10` se shuru hote hain, aur teesre character par `10101` me `1` hai jabki `10011` me `0`. To `10011` chhota hai.

> **Note:** Barabar length ke 0/1 patterns ke liye "dictionary order me sabse chhota" matlab: wo pattern jiska **pehla** farak `0` hai. Kahani me, ye wo photo hai jiske pehle jalte diye ke baad sabse lamba andhera gap hai, left se gap dar gap compare karke.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k and s -> slide a window with exactly k ones -> keep the best candidate -> print it or NONE
```

### Input ke sawaal

- `s` kitni lambi hai? **1 se 2 · 10^5 characters tak.**
- `k` kitna bada hai? **1 se 100 tak.** Ye jaan-boojhkar chhota hai, aur hum dekhenge kyun ye matter karta hai.
- Kya `k` `1`s ki ginti se zyada ho sakta hai? **Haan.** Tab jawab `NONE` hai.
- Kya `s` saari `0`s ya saari `1`s ho sakti hai? **Haan, dono.** Saare `0`s `NONE` dete hain. Saare `1`s ek line me `k` ones dete hain.

### Output ke sawaal

- Kya print karte hain? **Pattern khud**, `s` ka ek hissa, uski position nahi.
- Wo kitna lamba ho sakta hai? **Poori `s` tak**, 2 · 10^5 characters, jab `1`s door-door hon.
- Agar 2 sabse chhote hisson ka same pattern ho to? **Tab jawab wahi pattern hai.** Farak nahi padta hum unme se kaunsa maan rahe hain.
- Kya jawab `0` se shuru ho sakta hai? **Hum dikhayenge ki kabhi nahi hota.**

Ab task saaf hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples haath se dekhte hain.

**Example 1:** `s = 0101010011001`, `k = 3` → `10011`.

**Kyun ye example?** Isme 3 alag patterns wale 3 sabse chhote hisse hain, aur sabse chhota pehla nahi hai. Jo program pehla sabse chhota hissa rakhta hai wo `10101` print karta hai. String `0` se bhi shuru hoti hai, aur agar hum laaparwaah hon to kuch candidates apne aage `0`s le kar chalenge.

**Example 2:** `s = 10010`, `k = 3` → `NONE`.

**Kyun ye example?** Sirf 2 diye jal rahe hain, to kisi hisse me 3 nahi ho sakte. Program ko dhyaan dena hoga ki kuch nahi mila aur khaali line ki jagah `NONE` print karna hoga.

**Example 3:** `s = 00100100`, `k = 2` → `1001`.

**Kyun ye example?** Isme jawab ke dono taraf `0`s hain. Dono jalte diyon wala koi bhi hissa jagah 3 se 6 tak cover karta hai. Unke aas-paas ke andhere diye jodne se bhi theek 2 jalte diye rehte hain, par hissa lamba ho jaata hai. Jo window apne aage ke `0`s nahi kaatti wo yahan `001001` print karti hai.

**Example 4:** `s = 1100011`, `k = 2` → `11`.

**Kyun ye example?** Dono sabse chhote hisse `11` hain, same pattern, to todne ke liye koi asli tie nahi. Isme candidate `10001` bhi hai, jo dictionary order me `11` se chhota hai par lamba hai. Jo program sirf text compare karta hai wo `10001` print karta hai.

Chalo index 0 se shuru karte hain aur Example 1 dheere se hal karte hain. String ko 0 se index karo:

| index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| s | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 1 | 1 | 0 | 0 | 1 |

`1`s indexes 1, 3, 5, 8, 9 aur 12 par hain. Theek 3 wale hisse me is list ke 3 **lagaataar** `1`s hone chahiye, aur koi doosra `1` nahi. Indexes 1, 3, 5 wale 3 `1`s lo. Unke aas-paas sabse kasa hissa `s[1..5] = 10101` hai. Hum index 0 wala `0` ya 6 aur 7 wale `0`s jod sakte the, aur ginti phir bhi 3 rehti, par hissa sirf badhta.

To sabse kase hisse theek "ek `1` se uske baad ke doosre `1` tak" hain:

- `1`s 1, 3, 5 par: `s[1..5] = 10101`, length 5.
- `1`s 3, 5, 8 par: `s[3..8] = 101001`, length 6.
- `1`s 5, 8, 9 par: `s[5..9] = 10011`, length 5.
- `1`s 8, 9, 12 par: `s[8..12] = 11001`, length 5.

Sabse chhoti length 5 hai. `10101`, `10011` aur `11001` me, `10011` ke saath pehla farak `10101` ke liye pattern ke index 2 par aur `11001` ke liye index 1 par hai, aur dono baar `10011` ke paas `0` hai. To `10011` jeetta hai.

Observations:

- **Sabse chhota hissa `1` se shuru aur `1` par khatam hota hai.** Agar wo `0` se shuru hota, to wo `0` kaatne se theek `k` ones rehte aur hissa chhota hota. Ant par bhi yahi baat hai. Kyunki `k ≥ 1`, shuru aur khatam karne ke liye kam se kam 1 `1` hai.
- **To candidates kam hain.** Har ek apne pehle `1` se tay hota hai: "`i`-th `1` se `(i + k - 1)`-th `1` tak". Kul `m` ones ke saath `m - k + 1` candidates hain, ya koi nahi agar `m < k`.
- **Barabar length ke candidates sirf apne `1`s ke beech ke gaps me alag hote hain.** `10101` ke gaps 1 aur 1 hain; `10011` ke gaps 2 aur 0. Jis pattern ka pehla alag gap **bada** hai wo dictionary order me chhota hai, kyunki lamba gap wahan `0` rakhta hai jahan doosre ka agla `1` hai.
- **Lesson ka window idea candidates ko order me dhoondhta hai.** Right end badhao, bahut `1`s hone par left se hatao, aur aage ke `0`s hatao.

**Pehle ek galat mod.** Aam shortest-window loop window tab record karta hai jab wo strictly chhoti ho. Ise Example 1 par chalao: `10101` length 5 ke saath record hota hai, `101001` lamba hai, `10011` ki length 5 strictly chhoti nahi, aur `11001` ki bhi. Program `10101` print karta hai. **Par ye galat jawab deta hai!** Statement sabse chhoton me sabse chhota pattern maangta hai, aur `10011 < 10101`. **Seekh: jab tie ka niyam text ke baare me ho, to length par strict `<` kaafi nahi. Barabar length par 2 patterns compare karo.**

**Ek doosra galat mod.** Koi "theek `k`" ke liye lesson wali window likhta hai: jab tak `k` se zyada ones hain chhota karo, aur jab theek `k` hon aur right end `1` ho, window record karo. Example 3 par window index 0 se badhti hai. Jab `r = 5`, usme 2 ones hain aur `s[5] = 1`, to `s[0..5] = 001001` record hota hai, aur kuch aur kabhi nahi milta. **Par ye galat jawab deta hai!** Window se kabhi aage ke `0`s hatane ko kaha hi nahi gaya, kyunki ginti kabhi `k` se upar gayi hi nahi. **Seekh: "theek `k` ones" left end tay nahi karta. Sabse chhoti window ko apne aage ke `0`s bhi kaatne hote hain, jo ek doosra shrink step hai.**

### Brute force

Seedha tareeka har start try karta hai. Start `i` se `j` ko right chalao aur `1`s gino. Jab ginti `k` se upar jaaye, ruko. Jab bhi ginti theek `k` ho, tukda `s[i..j]` ek valid hissa hai: use best se milao, pehle length se aur phir text se.

```
best = none
for i = 0 .. n - 1:
    ones = 0
    for j = i .. n - 1:
        if s[j] == '1': ones++
        if ones > k: break
        if ones == k:
            piece = s[i..j]
            if best is none or (length, text) of piece < (length, text) of best:
                best = piece
print best, or NONE
```

Ye sahi hai, kyunki theek `k` ones wala har hissa dekha jaata hai, aur comparison theek statement ka niyam hai.

Ye kitna dheema hai? Ek line dekho jisme theek `k` jalte diye faile hue hain. Pehle `1` se pehle ke start se walk kabhi `k` ones se upar nahi jaata, to wo ant tak chalta hai. Pehle `1` ke baad ke start se sirf `k - 1` ones bache hain, to wo bhi ant tak chalta hai. Har start ant tak chalta hai: `n = 2 · 10^5` ke liye lagbhag `n^2 / 2 = 2 · 10^10` steps. Har valid tukda copy aur compare bhi hota hai, jo `n` tak aur steps le sakta hai. Hamare hidden tests ki yahi shakal hai (aur `k` se kam ones wali lines bhi, jahan kuch milta hi nahi), aur is brute force ka C++ version unpar 1 second ki limit ke saamne 10 seconds se zyada chalta hai.

Barbaadi kahan hai? Ye jo bhi tukda dekhta hai uske ends par lagbhag hamesha extra `0`s hain, to wo kabhi sabse chhota hissa nahi. Aur har naya start abhi-abhi gine `1`s bhool jaata hai.

### Optimal

1 window `s[l..r]` aur uske andar ke `1`s ki ginti `ones` rakho.

1. `r` ko 1 se **badhao**. Agar `s[r]` `1` hai, `ones++`.
2. **Bahut zyada?** Jab tak `ones > k`, `s[l]` hatao (agar wo `1` hai, `ones--`) aur `l++`.
3. **Aage ke `0`s kaato.** Jab tak `l ≤ r` aur `s[l]` `0` hai, `l++`. Sabse chhota hissa kabhi `0` se shuru nahi hota, to ye `0`s kisi baad wali window ke aage bhi kabhi kaam ke nahi.
4. **Candidate?** Agar `ones == k` aur `s[r]` `1` hai, to window `1` se shuru hoti hai (step 3), `1` par khatam hoti hai, aur usme theek `k` ones hain: wo candidate hai.
5. **Compare karo.** `length = r - l + 1` lo. Candidate jeetta hai agar `length < best_len`, ya agar `length == best_len` aur text ke roop me `s[l..r]` best pattern se chhota hai.

Loop ke baad best pattern print karo, ya `NONE` agar `best_len` abhi bhi `n + 1` hai.

Chalo Example 1 index 0 se chalate hain, `k = 3` ke saath.

- `r = 0`: `s[0] = 0`. `ones = 0`. Aage ke `0`s kaato: `l = 1`.
- `r = 1`: ek `1`, `ones = 1`. `r = 2`: ek `0`. `r = 3`: ek `1`, `ones = 2`. `r = 4`: ek `0`.
- `r = 5`: ek `1`, `ones = 3`, aur `s[5] = 1`: candidate `s[1..5] = 10101`, length 5. Ye pehla hai, to best `l = 1`, length 5.
- `r = 6`, `r = 7`: `0`s, koi candidate nahi kyunki `s[r] = 0`.
- `r = 8`: ek `1`, `ones = 4 > 3`. `s[1] = 1` hatao: `ones = 3`, `l = 2`. Index 2 wala `0` kaato: `l = 3`. Candidate `s[3..8] = 101001`, length 6: lamba, koi badlaav nahi.
- `r = 9`: ek `1`, `ones = 4`. `s[3]` hatao: `ones = 3`, `l = 4`. `0` kaato: `l = 5`. Candidate `s[5..9] = 10011`, length 5, barabar. `10011` ko `10101` se milao: pehla farak teesre character par hai, `0` ke saamne `1`. To `10011` jeetta hai: best `l = 5`.
- `r = 10`, `r = 11`: `0`s.
- `r = 12`: ek `1`, `ones = 4`. `s[5]` hatao: `l = 6`. 6 aur 7 wale `0`s kaato: `l = 8`. Candidate `s[8..12] = 11001`, length 5. `10011` se milao: doosre character par, `1` ke saamne `0`. Ye haarta hai.

Jawab `s[5..9] = 10011` hai. Ye haath wale run se milta hai, aur window ne theek wahi 4 candidates dhoondhe jo humne list kiye the.

**Ye saare candidates kyun hain?** Har us `r` par jo `1` hai aur 2 shrink steps ke baad `ones == k` hai, window hataaye gaye ones ke baad ke pehle `1` se `r` tak chalti hai, to usme theek wo `k` ones hain jo `r` par khatam hote hain. Lagaataar `k` `1`s ka har group kisi index `r` wale `1` par khatam hota hai, aur us `r` par window theek wahi group hai. To har candidate ek baar dikhta hai.

**Comparisons kitna kharch karte hain?** Ye wo hissa hai jise dhyaan chahiye. Length `L` ke 2 patterns ka ek comparison `L` steps tak leta hai. Barabar length ke kitne comparisons ho sakte hain, aur wo kitne lambe hain? Ye rahi khaas baat: **length `L` (sabse chhoti length) ke kisi bhi hisse me zyada se zyada `k` ones hain.** Agar usme `k + 1` hote, to uske pehle `1` se uske `k`-th `1` tak ke hisse me theek `k` ones hote aur wo `L` se chhota hota, jo namumkin hai. Ab ek fixed position `p` kisi sabse chhote candidate ke andar tabhi hai jab wo candidate `p` par khatam hone wali `L` positions me kisi `1` se shuru ho. Un `L` positions me zyada se zyada `k` ones hain, to `p` zyada se zyada `k` sabse chhote candidates ke andar hai. Isliye saare sabse chhote candidates ki lengths jodne par zyada se zyada `k · n` aata hai. Har comparison zyada se zyada naye candidate ki length padhta hai, to saare comparisons milakar zyada se zyada `k · n = 100 · 2 · 10^5 = 2 · 10^7` steps lete hain. Isiliye `k` 100 tak seemit hai. Lambe candidates ke saath comparisons kabhi nahi hote, kyunki hum text sirf barabar length par compare karte hain, aur best length sirf girti hai.

**Gap view, karke dekho.** Har candidate ko uske jalte diyon ke beech ke andhere gaps ki list ki tarah likho. `10101` `[1, 1]` hai, `10011` `[2, 0]` hai aur `11001` `[0, 2]` hai. Saari 3 gap lists ka jod 2 hai, kyunki saare 3 patterns ki length 5 hai aur 3 ones. Patterns compare karna gap lists ko left se compare karne jaisa hai, jahan **bada** pehla gap jeetta hai: `[2, 0]` `[1, 1]` ko harata hai kyunki 2 > 1, aur `[2, 0]` `[0, 2]` ko harata hai kyunki 2 > 0. Bada kyun? Gap 2 wala pattern `100` dikhata hai jahan gap 1 wala `101` dikhata hai, to pehle ke paas `0` hai jahan doosre ke paas `1`. Ye view ye bhi batata hai ki same length ke 2 candidates ka text kab same hai: theek tab jab unki gap lists barabar hon.

**Aage ke `0`s kaatna baad ki windows ke liye safe kyun hai?** Jab `l` ek `0` ke upar se koodta hai, kya kisi baad wali window ko wo `0` wapas chahiye ho sakta hai? Sirf tab jab koi baad wala candidate usse shuru ho, aur koi candidate `0` se shuru nahi hota. To jab ek `0` window ke aage ho, wo hamesha ke liye ja sakta hai. Aage wale `1` par ye baat nahi chalti: wo tab tak rehta hai jab tak ginti `k` se upar na jaaye.

To poora hal window ke liye O(n) plus comparisons ke liye O(k · n) hai: worst case me O(n · k), aur zyaadatar inputs par kaafi kam.

> **Note:** 2 patterns **jagah par** compare karo, nayi strings banaye bina. C++ me `s.compare(l, len, s, bestL, len)` ye karta hai, C me `memcmp`, Java me `char[]` par ek chhota loop. Har candidate ke liye `substring` banana utne hi steps leta hai par 2 · 10^5 tak kam umar wali strings bhi banata hai.

**C++.**

```cpp
int ones = 0, l = 0, bestLen = n + 1, bestL = 0;
for (int r = 0; r < n; r++) {
    if (s[r] == '1') ones++;
    while (ones > k) {
        if (s[l] == '1') ones--;
        l++;
    }
    while (l <= r && s[l] == '0') l++;
    if (ones == k && s[r] == '1') {
        int length = r - l + 1;
        if (length < bestLen || (length == bestLen && s.compare(l, length, s, bestL, length) < 0)) {
            bestLen = length;
            bestL = l;
        }
    }
}
if (bestLen > n) cout << "NONE\n";
else cout << s.substr(bestL, bestLen) << '\n';
```

`s.compare(pos1, len1, str, pos2, len2)` strings ke 2 hisson ko bina copy kiye compare karta hai aur pehla chhota ho to negative number deta hai. Doosre `while` me `l <= r` matter karta hai: jab `s[r]` ek `0` hai aur window me koi `1` nahi, to loop warna `r` ke aage chala jaata.

**Java.**

```java
int ones = 0, l = 0, bestLen = n + 1, bestL = 0;
for (int r = 0; r < n; r++) {
    if (s[r] == '1') ones++;
    while (ones > k) {
        if (s[l] == '1') ones--;
        l++;
    }
    while (l <= r && s[l] == '0') l++;
    if (ones == k && s[r] == '1') {
        int length = r - l + 1;
        if (length < bestLen || (length == bestLen && smaller(s, l, bestL, length))) {
            bestLen = length;
            bestL = l;
        }
    }
}
System.out.println(bestLen > n ? "NONE" : new String(s, bestL, bestLen));

static boolean smaller(char[] s, int a, int b, int len) {
    for (int i = 0; i < len; i++) {
        if (s[a + i] != s[b + i]) return s[a + i] < s[b + i];
    }
    return false;
}
```

Yahan `s` ek `char[]` hai (`toCharArray()` se), to `s[i]` padhna saada array access hai. `smaller` 2 barabar patterns ke liye `false` deta hai, to barabar pattern best ko replace nahi karta, jo dono tarah theek hai kyunki print hone wala text same hai.

**Complexity boxes.** Brute force O(n^2) steps plus copying hai. Kya hum candidates sort kar sakte hain? `m` candidate strings sort karna `L` tak length ke O(m log m) comparisons leta hai, jo 1 best rakhne se zyada kaam hai. Kya suffix array har candidate O(1) me compare kar sakta hai? Haan, aur wo bound se `k` hata deta hai, par use banana is problem ki zaroorat se kahin zyada code hai jab tak `k ≤ 100`.

## Code likho

Agar 2 shrink steps aur comparison ka niyam saaf hain, to code chhota hai. Pehle sanity checks:

- Kya pehla `while` left se sirf tab hataata hai jab tak `ones > k`?
- Kya doosra `while` aage ke `0`s kaatta hai, condition me `l <= r` ke saath?
- Kya candidate sirf tab record hota hai jab `ones == k` **aur** `s[r]` `1` ho?
- Kya pehle length compare hoti hai, aur text sirf tab jab lengths barabar hon?
- Kya text comparison jagah par hota hai, nayi strings ke bina?
- Kya kuch na milne par (`bestLen` abhi bhi `n + 1`) `NONE` print hota hai?

**Input ke size ke baare me.** String me 2 · 10^5 tak characters hain, lagbhag 200 KB, aur jawab bhi utna hi lamba ho sakta hai. 3 tokens padhna jaldi hai, par C++ phir bhi `ios::sync_with_stdio(false)` use karta hai, aur jawab ant me 1 call se ek baar print hota hai.

**Peeche ke `0`s bhi kyun nahi kaatte?** Wo kabhi candidate ka hissa nahi hote: hum sirf tab record karte hain jab `s[r]` ek `1` ho, to `0`s par khatam hone wali window dekhi hi nahi jaati. Jab agla `1` aata hai, wo `0`s window ka andar ka hissa ban jaate hain, jo bilkul sahi hai.

**Ise brute force se jaancho.** 14 characters tak ki strings, 1 se 4 tak `k`, aur lagbhag aadhe chance wale `1`s ke saath stress loop saare 3 galat hal jaldi pakad leta hai. Tie rule ko aksar chhoone ke liye chhote random gaps se strings bhi banao, taaki kai candidates ki same length aur alag patterns hon.

[[code-tabs]]

C++ aur Java code kadam-kadam milte hain. C version text comparison ke liye `memcmp` aur jawab print karne ke liye `fwrite` use karta hai. JavaScript version ek chhote loop me `charCodeAt` se compare karta hai, aur Python version 2 slices compare karta hai, jo unhe copy karta hai; ye phir bhi `k · n` bound ke andar hai, aur neeche ka dry run Python reference ke peeche chalta hai.

## Jaancho aur seekho

Chalo code Sample 1 par chalate hain. Dekho kaise left end hataaye gaye `1` aur uske baad ke `0`s ke upar se koodta hai, aur har candidate ka faisla kaise hota hai.

[[visual:diya-photo-dry-run]]

Candidates `10101`, `101001`, `10011` aur `11001` ke roop me nikalte hain. Pehla best banta hai, doosra lamba hai, teesre ki length same aur pattern chhota hai, aur chautha apne doosre character par haarta hai.

**Time complexity:** worst case me O(n · k): window ke liye O(n), kyunki `l` aur `r` har ek zyada se zyada `n` baar chalte hain, plus sabse chhoti length ke candidates ke beech zyada se zyada `k · n` character comparisons. `n = 2 · 10^5` aur `k = 100` ke liye ye lagbhag 2 · 10^7 saade steps hain, brute force ke lagbhag 2 · 10^10 ke saamne.

**Space complexity:** string ke alawa O(1): kuch integers. Jawab seedha `s` se print hota hai.

Dilchasp observations:

- **Sabse chhota matlab "ek `1` se ek `1` tak".** Kisi bhi end ka koi `0` kaata ja sakta hai, to candidates apne pehle `1` se tay hote hain.
- **Exact-count windows ko 2 shrink steps chahiye.** Ek "bahut zyada `1`s" ke liye, aur ek aage ke bekaar `0`s ke liye.
- **Pehle length, phir text.** Dictionary order me lambi string pehle aa sakti hai, to comparison ko text se pehle length check karni chahiye.
- **Chhota text matlab lamba pehla gap.** Same length ke candidates me pehla alag gap faisla karta hai, aur lamba gap jeetta hai.
- **Comparison ke kharch ka saaf bound hai.** Sabse chhoti length ke kisi bhi hisse me zyada se zyada `k` ones hain, to har position zyada se zyada `k` sabse chhote candidates ke andar hai, aur saare comparisons zyada se zyada `k · n` lete hain.

Humne kaise test kiya:

- Brute force ne har chhota test jaancha, chhote random gaps se bani strings samet, taaki alag patterns ke ties aam hon.
- Sample 1 pehla sabse chhota hissa rakhna (`10101`) aur aage ke `0`s rakhna (`010011`) pakadta hai.
- `11` ke bagal me `10001` jaise candidates wale edge tests length se pehle text compare karna pakadte hain.
- Bina `1` wali, ya `k` se kam wali lines `NONE` check karti hain.
- Theek `k` jalte diyon wali, ya `k - 1` wali, 2 · 10^5 diyon ki lines start-dar-start walk ko 10 seconds se zyada chalaati hain.
- `k = 100` ke saath saare `1` wali line length 100 ke 2 · 10^5 candidates banati hai, sabse zyada allowed comparison kaam, aur tez rehti hai.
- Jin lines me sirf pehla aur aakhri diya jalta hai wo poori string print karti hain, sabse lamba output.

Aam galtiyan:

- Pehla sabse chhota hissa rakhna, tie par koi text comparison nahi.
- Aage ke `0`s kaatna bhool jaana, to window sabse chhoti nahi.
- Length pehle check kiye bina patterns ko text ki tarah compare karna.
- `0` par khatam hone wali windows record karna.
- Har candidate aur har comparison ke liye naya `substring` banana.
- `NONE` bhool jaana aur khaali line print karna.

Is chapter ke related problems: `min-window-all-letters` (shortest window jahan "valid" matlab letters ke bag ko cover karna, sabse left wale tie rule ke saath), `count-k-odd-subarrays` (theek `k` odd numbers wali windows ginna, iska ginti wala rishtedaar) aur `longest-ones-after-k-flips` (zyada se zyada `k` zeros wali longest window).

Interview follow-ups:

- **Agar `k` `n` jitna bada ho sake to?** Bound `k · n` `n^2` ban jaata hai. Candidates ko unki gap lists se hashing aur pehle farak par binary search se compare karo, ya `s` ka suffix array banao; dono lagbhag O(n log n) dete hain.
- **Agar dictionary order me sabse bada pattern chahiye to?** Comparison ulat do. Dhyaan do ki bada pattern matlab **chhota** pehla gap.
- **Agar sirf sabse chhote hisse ki length chahiye to?** Tab comparison nahi chahiye: ye `1`s ki positions `pos` par `pos[i + k - 1] - pos[i] + 1` ka minimum hai, O(n) me.
- **Agar ye chahiye ki kitne hisson me theek `k` ones hain (koi bhi length)?** Lesson ki tarah 64-bit counts ke saath `atMost(k) - atMost(k - 1)` use karo.
- **Agar diye ek talaab ke chaaron taraf circle me khade hon to?** `s` do baar likho, sirf zyada se zyada `n` length ki windows rakho, aur wahi loop chalao.

**Revision card:** `r` badhao; jab tak `ones > k`, `s[l]` hatao; aage ke `0`s kaato; candidate jab `ones == k` aur `s[r] == '1'`; rakho agar chhota hai, ya barabar length aur jagah par compare kiya chhota text; O(n · k); kuch na mile to `NONE`.

**Jab window sabse chhoti honi chahiye aur tie uske text se toot-ta hai, to pehle har candidate ko jitna ho sake kasa banao, phir text se pehle length compare karo, aur gino ki comparisons kitna kharch karte hain.**
