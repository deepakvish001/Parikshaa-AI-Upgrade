## Samasya

**Har job mess ke stove ko `[l, r)` ke dauraan jalaata hai. Har register ke liye print karo ki stove kul kitne minute jala, aur kitne burns hue (wo hisse jinme flame bina ruke jalti rahi). Jo job theek usi pal shuru hota hai jab doosra khatam hota hai, wo usi burn ko aage badhata hai.**

```text
Input        Output
2            55 3
5            8 2
30 50
0 20
20 25
40 45
60 70
3
5 10
1 3
3 4
```

Pehle register me stove `[0, 25)` ke dauraan jalta hai (jobs `0 20` aur `20 25` touch karte hain), `[30, 50)` ke dauraan (job `40 45` poora `30 50` ke andar hai) aur `[60, 70)` ke dauraan. Ye `25 + 20 + 10 = 55` minute hain, 3 burns me. Doosre register me burns `[1, 4)` aur `[5, 10)` hain: `3 + 5 = 8` minute, 2 burns me.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har interval problem me pehla sawaal hamesha ek hi hota hai: "kya ends shaamil hain?" Yahan statement jawab deta hai: stove minute `l` ke dauraan jalta hai, par minute `r` ke dauraan nahi.

Chalo statement ko uske **key hisson** me todte hain:

- Ek job ek pair `l r` hai, aur stove **`[l, r)`** ke dauraan jalta hai: minute `l` andar, minute `r` bahar.
- To ek job ki **length** seedhi `r - l` hai.
- Do jobs **overlap** kar sakte hain. Jis minute me do cooks stove use karte hain, wo bhi jalne ka **ek hi** minute hai.
- Do jobs **touch** kar sakte hain: ek 20 par khatam, agla 20 par shuru. Flame kabhi band nahi hoti, to ye **ek burn** hai.
- Jobs **kisi bhi order** me aate hain, aur ek hi job **do baar** aa sakta hai.
- Har register ke liye hum **do numbers** print karte hain: pehle total minutes, phir burns ki ginti.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```python
def stove_report(jobs):
    # jobs: a list of (l, r) pairs, in any order
    # return: (total minutes burning, number of burns)
    ...
```

Andar ka hissa abhi nahi pata. Par ye pata hai ki ye ek register leta hai aur do numbers lautata hai.

### Input ke baare me sawaal

- Kya register khaali ho sakta hai? **Nahi**, `n ≥ 1`.
- Kya hamesha `l < r` hai? **Haan**, har job kam se kam 1 minute chalta hai.
- Kya jobs sorted hain? **Nahi.**
- Kya do jobs bilkul same ho sakte hain? **Haan.**
- Numbers kitne bade hain? **`10^9` tak.**
- Kitne jobs? **Saare registers me milakar `3 · 10^4` tak.**

### Output ke baare me sawaal

- Kya burns ki ginti 0 ho sakti hai? **Nahi**, kam se kam ek job hota hai.
- Total kitna bada ho sakta hai? **Zyada se zyada `10^9`**: jalne wale saare minute `[0, 10^9)` ke andar hain. Ye 32-bit `int` me aa jaata hai, par 64-bit lene me koi nuksaan nahi.
- Kya dono numbers ka order zaroori hai? **Haan**: pehle minutes, phir burns.

> **Note:** Sawaal chhote hain par har ek zaroori hai. Agar "kya touch karne wale jobs judte hain?" ka jawab **nahi** hota, to code me theek ek character badalta. Loop likhne se pehle hamesha wo character dhoondho.

Ab hume input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

```text
1 job:   0 1          ->  1 1
```

**Kyun ye example?** Ye sabse chhota register hai. Ek job ek burn hai, aur uski length `r - l` hai.

```text
3 jobs:  5 10 | 1 3 | 3 4   ->  8 2
```

**Kyun ye example?** Jobs sorted nahi hain, aur unme se do minute 3 par touch karte hain. Ye "touch karne wale jobs judte hain" niyam ko jaanchta hai: `[1, 3)` aur `[3, 4)` milkar ek burn `[1, 4)` banate hain.

```text
4 jobs:  10 20 | 12 15 | 11 19 | 10 20   ->  10 1
```

**Kyun ye example?** Har job `[10, 20)` ke andar baitha hai, aur ek job do baar likha hai. Agar hum lengths jod dete to `10 + 3 + 8 + 10 = 31` milta, par stove sirf 10 minute jala.

Haath se chalane ke liye hum pehla sample lenge: usme ek touch karne wala pair hai, ek job doosre ke andar hai, aur asli gaps bhi hain, sab ek chhote register me.

Kuch observations:

