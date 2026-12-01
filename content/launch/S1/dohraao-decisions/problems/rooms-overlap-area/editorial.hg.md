## Samasya

**2 rectangles ki sides axes ke saath hain. Pehla `(x1, y1)` se `(x2, y2)` tak hai, doosra `(x3, y3)` se `(x4, y4)` tak, har coordinate −10^9 se 10^9 tak. Dono ke andar wale hisse ka area chhapo, ya 0 agar wo sirf chhoote hain ya milte hi nahi.**

```text
Input:  0 0 4 3
        2 1 6 5
Output: 4
```

Pehli nazar me ye kai cases wala geometry problem lagta hai: ek kamra doosre ke baayen, uske upar, uske andar, use kaatta hua, use chhoota hua. Tum har tasveer list karne ki koshish kar sakte ho, par wo bahut saari hain, aur ek chhoot jaana aasaan hai. Saaf tareeka hai **problem ko axis ke hisaab se todna**. Rectangle bas ek x-interval aur ek y-interval saath me hai. Agar hum jaante hain ki ek line par 2 intervals kitna overlap karte hain, to hum sab jaante hain. Phir `&&` wali ek condition tay karti hai ki koi area hai ya nahi, aur ek 64-bit guna use deta hai.

## Samasya samjho

Chalo code likhne se pehle wahi purane sawaal poochte hain.

**Input.** 2 lines, har ek me 4 poore numbers. Starter ne saare 8 ko pehle hi 64-bit variables me padh liya hai.

- Kaunsa kona kaunsa hai? `(x1, y1)` neeche-baayan kona hai aur `(x2, y2)` upar-daayan. To hamesha `x1 < x2` aur `y1 < y2`. Doosre kamre ke liye bhi yahi.
- Kya numbers negative ho sakte hain? **Haan**, −10^9 se 10^9 tak. Plan site ke ek fixed point se naapa jaata hai, aur kamre uski kisi bhi taraf ho sakte hain.
- Kya 2 kamre ek jaise ho sakte hain? **Haan.** Tab overlap poora kamra hai.
- Kya ek kamra doosre ke andar ho sakta hai? **Haan.** Tab overlap chhota kamra hai.

**Output.** Ek poora number: square millimetres me share area. Ye 0 hai jab kamre sirf ek deewar ya ek kone par chhoote hain, ya jab wo alag hain.

**Process.** x axis par share hissa nikaalo, phir y axis par. Agar dono ki lambai positive hai, to share hissa ek rectangle hai aur uska area chaudai × oonchai hai. Warna koi area nahi.

> **Note:** Chhoona overlap nahi hai. Agar pehla kamra `x = 4` par khatam hota hai aur doosra `x = 4` par shuru, to wo ek deewar share karte hain par farsh nahi. Share chaudai 4 − 4 = 0 hai, isliye area 0 hai. Statement bhi yahi kehta hai: chhoone par 0.

## Hal tak pahuncho

**Ek line se shuru karo.** Ek pal ke liye kamre bhool jao. Number line par 2 intervals lo, `[a1, a2]` aur `[b1, b2]`. Jo hissa wo share karte hain wo kitna lamba hai?

Kaagaz par kuch banao:

- `[0, 4]` aur `[2, 6]`: wo `[2, 4]` share karte hain, lambai 2.
- `[0, 10]` aur `[3, 5]`: doosra pehle ke andar hai. Wo `[3, 5]` share karte hain, lambai 2.
- `[0, 2]` aur `[5, 7]`: beech me gap hai. Wo kuch share nahi karte.
- `[0, 2]` aur `[2, 4]`: wo sirf ek point 2 par milte hain. Lambai 0.

Dekho share hissa kahan shuru aur kahan khatam hota hai. Wo wahan shuru hota hai jahan **dono** intervals shuru ho chuke hon, yaani baad wali shuruaat par: `max(a1, b1)`. Wo wahan khatam hota hai jahan unme se **pehla** khatam ho, yaani pehle wale ant par: `min(a2, b2)`. Uski lambai:

