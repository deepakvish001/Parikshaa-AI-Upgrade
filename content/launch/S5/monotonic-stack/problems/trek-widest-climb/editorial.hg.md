## Samasya

**Chalne ke kram me checkpoints ki altitudes `a[1..n]` di hain; un pairs `i < j` par sabse bada `j − i` dhoondho jinme `a[i] ≤ a[j]`. Aisa koi pair na ho to 0 print karo. Ek trek me `10^5` checkpoints ho sakte hain.**

```text
Input              Output
1                  5
7
7 3 9 4 2 5 3
```

Checkpoints 2 aur 7 dono ki altitude 3 hai. End ooncha nahi, par kam se kam utna ooncha hai, to woh width `7 − 2 = 5` ki chadhaai banate hain, sabse chaudi.

## Samasya samjho

Seedhe code par mat koodo. Pehle ek system se samasya samjhoge to baad me galtiyan kam hongi.

> **Note:** Interview me code likhne se pehle sawaal poochho. Pair wali problems me sab kuch tay karne wale sawaal hain "kya pair kram me hona chahiye?", "kya tulna strict hai?" aur "koi pair na ho to kya print karein?". Har ek final code ki ek line badalta hai.

Statement ko uske **key hisson** me todte hain:

- Chadhaai checkpoints ka ek **pair** hai, start `i` end `j` se **pehle**.
- Shart **`a[i] ≤ a[j]`** hai: barabar oonchaai wala end ginta hai. Ye barabari ka niyam hai, aur ye maayne rakhta hai.
- `i` aur `j` ke **beech** kya hota hai, maayne nahi rakhta. Chadhaai ek ghaati me utar kar wapas upar aa sakti hai.
- Hamein **sabse chaudi** chadhaai chahiye, sabse bada `j − i`, sabse oonchi nahi.
- **Koi chadhaai nahi** matlab 0 print karo. Ek checkpoint, ya poore raaste strictly girta trek, me koi nahi hoti.

Koi logic likhne se pehle, function ka dhaancha likhte hain jise hum bharenge:

```python
def widest_climb(a):
    # a: altitudes in walking order
    # return: the largest j - i with i < j and a[i] <= a[j], or 0
    ...
```

Andar kya hoga abhi nahi pata. Par input ek list hai, output ek number, aur size, `10^5` checkpoints, saare `5 · 10^9` pairs dekhne ko mana karta hai.

### Input ke baare me sawaal

- Kitne treks? **`10^4` tak**, kul milakar **zyada se zyada `10^5`** checkpoints.
- Kya trek me ek checkpoint ho sakta hai? **Haan.** Tab koi pair nahi: 0 print karo.
- Altitudes kya hain? **1 se `10^6` tak ke integers.** Sirf unka kram maayne rakhta hai.
- Kya altitudes dohra sakti hain? **Haan**, aur barabar altitudes chadhaai banati hain.
- Kya trek sorted hai? **Nahi.** Woh aazaadi se upar-neeche jaata hai.

> **Note:** Sawaal chhote hain, par har jawab hal badal sakta hai. "Kya barabar end ginta hai?" tay karta hai ki hamara loop `<=` kahega ya `<`. Jab bhi problem do values ki tulna kare, ye poochho.

### Tareeke ke baare me sawaal

- Kya saare pairs jaanch sakte hain? **Sahi hai, par `n(n − 1) / 2` pairs**, `10^5` checkpoints par lagbhag `5 · 10^9`. Bahut dheema.
- Kya lesson ka "next higher checkpoint" jawab hai? **Nahi**, aur hum dekhenge kyun: hamein sabse door ka end chahiye, sabse paas ka nahi.
- Kya altitudes sort kar sakte hain? **Seedhe nahi**, kyunki widths positions par nirbhar hain. Positions rakh kar sorting phir bhi madad kar sakti hai; ye idea hum "better" tareeke ki tarah milenge.

### Kaam ke kram ke baare me sawaal

- Kya start end se pehle aana chahiye? **Haan**, `i < j`. Ulta padha pair alag pair hai, aur `a[j] ≤ a[i]` utraai hogi, chadhaai nahi.
- Kya trek ko dono ends se dekh sakte hain? **Haan.** Checkpoints par ek baar left se aur ek baar right se chalne se kuch nahi rokta. Tez tareeka isi aazaadi ka use karta hai.

### Output ke baare me sawaal

