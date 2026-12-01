## Samasya

**Ek-lane sadak par gaadiyan poorab (positive) ya pashchim (negative) jaati hain. Jab poorab jaati gaadi pashchim jaati gaadi se milti hai, halki hat jaati hai, aur barabar load par dono hat jaati hain. Ant me bachi gaadiyan pashchim se poorab print karo. Ise `cartsLeft(carts)` ke roop me likho.**

```text
Input                  Output
7                      2
4 7 -3 -8 6 -6 2       -8 2
```

`-3`, `7` se haarti hai. `-8` pehle `7` ko aur phir `4` ko haraati hai. `6` aur `-6` barabar hain, to dono hat jaati hain. `2` poorab ki taraf nikal jaati hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sab kuch tay karne wale sawaal hain "kaunse jode mil sakte hain?" aur "barabar load par kya hota hai?". Dono ke jawab statement me hain, par unhe padhte hue nazar-andaaz karna aasan hai.

Chalo statement ko uske **key hisson** me todte hain:

- Gaadiyan **pashchim se poorab** di gayi hain, us kram me jaise wo sadak par khadi hain.
- Sign **disha** hai: `+` poorab, `-` pashchim. Absolute value **load** hai.
- Takkar sirf ek **poorab** jaati aur ek **pashchim** jaati gaadi ke beech hoti hai jo ek doosre ki **taraf** aa rahi hon.
- **Halki** hat jaati hai; **barabar** load par **dono** hat jaati hain.
- Hum bachi hui gaadiyan **sadak ke kram** me, unke signs ke saath print karte hain; koi na bache to akela `0`.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> cartsLeft(const vector<int>& carts) {
    // returns the carts that are never removed, west to east
}
```

Steps abhi nahi pata. Par ye pata hai ki input ek list hai, output usi kram me ek sub-list hai, aur gaadi ya to rehti hai ya hat jaati hai: koi gaadi kabhi apna load ya disha nahi badalti.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Akeli gaadi kabhi kisi se nahi milti.
- Kya load 0 ho sakta hai? **Nahi.** Har gaadi ki ek disha hai.
- Kya load dohra sakte hain? **Haan**, aur barabar load hi khaas case hai.
- Kya input kisi tarah sorted hai? **Nahi.**

### Takkaron ke baare me sawaal

- Kya do poorab jaati gaadiyan kabhi milti hain? **Nahi.** Same speed, same disha.
- Kya jo pashchim jaati gaadi kisi poorab jaati gaadi ke **pashchim** me hai, wo use milti hai? **Nahi.** Dono door jaati hain.
- To kaunse jode mil sakte hain? Sirf **pashchim taraf ki poorab jaati gaadi** aur uske **poorab taraf ki pashchim jaati gaadi**, jab beech me koi aisi gaadi na ho jo pehle kisi ko rok de.
- Kya jeetne wali ki speed ya load ghatta hai? **Nahi.** Wo bina badle aage badhti hai aur agli gaadi se mil sakti hai.

### Output ke baare me sawaal

- Kya jawab khaali ho sakta hai? **Haan**, sirf `0` print karo.
- Kya jawab poora input ho sakta hai? **Haan**, agar kisi poorab jaati gaadi ke poorab me kahin pashchim jaati gaadi na ho.
- Kya bachi gaadiyon ka kram unka sadak wala kram hai? **Haan.** Koi overtake nahi karta, to hum unhe usi kram me print karte hain jisme wo input me khadi thi, diye gaye signs ke saath.

> **Note:** "Same speed" hi is samasya ko aasan banata hai. Koi overtake nahi karta, to sadak par gaadiyon ka kram kabhi nahi badalta. Gaadi ya to line me apni jagah rehti hai ya chali jaati hai. Matlab jawab input ka ek subsequence hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
-2 -1 1 2   ->   -2 -1 1 2
```

**Kyun ye example?** Ye "koi nahi milta" wala case hai: pashchim jaati gaadiyan sab pashchim taraf, poorab jaati sab poorab taraf. Ek laaparwaah niyam "alag signs ladte hain" yahan sab kuch mita deta.