- Ek burn theek wahi **block** hai jo overlap ya touch karne wale jobs ko merge karne se banta hai.
- Total minutes **blocks ki lengths ka jod** hain. Block ke andar har minute jalta hai, aur kisi block ke bahar koi minute nahi jalta.
- Burns ki ginti **blocks ki ginti** hai.
- To poori samasya "intervals ko merge karo" hai, upar se do chhote counters ke saath.

### Brute force

Chalo index 0 se shuru karke dheemi soch se sochte hain. Har `l` aur har `r` ek aisa pal hai jahan kuch badalta hai. Do padosi palon ke beech kuch nahi badalta: stove ya to poore time jalta hai ya poore time band rehta hai.

To hum time line ko har `l` aur `r` par kaatte hain. Pehle register ke cut points `0, 20, 25, 30, 40, 45, 50, 60, 70` hain. Ab har chhote tukde ko jaanchte hain:

```text
piece      some job covers it?   minutes
[0, 20)    yes (0 20)            20
[20, 25)   yes (20 25)           5
[25, 30)   no                    -
[30, 40)   yes (30 50)           10
[40, 45)   yes (30 50, 40 45)    5
[45, 50)   yes (30 50)           5
[50, 60)   no                    -
[60, 70)   yes (60 70)           10
```

Jalne wale tukde jodkar `20 + 5 + 10 + 5 + 5 + 10 = 55` bante hain. Naya burn har us jalne wale tukde par shuru hota hai jiska left padosi band hai (ya hai hi nahi): `[0, 20)`, `[30, 40)` aur `[60, 70)`. Ye 3 burns hain.

```python
cuts = sorted(set(all l and all r))
for a, b in neighbouring pairs of cuts:
    on = any(l <= a and b <= r for l, r in jobs)
    if on: total += b - a; if the piece before was off: burns += 1
```

Ye sahi hai, aur chhote tests ke liye achha checker hai. Par `2n` tak cut points hain aur har tukde ke liye hum saare `n` jobs dekhte hain. Ye `O(n^2)` hai: worst case me lagbhag `2 · 3 · 10^4 · 3 · 10^4 ≈ 1.8 · 10^9` checks. Bahut dheema, aur zaroorat se kahin zyada kaam.

Kaunse tez dabbe ka nishana le sakte hain?

- `O(n log n)`: **sorting**. Start se sort karne ke baad, judne wale jobs ek-doosre ke bagal me aa jaate hain.
- Sort ke baad `O(n)`: kuch variables ke saath **ek pass**.

Intervals ke liye sorting pehla swabhavik kadam hai. Chalo dekhte hain ye kya deta hai. Ye bhi dekho ki brute force ne kya sikhaaya: jawab sirf jobs ke ends par badalta hai, to jo jaankari chahiye wo ends ke order me hai, har ek minute me nahi.

### Optimal

Jobs ko `l` se sort karo. Pehle register ke liye:

```text
0 20 | 20 25 | 30 50 | 40 45 | 60 70
```

Ab left se right chalo aur **current burn** ko do numbers, `start` aur `end`, me rakho. Har agle job `(l, r)` ke liye sirf do cases hain:

1. `l <= end`: job current burn ke khatam hone se pehle shuru hota hai, ya theek usi pal jab wo khatam hota hai. Flame kabhi band nahi hoti, to job burn me **jud** jaata hai. Ab burn `max(end, r)` tak chalta hai.
2. `l > end`: ek asli gap hai. Current burn khatam: `end - start` total me jodo. Phir job ek **naya burn** shuru karta hai: `start = l`, `end = r`, `burns += 1`.

Bilkul aakhir me, aakhri burn abhi bhi khula hai, to uska `end - start` bhi jodo.

Chalo index 0 se haath se chalaate hain:

```text
job        test             action                      start end  total burns
0 20       first job        open the burn               0     20   0     1
20 25      20 <= 20         join, end = max(20, 25)     0     25   0     1
30 50      30 > 25          close: total += 25 - 0      30    50   25    2
40 45      40 <= 50         join, end = max(50, 45)     30    50   25    2
60 70      60 > 50          close: total += 50 - 30     60    70   45    3
end                         close: total += 70 - 60                55    3
```

Jawab `55 3` hai, expected output jaisa hi.

Chalo doosra register bhi haath se chalaate hain, kyunki wahi touch wala niyam jaanchta hai. Sort karne par wo `1 3 | 3 4 | 5 10` hai:

```text
job        test             action                      start end  total burns
1 3        first job        open the burn               1     3    0     1
3 4        3 <= 3           join, end = max(3, 4)       1     4    0     1
5 10       5 > 4            close: total += 4 - 1       5     10   3     2
end                         close: total += 10 - 5                 8     2
```

Jawab `8 2` hai. Doosri row dekho: test `3 <= 3` hai, ek barabari. Yahi wo ek row hai jahan `<` aur `<=` alag jawab dete hain. `<` ke saath job `3 4` doosra burn khol deta aur output `8 3` hota. Minutes dono tarah 8 hi rehte, aur isi wajah se galat sign chhup jaata hai: aadha jawab phir bhi sahi dikhta hai.

