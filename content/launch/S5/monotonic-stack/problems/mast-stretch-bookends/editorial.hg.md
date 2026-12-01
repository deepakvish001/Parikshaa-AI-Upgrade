## Samasya

**Mast heights `h[1..n]` di hain; woh stretches `l..r` gino jinme `h[l] = h[r] = max(h[l..r])`: dono sire wale masts stretch ke sabse oonche hain (beech ke masts unke barabar ho sakte hain, par oonche nahi). Akele masts ginte hain. `n` `10^5` tak ho sakta hai, aur ginti `5000050000` tak ja sakti hai.**

```text
Input              Output
7                  9
5 3 5 6 5 2 5
```

7 akele masts, stretch `5 3 5` (masts 1 se 3) aur stretch `5 2 5` (masts 5 se 7): kul 9. Masts 1 aur 5 dono 5 hain, par unke beech ka 6 ooncha hai. Masts 1 aur 3 dono 5 hain aur beech me sirf ek 3 hai, to `5 3 5` ginta hai, aur yahi masts 5 aur 7 ke liye beech ke 2 ke saath sach hai.

## Samasya samjho

Seedhe code par mat koodo. Pehle ek system se samasya samjhoge to baad me galtiyan kam hongi.

> **Note:** Interview me code likhne se pehle sawaal poochho. "Maximum" wali ginti problems me zaroori sawaal hain "kya akela element ginta hai?", "agar beech ka element siron ke barabar ho to?" aur "ginti kitni badi ho sakti hai?". Har jawab final code ki ek line badalta hai.

Statement ko uske **key hisson** me todte hain:

- Stretch ek **lagaatar** block `l..r` hai; aise `n(n + 1) / 2` hain.
- Ye **bookended** hai jab `h[l] = h[r]` **aur** woh oonchaai stretch ka maximum ho.
- Beech ke masts siron ke **barabar** ho sakte hain. Sirf beech ka **strictly ooncha** mast stretch todta hai.
- **Akela mast** (`l = r`) bookended hai. To jawab hamesha kam se kam `n` hai. Uska pehla aur aakhri mast ek hi mast hai, aur woh mast sirf khud wale stretch ka zaroor sabse ooncha hai.
- Hum ek number print karte hain, **ginti**.

"Dono sire sabse oonche" me do shartein chhupi hain. Pehli, sire **barabar** hain: agar alag hote, to neecha wala sabse ooncha nahi hota. Doosri, **unke beech kuch ooncha nahi**. To bookended stretch hai "ek hi oonchaai ke do masts, jinke beech koi ooncha mast nahi", plus akele masts. Shart symmetric hai: agar mast `l` mast `r` se jud sakta hai, to `r` `l` se jud sakta hai. To farak nahi padta kis sire se ginein, bas har jodi apne theek ek sire par gini jaaye. Hum har jodi ko uske right sire par, left se chalte hue, ginenge.

Koi logic likhne se pehle, function ka dhaancha likhte hain jise hum bharenge:

```python
def bookend_stretches(h):
    # h: mast heights in order
    # return: the number of l <= r with h[l] == h[r] == max(h[l..r])
    ...
```

Andar kya hoga abhi nahi pata. Par jawab ki shakal dikhti hai: ye **barabar masts ki aisi jodiyon** ki ginti hai jo beech ke masts ke upar se ek doosre ko dekh sakti hain, plus `n`.

### Input ke baare me sawaal

- Kitne masts? **1 se `10^5` tak.**
- Kaunsi heights? **1 se `10^6` tak ke integers.**
- Kya heights dohra sakti hain? **Haan**, aur yahi poori baat hai: sirf barabar heights ek mast se lambe stretches banati hain.
- Kya line sorted hai? **Nahi.**
- Kya bahut ooncha mast kahin bhi aa sakta hai? **Haan**, aur woh line ko baant deta hai: ek mast se lamba koi bookended stretch apne siron se oonche mast ko paar nahi kar sakta. Poori line ka sabse ooncha mast sab kuch baant deta hai, sivaay uski apni oonchaai ke masts se bane stretches ke.

> **Note:** Sawaal chhote hain, par har jawab hal badal sakta hai. "Kya beech ka mast siron ke barabar ho sakta hai?" tay karta hai ki hamara stack barabar heights pop karega ya rakhega. Yahan jawab hai "barabari allowed hai", to barabar heights ko stack par **rehna** hai aur saath gina jaana hai.

### Tareeke ke baare me sawaal

