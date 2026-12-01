## Samasya

**Terrace khaali (`.`) aur blocked (`#`) tiles ka ek grid hai. Us sabse bade rectangle ka area dhoondho jo sirf khaali tiles dhakta ho. Ye kaam har row ko column heights ke histogram me badalkar aur har histogram ko stack se hal karke karo.**

```text
Input      Output
3 4        8
.#..
....
....
```

Sabse achha kapda aakhri do rows ko poora dhakta hai: 2 rows guna 4 columns, 8 tiles. Pehli row jud nahi sakti, column 2 ki tanki ki wajah se.

## Samasya samjho

Seedhe code par mat koodo. Lesson me humne ek **histogram** me sabse bada rectangle dhoondha tha: ek line par khade alag-alag height ke bars. Terrace do-dimensional hai, aur blocked tiles kahin bhi ho sakti hain. To pehla kaam coding hai hi nahi. Pehla kaam hai **grid ke andar histogram dekhna**. Ek baar dikh gaya, to baaki kaam lesson ka stack karta hai.

> **Note:** Interview me jab 2D grid ki samasya "sabse bada rectangle" maange, to khud se poochho: "agar main rectangle ki bottom row fix kar doon, to baaki kaisa dikhta hai?" 2D shape ki ek side fix karne se aksar wo 1D samasya ban jaati hai jo tum pehle se jaante ho.

Statement ko uske **key parts** me todte hain:

- Terrace me tiles ki `n` rows aur `m` columns hain.
- Ek tile **khaali** (`.`) hai ya **blocked** (`#`).
- Kapda ek **axis-aligned rectangle** hai: uske kinare tiles ki lines ke saath chalte hain.
- Kapde ke neeche har tile **khaali** honi chahiye.
- Hum **area** print karte hain, dhaki tiles ki ginti.
- Agar **koi khaali tile nahi**, to jawab **`0`** hai.

Koi bhi logic likhne se pehle, function ka shape likh lete hain jise hum bharenge:

```cpp
long long largestFreeRectangle(const vector<string>& grid) {
    // height[c]: free tiles in an unbroken run in column c, ending at the current row
    // for each row: update the heights, then solve the histogram with a stack
    // answer: the best histogram over all rows
}
```

Abhi har line nahi pata. Par itna pata hai ki `m` heights ka ek array hoga, har row ke liye ek pass, aur andar ek histogram routine.

### Input ke baare me sawaal

- Terrace kitna bada hai? **Zyada se zyada `4 · 10^5` tiles**, jahan `n` aur `m` dono zyada se zyada `1000`.
- Kya har tile blocked ho sakti hai? **Haan.** Tab jawab `0` hai.
- Kya har tile khaali ho sakti hai? **Haan.** Tab jawab `n · m` hai.
- Kya terrace ek row ya ek column ka ho sakta hai? **Haan.** Tab ye khaali tiles ka sabse lamba run hai.

### Rectangle ke baare me sawaal

- Kya kapda square hona chahiye? **Nahi.** Koi bhi chaudai aur height.
- Kya wo terrace ke kinaron ko chhoo sakta hai? **Haan.** Kinare theek hain; sirf `#` tiles use rokti hain.
- Kya ek akeli khaali tile ginti hai? **Haan**, area `1` ke roop me.
- Jawab kitna bada ho sakta hai? **Zyada se zyada `4 · 10^5`**, jo `int` me aa jaata hai. Phir bhi hum `long long` me guna karte hain, lesson wali aadat.

> **Note:** Sirf ek number maanga gaya hai: area. Hume kabhi nahi batana ki kapda kahan jaata hai. Isse code chhota rehta hai, aur iska matlab hai ki size mil jaane ke baad rectangle ki position ke baare me sochna band kar sakte hain.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Rows aur columns 0 se ginte hain.

```text
.#..
....
....        ->   8
```

**Kyun ye example?** Ye sample 1 hai. Column 0 me ek lamba patla kapda area `3` ka hai. Aakhri do rows par ek chauda kapda area `8` ka hai. Sabse achha rectangle sabse lamba wala nahi hai. Aur row 0 ki tanki column 1 ko chhota kar deti hai, to pehli row chaude kapde se nahi jud sakti.