```text
1 2 3 4 -10   ->   -10
```

**Kyun ye example?** Ek pashchim jaati gaadi lagaataar chaar ladaiyan jeetti hai. `4` ko haraane ke baad wo ruki nahi: aage chal kar `3` se milti hai, phir `2`, phir `1`. Jo bhi hal jeetne wali ko sirf ek baar ladne deta hai wo yahan fail hota hai.

```text
5 5 5 -5 -5 -5   ->   (nothing, print 0)
```

**Kyun ye example?** Barabar load, teen baar. Pehli `-5` aakhri `5` se milti hai, dono hat jaati hain; agli `-5` agli `5` se milti hai; aur aage.

Haath se chalane ke liye hum pehla sample lenge: isme ek pashchim jaati gaadi hai jo haarti hai, ek jo do baar jeetti hai, aur ek barabar joda.

Kuch observations:

- Gaadiyan pashchim se poorab padho. Jab ek **pashchim** jaati gaadi `v` aati hai, to pehle padhi gayi saari gaadiyan uske pashchim me hain. Pehli gaadi jisse wo mil sakti hai wo uske pashchim me **sabse paas** bachi gaadi hai, agar wo poorab jaa rahi ho.
- Agar `v` use hara de, to agli gaadi jisse `v` mil sakti hai wo usse theek pehle wali bachi gaadi hai, phir se sirf tab jab wo poorab jaa rahi ho.
- To ab tak ki bachi gaadiyan ek **dher** jaisa bartav karti hain: sabse nayi se pehle ladai hoti hai, aur gaadi upar se hatti hai. Ye ek **stack** hai.
- Jo **poorab** jaati gaadi aati hai wo pehle padhi kisi gaadi se nahi ladti (wo sab uske pashchim me hain, aur wo unse door jaati hai). Wo bas dher ke upar jaakar intezaar karti hai.

### Kaunsa tool aur kyun

Clue hai "sabse nayi pehle milti hai, aur jeet ke baad, usse pehle wali". Clue map se: "matching", "sabse haal ka khula hua" → **ek stack**. Surakshit gaadiyon ka dher hi stack hai; pashchim jaati gaadi jab tak jeetti hai top se poorab jaati gaadiyan pop karti hai. Ye brackets milane jaisa hi dhaancha hai, jahan `(` stack par intezaar karta hai aur `)` sabse paas wale khule ko band karta hai. Extra mod loads ka hai: "band karne wali" gaadi band karne ki jagah khud mit sakti hai.

### Brute force

Sabse seedha idea kahani ke saath chalta hai: ek takkar dhoondho, suljhao, dohrao.

```python
changed = True
while changed:
    changed = False
    for i in range(len(a) - 1):
        if a[i] > 0 and a[i + 1] < 0:
            settle the clash between a[i] and a[i + 1]
            changed = True
            break
```

Har suljhi takkar kam se kam ek gaadi hataati hai, to zyada se zyada `n` takkarein hain, aur har khoj `n` tak gaadiyan scan karti hai. Ye `O(n^2)` hai: chhote tests ke liye theek, isliye hum ise `brute.py` ke roop me rakhte hain, par 100000 gaadiyon ke liye bahut dheema. Thoda samajhdaar version "rounds" khelta hai (ek scan me har chhoote hue jode ko suljhao, phir dobara scan). Worst case me ye bhi `O(n^2)` hai: ek bhaari pashchim jaati gaadi ke aage 98000 halki poorab jaati gaadiyan rakho. Pashchim jaati gaadi har round me ek gaadi haraati hai, to lagbhag 98000 rounds hain, har ek lagbhag 100000 steps ka.

### Optimal

Pashchim se poorab ek pass, surakshit gaadiyon ke stack `st` ke saath.

Har gaadi `v` ke liye:

1. Agar `v > 0` (poorab): push karo. Wo ab tak padhi kisi gaadi se nahi mil sakti.
2. Agar `v < 0` (pashchim): jab tak stack khaali nahi aur top poorab jaa raha hai:
   - top `|v|` se halka: top pop karo (wo hat gayi) aur **chalte raho**;
   - top `|v|` ke barabar: top pop karo, aur `v` bhi hat gayi; ruko;
   - top bhaari: `v` hat gayi; ruko.