- Kya har stretch jaanch sakte hain? **Sahi hai, par `5 · 10^9`.** Bahut dheema.
- Kya bas barabar heights ki jodiyan gin sakte hain? **Nahi.** Beech ka ooncha mast jodi tod deta hai. Yahi is problem ka jaal hai; hum ise fail hota dekhenge.
- Kya lesson ka koi stack idea fit hota hai? **Haan**: "beech ke sab ke upar se left dekhte hue, kaunse pehle ke elements abhi bhi dikhte hain?" Jo elements naya, ooncha element chhupa deta hai, woh hamesha ke liye phenk diye jaate hain.

### Kaam ke kram ke baare me sawaal

- Kya har stretch ko uske **right** sire par gin sakte hain? **Haan.** Har stretch ka theek ek right sira hai, to "mast `r` par khatam hone wale stretches" ko `r` par jodna har stretch ko ek baar ginta hai.
- Tab fixed `r` ke liye kaunse left sire `l` chalte hain? Jinme `h[l] = h[r]` aur beech koi ooncha mast nahi. Hamara tareeka theek inhi candidates ko taiyaar rakhega.

### Output ke baare me sawaal

- Sabse chhota jawab kya hai? **`n`**: sirf akele masts, jaise jab heights strictly badhti ya strictly girti hain.
- Sabse bada? **`n(n + 1) / 2`**, jab saare masts ki oonchaai ek ho: har stretch bookended hai. `n = 10^5` par ye `5000050000` hai, `2147483647` ke paar. **64-bit.**
- Kya jawab ek aur exact hai? **Haan**: ye saadi ginti hai, na modulus na chunaav. JavaScript numbers ise exact rakhte hain, kyunki ye `2^53` se kaafi neeche hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
h = 7
stretches: 7
answer 1
```

**Kyun ye example?** Ek mast, ek stretch. Ye jaanchta hai ki akele masts ginte hain.

```text
h = 4 4
stretches: 4, 4, 4 4
answer 3
```

**Kyun ye example?** Do barabar masts: dono akele aur jodi. Saare `2 · 3 / 2 = 3` stretches bookended hain.

```text
h = 4 9
stretches: 4, 9 (the pair 4 9 has different ends)
answer 2
```

**Kyun ye example?** Alag sire kabhi bookended jodi nahi banate. Sirf akele ginte hain.

```text
h = 5 3 5 6 5 2 5
answer 9
```

**Kyun ye example?** Ye pehla sample hai: 5 oonchaai ke chaar masts, par beech ka 6 unhe do-do ke do groups me baant deta hai. 5 ki saari jodiyan ginne par 6 jodiyan aati; asli sirf 2 hain.

```text
h = 3 1 2 2 1 3
answer 8
```

**Kyun ye example?** Ye doosra sample hai: ek badi jodi (3) ke **andar** ek jodi (2). Do 1 jodi nahi hain, kyunki unke beech ke 2 oonche hain.

Jo dikha use likh lete hain:

- Jawab `n` (akele masts) plus un jodiyon `l < r` ki ginti hai jinme `h[l] = h[r]` aur beech koi mast `h[l]` se ooncha nahi.
- Right sire par ginti: har mast `r` ke liye, pehle ke un masts `l` ki ginti chahiye jinki oonchaai barabar ho aur beech koi ooncha na ho.
- Agar mast `j` kisi baad wale mast `k` se neecha hai, to `j` kabhi `k` ke baad right sire wali jodi ka left sira nahi ban sakta: ooncha `k` unke beech khada hai. Is tarah "chhupe" masts bhulaye ja sakte hain.

### Brute force

Har left sire se right chalo chalte maximum ke saath aur milne wale sire gino:

```python
def bookend_stretches(h):
    total = 0
    for l in range(len(h)):
        top = 0
        for r in range(l, len(h)):
            top = max(top, h[r])
            if h[l] == top and h[r] == top:
                total += 1
    return total