- Sabse chhota jawab kya hai? **0**, jab koi chadhaai nahi.
- Sabse bada jawab kya hai? **`n − 1`**, jab pehla checkpoint aakhri se ooncha nahi. `10^5` checkpoints par ye `99999` hai, jo `int` me aata hai.
- Har trek ke liye ek number, input ke kram me.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
a = 3 3
pair (1, 2): 3 <= 3, width 1
answer 1
```

**Kyun ye example?** Sabse chhoti chadhaai, aur ye barabari ka niyam use karti hai. `<=` ki jagah `<` wala hal yahan 0 print karta hai.

```text
a = 5 4 3 2
every pair goes down
answer 0
```

**Kyun ye example?** Iska koi jawab hi nahi. Dheeme search ke liye ye sabse bura case bhi hai: har pair jaanchna padta hai, aur koi kaam nahi karta.

```text
a = 9 8 7 6 5 9
pair (1, 6): 9 <= 9, width 5
answer 5
```

**Kyun ye example?** Jawab bilkul pehla aur bilkul aakhri checkpoint use karta hai, jinki altitude barabar hai, beech me neeche ke points ke saath. Jo tareeka sirf paas ke oonche checkpoints dekhe, use ye kabhi nahi dikhega.

```text
a = 7 3 9 4 2 5 3
candidates: (1, 3) width 2, (2, 7) width 5, (5, 6) width 1, (5, 7) width 2 ...
answer 5
```

**Kyun ye example?** Ye pehla sample hai. Best start na pehla checkpoint hai na sabse neecha (sabse neecha 2 hai, checkpoint 5 par). Ye checkpoint 2 ka 3 hai, aakhir ke barabar 3 ke saath.

Jo dikha use likh lete hain:

- Fixed start `i` ke liye best end **aakhri** checkpoint `j > i` hai jisme `a[j] ≥ a[i]`. `i` ke paas wale ends bure hain.
- Jo start kisi pehle wale checkpoint se **ooncha** hai, uski kabhi zaroorat nahi: pehla, neecha wala har us end ke saath chaudi chadhaai banata hai jo uske liye kaam karta hai.
- To kaam ke starts aage chalte hue **neeche aur neeche** hote jaate hain. Isme monotonic stack ki khushboo hai.

### Brute force

Har pair jaancho:

```python
def widest_climb(a):
    best = 0
    for i in range(len(a)):
        for j in range(i + 1, len(a)):
            if a[i] <= a[j]:
                best = max(best, j - i)
    return best