3. Agar loop ke baad bhi `v` zinda hai, to push karo. (Loop zinda `v` ke saath tabhi khatam hota hai jab stack khaali ho ya top pashchim jaa raha ho; dono tarah `v` phir kabhi kisi se nahi milegi.)

```python
for v in carts:
    alive = True
    while alive and v < 0 and st and st[-1] > 0:
        top = st[-1]
        if top < -v:
            st.pop()
        elif top == -v:
            st.pop()
            alive = False
        else:
            alive = False
    if alive:
        st.append(v)
```

Chalo ise pehle sample `4 7 -3 -8 6 -6 2` par haath se chalate hain:

```text
v = 4    east, push                 st = [4]
v = 7    east, push                 st = [4, 7]
v = -3   top 7 > 3: -3 leaves       st = [4, 7]
v = -8   top 7 < 8: pop 7           st = [4]
         top 4 < 8: pop 4           st = []
         stack empty: push -8       st = [-8]
v = 6    east, push                 st = [-8, 6]
v = -6   top 6 == 6: pop, both out  st = [-8]
v = 2    east, push                 st = [-8, 2]
```

Stack, neeche se upar padha jaaye, to jawab hai: `-8 2`.

Ab doosra sample, `-2 -1 1 2`: `-2` ko khaali stack milta hai, push. `-1` ko top `-2` milta hai, jo pashchim jaa raha hai, to loop nahi chalta; push. `1` aur `2` poorab jaati gaadiyan hain; push. Kuch pop nahi hua, jawab chaaron gaadiyan hain.

Ek aur, "ek gaadi poori line saaf karti hai" wala example `1 2 3 4 -10`, har gaadi ke baad stack ki table ke roop me:

```text
cart   stack after it      what happened
1      [1]                 push
2      [1, 2]              push
3      [1, 2, 3]           push
4      [1, 2, 3, 4]        push
-10    [-10]               pops 4, 3, 2, 1, then pushed on the empty stack
```

Aakhri gaadi ne `for` loop ke ek hi turn me chaar pop kiye. Yahi turn mehenga dikhta hai, aur aage ka ek hissa dikhata hai ki aisa kyun nahi hai.

Stack sahi jawab kyun deta hai, sirf in examples par nahi? Ek pashchim jaati gaadi `v` ko us pal dekho jab hum use padhte hain. Jo kuch bhi `v` ko kabhi rok sakta hai wo uske pashchim me hai, aur stack me theek wahi gaadiyan hain jo uske pashchim me hain aur aapas ki saari takkaron ke baad zinda hain. (Pehle pop hui gaadi ko uske poorab ki kisi aisi gaadi ne haraaya jise `v` ne overtake nahi kiya, to `v` ke pahunchne se pehle hi wo ja chuki hai.) `v` ke pashchim me sabse paas zinda gaadi top hai. Agar wo pashchim jaa rahi hai, to wo same speed se `v` ke aage chalti hai, aur `v` phir kabhi kisi se nahi milti. Agar wo poorab jaa rahi hai, to `v` agli usi se milti hai, aur load faisla karte hain. To loop ka har step `v` ki agli asli takkar hi hai, aur gaadiyon par induction se, aakhri gaadi ke baad ka stack hi sach me ant ki haalat hai.

> **Note:** Loop ki shart ke chaar hisse hain: `alive`, `v < 0`, stack khaali nahi, aur **top poorab jaa raha hai**. Aakhri hissa hatao to ek pashchim jaati gaadi doosri pashchim jaati gaadi se "ladne" lagti hai. Khaali hone wala check hatao to code khaali stack ka top padhta hai. Is stage ki galti number 7, "khaali stack pop karna", theek yahin chhupi hai.