```text
..#..
.....
#...#
.....        ->   9
```

**Kyun ye example?** Ye sample 2 hai. Sabse achha kapda rows 1 se 3 aur columns 1 se 3 ka 3 x 3 block hai. Wo left ya right kisi kinare ko nahi chhoota: row 2 ke siron par `#` tiles use rokti hain. Jawab terrace ke beech me ho sakta hai, blocked tiles se ghira hua.

```text
###
###        ->   0
```

**Kyun ye example?** Koi khaali tile nahi. Jawab `0` hai, aur jin rows me har height `0` hai un par code crash nahi hona chahiye.

Kuch observations:

- Har rectangle ki ek **bottom row** hoti hai. Agar hum bottom row `r` fix karein, to rectangle padosi columns ka ek set aur ek height `h` hai.
- Fixed bottom row `r` ke liye, column `c` sirf apne `r` par khatam hone wale **bina toote khaali tiles ke run** tak upar ja sakta hai. Use `height[c]` kaho.
- To fixed bottom row ke liye terrace ek **histogram** jaisa dikhta hai: bar `c` ki height `height[c]` hai. Bottom row `r` wala sabse achha kapda us histogram ka sabse bada rectangle hai.
- `height` ko ek row se agli row me update karna aasaan hai: khaali tile `1` jodti hai, blocked tile `0` kar deti hai.

Ye raha sample 2 ka chitra, bottom row ko row 3 par fix karke. Har column ka bar uska row 3 par khatam hone wala bina toota khaali tiles ka run hai, `|` se bana:

```text
row 0   . . # . .          column    0 1 2 3 4
row 1   . . . . .          height    1 4 3 4 1
row 2   # . . . #
row 3   . . . . .                      |   |
                                       | | |
                                       | | |
                                     | | | | |
```

Column 2 ke upar ki tanki us bar ko ek chhota kar deti hai. Row 2 ke siron ki tankiyan columns 0 aur 4 ko `1` tak kaat deti hain. Is skyline ke neeche sabse bada rectangle columns 1 se 3 par height `3` ka hai: wahi `9` tiles jo humne terrace par paayi thin. Grid ko is chitra me badalna hi poori trick hai; baaki lesson hai. Har row ko aisa hi apna chitra milta hai, aur hum sabko hal karte hain.

### Brute force

Sabse seedha idea har rectangle aazmata hai: har top row, bottom row, left column aur right column. Ye check karne ke liye ki rectangle me koi blocked tile nahi, blocked tiles ka 2D prefix sum rakho, taaki har check `O(1)` ho. Lagbhag `n^2 m^2 / 4` rectangles hain. `400 x 1000` terrace ke liye ye `4 · 10^10` hai. Bahut zyada, par chhote grids ke liye perfect checker.

Ek behtar slow idea observation use karta hai. Column heights rakho, aur har row ka histogram dheere hal karo: left kinara fix karo, right chalo, aur ab tak ka sabse neecha bar yaad rakho.

```python
for left in range(m):
    low = height[left]
    for right in range(left, m):
        low = min(low, height[right])
        best = max(best, low * (right - left + 1))
```

Ye sahi hai, aur har row ke liye `O(m^2)` hai, kul `O(n · m^2)`. `400 x 1000` terrace par ye lagbhag `400 · 10^6 / 2 = 2 · 10^8` steps hain. Python me isme minute lagte hain. Hume har row `O(m)` me chahiye.

### Optimal

Har row ek histogram hai, aur lesson ka stack histogram ko `O(m)` me hal karta hai. To poora plan ye hai:

1. `height = [0] * m` se shuru karo.
2. Har row ke liye: `height` update karo (khaali: `+1`, blocked: `0`), phir us par histogram stack chalao.
3. Jawab saari rows ka sabse achha area hai.

Ye raha histogram wala hissa phir se, us roop me jo hum use karte hain. Stack un bars ke indices rakhta hai jinki heights neeche se upar **badhti** hain. Naya bar `j` har us bar ko pop karta hai jo **kam se kam utna lamba** ho. Jab bar `top` pop hota hai, to wo us sabse chaude rectangle ka **sabse neecha** bar hai jo uski poori height use karta hai: wo rectangle right me `j` se theek pehle rukta hai (right me pehla bar jo lamba nahi), aur left me stack ke naye top ke theek baad (left me pehla bar jo neecha hai). `j = m` par height `0` ka ek extra bar row ke aakhir me sab pop kar deta hai.