```

Ye **`O(n^2)`** hai. Ek seedha sudhaar: har `i` ke liye `j` ko door right se jaancho aur pehle kaam karne wale end par ruko, ya jaise hi `j − i` `best` ko na hara sake. Ye kai random treks par madad karta hai. Par strictly girte trek par, jaise `5 4 3 2`, koi end kabhi kaam nahi karta aur `best` 0 rehta hai, to har pair phir bhi jaancha jaata hai. `10^5` checkpoints par ye lagbhag `5 · 10^9` checks hain, aur hamare anti tests bilkul aise hi treks hain.

Isse tez kya ho sakta hai? Aam dabbe dekhte hain:

- **Sorting** ke saath `O(n log n)`: checkpoints ko altitude se sort karo, unki positions rakh kar. Unhe neeche se upar chalo aur ab tak dekhi sabse chhoti position yaad rakho. Jab position `j` wale checkpoint par pahunchte hain, pehle dekha har checkpoint ooncha nahi, to uske liye best start ab tak ki sabse chhoti position hai. Ye sahi hai, agar barabar altitudes position se sort hon. Ye ek asli **better** tareeka hai. Sample par, altitude aur phir position se sort karke, checkpoints `2@4, 3@1, 3@6, 4@3, 5@5, 7@0, 9@2` ki tarah aate hain. Ab tak ki sabse chhoti position 4, 1, 1, 1, 1, 0, 0 chalti hai, aur widths `position − smallest` 0, 0, 5, 2, 4, 0, 2 hain. Best 5 hai. Sahi, sort ki wajah se `O(n log n)` me.
- **Stack** ke saath `O(n)`: trek par ek ya do walks, har checkpoint ek baar push aur pop. Hamara observation "kaam ke starts neeche aur neeche hote hain" yahin ishaara karta hai.

> **Note:** Abhi tay mat karo kaunsa observation kaam aayega; sab likh lo. Yahan sorting wala aur stack wala dono idea kaam karte hain. Stack ek log factor se jeet-ta hai aur sort nahi maangta, isliye ye is chapter ka tareeka hai.

**Galat raasta.** Lesson ne "next greater element" sikhaya. To har start `i` ke liye uska **agla** checkpoint `a[j] ≥ a[i]` ke saath kyun na lein, aur unme sabse chauda? `7 3 9 4 2 5 3` par checkpoint 2 ke 3 jitna kam se kam ooncha agla end theek baad wala 9 hai: width 1. Asli best saathi bilkul aakhir ka 3 hai, width 5. Next greater element **sabse paas** ka end dhoondhta hai, aur hamein **sabse door** ka chahiye. Is trek par ye galat idea 2 print karta hai. **Seekh: "next greater" "kitni jaldi?" ka jawab deta hai, "kitni door?" ka nahi. Jab problem sabse door ka saathi maange, socho kaunse starts maayne rakhte hain aur ends ko doosri taraf se chalao.**

### Optimal

Do idea, ek starts ke liye aur ek ends ke liye.

**Idea 1: sirf girte starts maayne rakhte hain.** Ek start `i` lo. Agar koi pehle wala checkpoint `k < i` me `a[k] ≤ a[i]` hai, to `i` start ki tarah bekaar hai: jo end `j` `i` ke liye kaam karta hai (`a[i] ≤ a[j]`) woh `k` ke liye bhi karta hai (`a[k] ≤ a[i] ≤ a[j]`), aur `j − k > j − i`. To sirf woh checkpoints rakhne layak hain jo **apne pehle har checkpoint se strictly neeche** hain. Left se chalte hue, `i` ko push karo agar woh aakhri push hue start se neecha hai. Push hui values neeche se upar strictly girti hain.

`7 3 9 4 2 5 3` par ye positions 1, 2 aur 5 (0-based 0, 1, 4) par starts deta hai, altitudes 7, 3, 2 ke saath. Ye raha pehla walk kadam-kadam:

```text
i  a[i]  lower than the last start?   stack after
0  7     stack empty, push            0(7)
1  3     3 < 7, push                  0(7) 1(3)
2  9     9 < 3? no                    0(7) 1(3)
3  4     4 < 3? no                    0(7) 1(3)
4  2     2 < 3, push                  0(7) 1(3) 4(2)
5  5     5 < 2? no                    0(7) 1(3) 4(2)
6  3     3 < 2? no                    0(7) 1(3) 4(2)
```

Checkpoints 2, 3, 5 aur 6 (0-based) starts ki tarah chhod diye gaye. Har ek ke pehle ek checkpoint hai jo ooncha nahi: 9 ke pehle 7 aur 3 hain, 4 ke pehle 3, 5 ke pehle 3 aur 2, aur aakhri 3 ke pehle index 1 ka 3 aur 2. Jo bhi chadhaai ye shuru kar sakte, ek pehla start usse behtar karta hai.

**Idea 2: ends ko right se aazmao.** Ab `j` ko aakhri checkpoint se pehle tak chalao. Stack ka top dekho, sabse neecha start, jo sabse baad me push hua tha. Agar `a[top] ≤ a[j]`, to `j` is start ka **sabse door** ka end hai (`j` ke right ka har end pehle aazmaya gaya aur iske liye fail hua, warna hum ise tab hi pop kar dete). To `j − top` likho, aur start ko **pop** karo: koi baad wala end, aur left me, ise chaudi chadhaai nahi de sakta. Jab tak naya top bhi `a[j]` ke neeche fit ho, pop karte raho. Jab top `a[j]` se ooncha ho, ruko aur agle `j` par jao.

Pehle bahut oonche top par ruk kyun sakte hain? Stack me uske neeche ke starts aur bhi oonche hain (values top ki taraf strictly girti hain), to woh bhi `a[j]` ke neeche fit nahi hote.

Pop karna surakshit kyun hai? Start stack se tabhi nikalta hai jab use apna sabse door ka end mil jaaye. Baad me aane wala har end usse paas hai, to sirf patli chadhaai de sakta hai.

Ye raha `7 3 9 4 2 5 3` par doosra walk (0-based indices; stack indices ko unki altitudes ke saath rakhta hai):

```text
j  a[j]  stack before          pops (width)                 best
6  3     0(7) 1(3) 4(2)        4: 6-4 = 2, 1: 6-1 = 5        5
5  5     0(7)                  -                            5
4  2     0(7)                  -                            5
3  4     0(7)                  -                            5
2  9     0(7)                  0: 2-0 = 2                   5
1  3     empty                 -                            5
0  7     empty                 -                            5
answer 5
```

`j = 6` par, altitude 3: top start ki altitude 2 hai, theek, width 2, pop. Agle start ki altitude 3 hai: `3 <= 3`, theek, width 5, pop. Agla 7 hai, bahut ooncha, ruko. `<=` ki jagah `<` ke saath walk 3 par ruk jaata aur width 5 kabhi nahi likhta. Phir index 1 ka 3 strictly oonche end ka intezaar karta, index 5 ka 5 paata, aur sirf width 4 leta. **Tulna `<=` hi honi chahiye, bilkul jaise statement kehta hai "kam se kam utna ooncha".**

Walk jaldi ruk bhi sakta hai: stack khaali hote hi pop karne ko kuch nahi bachta, to loop ka baaki hissa kuch nahi karta. Hamara code loop ko saada rakhta hai aur chalne deta hai; iski keemat sirf `O(n)` hai.

Doosre sample ka aakhri trek, `1 9 9 9 2`, bhi chalate hain, taaki bilkul pehle end par pop dikhe. Pehla walk sirf index 0 (altitude 1) rakhta hai: baad ka har checkpoint 1 se ooncha hai. Doosra walk `j = 4`, altitude 2, se shuru hota hai. Top start ki altitude 1 hai, aur `1 <= 2`, to width `4 − 0 = 4` likhi jaati hai aur stack khaali. Jawab 4 hai, poora trek. Beech ke teen 9 kabhi maayne nahi rakhte: chadhaai sirf apne do ends dekhti hai.

Ab doosre idea ko dhyan se saabit karte hain, kyunki yahi kadam tareeke ko tez banata hai. Stack par koi start `s` lo aur maan lo `f` uska **sabse door** ka achha end hai, sabse bada `j > s` jisme `a[s] ≤ a[j]`. Hamein dikhana hai ki walk `s` ko theek `j = f` par pop karta hai, na pehle na baad me.

- **Pehle nahi.** Har `j > f` me `f` ke chunaav se `a[j] < a[s]` hai. To jab tak `j > f`, `s` ke liye shart `a[s] <= a[j]` jhooth hai. Kya `s` top par na ho tab pop ho sakta hai? Nahi, stack sirf apna top pop karta hai.
- **Baad me nahi.** Jab `j = f`, kya `s` top par hai? Stack par `s` ke upar ka har start `s` se neecha hai (values top ki taraf girti hain). Agar aisa start `u` `j = f` par abhi bhi hai, to `a[u] < a[s] ≤ a[f]`, to `u` `a[f]` ke neeche fit hota hai aur usi `while` loop me pehle pop hota hai. To jab tak loop `s` tak pahunchta hai, uske upar sab ja chuke hain, aur `s` width `f − s` ke saath pop hota hai.

To har kaam ka start apne sabse door ke end ke saath judta hai, aur un pairs me sabse achha jawab hai.

**Doosra galat raasta.** Agar hum ends ko **left** se chalaayein, usi stack ke saath? Bilkul pehla end, altitude 7 wala `j = 0`, teeno starts ke upar fit hota hai, to sabko pop kar deta hai, widths 0 ya usse kam ke saath. Jab door ka end `j = 6` aata hai, stack khaali hai, aur jawab 5 ki jagah 0 aata hai. Pop tabhi surakshit hai jab har baad ka end paas ho, aur ye tabhi sach hai jab ends right se aayein. **Seekh: pop ka matlab hai "ye element khatam". Pakka karo ki walk ka kram use sach me khatam karta hai.**

Pseudocode:

```text
stack = empty
for i in 0 .. n - 1:
    if stack empty or a[i] < a[top]:
        push i                       # a new, strictly lower start