Ek galat mod jo dekhne layak hai: "alag signs wali do padosi gaadiyan hamesha ladti hain". `-3 3` par ye unhe ladwa deta hai, par `-3` pashchim taraf pashchim jaa rahi hai aur `3` poorab taraf poorab jaa rahi hai: dono door jaati hain. **Seekh: kram maayne rakhta hai, sirf signs nahi. Sirf poorab-phir-pashchim (`+` phir `-`) mil sakte hain.**

Doosra galat mod: "pashchim jaati gaadi top se ek baar ladti hai; jeete to push karo". Pehle sample par `-8`, `7` ko haraati hai, `4` ke upar push hoti hai, aur jawab `4 -8 2` ban jaata hai. Par `-8` chalti rehti hai aur `4` se milti hai. **Seekh: jeet ant nahi hai; `while` use karo, `if` nahi.**

Teesra galat mod: "barabar load par top pop karo aur `v` push karo" (ya top rakho aur sirf `v` chhodo). Dono tarah ek gaadi zyada bachti hai. **Seekh: tie ko jaan-boojh kar test karo. Statement kehta hai dono hat jaati hain, aur samples me ek tie hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya poorab jaati gaadi bina ladai ke push hoti hai? Haan.
- Kya loop ke liye **top ka poorab jaana** zaroori hai? Haan.
- Kya jeetne wali pashchim jaati gaadi **ladti rehti** hai? Haan, ye `while` hai.
- Kya barabar load **dono** ko hataata hai? Haan: pop, aur `alive = false`.
- Kya khaali jawab akeli line `0` ke roop me print hota hai? Haan.

[[code-tabs]]

Java aur C me stack ek saada array hai `size` counter ke saath, jo sabse tez tareeka hai aur "pop" ko bas `size--` bana deta hai. C++ me `push_back` aur `pop_back` ke saath `vector` wahi karta hai. Python aur JavaScript apni lists use karte hain.

Languages ke kuch notes:

- **C++ aur Java:** loads `int` me aa jaate hain (zyada se zyada 10000), aur `top < -v` kabhi overflow nahi karta. Agar loads `2^31 - 1` tak jaate, to `-v` phir bhi surakshit hota, par `abs(INT_MIN)` nahi; statement loads ko chhota aur non-zero rakhta hai to ye kabhi saamne nahi aata.
- **Java:** `Scanner` se 100000 numbers padhna dheema hai; hamari `In` class (`StringTokenizer` ke saath ek `BufferedReader`) kaafi tez hai.
- **Python:** khaali list par `st[-1]` `IndexError` deta hai. Shart me `st and` use bachaata hai, aur sharton ka kram maayne rakhta hai: `st[-1]` se pehle `st` jaanchna zaroori hai.
- **Output:** poora output ek string me banao aur ek baar print karo. 100000 numbers ek-ek call me print karna algorithm se bhi zyada mehenga pad sakta hai.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har frame ek push ya ek takkar ka nateeja dikhata hai.

[[visual:cart-clash-dry-run]]

### Time complexity kya hai?

`for` loop ke andar ek `while` loop hai, to ye `O(n^2)` lagta hai. Iski jagah har gaadi ka kaam gino. Har gaadi **zyada se zyada ek baar push** aur **zyada se zyada ek baar pop** hoti hai. `while` loop ka har turn ya to ek gaadi pop karta hai ya loop khatam karta hai (har gaadi par ek extra check). To kul kaam zyada se zyada `n` push + `n` pop + `n` aakhri checks hai, aur Time complexity `O(n)` hai. Yahi is stage ka amortized tark hai: har item ko ek baar andar aur ek baar bahar gino.

### Space complexity kya hai?

Stack me zyada se zyada `n` gaadiyan, to `O(n)`.

### Dilchasp observations