```python
for j in range(m + 1):
    cur = height[j] if j < m else 0
    while stack and height[stack[-1]] >= cur:
        top = stack.pop()
        left = stack[-1] if stack else -1
        area = height[top] * (j - left - 1)
        best = max(best, area)
    stack.append(j)
```

Chaudai `j - left - 1` hai: `left` aur `j` ke strictly beech ke columns.

**Jawab sahi kyun hai?** Do dishayein.

- Row `r` ke histogram ke neeche har rectangle ek asli khaali kapda hai. Agar wo height `h` ke saath columns `c1..c2` dhakta hai, to un columns me se har ek me row `r` par khatam hone wali kam se kam `h` khaali tiles lagaatar hain. To `r` par khatam hone wali `h` rows un saare columns me khaali hain.
- Har khaali kapda milta hai. Bottom row `r`, columns `c1..c2` aur height `h` ka koi bhi poora khaali kapda lo. Uske har column me `r` par khatam hone wala kam se kam `h` khaali tiles ka run hai, to un sabke liye `height[c] ≥ h`. Kapda row `r` ke histogram ke neeche aa jaata hai, aur histogram ka sabse bada rectangle kam se kam utna bada hai.

To saari rows par "histogram ka sabse bada rectangle" ka best theek sabse achha khaali kapda hai.

Chalo sample 1 par haath se chalate hain. Har row ke baad heights ye hain:

```text
row 0  .#..   height = 1 0 1 1   best in this row: 2
row 1  ....   height = 2 1 2 2   best in this row: 4
row 2  ....   height = 3 2 3 3   best in this row: 8
```

Aur ye raha row 2, `height = 3 2 3 3`, par stack:

```text
j  cur  what happens                                         stack
0  3    push 0                                               0
1  2    pop 0 (3 >= 2): left = -1, width 1-(-1)-1 = 1, area 3
        push 1                                               1
2  3    push 2                                               1 2
3  3    pop 2 (3 >= 3): left = 1, width 3-1-1 = 1, area 3
        push 3                                               1 3
4  0    pop 3 (3 >= 0): left = 1, width 4-1-1 = 2, area 6
        pop 1 (2 >= 0): left = -1, width 4-(-1)-1 = 4, area 8
        push 4                                               4
```

Column 1 ka height `2` wala bar sabse aakhir me pop hota hai, `j = 4` ke extra bar se. Uske left me kuch neecha nahi, to uska rectangle chaaron columns par failta hai: `2 · 4 = 8`.

> **Note:** `j = 3` par column 2 ka bar ek **barabar** bar se pop hota hai, aur uski chaudai sirf 1 aati hai. Ye theek hai: column 3 ka barabar bar stack par rehta hai aur baad me poori chaudai 2 paata hai. `>=` ke saath barabar bars me **aakhri** wala poori chaudai naapta hai. Tum `>` bhi use kar sakte ho; tab pehla wala naapta hai. Dono tarah sabse achha area ek baar milta hai.

#### Ek galat mod: height reset na karna

Ek lalchaane wala update hai "har khaali tile ke liye 1 jodo". Tab column ki height uske upar ki **saari** khaali tiles ginti hai, paani ki tanki ke aar-paar bhi. Ye terrace lo:

```text
.
#
.
```

Aakhri row par height `2` hoti, aur jawab `2`. Par beech ki tanki column ko tod deti hai: sahi jawab `1` hai. **Seekh: histogram ka bar thos bar hona chahiye. Khaali tiles ka run bina toota hona chahiye, to blocked tile use `0` kar deti hai.**

#### Ek galat mod: height `0` wala bar bhool jaana

Kuch code `j` ko sirf `m - 1` tak chalata hai. Tab row ke aakhir me stack par bache bars kabhi naape nahi jaate. Har jagah khaali terrace par heights badhti hain ya barabar rehti hain, aur sabse chaude rectangles sirf aakhir me naape jaate hain. Ek akeli khaali row `...` `3` ki jagah `2` deti hai. **Seekh: jab stack "agle neeche bar" ka intezaar karta hai, to tay karo ki jin bars ko kabhi wo nahi milta unka kya hoga. Height `0` ka sentinel bar sabse aasaan jawab hai.**