`length = min(a2, b2) − max(a1, b1)`

Ise 4 tasveeron par check karo:

| Intervals | Later start | Earlier end | Length |
|---|---|---|---|
| [0, 4] and [2, 6] | 2 | 4 | 2 |
| [0, 10] and [3, 5] | 3 | 5 | 2 |
| [0, 2] and [5, 7] | 5 | 2 | −3 |
| [0, 2] and [2, 4] | 2 | 2 | 0 |

Pehli 2 rows sahi hain. 3rd row −3 deti hai. Ye lambai hai hi nahi. Ye **gap** ka size hai: pehla interval 2 par khatam hota hai aur baad wala 5 par shuru, isliye beech me 3 units ki khaali jagah hai. 4th row 0 deti hai, jo "sirf chhoote hain" se milta hai.

To formula ek saath 2 baatein batata hai. Agar result positive hai, to wo share lambai hai. Agar wo 0 ya negative hai, to intervals koi lambai share nahi karte, aur negative result to ye bhi batata hai ki wo kitni door hain.

> **Note:** Ek formula line ki har tasveer cover karta hai: alag, chhoote hue, baayen se katta hua, daayen se katta hua, ek doosre ke andar. Har ek ke liye alag `if` nahi chahiye. Bas aakhir me ek `if` chahiye, jo positive na hone wale results ko phenk de.

**Ab kamre.** Ek point kamre ke andar tab hai jab uska x kamre ke x-interval me ho **aur** uska y kamre ke y-interval me ho. To ek point dono kamron ke andar tab hai jab uska x dono x-intervals me ho aur uska y dono y-intervals me. Matlab 2 kamron ka share hissa bas ye hai:

- share x-interval, lambai `w = min(x2, x4) − max(x1, x3)`,
- guna share y-interval, lambai `h = min(y2, y4) − max(y1, y3)`.

Agar `w > 0` **aur** `h > 0`, to share hissa ek asli rectangle hai jiska area `w × h` hai. Agar inme se koi ek 0 ya kam hai, to share farsh bilkul nahi, aur jawab 0 hai.

Chalo ise examples par test karte hain.

**Udaharan 1:** `0 0 4 3` / `2 1 6 5` → `4`

Kyun ye example? Ye pehla sample hai, aur sabse aam tasveer: 2 kamre ek kone par katte hue. x par: `min(4, 6) − max(0, 2) = 4 − 2 = 2`. y par: `min(3, 5) − max(0, 1) = 3 − 1 = 2`. Dono positive, isliye area 2 × 2 = 4. Ise banao aur squares gino: share hissa (2, 1) se (4, 3) tak ka box hai, jisme sach me 4 unit squares hain.

**Udaharan 2:** `-5 -5 0 0` / `0 0 5 5` → `0`

Kyun ye example? Ye doosra sample hai. Kamre sirf kone (0, 0) par milte hain. x par: `min(0, 5) − max(−5, 0) = 0 − 0 = 0`. y par bhi 0. 0 chaudai matlab koi area nahi. Ye ye bhi dikhata hai ki negative coordinates ko koi khaas dhyaan nahi chahiye: wahi `min` aur `max` chalte hain.

**Udaharan 3:** `0 0 2 2` / `5 4 7 9` → `0`

Kyun ye example? Yahi jaal hai. x par: `min(2, 7) − max(0, 5) = 2 − 5 = −3`. y par: `min(2, 9) − max(0, 4) = 2 − 4 = −2`. Dono gaps hain. Agar hum check bhool jaayen aur phir bhi guna karen, to (−3) × (−2) = 6 milta hai, ek positive number jo asli area jaisa lagta hai. Par kamre door door hain. 2 negative milkar positive bante hain, isliye **guna ka sign humein kuch nahi batata**. Humein khud `w` aur `h` check karne honge.

**Udaharan 4:** `0 0 4 4` / `1 6 3 9` → `0`