- Jawab ka dhaancha hamesha seedha hota hai: pehle kuch pashchim jaati gaadiyan, phir kuch poorab jaati. Poorab jaati gaadi ke baayen pashchim jaati gaadi theek hai (dono door jaati hain); pashchim jaati gaadi ke baayen poorab jaati gaadi usse mil chuki hoti. To bachi gaadiyan `- - ... - + + ... +` hain.
- Takkarein samay me "asal me" kis kram me hoti hain, isse nateeja nahi badalta. Isiliye stack, jo unhe padhne ke kram me suljhaata hai, brute force jaisa hi jawab deta hai, jo unhe kisi bhi kram me suljhaata hai.
- Poorab wale sire ke paas ek bhaari pashchim jaati gaadi poori sadak saaf kar sakti hai. Wo akeli gaadi bahut pop karwaati hai, par un pops ki keemat unse pehle ke pushes chuka chuke hain.
- Stack ke neeche pashchim jaati gaadiyan hamesha reh sakti hain: jab pashchim jaati gaadi neeche pahunch jaaye (ya doosri pashchim jaati gaadi par baithi ho), to baad me padhi koi gaadi use nahi chhoo sakti.

### Aam galtiyan

- Kram jaanche bina "alag signs ladte hain".
- `while` ki jagah `if`: jeetne wali sirf ek baar ladti hai.
- Barabar load sirf ek gaadi hataata hai.
- Ladne se pehle top ka poorab jaana jaanchna bhool jaana.
- Kuch na bache to khaali doosri line print karna (sirf `0` print karo).
- Stack khaali nahi hai ye jaanchne se pehle top padhna: sadak ki pehli pashchim jaati gaadi par crash.

### Ek jaldi stress test

Yahan brute force sabse achha checker hai kyunki wo kahani ko shabd-dar-shabd follow karta hai. 1 se 3 loads ke saath 5 se 15 gaadiyon ki random sadakein banao (chhote loads se bahut ties bante hain), dono programs chalao, aur milao. Phir khaas dhaanche haath se jodo: sab poorab, sab pashchim, pashchim-phir-poorab, poorab-phir-pashchim. Agar stack wala hal kuch hazaar aisi sadakon par brute force se mel khaata hai, to loop ki chaaron sharten lagbhag pakka sahi hain.

### Hamare tests ke edge cases

Ek gaadi; ek barabar joda jo kuch nahi chhodta; `-3 3` (door jaati); ek pashchim jaati gaadi jo poori line haraati hai; ek poorab jaati gaadi jo pashchim jaati gaadiyon ki poori line haraati hai; teen barabar jode; ulat-palat `2 -2 2 -2`; poorab sire par ek bhaari deewar (98000 poorab jaati gaadiyan, phir 2000 bhaari pashchim jaati) jo round-by-round replay ko bahut dheema bana deti hai; aur sirf 3 alag loads wali lambi random sadakein, jahan har jagah ties hain.

### Interview ke follow-up sawaal

- "Gaadiyon ki speed alag hai." Tab gaadiyan overtake kar sakti hain, kram badalta hai, aur milne ke samay se ordered heap ke saath event simulation chahiye. Stack sirf isliye chalta hai kyunki koi overtake nahi karta.
- "Print karo ki har bachi gaadi ne kitni gaadiyon ko khet me dhakela." Har stack entry ke saath ek counter rakho; jab `v` kisi gaadi ko pop kare, to uska apna counter plus 1 `v` ke counter me jodo.
- "Sadak ek gol ghera hai." Tab aakhri gaadi pehli se mil sakti hai. Line wala version ghere par do baar chalao, ya ghere ko aisi jagah todo jahan se koi paar nahi kar sakta, jaise ek pashchim jaati aur ek poorab jaati gaadi ke beech jo door jaa rahi hon.
- "Jeetne wali ka load haarne wale ke load jitna ghatta hai." Tab jeet ke baad `v` ban jaata hai `v + top` (0 ke paas), aur loop ek extra line ke saath phir bhi chalta hai.
- "Ek input me bahut si sadakein." Wahi stack dobara use karo, sadakon ke beech khaali karke; kul samay saari gaadiyon ki kul ginti me linear hai.

**Seekh: jab sabse naya item sabse pehle takraata hai, aur jeet tumhe usse pehle wale item tak bhejti hai, to stack socho. Phir loops nahi, pushes aur pops gino, ye dekhne ke liye ki `for` ke andar `while` bhi linear hai.**