#### Ek galat mod: chaudai me ek ka farak

`j - left - 1` ki jagah `j - left` likhne se `left` wala neecha bar bhi rectangle ka hissa gin liya jaata hai. `.` (ek khaali tile) par ye `1 · (1 - (-1)) = 2` deta hai. **Seekh: jab do boundaries se chaudai nikaalo jo shaamil nahi hain, to use sabse chhote case par check karo: ek bar, dono boundaries bahar.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya row ke histogram se **pehle** `height` update hoti hai? Haan.
- Kya blocked tile height ko `0` karti hai? Haan.
- Kya `j` `m` tak chalta hai, wahan height `0` ke bar ke saath? Haan.
- Kya chaudai `j - left - 1` hai, khaali stack ke liye `left = -1` ke saath? Haan.
- Kya har row ki shuruaat me stack khaali hai? Haan: height `0` ka bar sab pop kar deta hai, aur hum naya stack shuru karte hain.
- Kya area 64-bit type me guna hota hai? Haan, aadat se; yahan wo zyada se zyada `4 · 10^5` hai.

Hum heights ki sirf **ek** row aur ek stack rakhte hain, dono size `m` ke. Grid khud row-dar-row strings ki tarah padha jaata hai. C me hum grid rakhte bhi nahi: ek row padho, heights update karo, aur bhool jao.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har pop ek rectangle naapta hai, aur sabse achha aakhri do rows par chauda kapda hai.

[[visual:terrace-patch-dry-run]]

### Time complexity kya hai?

Heights update karna har row ke liye `O(m)` hai. Histogram me har index `0..m` ek baar push aur zyada se zyada ek baar pop hota hai, to wo bhi har row ke liye `O(m)` hai. `n` rows ke saath time complexity `O(n · m)` hai: sabse bade terrace par lagbhag `4 · 10^5` updates aur utne hi pushes aur pops, slow histogram ke `2 · 10^8` steps ke muqable.

### Space complexity kya hai?

`m` heights ka ek array aur zyada se zyada `m + 1` indices ka stack: input ke alawa `O(m)` extra space.

### Dilchasp observations

- Sabse achhe rectangle ka hamesha uski bottom row ke histogram me ek **sabse neecha bar** hota hai, aur wo bar theek tab pop hota hai jab uska rectangle naapa jaata hai. Har pop ek candidate naapta hai. To har row me zyada se zyada `m` candidates hain, `m^2` nahi.
- Farak nahi padta ki kis side ko bottom kahein. Hum heights bottom row se upar bana sakte the, ya columns aur row heights ke saath kaam kar sakte the. Jawab wahi hai.
- Agar terrace lamba aur patla hai, to rows chhoti hain aur har row ka kaam kam. Agar chauda aur chapta hai, to rows kam hain. Kul hamesha `n · m` hai.
- Poora khaali terrace har column me heights `1, 2, ..., n` deta hai, aur aakhri row ka histogram area `n · m` ka ek chapta block hai.
- Sabse achhe area ke liye kisi row ka histogram do baar hal nahi karna padta. Row ho jaane ke baad uski heights sirf agli row ki heights banane me kaam aati hain, to terrace lamba hone par kaam nahi badhta.
- Blocked tile sirf khud ko nahi hatati: wo apne neeche ki har row me har us rectangle ko kaatti hai jo usse guzarta, jab tak column naya run shuru na kare. Isiliye bade khaali terrace me ek `#` jawab aadha kar sakta hai.

### Aam galtiyan

- Khaali tile par 1 jodna par blocked tile par `0` reset na karna.
- Row ke aakhir me height `0` wala bar bhoolna.
- `j - left - 1` ki jagah chaudai `j - left`.
- Har row par `height` saaf kar dena, to sirf ek-row wale rectangles milte hain.
- Heights ka poora grid (`n · m` numbers) rakhna jab ek row kaafi hai. Kaam karta hai, par bekaar hai.
- Java ya Python me grid ko character-dar-character slow input se padhna.