Kyun ye example? Yahan x-intervals overlap karte hain: `min(4, 3) − max(0, 1) = 3 − 1 = 2`. Par doosra kamra pehle ke upar hai: `min(4, 9) − max(0, 6) = 4 − 6 = −2`. Sirf ek axis par gap hai. Sirf `w > 0` check karne se 2 × (−2) guna hoga aur −4 chhapega. Dono checks chahiye, `&&` se jude hue.

**Udaharan 5:** `0 0 10 10` / `3 3 5 6` → `6`

Kyun ye example? Doosra kamra pehle ke andar hai. x par: `min(10, 5) − max(0, 3) = 5 − 3 = 2`. y par: `min(10, 6) − max(0, 3) = 6 − 3 = 3`. Area 6, jo bilkul chhote kamre ka area hai. Formula ko ye jaanne ki zaroorat nahi padi ki ek kamra doosre ke andar tha.

Ye rahe saare 5 examples ek table me:

| Rooms | w | h | w > 0 && h > 0 | Area |
|---|---|---|---|---|
| sample 1 | 2 | 2 | true | 4 |
| sample 2 | 0 | 0 | false | 0 |
| example 3 | −3 | −2 | false | 0 |
| example 4 | 2 | −2 | false | 0 |
| example 5 | 2 | 3 | true | 6 |

**Numbers kitne bade ho sakte hain?** Har coordinate −10^9 aur 10^9 ke beech hai. Sabse badi share chaudai tab hai jab dono kamre poori range me faile hon: 10^9 − (−10^9) = 2 × 10^9. Ye abhi bhi 32-bit `int` me aa jaata hai, bas mushkil se, kyunki limit lagbhag 2.147 × 10^9 hai. Par area (2 × 10^9) × (2 × 10^9) = 4 × 10^18 ho sakta hai. Iske liye 64 bits chahiye. 64-bit signed number lagbhag 9.2 × 10^18 tak jaata hai, isliye 4 × 10^18 safe hai.

> **Note:** Inputs ka size jawab ka size nahi batata. Yahan har input `int` me aata hai, phir bhi unme se 2 ka guna `int` ki limit se 10^9 guna bada ho sakta hai. Sirf ye mat dekho ki kya padhte ho, ye dekho ki kya **guna** karte ho.

C aur C++ me hum har cheez ke liye `long long` use karte hain. Java me `long`. Python me poore numbers kabhi overflow nahi hote. JavaScript me normal `Number` poore numbers ko sirf lagbhag 9 × 10^15 (yaani 2^53) tak exact rakhta hai, isliye `w` aur `h` `Number` me theek hain, par guna `BigInt` se karna hoga.

**Observations.**

- Rectangle 2 intervals hai. Kai rectangle problems aasaan ho jaate hain jab tum x aur y ko alag alag dekhte ho.
- 2 intervals ki share lambai `min(ends) − max(starts)` hai. Agar wo positive nahi, to overlap nahi.
- Check `w` aur `h` par hona chahiye, unke guna par kabhi nahi.
- Jawab 3 alag tareekon se 0 hota hai: x par gap, y par gap, ya sirf chhoona. Ek condition `w > 0 && h > 0` in 3 ko sambhalti hai.

### Brute force

Unit squares ek ek karke ginna sabse seedha tareeka hota, par 10^9 tak ke coordinates ke saath wo bahut zyada time lega. Ek zyada kaam ka alag check hai har axis ko un saare tareekon ko likh kar hal karna jaise 2 intervals `[a1, a2]` aur `[b1, b2]` baith sakte hain, saade comparisons se aur bina `min` ya `max` ke:

```text
shared(a1, a2, b1, b2):
    IF a2 ≤ b1 OR b2 ≤ a1 THEN RETURN 0          (apart, or touching)
    IF b1 ≤ a1 AND a2 ≤ b2 THEN RETURN a2 − a1   (a inside b)
    IF a1 ≤ b1 AND b2 ≤ a2 THEN RETURN b2 − b1   (b inside a)
    IF a1 < b1 THEN RETURN a2 − b1               (a starts first, b ends last)
    RETURN b2 − a1                               (b starts first, a ends last)

PRINT shared(x1, x2, x3, x4) × shared(y1, y2, y3, y4)
```