```

Ye **`O(n^2)`** hai: `n = 10^5` par `5 · 10^9` kadam. Ek chatur version har `r` se **left** chalta hai aur pehle oonche mast par rukta hai. Random heights par woh jaldi rukta hai, par `10^5` barabar masts par koi mast kabhi ooncha nahi, to har walk shuru tak jaata hai: phir bhi `O(n^2)`. Hamare anti tests bilkul aisi lines hain. Random lines kyun nahi? 1 se `10^6` tak ki random heights par barabar heights kam hoti hain aur ooncha mast aksar paas hota hai, to peeche ka walk kuch kadam me ruk jaata hai, aur dheema tareeka tez dikhta hai. Tests ko us tareeke ke liye banana padta hai jise rokna hai: yahan, barabar heights ki lambi runs, ya bahut chhoti range ki heights, jahan walks lambe hain.

Isse tez kya ho sakta hai? Aam dabbe dekhte hain:

- Sorting ya oonchaai se grouping ke saath `O(n log n)`: grouping barabar masts dhoondhne me madad karti hai, par "beech koi ooncha nahi" jaanchne me nahi. Hamein har jodi ke liye ek range ka maximum chahiye hota.
- Har oonchaai ki ginti ke **hashtable** ke saath `O(n)`: tez, par beech ke oonche masts bhool jaata hai, jaisa agla galat raasta dikhata hai.
- **Stack** ke saath `O(n)`: sirf woh masts rakho jo left dekhte hue abhi bhi "dikhte" hain; ooncha mast apne peeche ka har neecha mast chhupa deta hai. Yahi hamara observation hai, to yahi dabba hai.

> **Note:** Abhi tay mat karo kaunsa observation kaam aayega; sab likh lo. Teesra observation, "baad ke oonche mast se chhupa mast bhulaya ja sakta hai", theek monotonic stack ka pop niyam hai.

**Galat raasta 1: barabar heights ki jodiyan gino.** Lubhaata hai: jo oonchaai `k` baar aaye, uske masts se bane `k(k + 1) / 2` stretches (do masts ya ek). Pehle sample par 5 4 baar aata hai: `4 · 5 / 2 = 10`, plus 3, 6 aur 2 me har ek ke liye 1: 13. Sahi jawab 9 hai. Jodiyan (1, 5), (1, 7), (3, 5) aur (3, 7) sab ke beech 6 hai. **Seekh: barabar sire zaroori hain, kaafi nahi. "Beech kuch ooncha nahi" wali shart hi is problem ko stack problem banati hai.**

**Galat raasta 2: akele masts bhool jaana.** Agar sirf jodiyan `l < r` ginein, to har jawab theek `n` kam hai. Chookna aasan hai, kyunki akela mast "do siron wala stretch" nahi lagta. Statement ise saaf kehta hai, aur pehla example ise jaanchta hai. **Seekh: jab paribhasha `l ≤ r` kahe, to `l = r` wala case jawab ka hissa hai.**

### Optimal

Masts par left se right chalo. Un masts ka stack rakho jo aage ke right siron ke liye **abhi bhi** left sire ban sakte hain. Woh kaun hain? Mast `j` abhi bhi left sira ban sakta hai agar ab tak ka koi baad wala mast usse ooncha nahi. Agar koi baad wala mast `k` ooncha hai, to har aage ke right sire `r > k` ke liye mast `k` `j` aur `r` ke beech khada hai, `h[j]` se ooncha, to jodi `(j, r)` toot gayi. To:

**Niyam 1:** jab naya mast `x` aata hai, stack par har woh mast jo `x` se **strictly neecha** hai hamesha ke liye chhup jaata hai. Use pop karo.

Stack par jo bacha woh apne baad ke kisi mast se neecha nahi: neeche se upar heights kabhi nahi badhti. Barabar heights saath baith sakti hain; unhe ek entry `(height, count)` me **group** karte hain. Tab stack par heights neeche se upar strictly girti hain, aur har entry batati hai ki us oonchaai ke kitne masts abhi bhi left sire ki tarah kaam ke hain.

**Niyam 2:** pop ke baad, agar top ki oonchaai `x` jitni hai, to `x` us group me judta hai: `count + 1`. Warna `x` naya group `(x, 1)` shuru karta hai.

**Niyam 3:** `x` par **khatam** hone wale bookended stretches ki ginti `x` ke group ka count hai, `x` ke judne ke baad. Is count me `x` khud (akela mast) aur us oonchaai ka har pehle ka mast jo abhi bhi dikhta hai, shaamil hai: theek valid left sire.

Ye theek valid left sire kyun hain? `h[l] = x` wala ek pehle ka mast `l` lo.

- Agar `l` aur `x` ke beech koi mast `x` se ooncha nahi, to `l` kabhi pop nahi hua (woh sirf strictly oonche mast se pop hota hai), to woh stack par `x` oonchaai ke group me hai. Gina gaya.
- Agar beech ka koi mast `k` `x` se ooncha hai, to `k` ne aane par `l` ko (ya `l` ke group ko) pop kar diya. Jab `x` aata hai, `k` (ya `k` jitna kam se kam ooncha kuch) abhi bhi stack par hai, jahan `l` tha uske upar, to `x` naya group shuru karta hai ya kisi naye group me judta hai jisme `l` nahi. Nahi gina gaya.

Aur alag oonchaai ke masts kabhi `x` ke group me nahi hote. To ginti bilkul sahi hai.

Ye raha pehle sample `5 3 5 6 5 2 5` par walk. Stack neeche se upar `height(count)` ki tarah likha hai.

```text
mast  x   pops            stack after         adds   total
1     5   -               5(1)                1      1
2     3   -               5(1) 3(1)           1      2
3     5   3(1)            5(2)                2      4
4     6   5(2)            6(1)                1      5
5     5   -               6(1) 5(1)           1      6
6     2   -               6(1) 5(1) 2(1)      1      7
7     5   2(1)            6(1) 5(2)           2      9
answer 9
```

Mast 3 par 3 pop hota hai (5 se neecha) aur mast 3 mast 1 ke group me judta hai: count 2, to yahan do stretches khatam hote hain, akela `5` aur `5 3 5`. Mast 4 par 6 5 ka poora group pop kar deta hai: masts 1 aur 3 hamesha ke liye chhup gaye. Mast 5 par 6 ke neeche 5 ka naya group shuru hota hai. Mast 7 par 2 pop hota hai aur mast 7 mast 5 ke group me judta hai: phir count 2. 6 ke aar-paar ki jodiyan kabhi nahi aati.

Iski tulna `4 1 4 3 4 1 4` se karo, jahan 4 oonchaai ke chaar masts ke beech sirf neeche masts hain:

```text
mast  x   pops            stack after         adds   total
1     4   -               4(1)                1      1
2     1   -               4(1) 1(1)           1      2
3     4   1(1)            4(2)                2      4
4     3   -               4(2) 3(1)           1      5
5     4   3(1)            4(3)                3      8
6     1   -               4(3) 1(1)           1      9
7     4   1(1)            4(4)                4      13
answer 13
```

4 se ooncha kabhi kuch nahi aata, to 4 ka group kabhi pop nahi hota aur uska count 4 tak badhta hai. 4 wale `1 + 2 + 3 + 4 = 10` jodte hain, teen neeche masts har ek 1: 13. Yahan 4 ki har jodi bookended hai, jo theek neeche ka "tukde" wala nazariya bataata hai: `k = 4` masts wala ek tukda, oonchaai 4.

Aur doosra sample, `3 1 2 2 1 3`:

```text
mast  x   pops            stack after         adds   total
1     3   -               3(1)                1      1
2     1   -               3(1) 1(1)           1      2
3     2   1(1)            3(1) 2(1)           1      3
4     2   -               3(1) 2(2)           2      5
5     1   -               3(1) 2(2) 1(1)      1      6
6     3   1(1), 2(2)      3(2)                2      8
answer 8
```

2 ki jodi mast 4 par gini jaati hai. Do 1 kabhi ek group me nahi hote: mast 3 (ek 2) ne doosre 1 ke aane se pehle pehla 1 pop kar diya. Mast 6 par 3 se neecha sab pop hota hai aur mast 6 mast 1 ke group me judta hai: bahari jodi `3 ... 3`.

> **Note:** Barabar values ko `(value, count)` me group karna barabari wale monotonic stacks ki aam trick hai. Ye stack ko strictly monotonic rakhti hai aur "kitne barabar elements dikhte hain?" ko top se padhe ek number me badal deti hai.

**Galat raasta 3: barabar heights bhi pop karna.** Agar pop condition `top ≤ x` hoti, to barabar mast group me judne ki jagah use pop kar deta, aur har group ka count 1 rehta. Har mast 1 jodta, aur jawab hamesha `n` hota: koi jodi nahi. `top < x` ke saath barabar masts bachte hain aur gine jaate hain. **Seekh: pop ki tulna tay karti hai ki "chhupna" kya hai. Yahan barabar mast kuch nahi chhupata, kyunki siron ke beech barabari allowed hai.**

**Galat raasta 4: 32-bit ginti.** Saare masts barabar hon to stack ek group rakhta hai jiska count `1, 2, 3, ..., n` badhta hai, aur total `n(n + 1) / 2` hai. `n = 10^5` par ye `5000050000` hai. Java ya C++ me `int` total ghoom jaata hai. **Seekh: sabse bada jawab sabse "barabari wale" input se aata hai; counter ko usi ke liye size karo.**

Stack ke vaade ko saaf likh kar saabit bhi karte hain, kyunki poora tareeka usi par tika hai.

**Invariant.** Masts `1..r` process karne ke baad stack har us oonchaai `v` ke liye ek group rakhta hai jiska kam se kam ek **dikhne wala** mast ho, jahan mast `j ≤ r` dikhta hai agar `j + 1..r` me koi mast usse strictly ooncha na ho. Group ka count `v` oonchaai ke dikhne wale masts ki ginti hai, aur groups position ke kram me hain, heights neeche se upar strictly girti.

*Shuruaat:* zero masts ke liye khaali stack sahi hai. *Kadam:* oonchaai `x` wala mast `r + 1` aata hai. `x` se strictly neecha har dikhne wala mast dikhna band karta hai, kyunki `x` ab uske baad hai aur ooncha; aise saare masts top ke groups me hain (heights top ki taraf girti hain), aur hum theek unhi groups ko pop karte hain. `x` ya usse oonche masts dikhte rehte hain, kyunki `x` unse ooncha nahi. Mast `r + 1` khud dikhta hai (uske baad abhi kuch nahi). Agar naye top ki oonchaai `x` hai, to woh us group me judta hai; warna naya group shuru karta hai, jo apne neeche ke sab se neecha hai. Invariant phir sach hai.

Aur mast `l` right sire `r + 1` ke liye theek tab valid left sira hai jab `h[l] = x` aur beech kuch `x` se ooncha nahi, yaani theek tab jab `l` kadam `r + 1` ke baad `x` oonchaai ka dikhne wala mast ho (`l = r + 1` milakar). Yahi top group ka count hai. To tareeka sahi hai.

**Gin-ne ka doosra tareeka, pehle ko jaanchne ke liye.** Ek oonchaai `v` fix karo. `v` oonchaai ke masts dekho, aur line ko `v` se **oonche** har mast par kaat do. Ek tukde ke andar `v` oonchaai ke masts sab aapas me jodi bana sakte hain, kyunki unke beech kuch ooncha nahi. Agar ek tukde me `v` oonchaai ke `k` masts hain, to woh `k(k + 1) / 2` bookended stretches deta hai (jodiyan aur akele). Alag tukdon ke `v` oonchaai ke masts kabhi jodi nahi banate.

Pehle sample par 5 masts 1, 3, 5, 7 par hai, aur akela ooncha mast mast 4 ka 6 hai. To tukde `{1, 3}` aur `{5, 7}` rakhte hain: `3 + 3 = 6` stretches. 3, 6 aur 2 ek-ek baar aate hain: `1 + 1 + 1`. Kul 9. Wahi jawab, oonchaai se grouping karke. Ye tareeka sahi hai, par har oonchaai ke liye "beech ke oonche masts" dhoondhne me extra kaam chahiye (jaise oonchaai se sort karke kaat ke points rakhna). Stack ye sab ek pass me karta hai: group ka pop hona **hi** oonche mast se kaatna hai, aur group ka count current tukde ka `k` hai, ek-ek mast badhta. Tukda badhte hue `1, 2, ..., k` jodna theek `k(k + 1) / 2` deta hai.

Isse stack ke counts ek vaakya me samajh aate hain: **group ka count current tukde me us oonchaai ke masts ki ginti hai**, woh tukda jo pichhle oonche mast ke baad shuru hua.

Do chhor wali lines niyamon ko thos banati hain. `2 2 2 2 2 2` par kabhi kuch pop nahi hota; ek group count 6 tak badhta hai, aur total `1 + 2 + 3 + 4 + 5 + 6 = 21 = 6 · 7 / 2` hai. `5 4 3 2 1` par bhi kabhi kuch pop nahi hota, par har mast count 1 ke saath apna group shuru karta hai, aur total `5` hai: sirf akele. `1 2 3 4 5` par har mast apne pehle wale ko pop karta hai, stack me kabhi ek se zyada group nahi, aur total phir `5` hai.

**Galat raasta 5: har mast ki ek stack entry, aur sirf top gino.** Grouping ke bina stack har mast ki ek entry rakhta hai, barabar heights saath-saath (sirf strictly neeche wale pop karke). Tab oonchaai `x` ke naye mast ke top par kai barabar entries hoti hain, aur sahi ginti unki ginti hai. Sirf top ginna "1 plus saare dikhne wale barabar masts" ki jagah "1 ya 2" deta hai. Barabar entries par neeche chal kar sab ginna sahi hai, par `10^5` barabar masts par woh walk har mast `O(n)` hai, kul `O(n^2)`. Grouping us walk ko ek number padhne me badal deti hai. **Seekh: jab stack par bahut barabar cheezein jamein, unhe count ke saath ek cheez ki tarah rakho.**

Pseudocode:

```text
stack = empty                       # pairs (height, count), heights strictly falling
total = 0
for x in h:
    while stack not empty and top.height < x:
        pop
    if stack not empty and top.height == x:
        top.count += 1
    else:
        push (x, 1)
    total += top.count