### Hamare tests kin edge cases ko check karte hain

Ek tile (khaali aur blocked), ek row, ek column, poora khaali terrace, poora blocked terrace, tanki se kata column (reset), right deewar ko chhoota khaali block (flush), random heights ke khaali columns ki skyline, poori blocked rows, bade terrace par kuch rectangular tankiyan, aur dono shapes me `4 · 10^5` tiles ke terrace, `400 x 1000` aur `1000 x 400`.

### Ek lamba haath ka run: sample 2

Sample 2 par heights ye hain:

```text
row 0  ..#..   height = 1 1 0 1 1
row 1  .....   height = 2 2 1 2 2
row 2  #...#   height = 0 3 2 3 0
row 3  .....   height = 1 4 3 4 1
```

Row 3 me column 2 ke height `3` wale bar ke dono taraf kam se kam utne lambe bars hain (`4` aur `4`), aur unke theek bahar neeche bars (`1`). Jab wo pop hota hai, uska rectangle columns 1 se 3 tak failta hai: `3 · 3 = 9`. Height `4` wale bars sirf chaudai 1 tak pahunchte hain (area 4), aur height `1` wala aakhri bar chaudai 5 tak (area 5). Sabse achha `9` hai, beech ka block. Row 3 ki stack table khud aazmao: tumhe column 1 `j = 2` par pop karna chahiye; phir columns 3, 2 aur 0 `j = 4` par (column 0 height `1` ke barabar bar se pop hota hai); aur column 4 `j = 5` par.

### Slow idea itna slow kyun hai?

Slow histogram har left kinara aazmata hai aur right chalta hai. Khaali terrace par har bar non-zero hai, to walk kabhi jaldi nahi rukta, aur har row lagbhag `m^2 / 2` steps leti hai. `m = 1000` aur `n = 400` ke saath ye `2 · 10^8` hai. Stack iski jagah har row me lagbhag `2m` moves karta hai, kul `8 · 10^5`. Trick wahi hai jo lesson me: jo bar pop ho gaya wo aage right ke kisi rectangle ka sabse neecha bar kabhi nahi hoga, to stack use dobara kabhi nahi dekhta.

### Khud test karo: stress test

Chhote terrace banao, maan lo `6 x 6` tak, blocked tiles 30% chance ke saath, aur saare rectangles wale brute force se milao. Kuch poore khaali aur poore blocked bhi jodo. Upar ka har galat mod kuch dozen terraces me fail hota hai. Speed test ke liye ek `400 x 1000` terrace lo jisme lagbhag koi blocked tile na ho: slow histogram ke liye ye sabse bura case hai.

### Har language me

- **C++**: har row ko `string` ki tarah padho. Stack vector andar pass karo taaki har row ke liye dobara allocate na ho.
- **Java**: `In.next()` har row ko `String` ki tarah deta hai; `charAt(c)` ek tile padhta hai. `int[] st` ko row loop ke bahar rakho.
- **Python**: poora input ek baar `split()` karo; rows `n` aur `m` ke baad ke tokens hain. `4 · 10^5` tiles ke liye seedhi lists kaafi tez hain.
- **C**: har row `scanf("%s", row)` se `m + 2` characters ke buffer me padho. Kisi aur cheez ko grid nahi chahiye.
- **JavaScript**: Python jaise hi tokens, aur heights aur stack ke liye `Int32Array`.

### Stack kya rakhta hai, shabdon me

Stack ka matlab zor se bolna madad karta hai. Column `j` par stack `j` ke left ke wo columns rakhta hai jinka bar `j` tak **apne baad ke har bar se neecha** hai. Sirf yahi columns abhi bhi `j` tak pahunchne wale rectangle ka sabse neecha bar ho sakte hain. Jis column ke baad neecha-ya-barabar bar aa gaya wo khatam ho chuka: uski poori height use karne wala har rectangle us neeche bar se pehle rukna chahiye, aur wo rectangle humne use pop karte waqt naap liya. To stack "right me abhi bhi badhte rectangles" ki list hai, har ek ki fixed height aur fixed left kinara.