Ye 5 cases ki `else-if` ladder hai. Ye lambi hai, aur har case par alag se sochna padta hai, par ye optimal solution ke saath koi formula share nahi karti, isliye achha checker hai. Kyunki har `shared` overlap na hone par pehle hi 0 lautata hai, yahan guna ko extra check nahi chahiye.

### Optimal

```text
READ x1, y1, x2, y2
READ x3, y3, x4, y4
w ← min(x2, x4) − max(x1, x3)
h ← min(y2, y4) − max(y1, y3)
IF w > 0 AND h > 0 THEN area ← w × h ELSE area ← 0
PRINT area
```

Asli kaam ki 4 lines. C me poore numbers ke liye built-in `min` nahi hai, isliye C reference har ek ko ternary ki tarah likhta hai, jaise `right = x2 < x4 ? x2 : x4`. Result wahi hai.

**Ek galat mod: koi check hi nahi.** Seedha `w × h` chhapna tab chalta hai jab kamre sach me overlap karte hain, isliye ye pehla sample paas kar leta hai. Par dono axes par gap wale 2 kamron par 2 negative lambaiyan positive "area" deti hain. `0 0 2 2` / `5 4 7 9` par ye 6 chhaapta hai.

**Ek aur galat mod: sirf chaudai check karna.** `if (w > 0) area = w × h` bhool jaata hai ki kamre ek doosre ke upar ho sakte hain. `0 0 4 4` / `1 6 3 9` par chaudai 2 hai aur oonchai −2, isliye ye −4 chhaapta hai. Negative area pakka nishaan hai ki koi check chhoot gaya.

**Teesra galat mod: `int` guna.** `int` me padhna theek hai, kyunki har coordinate fit hota hai. Par `int` me `w * h` overflow hota hai jab overlap lagbhag 46,000 × 46,000 se bada ho. 100,000 × 100,000 ke 2 kamron ka sachcha area 10^10 hai, aur `int` guna galat number chhaapta hai. Guna karne se **pehle** `w` aur `h` ko 64-bit banao.

**Chautha galat mod: `min` aur `max` ulte.** `max(x2, x4) − min(x1, x3)` likhna dono kamron ke aas paas wale box ki chaudai deta hai, share hisse ki nahi. Pehle sample par ye 4 ki jagah 6 × 5 = 30 deta hai. Jab shak ho ki kaunsa use karna hai, to shabdon me bolo: share hissa **baad wali** shuruaat par shuru hota hai, isliye shuruaaton ka `max`.

## Code likho

Submit karne se pehle ye check karo:

- Kya chaudai daayin deewaron ka `min` minus baayin deewaron ka `max` hai?
- Kya oonchai y values se isi tarah nikaali gayi hai?
- Kya guna se pehle `w > 0 && h > 0`, dono, check karte ho?
- Kya khud `w` aur `h` check karte ho, guna nahi?
- Kya `w`, `h` aur area 64-bit hain (`long long`, `long`, ya JavaScript me guna ke liye `BigInt`)?
- Kya pehla sample `4`, chhoone wala sample `0`, aur `0 0 2 2` / `5 4 7 9` `0` chhaapta hai?
- Kya −10^9 se 10^9 tak faile 2 kamre `4000000000000000000` chhaapte hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `0 0 4 3` / `2 1 6 5`, par code ka dry run karte hain.

[[visual:rooms-overlap-dry-run]]

| Step | x1 | x2 | x3 | x4 | w | h | area |
|---|---|---|---|---|---|---|---|
| read | 0 | 4 | 2 | 6 | – | – | – |
| width | 0 | 4 | 2 | 6 | 2 | – | – |
| height | 0 | 4 | 2 | 6 | 2 | 2 | – |
| area | 0 | 4 | 2 | 6 | 2 | 2 | 4 |