return total
```

Har mast zyada se zyada ek baar push hota hai (naye group ki tarah ya judkar) aur har group zyada se zyada ek baar pop hota hai, to walk **`O(n)`** hai.

Isse poora walk linear kyun banta hai? `while` loop ek mast ke liye kai groups pop kar sakta hai, jo mehenga lagta hai. Par har group ek baar banta hai (jis mast ne use shuru kiya) aur zyada se zyada ek baar pop hota hai. To poore walk me kul pops zyada se zyada bane groups jitne, yaani zyada se zyada `n`. Har mast ka ek push ya badhaav jodo, aur kul kaam zyada se zyada `2n` stack operations hai, pops chahe jaise baante hon.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya pop `<` (strictly neecha) use karta hai, taaki barabar heights rahein? Haan.
- Pop ke baad kya barabar oonchaai ka check **naye** top par hota hai? Haan.
- Kya count total me jodne se **pehle** badhaya jaata hai, taaki mast khud shaamil ho? Haan; isi tarah akele masts gine jaate hain.
- Kya counts aur total 64-bit hain? Haan. Ek group ka count zyada se zyada `n` hai, par total `5 · 10^9` tak.
- Kya total top group (jisme `x` abhi juda ya shuru kiya) se padha jaata hai? Haan.

Hum do parallel arrays rakhte hain, groups ki heights ke liye `st_h` aur unke counts ke liye `st_c`. C aur Java me ye `top` index ke saath saade arrays hain, zyada se zyada `n` entries. Heights `int` me aati hain; counts bhi aa sakte (count zyada se zyada `n` hai), par hum unhe 64-bit rakhte hain taaki `total += count` me types na milein. Input `10^5` tak numbers ki ek line hai; har language ke tez readers ise aaraam se sambhaalte hain.

Code se pehle ek aakhri check: doosre sample par mast 6 par joda gaya count 2 hai. Yani akela mast 6 aur mast 1 se mast 6 tak ka stretch. Mast 1 abhi bhi 3 ke group me hai kyunki beech 3 se ooncha kuch nahi aaya; beech ke 1 aur 2 mast 6 ne khud pop kiye, jo mast 1 ke liye maayne nahi rakhta. Pop naye mast se **neeche** masts hataata hai, kabhi woh barabar wale nahi jinse woh jodi banata hai.

[[code-tabs]]

Code kuch hi lines hai. Sochna "right sire par gino", "ooncha mast apne peeche ka har neecha mast chhupata hai" aur "barabar walon ko group karo" me tha.

> **Note:** Stack ke counts "is oonchaai ke kitne masts ab tak aaye" nahi, balki "kitne abhi bhi dikhte hain" hain. Ooncha mast group pop karke dikhne wali ginti reset kar deta hai; baad me usi oonchaai ka naya group phir 1 se shuru hota hai. Galat raasta 1 ka hashtable yahi nahi keh paata tha.

## Jaancho aur seekho

Pehle sample par code ko chalta dekho: har mast ke baad stack ke groups, aur wahan khatam hone wale stretches ki ginti.

[[visual:mast-bookends-dry-run]]

### Time complexity kya hai?

Har mast zyada se zyada ek push (ya ek badhaav) karata hai, aur har group zyada se zyada ek baar pop hota hai. Time complexity **`O(n)`** hai, `n = 10^5` par lagbhag `2 · 10^5` saade kadam.

```text
method                      10^5 equal masts
every stretch               about 5 * 10^9 steps
walk back from every mast   about 5 * 10^9 steps
stack of groups             about 2 * 10^5 steps
```

Paanchon references `10^5` masts par asli kaam ke kuch milliseconds me chalte hain; zyaadatar samay input padhne me jaata hai. Dheeme tareeke, iske ulat, barabar line par `5 · 10^9` kadam karte hain, jo koi language time limit me nahi kar sakti.

### Space complexity kya hai?

Worst case me `O(n)`: strictly girti line har mast ko apna group rakhti hai. Grouping ke saath barabar masts ki line ko sirf ek entry chahiye.

### Dilchasp observations

- Bookended stretch barabar masts ki aisi jodi hai jo beech ke masts ke upar se ek doosre ko "dekhte" hain, queue me ek doosre ko dekh sakne wale logon jaisa idea, par barabar heights **nahi** rokti.
- Jawab `n + (number of good pairs)` me toot-ta hai. Akele masts ginti ka "diagonal" hain; unhe alag jaanchna kaam ka hai.
- Stack ke counts total se zyada dete hain: mast `r` par joda count `r` par khatam hone wale bookended stretches ki ginti hai. Ye numbers print karna "har mast se kitne pehle ke masts jud sakte hain?" ka jawab deta hai.
- Heights sirf tulna ke zariye maayne rakhti hain. Har oonchaai dugni karna, ya heights ko unke rank se badalna, wahi jawab deta hai.
- Stack ko masts ki positions kabhi nahi chahiye, sirf heights aur counts. Is chapter ki stack problems me ye kam hota hai, jahan widths naapne ke liye indices rakhe jaate hain. Yahan kuch naapa nahi jaata; hum sirf ginte hain.
- Ye lesson jaisa "maximum se contribution" count nahi. Wahan har subarray uske maximum ko diya jaata tha aur borders do walks se milti thi. Yahan stretch tabhi chalta hai jab uska maximum **dono** siron par ho, to zyaadatar subarrays chalte hi nahi, aur hum chalne walon ko seedha unke right siron par ginte hain. Ek hi "maximum" ke baare me alag sawaalon ko alag grouping chahiye.
- Problem "queue me kitne log ek doosre ko dekh sakte hain" ke kareeb hai: wahan do log ek doosre ko dekhte hain agar beech koi chhote wale se lamba na ho. Hamari shart sakht hai: dono ki oonchaai barabar honi chahiye. Groups ka stack dono sambhaalta hai; sirf kya gina jaata hai woh badalta hai.
- Har mast kam se kam 1 (khud) aur zyada se zyada apni position jitna (saare pehle ke masts barabar aur dikhte) jodta hai. To jawab hamesha `n` aur `n(n + 1) / 2` ke beech hai, dono seemaayein strictly badhti aur saari barabar lines se aati hain.
- Bahut ooncha mast reset button hai: woh har group pop karta hai, aur uske pehle ka kuch bhi uske baad ke kisi se jodi nahi bana sakta, sivaay kam se kam utne oonche masts ke. Kai oonchi "deewaron" wali lines alag tukdon me bant jaati hain, aur jawab tukdon ka jod hai.
- Samay ka worst case (barabar masts) stack size ka best case hai (ek group), aur stack size ka worst case (strictly girta) jawab ka best case hai (sirf `n`).

### Aam galtiyan

- Beech ke oonche masts jaanche bina barabar heights ki jodiyan ginna: pehle sample par 9 ki jagah 13.
- Akele masts bhoolna: har jawab `n` kam.
- Barabar heights pop karna (`≤`): koi jodi kabhi nahi gini jaati.
- `int` total: `10^5` barabar masts `5000050000` dete hain.
- Count badhane se **pehle** use jodna: har mast khud ko bhoolta hai, akele masts bhoolne jaisa.
- Groups ki jagah har mast ki ek stack entry rakhna, aur phir sirf top entry ginna: stack me neeche ke barabar masts chhoot jaate hain. (Har mast ki entry ke saath top ki saari barabar entries ginni padti hain, jo dheema ho sakta hai.)
- Har mast se peeche chalna: sahi, par barabar masts par `O(n^2)`.
- Galat taraf pop karna, jaise "jab tak top **ooncha** hai pop": tab stack badhti heights rakhta hai, aur chhota mast lambe ko chhupata hai, jo masts ke vyavhaar ka ulta hai. Tulna likhne se pehle do masts aur unke beech ek ooncha mast bana kar dekho.

Kitna bharosa kar sakte hain? Brute force ke khilaaf **stress test**: 12 tak masts ki hazaaron random lines, heights 1 se 3 (bahut barabariyan aur unke beech bahut "deewarein" laane ke liye). Chaaron galat idea kuch lines me fail ho jaate hain. Barabar masts ki lines bhi jodo, jahan jawab theek `n(n + 1) / 2` hona chahiye.

Bade tests kaise bane hain? Sirf 1 se 3 (aur 1 se 2) heights wale `10^5` masts ki lines, taaki groups baar-baar bante, tootte aur phir bante rahein; `10^5` barabar masts, jahan jawab sabse bada mumkin hai aur har mast se peeche chalna sabse dheema; barabar oonchi "deewaron" aur unke beech random neeche masts wali lines, taaki deewarein kai neeche masts ke upar se jodi banayein; aur girti line, jahan har mast apna group hai aur stack sabse gehra hota hai.

> **Note:** Seekhne ke vigyan se: is problem ke baad khud ko ek vaakya me samjhao ki stack group ke count ka matlab kya hai. "Pichhle oonche mast ke baad us oonchaai ke masts ki ginti" aisa vaakya hai. Agar aap ise keh sako, to usi se code dobara bana sakte ho.

### Hamare tests kaunse edge cases jaanchte hain

Ek mast, do barabar aur do alag masts, dono siron par sabse oonchi heights, badhti aur girti lines, sab barabar, do barabar groups ko baantta ooncha mast, beech me neeche masts wale chaar barabar masts, ooncha mast aane par khatam hone wale groups, teen barabar masts, oonchi jodi ke andar neechi jodi, `10^5` barabar masts (`5000050000`), barabar heights ki lambi runs, unke beech random masts wali barabar oonchi "deewarein", kabhi-kabhi bahut oonche masts, aur aisi lines jahan har mast se peeche chalne me time khatam ho jaata hai.

### Interview follow-ups

- "Beech ke masts siron se **strictly** neeche hone chahiye." Tab do barabar masts jinke beech ek aur barabar mast ho, jodi nahi, to sirf **sabse paas** ka dikhne wala barabar mast `x` se jodi bana sakta hai. Akele mast ke liye 1 jodo, plus 1 agar top group ki oonchaai `x` ho, aur phir us group ko `(x, 1)` se badlo: purane barabar masts ab `x` ne khud chhupa diye. `3 1 3 1 3` par ye 8 ki jagah `5 + 2 = 7` deta hai: bahari jodi beech ke 3 se toot jaati hai.
- "Ek doosre ko dekh sakne wale masts ki jodiyan gino, jahan mast doosre ko dekhta hai agar beech kuch dono me **neeche wale** se ooncha na ho." Ab alag jodiyan bhi ginti hain. Har naya mast apne pop kiye har mast ko, barabar oonchaai wale top group ko, aur neeche ek oonche mast ko (agar ho) dekhta hai. Groups ka wahi stack ise `O(n)` me ginta hai.
- "Har mast ke liye print karo ki kitne bookended stretches us par khatam hote hain." Sirf jod ki jagah jode gaye counts print karo. Pehle sample par woh counts `1 1 2 1 1 1 2` hain, aur unka jod jawab 9 hai.
- "Heights ek-ek karke badalti hain, aur har badlaav ke baad ginti poochhi jaati hai." Badlaav door ki jodiyan bana ya tod sakta hai; dobara nikaalna har badlaav par `O(n)` hai. Tez tareekon ko segment trees chahiye jo har range ka maximum aur woh kitni baar aata hai rakhein; bahut mushkil vishay.
- "Woh stretches gino jinke dono sire **minimum** hon." Har tulna ulti karo: strictly oonche masts pop karo, barabar group karo.
- "Sirf kam se kam do masts wale stretches gino." Ye jawab minus `n` hai. Paribhasha ke chhote badlaav aksar jawab ko ek aasan term se khiskaate hain; tareeka badalne se pehle jaancho ki koi jaani ginti ghataayi ja sakti hai ya nahi.
- "Masts ek gol ghere me khade hain." Tab stretch ghoom kar aa sakta hai. Ek tareeka ghere ko sabse oonche mast par kaatna hai, jise neeche masts ka koi bookended stretch paar nahi kar sakta, aur baaki ko line ki tarah lena; sabse oonchi oonchaai ke masts se bane stretches ko alag dhyan chahiye, kyunki woh kaat ke paar ghoom sakte hain.
- "Sabse lamba bookended stretch." Har group ke liye uske **pehle** dikhne wale mast ki position yaad rakho. Jab mast kisi group me jude, us pehle mast se naye tak ka stretch yahan khatam hone wala sabse lamba bookended stretch hai. Best lambai rakho. Phir bhi `O(n)`.
- "Har mast ke liye, kitne bookended stretches us se **shuru** hote hain?" Wahi stack right se chalao; mast `l` par joda count tab `l` se shuru hone wale stretches ki ginti hai. Tareeka dono dishaon me chalana har mast ke dono numbers deta hai.

**Reflection naye idea ko purane se jodta hai: lesson ka stack har us element ko phenkta tha jise naya, bada element chhupa deta hai, aur yahan barabar heights ko count ke saath ek entry me group karna usi stack ko ek counter bana deta hai, to har mast `O(1)` me padh leta hai ki uske left me kitne barabar masts abhi bhi dikhte hain.**