best = 0
for j in n - 1 down to 0:
    while stack not empty and a[top] <= a[j]:
        best = max(best, j - top)
        pop
return best
```

Har index zyada se zyada ek baar push aur ek baar pop hota hai, to poori cheez **`O(n)`** hai.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya pehla walk sirf **strictly** neeche checkpoints push karta hai (`a[i] < a[top]`)? Haan. Barabar wala push karna nuksaan nahi karta par bekaar hai: pehla barabar start hamesha behtar hai.
- Kya doosra walk `n − 1` se 0 tak jaata hai? Haan.
- Kya pop condition `<=` use karti hai? Haan, barabar end ginta hai.
- Kya width `j − top` hai, end minus start? Haan. Ye 0 ya negative sirf un pops ke liye ho sakti hai jo `j` ke kisi start tak pahunchne ya use paar karne ke baad hote hain, aur aisi widths kabhi `best` ko nahi haraati, jo 0 se shuru hota hai. Har start pehle apne sabse door ke end par pop hota hai, jaisa saboot ne dikhaya, to koi asli chadhaai nahi khoti.
- Kya `best` 0 se shuru hota hai, taaki "koi chadhaai nahi" 0 print kare? Haan.
- Kya har trek ke liye naya stack banta hai? Haan, har call apna banati hai.

[[code-tabs]]

Code do chhote loops hai. Kaam do ideas me tha: kaunse starts maayne rakhte hain, aur ends right se kyun aane chahiye.

> **Note:** C aur Java me stack size `n` ka saada `int[]` hai `top` index ke saath, jaise lesson me. Python aur JavaScript me `append` aur `pop` wali list wahi karti hai.

## Jaancho aur seekho

Pehle sample par code ko chalta dekho: jo starts stack par jaate hain, phir har pop ab tak ki best width ke saath.

[[visual:widest-climb-dry-run]]

### Time complexity kya hai?

Pehla walk `n` kadam hai. Doosre walk me andar ka `while` loop pop karta hai, aur har index zyada se zyada ek baar pop hota hai, to saare pops milakar zyada se zyada `n` hain. Time complexity har trek ke liye **`O(n)`** hai, poore input ke liye `O(10^5)`.

```text
method                         strictly falling trek of 10^5 points
all pairs                      about 5 * 10^9 checks
scan ends from the right       about 5 * 10^9 checks (no end ever works)
sort by altitude               about 2 * 10^6 steps
stack of starts                about 2 * 10^5 steps
```

### Space complexity kya hai?

`O(n)`: stack har checkpoint rakh sakta hai, jaise strictly girte trek par, jahan har checkpoint ek naya sabse neecha start hai.

### Dilchasp observations

- Stack par starts theek **prefix minima** hain, "ab tak ka naya sabse neecha" checkpoints. Inhe dhoondhne ke liye koi khaas niyam nahi chahiye tha; aakhri push hue start se ek tulna kaafi hai.
- Ek aaine wala version bhi hai: kaam ke **ends** suffix maxima hain, "right se naya sabse ooncha" checkpoints. Suffix maxima ke array aur do pointers ke saath, ek starts par aur ek ends par chalta hua, wahi jawab `O(n)` me aata hai. Dono versions ek hi idea use karte hain: har us candidate ko phenko jise koi behtar candidate dabata hai. Vistaar se: maan lo `pmin[i]` checkpoints `0..i` me sabse chhoti altitude hai aur `smax[j]` `j..n − 1` me sabse badi. `i = j = 0` se shuru karo. Jab tak dono trek ke andar hain: agar `pmin[i] <= smax[j]`, to `i` par ya pehle ka koi start aur `j` par ya baad ka koi end chadhaai banate hain, to `j − i` likho aur `j` aage badhao; warna `i` aage badhao. Har pointer zyada se zyada `n` baar chalta hai. Ye stack wala hi jawab hai, "dono arrays" ki taraf se.
- Strictly girte trek par stack sab rakhta hai aur kuch pop nahi hota. Tab jawab 0 `best` ke na badalne se aata hai, kisi khaas case se nahi.
- Agar pehla checkpoint aakhri se ooncha nahi, to jawab turant `n − 1` hai. Algorithm bhi ise dhoondhta hai, `j = n − 1` par, jab woh stack ka bottom pop karta hai.
- Ye do-pass stack hai: pehla pass candidates banata hai, doosra pass unhe doosri taraf se khaata hai. Kai "sabse door ka pair" problems ki yahi shakal hai.
- Pehla walk kabhi pop nahi karta. Woh sirf tay karta hai ki push kare ya nahi, to jo stack woh banata hai woh bas "ab tak naya sabse neecha" positions ki list hai. Saara popping doosre walk me hota hai, aur har pop ek start ka final jawab hai.

### Aam galtiyan

- Pop karte waqt `<=` ki jagah `<`: `3 3` 1 ki jagah 0 print karta hai, aur sample 5 ki jagah 4.
- Har start ka sabse door ka end lene ki jagah uska next greater-or-equal element lena: sample 5 ki jagah 2 print karta hai.
- Wahi pops ke saath ends ko left se chalana: starts paas ke end se pop ho jaate hain aur door ka end aane par ja chuke hote hain.
- Har checkpoint ko start ki tarah push karna (bina prefix-minimum filter) aur phir right se pop karna: ek ooncha start top par baith kar neeche ke neeche starts ko rok deta hai, to unki chadhaaiyaan chhoot jaati hain.
- Saare pairs jaanchna, ya har start ke liye right se scan karna: sahi, par girte trek par `O(n^2)`.
- Koi chadhaai na hone par `-1` ya kuch nahi print karna. Statement 0 maangta hai.
- `j − i`, kadamon ki ginti, ki jagah `j − i + 1`, chadhaai ke checkpoints ki ginti, print karna. `3 3` par ye 1 ki jagah 2 print karta hai. Print se pehle width ki paribhasha ek baar aur padho.

Kitna bharosa kar sakte hain? Ek **stress test**: 10 tak checkpoints ke hazaaron random treks, altitudes 1 se 3 (bahut barabar altitudes ke liye), stack ko double loop se milao. `<` wala bug pehle kuch treks me hi fail hota hai. 0 wala case jaanchne ke liye strictly girte treks bhi jodo.

> **Note:** Seekhne ke vigyan se ek achhi aadat: problem hal karne ke baad use doosre tareeke se bhi hal karo, jaise humne sorting aur do pointers ke saath kiya. Ek hi jawab do taraf se dekhna idea ko ek hal do baar padhne se kahin zyada pakka karta hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek checkpoint, do barabar checkpoints, do girte checkpoints, saari altitudes barabar (jawab `n − 1`), strictly girta (0), badhta, aakhri point pehle ke barabar, door-door barabar ends aur beech me neeche ke points, dohraaye peaks, ek ghaati, best start jo sabse neecha point nahi, best pair jo chhota hai kyunki aakhri point neecha hai, altitudes 1 aur `10^6`, `10^4` chhote treks, aur `10^5` checkpoints ke girte treks jahan pair-dar-pair search ka time khatam ho jaata hai.

### Interview follow-ups

- "End strictly ooncha hona chahiye." Pop ko `a[top] < a[j]` kar do. Starts wahi rehte hain: pehla barabar start ab bhi baad wale ko dabata hai.
- "Sirf width nahi, pair lautao." Jab bhi `best` sudhre, `top` aur `j` rakh lo. Agar kai pairs ki best width barabar ho, walk unhe ek fixed kram me paata hai; tay karo sawaal kaunsa chahta hai (jaise sabse left start) aur usi niyam se tulna karo.
- "Kai treks ka jawab do jo sirf ek checkpoint me alag hain." Stack dobara banana har badlaav par `O(n)` hai; bahut badlaavon ke liye aisa structure chahiye jo "right me sabse door ka index jiski value kam se kam `x` ho" ka jawab de, jo baad ke chapters me aata hai.
- "Iski jagah `a[i] ≥ a[j]` wala sabse chauda pair (utraai)." Har tulna ka aaina lo: starts prefix maxima hain, aur pop condition `a[top] >= a[j]` hai.
- "Sirf sabse chaudi nahi, saari chadhaaiyaan gino." Ye alag sawaal hai: ye `a[i] ≤ a[j]` wale pairs `i < j` ginta hai, inversions ka ulta, aur pichhle chapter ka merge sort iska jawab `O(n log n)` me deta hai.
- "Har checkpoint `i` ke liye, `i` se **shuru** hone wali sabse chaudi chadhaai kitni chaudi hai?" `smax[j]` banao, `j` se aakhir tak sabse oonchi altitude. `j` badhne par ye kabhi nahi badhta, to `smax[j] >= a[i]` wala sabse door ka `j` binary search se mil sakta hai, aur us `j` me khud `a[j] >= a[i]` hai. Agar woh `i` ke right me nahi, to `i` ka jawab 0 hai. Saare starts ke liye ye `O(n log n)` hai.
- "Iski jagah sorting wala tareeka use karo." Pairs `(a[i], i)` sort karo, unhe kram me chalo, ab tak ka sabse chhota index rakho, aur har kadam par `i − smallest` lo. Barabar altitudes index ke kram me aani chahiye, jo pair sort apne aap karta hai. Ye `O(n log n)` hai, jab stack na dikhe tab achha jawab.

**Reflection naye idea ko purane se jodta hai: lesson ka stack un elements ko rakhta tha jo abhi jawab ka intezaar kar rahe the, aur yahan woh un starts ko rakhta hai jo abhi aazmaane layak hain, neeche aur neeche; ends ko door ki taraf se chalane se har pop ek final jawab ban jaata hai, kyunki har baad ka end abhi mile end se paas hai.**