Aise padhne par area formula ke teeno numbers ke seedhe matlab hain. `height[top]` badhte rectangle ki height hai. `left` uske shuru hone se theek pehle ka column hai, left me pehla neecha bar, jo stack par uske neeche wala column hai. `j` pehla column hai jahan wo badh nahi sakta, kyunki `j` ka bar lamba nahi.

### Bottom row kyun, top kyun nahi?

Hum **top** row fix karke neeche bhi dekh sakte the. Tab `height[c]` neeche jaati khaali tiles ginta, aur hum rows terrace ke neeche se upar bharte. Ye ulta wahi algorithm hai. Hum bottom sirf isliye fix karte hain kyunki input pehli row se aakhri tak padhte hain, aur "upar se" wali heights theek tab taiyaar hoti hain jab row aati hai. Input ke order se milti side chunne se har row ek baar padhkar phenk sakte hain.

### Tests kaise bane

Generator kai tarah ke terrace banata hai: blocked hone ke chune hue chance wali random tiles; kuch rectangular tankiyon wala khaali terrace; poora khaali; poora blocked; ek skyline jahan har column neeche se random height tak khaali hai; poori blocked rows; aur random tiles ke saath right deewar se chipka khaali block, jo missing sentinel pakadta hai. Literal tests chhote cases jodte hain: ek tile, ek row, ek column, aur tanki se kata column, jo missing reset pakadta hai. Anti tests sabse bade chapte terrace hain, `400 x 1000`, bahut kam blocked tiles ke saath, taaki slow histogram ko kahin jaldi rukna na mile.

### Khud ko jaancho

Jawab padhne se pehle inhe hal karo.

- Ek row `..#...`. Heights `1 1 0 1 1 1` hain, aur jawab khaali tiles ka sabse lamba run hai: `3`.
- Paanch tiles ka ek column, `.`, `.`, `#`, `.`, `.`. Us column me heights `1, 2, 0, 1, 2` chalti hain, aur jawab `2` hai.
- Terrace `#.` ke neeche `..`. Row 1 ki heights `1 2` hain. Column 1 pop karne se `2 · 1 = 2` milta hai, aur column 0 pop karne se `1 · 2 = 2`. Jawab `2` hai: ya to right column ya bottom row.
- Ek `3 x 3` terrace jisme sirf beech ki tile blocked hai. Sabse achhe kapde ek poori row ya poora column hain: `3`.

Agar inme se kisi ne chaunkaya, to pehle row-dar-row heights likho; heights sahi hone ke baad histogram wala hissa aasaan hai.

### Yahi idea aur jagah

"Ek side fix karo, aur 2D samasya 1D ban jaati hai" yaad rakhne layak pattern hai. Yahan humne bottom row fix ki aur histogram mila. Doosri samasyaon me tum rows ki ek jodi fix karke beech ke columns ko ek array me daba dete ho, ya ek left column fix karke right ki taraf sweep karte ho. Jab bhi 2D sawaal bahut bada lage, jawab ka ek kinara fix karke poochho ki kya bacha. Aksar jo bachta hai wo pichhle chapter ki samasya hoti hai.

### Interview follow-ups

- "Sabse bada khaali **square**." Histogram seedhe squares nahi deta. Ek alag idea kaam karta hai: khaali tile ke liye `size[r][c] = 1 + min(size of the left, upper and upper-left neighbours)`, ek dynamic programming idea jo tum baad me milenge.
- "Saare khaali rectangles gino." Har row aur har column ke liye un rectangles ko gino jinka bottom-right kona wahan hai, ek stack ke saath jo running sum rakhta hai. Ye is samasya se ek kadam upar hai.
- "Kuch tiles pehle se dhaki hain; zyada se zyada ek blocked tile wala sabse bada rectangle dhoondho." Bahut mushkil; akela stack kaafi nahi.
- "Batao kapda kahan jaata hai." Jab best area behtar ho, to row, `left + 1`, `j - 1` aur height yaad rakho.

**Reflection ek naye idea ko purane se jodta hai: lesson ka histogram stack bars ki ek row hal karta tha; yahan terrace ki har row aisi hi row ban jaati hai, jab hum rectangle ka bottom fix karke har column ka bina toota run upar ki taraf naapte hain. Ek 2D samasya `n` 1D samasyayein ban gayi, har ek usi stack se hal.**