Chaudai `min(4, 6) − max(0, 2) = 2` hai. Oonchai y values 0, 3, 1 aur 5 use karti hai: `min(3, 5) − max(0, 1) = 2`. Dono positive hain, isliye area 4 hai, aur `4` chhapta hai.

**Tests kaise bane hain.** Hidden tests har axis par 2 intervals ko har tarah rakhte hain: alag, chhoote hue, katte hue, ek doosre ke andar, barabar, aur bahut chaude. Dono axes par gap missing check ko pakadta hai. Sirf y axis par gap akele chaudai wale check ko pakadta hai. Bade overlap wale kamre, poori range ke 4 × 10^18 tak, `int` guna ko pakadte hain. Lagbhag koi bhi overlap ulte `min` aur `max` ko pakadta hai.

**Time complexity (samay) kya hai?** O(1): 2 `min`, 2 `max`, 2 ghatana, ek condition aur ek guna, numbers kuch bhi hon. Brute force bhi O(1) hai, har axis par zyada se zyada 5 comparisons ki ladder.

**Space complexity kya hai?** O(1): kuch 64-bit dabbe.

**Dilchasp observations.**

- Yahi formula kitne bhi dimensions me chalta hai. 3-D me 2 boxes ke liye x, y aur z par share lambai nikaalo, check karo ki 3 positive hain, aur guna karo.
- `min(ends) − max(starts)` ka negative result intervals ke beech ka gap hai. To ek aur line se tum ye bhi chhaap sakte ho ki kamre har axis par kitni door hain.
- 2 kamre overlap tabhi karte hain jab `w > 0 && h > 0`. De Morgan ke niyam se, wo overlap **nahi** karte jab `w <= 0 || h <= 0`: x par gap **ya** y par gap unhe alag rakhne ke liye kaafi hai.
- `> 0` ki jagah `>= 0` likhna bhi sahi jawab dega, kyunki 0 chaudai guna ko pehle hi 0 bana deti hai. Hum `> 0` use karte hain kyunki wo humara matlab kehta hai: share karne ke liye asli farsh hai.

**Aam galtiyan.**

- Bina kisi check ke guna karna, jisse 2 gaps positive area bana dete hain.
- Sirf ek axis check karna.
- `w` aur `h` ki jagah guna (`w * h > 0`) check karna.
- `int` me guna karna.
- `min` aur `max` ulte karna.

> **Note:** Jab problem aise rectangles ka ho jinki sides axes ke saath hain, to pehle use line par intervals ke liye hal karo. Zyaadatar sochna wahin hota hai, aur rectangle ka jawab aksar bas "x ke liye karo, y ke liye karo, jodo" hota hai.

**Related problems.** `king-moves-count` bhi ek axis ek baar me karta hai: wo ginta hai ki king kitni rows aur kitne columns tak pahunch sakta hai aur unhe guna karta hai. `metro-zone-fare` line par positions ko zone numbers me badalta hai, aur phir ulti taraf jaane wali trips ke liye `abs` bhi chahiye.

**Interview follow-up.** 2 kamron me se **kam se kam ek** se dhaka area kitna hai? 2 kamron ke area jodo aur overlap ek baar ghatao, kyunki wo do baar gina gaya: `area1 + area2 − overlap`. Har kamre ka area bhi 4 × 10^18 tak ja sakta hai, isliye jod 8 × 10^18 tak ja sakta hai, jo lagbhag 9.2 × 10^18 ki 64-bit limit se abhi bhi neeche hai, par bas thoda sa. 3 kamron ke saath isi idea ko zyada terms chahiye: 3 area jodo, 3 jodi-wise overlaps ghatao, aur 3 ka share hissa wapas jodo.

**Har rectangle ko 2 intervals maano: `w = min(x2, x4) − max(x1, x3)`, `h = min(y2, y4) − max(y1, y3)`, aur `w × h` 64-bit me sirf tab chhapo jab `w > 0 && h > 0`, warna 0.**