Pass sahi kyun hai, sirf tez hi nahi? Chalo do hisson me kehte hain.

- **Har burn poora milta hai.** Loop ke andar `[start, end)` hamesha flame jalne ka ek hi hissa hai: jo bhi job hum jodte hain wo `end` par ya usse pehle shuru hota hai, to koi chhed nahi chhodta. Aur `end` is burn me dekha gaya sabse bada end hai, to jude hue job ka koi minute nahi khota.
- **Do burns kabhi galat nahi chipakte.** Hum burn tabhi band karte hain jab `l > end`. Us pal har bacha hua job `l` ya uske baad shuru hota hai, to `end` se `l` tak ke minute koi nahi dhak sakta. Gap asli hai, aur flame sach me band hoti hai.

To jo blocks hum band karte hain wo theek burns hain, aur unki lengths ka jod theek jalne wale minute hain.

Sort kaafi kyun hai? Sort ke baad starts sirf badhte hain. Agar position `i` ka job current burn tak nahi pahunchta (`l > end`), to koi baad wala job bhi usme wapas nahi pahunch sakta, kyunki har baad wala job aur right se shuru hota hai. To jis pal gap dikhta hai, current burn pakka ho jaata hai.

```python
def stove_report(jobs):
    jobs.sort()
    start, end = jobs[0]
    total = 0
    burns = 1
    for l, r in jobs[1:]:
        if l <= end:
            end = max(end, r)
        else:
            total += end - start
            start, end = l, r
            burns += 1
    total += end - start
    return total, burns
```

> **Note:** `l <= end` ka sign hi is samasya ka poora "touch" niyam hai. 20 par khatam hone wale burn ke baad 20 se 25 ka job flame jalaaye rakhta hai. `l < end` ke saath code usi pal stove band karke phir jalaata, aur ek aisa burn ginta jo kabhi hua hi nahi.

Ab kuch galat raaste dekhte hain, kyunki har ek wo galti hai jo seekhne wale sach me karte hain.

**Galat raasta 1: `end = max(end, r)` ki jagah `end = r`.** Ye swabhavik lagta hai: "naya job burn ko apne end tak badhata hai". Pehle register par aazmao. `40 45` par burn `[30, 50)` hai, aur `end = r` use `[30, 45)` bana deta hai. Phir `60 70` burn ko 20 ki jagah `45 - 30 = 15` minute ke saath band karta hai, aur total 50 ho jaata hai. Job `40 45` poora `30 50` ke **andar** hai; uska end chhota hai. **Seekh: jodte waqt naya end dono ends me se bada wala hai, kabhi sirf naya wala nahi.**

**Galat raasta 2: har job ka `r - l` jod do.** Ye jaldi hai aur un registers par sahi dikhta hai jahan koi do jobs overlap nahi karte. Teesre example par ye 10 ki jagah 31 deta hai. **Seekh: union ka total har minute ko ek baar gine; pehle merge, phir naapo.**

**Galat raasta 3: aakhri burn bhool jaana.** Loop kisi burn ke minute tabhi jodta hai jab agla job use band kare. Aakhri burn loop ke andar kabhi band nahi hota, to aakhri `total += end - start` ke bina program use chhod deta hai. Ek job wale register ke liye ye `0 1` print karta hai. **Seekh: jab loop cheezein "agla aane par" band karta hai, to aakhri wale ke liye loop ke baad hamesha ek extra line chahiye.**

**Galat raasta 4: sirf `l` se sort, phir sochna ki ties ka dhyaan chahiye.** Same `l` wale do jobs kisi bhi order me aa sakte hain: dono current burn ke saath `l <= end` test paas karte hain, aur `max` bada end rakhta hai. To barabar starts ka koi bhi order chalta hai. `(l, r)` se sort theek hai, aur sirf `l` se bhi.

**Galat raasta 5: `l` ki jagah `r` se sort.** Kuch interval problems end se sort karte hain (is chapter me aage milenge), to yahan bhi wahi karne ka mann karta hai. Jobs `0 10`, `5 6` aur `9 20` lo. End se sort karne par wo `5 6 | 0 10 | 9 20` hain. Pass burn `[5, 6)` kholta hai, phir `0 10` dekhta hai: test `0 <= 6` use jod deta hai aur burn `[5, 10)` ban jaata hai. Par burn asal me 0 se shuru hota hai, aur start kabhi theek nahi hota, to code 20 ki jagah 15 minute batata hai. **Seekh: merge ko starts order me chahiye, kyunki burn ka start pehle dekhe gaye job se tay hota hai.**

Chalo jo mila uska recap karte hain:

1. Burns jobs ke merged blocks hain, jisme touch karne wale jobs jude hain.
2. Start se sort; phir `start`, `end`, `total` aur `burns` ke saath ek pass.
3. `l <= end` jodta hai, `max(end, r)` badhata hai, aur aakhri burn loop ke baad band hota hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya loop se pehle sort karte hain? **Haan**, start se.
- Kya jodne ka test `l <= end` hai, taaki touch karne wale jobs judein? **Haan.**
- Kya `max(end, r)` se badhate hain? **Haan.**
- Kya aakhri burn ke minute loop ke baad jodte hain? **Haan.**
- Kya `burns` pehle job ke liye 1 se shuru hota hai? **Haan.**
- Kya padhne wala code har register ke liye `n` pairs padhta hai? **Haan.**

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte hue dekhte hain. Har frame pehle ke baad ka ek job hai: wo ya to current burn me judta hai ya naya burn shuru karta hai.

[[visual:stove-dry-run]]

### Time complexity kya hai?

Sort `O(n log n)` leta hai aur pass `O(n)`. To Time complexity har register ke liye `O(n log n)` hai, aur poore input par `O(N log N)`, jahan `N ≤ 3 · 10^4` jobs ki kul ginti hai.

### Space complexity kya hai?

List ke alawa sirf kuch variables, to `O(1)` extra space (sort andar `O(log n)` ya `O(n)` le sakta hai, language ke hisaab se).

### Dilchasp observations

- Sort ne **minutes ke sets** ke sawaal ko list me **padosiyon** ke sawaal me badal diya. Lagbhag har interval problem ka yahi mukhya idea hai.
- Brute force aur tez code ek hi sawaal do tarah poochhte hain: brute poochhta hai "kya time ka ye tukda dhaka hai?", tez code poochhta hai "kya ye job current burn tak pahunchta hai?".
- Total minutes ko farak nahi padta ki touch karne wale jobs judte hain ya nahi (minutes dono tarah same hain). Sirf burns ko padta hai. Jo problem do numbers maangta hai, wo do alag niyam jaanch sakta hai.
- Agar register pehle se start se sorted hota, to poora kaam ek pass, `O(n)`, hota.
- Brute force ke cut points yaad rakhne layak hain: jab bhi sawaal "kisi cheez se dhaka time" ka ho, sirf wo pal jawab badal sakte hain jahan kuch shuru ya khatam hota hai.

### Aam galtiyan

- `l <= end` ki jagah `l < end`: touch karne wale jobs do burns gine jaate hain.
- `end = max(end, r)` ki jagah `end = r`: lambe job ke andar ka chhota job burn ko chhota kaat deta hai.
- Har job ka `r - l` jodna: overlap wale minute do baar gine jaate hain.
- Loop ke baad aakhri burn band karna bhool jaana.
- Yahan jobs ko `int` array me padhna theek hai (values `10^9` tak), par lengths ke jod ke liye `long long` ki aadat mushkil problems me bachaati hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek akela job; do touch karne wale jobs; theek 1 minute ke gap wale do jobs; doosre jobs ke andar baithe jobs (kisi bhi order me); ek hi job kai baar; poori range `[0, 10^9)` dhakne wale jobs; aise registers jahan har job apna alag burn hai; lambi touch wali chains; aur kul `3 · 10^4` jobs.

> **Note:** Science of learning se ek chhoti aadat: ise solve karne ke baad code band karo aur kal yaad se pass dobara likho, chaar checks ke saath (sort, `<=`, `max`, aakhri burn). Ek din baad ek baar yaad karna, aaj do baar padhne se kahin zyada der tak yaad rehta hai.

### Interview follow-ups

- "Sirf ginti nahi, burns khud print karo." Har band hue `(start, end)` ko sirf ginne ki jagah ek list me rakho.
- "Agar touch karne wale jobs do burns gine jaayein, kyunki cook knob band karke phir kholta hai?" `<=` ko `<` karo. Aur kuch nahi badalta.
- "Cooks ek-ek karke jobs bhejte hain, aur har job ke baad ab tak ka total batana hai." Tab sorted list kaafi nahi; blocks ka ek ordered map chahiye, lesson ka booking calendar wala idea.
- Is chapter ke related problems: `badminton-both-free-slots` (do saaf lists, common time dhoondho), `teachers-common-free-gaps` (blocks ke beech ke gaps hi jawab hain) aur `tv-room-k-viewers-minutes` (wo minute jo kam se kam `k` jobs se dhake hain, sirf ek se nahi).

**Reflection nayi seekh ko purane idea se jodta hai: intervals merge karna wahi "current group rakho, gap aaye to band karo" wala pass hai jo tumne array me runs ke liye use kiya tha; start se sort karna hi runs ko saamne laata hai.**
