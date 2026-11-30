## Samasya

**Ek king `n × n` board ki row `r` aur column `c` par khada hai (1 ≤ n ≤ 10^9, 1 ≤ r, c ≤ n). Ek move me wo kisi bhi chhoote hue square par jaata hai, side se ya kone se. Chhapo ki wo kitne squares par ja sakta hai.**

```text
Input:  8 1 1
Output: 3
```

Normal chess board par zyaadatar players ko jawab yaad hai: beech me 8, side par 5, kone me 3. Ye problem wahi sawaal kisi bhi size ke board ke liye poochhta hai, ek square se lekar ek billion rows wale board tak. Bade board ka beech aasaan hai. Mushkil hissa bahut chhote boards hain, jahan "corner", "side" aur "beech" ka matlab wo nahi rehta jo hum sochte hain. Ye poore decisions chapter ka revision problem hai: conditions, `else-if` ladders, ternary, aur sabse zyada chhote cases ki dhyaan se testing.

## Samasya samjho

Chalo code likhne se pehle wahi purane sawaal poochte hain.

**Input.** Ek line me 3 poore numbers `n`, `r` aur `c`. Starter ne inhe pehle hi `int` variables me padh liya hai.

- Rows aur columns kaise numbered hain? 1 se `n` tak. Row 1 board ka ek sira hai aur row `n` doosra sira. Columns ke saath bhi yahi.
- Kya `n` 1 ho sakta hai? **Haan.** Tab board ek hi square hai, aur king usi par khada hai. `r` aur `c` dono 1 hone chahiye.
- Kya `n` 2 ho sakta hai? **Haan.** Tab board me 4 squares hain, aur har ek baaki 3 ko chhoota hai.
- Kya `n` bahut bada ho sakta hai? **Haan**, 10^9 tak. Ye phir bhi `int` me aa jaata hai (sabse bada `int` lagbhag 2.1 × 10^9 hai), aur hum kabhi 2 bade numbers ko guna nahi karte, isliye yahan overflow nahi hai.

**Output.** Ek poora number. Ye un squares ki ginti hai jin par king ek move me kadam rakh sakta hai. Ye kabhi 8 se zyada nahi hota.

**Process.** King ke aas paas ke 8 squares dekho: 3 upar, 3 neeche, 1 baayen aur 1 daayen, diagonals ko gin kar. Unme se jo board par hain unhe gino.

> **Note:** King kabhi "koodta" nahi. Move ek kadam hai, us square par jo uske apne square ko chhoota ho. To king ke mumkin squares hamesha ek chhote 3 × 3 block ke andar hote hain, jiske beech me king hai. Is problem me sab kuch isi baat ke baare me hai ki us block ka kitna hissa board par bacha hai.

## Hal tak pahuncho

Aise problem me ghusne ka sabse achha tareeka hai chhote boards banana aur haath se ginna. Chalo jaane-pehchaane chess board se shuru karte hain, aur phir use chhota karte hain.

**Udaharan 1:** `8 1 1` → `3`

Kyun ye example? Ye pehla sample hai, aur ye classic corner hai. King row 1, column 1 par hai. Uske upar row 2 hai, par uske neeche koi row 0 nahi. Uske daayen column 2 hai, par baayen koi column 0 nahi. To wo sirf rows 1 aur 2, aur sirf columns 1 aur 2 tak pahunch sakta hai. Ye 4 squares ka 2 × 2 block hai. 4 me se ek king ka apna square hai, aur king wahan "move" nahi kar sakta jahan wo pehle se hai. To jawab 4 − 1 = 3 hai.

**Udaharan 2:** `6 3 6` → `5`

Kyun ye example? Ye doosra sample hai, aur ye ek aise board par side square hai jo 8 × 8 nahi hai. Row 3 ke upar ek row hai aur neeche ek row, isliye 3 rows (2, 3, 4) maujood hain. Column 6 is board ka aakhri column hai, isliye koi column 7 nahi. Sirf columns 5 aur 6 bache. Block 3 × 2 = 6 squares ka hai, king ka apna hata kar: 5. Dhyaan do yahan aakhri column 6 hai, 8 nahi. Jo code sochta hai "aakhri column 8 hai" wo column 6 ko beech ka column maanega aur 8 chhapega.

**Udaharan 3:** `3 2 2` → `8`

Kyun ye example? Ye sabse chhota board hai jisme sachcha "andar" wala square hai. 3 × 3 board par beech ka square baaki saare 8 ko chhoota hai. Ye ye bhi dikhata hai ki king ke saare 8 moves ke liye board ko bada hone ki zaroorat nahi. Bas har taraf ek khaali row aur ek khaali column chahiye.

**Udaharan 4:** `2 1 1` → `3`

Kyun ye example? Ab board itna chhota hai ki har square corner hai. (1, 1) par king (1, 2), (2, 1) aur (2, 2) ko chhoota hai: 3 squares. (2, 2) par king ke paas bhi 3 hain. 2 × 2 board par koi "side" square nahi aur koi "andar" square bhi nahi. Jo bhi tareeka squares ko corner, side aur andar me baantta hai, use ye bhi sahi karna hoga.

**Udaharan 5:** `1 1 1` → `0`

Kyun ye example? Ye sabse chhota board hai. Ek square hai aur king us par hai. Jaane ke liye koi aur square nahi, isliye jawab 0 hai. Is square ko dhyaan se dekho: ye row 1 me hai, jo pehli row hai, aur ye row `n` = 1 me bhi hai, jo aakhri row hai. Ye pehle column me bhi hai aur aakhri column me bhi. Ye ek saath har deewar ko chhoota hai. Yahi wo case hai jise zyaadatar solutions galat karte hain.

Chalo results ek table me ikattha karte hain. Har example ke liye gino ki king kitni rows aur kitne columns tak pahunch sakta hai.

| Board | Square | Rows it can reach | Columns it can reach | Block | Answer |
|---|---|---|---|---|---|
| 8 × 8 | (1, 1) | 2 | 2 | 4 | 3 |
| 6 × 6 | (3, 6) | 3 | 2 | 6 | 5 |
| 3 × 3 | (2, 2) | 3 | 3 | 9 | 8 |
| 2 × 2 | (1, 1) | 2 | 2 | 4 | 3 |
| 1 × 1 | (1, 1) | 1 | 1 | 1 | 0 |

Table ki har row ek hi niyam maanti hai: **jawab = rows × columns − 1**. Yahi poore problem ka mukhya observation hai.

**Niyam kyun chalta hai?** Jin squares tak king pahunch sakta hai, uske apne square ke saath, wo ek rectangle banate hain. Uski rows `r − 1` se `r + 1` tak ki wo rows hain jo board par maujood hain. Uske columns `c − 1` se `c + 1` tak ke wo columns hain jo maujood hain. Us list ki koi bhi row aur us list ka koi bhi column milkar ek aisa square banate hain jise king chhoota hai. To rectangle me `rows × cols` squares hain, aur king ke apne ko chhod kar sab moves hain.

**King kitni rows tak pahunch sakta hai?** 1 se shuru karo, uski apni row. Row `r − 1` tab hai jab `r > 1`. Row `r + 1` tab hai jab `r < n`. To:

- `rows = 1 + (r > 1 ? 1 : 0) + (r < n ? 1 : 0)`
- `cols = 1 + (c > 1 ? 1 : 0) + (c < n ? 1 : 0)`

`rows` aur `cols` dono 1, 2 ya 3 hote hain. Chalo is formula se chhote boards check karte hain.

- 1 × 1 board par `r = 1` aur `n = 1`. Kya `r > 1`? Nahi. Kya `r < n`? Nahi. To `rows = 1`, aur isi tarah `cols = 1`. Jawab: 1 × 1 − 1 = 0. Sahi, bina kisi special case ke.
- 2 × 2 board par (1, 1) par: `r > 1` false hai, `r < n` true hai, isliye `rows = 2`. Columns ke liye bhi yahi. Jawab: 2 × 2 − 1 = 3. (2, 2) par: `r > 1` true hai, `r < n` false hai, isliye phir `rows = 2`. Jawab 3. Sahi.
- Bahut bade board ke beech me: dono tests true hain, isliye 3 × 3 − 1 = 8.

> **Note:** 2 tests `r > 1` aur `r < n` **ek doosre se azaad** hain. 1 × 1 board par dono ek saath false hain; zyaadatar boards par dono ek saath true. Isiliye inhe 2 alag conditions hona chahiye, ek `else-if` ladder ki 2 sidhiyan nahi, jahan kabhi sirf ek seedhi chal sakti hai.

**Observations.**

- Jawab sirf is par nirbhar hai ki king ka block kitni deewaron ko chhoota hai, aur kya 2 deewaren king ki ek hi row (ya ek hi column) ko chhooti hain.
- Rows aur columns ek doosre par asar nahi daalte. Hum unhe alag alag nikaal kar guna kar sakte hain.
- `rows` aur `cols` dono 1, 2 ya 3 ho sakte hain, isliye jawab sirf 1 × 1 − 1 = 0, 2 × 2 − 1 = 3, 2 × 3 − 1 = 5 ya 3 × 3 − 1 = 8 ho sakta hai. Value 1 × 2 ya 1 × 3 kabhi nahi aati, kyunki `rows = 1` sirf tab hota hai jab `n = 1`, aur tab `cols = 1` bhi.
- To `n = 1` hi akela board hai jiska jawab 0 hai, aur `n = 2` hi akela board hai jahan har square 3 deta hai.

### Brute force

Sabse seedha tareeka king ka niyam karke dikhata hai. 8 kadam ek ek karke aazmao: row ko −1, 0 ya +1 se badlo, aur column ko −1, 0 ya +1 se, par dono ko 0 se nahi. Har kadam ke liye check karo ki naya square board par hai ya nahi.

```text
count ← 0
FOR dr IN (−1, 0, 1):
    FOR dc IN (−1, 0, 1):
        IF dr = 0 AND dc = 0 THEN skip
        nr ← r + dr, nc ← c + dc
        IF 1 ≤ nr ≤ n AND 1 ≤ nc ≤ n THEN count ← count + 1
PRINT count
```

Ye hamesha sahi hai, kyunki ye bilkul wahi karta hai jo statement kehta hai. Ise corners ya chhote boards ke baare me sochne ki zaroorat nahi: 1 × 1 board par har kadam board se bahar jaata hai, aur ginti 0 rehti hai. Isme loops hain, jo agle chapter me aate hain, isliye hum ise sirf checker ki tarah rakhte hain. Loops ke bina tum 8 checks haath se likh sakte ho, har direction ke liye ek `if`, aur unhe jod sakte ho. Wo bhi chalta hai, par wo 8 lambi lines hain jahan typo chhup sakta hai.

### Optimal

```text
READ n, r, c
rows  ← 1 + (1 IF r > 1 ELSE 0) + (1 IF r < n ELSE 0)
cols  ← 1 + (1 IF c > 1 ELSE 0) + (1 IF c < n ELSE 0)
moves ← rows × cols − 1
PRINT moves
```

4 chhoti lines, koi ladder nahi, aur koi special case nahi. Ternary `(r > 1 ? 1 : 0)` ek condition ko 1 ya 0 me badal deta hai, isliye hum conditions ko numbers ki tarah jod sakte hain. C aur C++ me comparison pehle se 1 ya 0 hota hai, isliye `1 + (r > 1) + (r < n)` bhi chalta hai, par ternary har language me wahi kehta hai jo humara matlab hai.

Ek sahi **ladder** version bhi hai, jaise zyaadatar log pehli baar sochte hain:

```text
IF n = 1 THEN PRINT 0
ELSE IF (r = 1 OR r = n) AND (c = 1 OR c = n) THEN PRINT 3
ELSE IF r = 1 OR r = n OR c = 1 OR c = n THEN PRINT 5
ELSE PRINT 8
```

Ye chalta hai, par ise 3 cheezein bilkul sahi chahiye: `n = 1` wali seedhi, side wali seedhi se **pehle** corner wali seedhi, aur aakhri row ke liye `n` (8 nahi). Formula ko inme se kuch nahi chahiye, isiliye hum use pasand karte hain. Phir bhi, har galti ek baar dekhna faydemand hai.

**Ek galat mod: `n = 1` ke bina ladder.** Pehli seedhi hata do, aur 1 × 1 board ka akela square corner maana jaata hai, kyunki `r = 1` aur `c = 1` true hain. Program us board ke liye 3 chhaapta hai jahan king bilkul hil nahi sakta.

**Ek aur galat mod: 2 deewaron ke liye `else if`.** Kuch log 3 rows se shuru karte hain aur har deewar ke liye ek hatate hain: `if (r == 1) rows--; else if (r == n) rows--;`. Bade board par ye theek hai, kyunki `r` ek saath 1 aur `n` nahi ho sakta. 1 × 1 board par ye dono hai, par `else if` sirf 1 row hatata hai. Result 0 ki jagah 2 × 2 − 1 = 3 aata hai.

**Teesra galat mod: 8 me se har deewar ke 3.** "King jo bhi deewar chhoota hai wo 3 squares le jaati hai" side ke liye sahi lagta hai: 8 − 3 = 5. Par kone me 2 deewaren, har ek 3 squares le jaati hai, aur diagonal wala kone ka square do baar hat jaata hai. To 8 − 6 = 2, jabki sahi jawab 3 hai. 1 × 1 board par ye 8 − 12 = −4 deta hai, moves ki negative ginti.

**Chautha galat mod: har board ko 8 × 8 samajhna.** Jab kahani chess board se shuru ho, to `r < n` ki jagah `r < 8` likhna aasaan hai. 100 × 100 board par row 100 deewar hai, par `100 < 8` false hai, isliye code wo deewar bhool jaata hai. Chhote board par, jaise 5 × 5, row 5 deewar hai, par `5 < 8` true hai, isliye code sochta hai ki row 6 hai.

**Paanchva galat mod: side wali seedhi pehle.** Ladder me corner square side par bhi hota hai. Agar side wali seedhi pehle aaye, to har corner wahin ruk kar 5 chhaapta hai. Corner wali seedhi tak kabhi pahuncha hi nahi jaata. 2 × 2 board par har square corner hai, isliye ye code har jagah 5 chhaapta hai. `else-if` ladder me pehli true seedhi jeetti hai, isliye sabse khaas case pehle aana chahiye.

> **Note:** Jab cases ek doosre par chadhte hain, jaise yahan "corner" aur "side", to `else-if` ladder ko pehle patla case test karna chahiye. Ya behtar, `rows × cols − 1` jaisa niyam dhoondo jahan cases bilkul nahi chadhte.

## Code likho

Submit karne se pehle ye check karo:

- Kya tum `r > 1` aur `r < n` ko 2 alag conditions ki tarah test karte ho, `else-if` jode ki tarah nahi?
- Kya aakhri row aur aakhri column ke liye `n` use karte ho, 8 nahi?
- Kya king ke apne square ke liye 1 ghatate ho?
- Kya `1 1 1` par `0` chhapta hai?
- Kya `2 1 1`, aur 2 × 2 board ke har doosre square par, `3` chhapta hai?
- Kya `3 2 2` par `8` aur `3 1 2` par `5` chhapta hai?
- Kya bahut bade board ka door wala kona, jaise `1000000000 1000000000 1`, `3` chhaapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `8 1 1`, par code ka dry run karte hain.

[[visual:king-moves-dry-run]]

| Step | n | r | c | rows | cols | moves |
|---|---|---|---|---|---|---|
| read | 8 | 1 | 1 | – | – | – |
| rows | 8 | 1 | 1 | 2 | – | – |
| cols | 8 | 1 | 1 | 2 | 2 | – |
| moves | 8 | 1 | 1 | 2 | 2 | 3 |

`r > 1` false hai aur `r < n` true hai, isliye `rows = 1 + 0 + 1 = 2`. Columns bhi isi tarah: `cols = 2`. Phir `moves = 2 × 2 − 1 = 3`, aur `3` chhapta hai.

Ab doosra sample, `6 3 6`, isi table me haath se karo: `rows = 1 + 1 + 1 = 3`, `cols = 1 + 1 + 0 = 2`, `moves = 3 × 2 − 1 = 5`.

**Tests kaise bane hain.** Hidden tests ek ek karke har jaal par nishana lagate hain. Size 1 ke boards `n = 1` ke bina wali ladder, `else-if` wali deewaron aur "8 me se 3" wale niyam ko pakadte hain. Size 2 ke boards corner se pehle rakhi side wali seedhi ko pakadte hain, kyunki wahan har square corner hai. Doosre size ke boards, chhote jaise 5 aur bade jaise 100 ya 10^9, code me fixed 8 ko pakadte hain. Random tests 1 se 50 tak aur 10^9 ke paas ke kai boards ke corners, sides aur andar ke squares cover karte hain, isliye 4 mumkin jawab 0, 3, 5 aur 8 me se har ek kai baar aata hai.

**Time complexity (samay) kya hai?** O(1): 2 chhote formulas aur ek guna, board ka size kuch bhi ho. `n = 10^9` ke liye bhi kaam utna hi hai jitna `n = 8` ke liye. Brute force bhi O(1) hai, kyunki wo hamesha bilkul 8 kadam aazmata hai.

**Space complexity kya hai?** O(1): kuch `int` dabbe. Hum kabhi board nahi banate, jo achhi baat hai, kyunki 10^9 × 10^9 squares ka board kisi computer me nahi aa sakta.

**Dilchasp observations.**

- Chhote cases me hi formulas aur ladders alag hote hain. Ladder humare shabdon ("corner", "side", "andar") ki nakal karti hai, aur aise shabd bade boards ke liye bane the. Formula `rows × cols − 1` wo ginta hai jo sach me hai, isliye wo tab bhi sahi rehta hai jab shabd matlab khone lagte hain.
- 2 tests `r > 1` aur `r < n` chhupa hua range check hain: wo poochhte hain "kya is taraf jagah hai?". Brute force yahi baat `1 ≤ nr ≤ n` ki tarah poochhta hai.
- Poore board ki total ginti ek achha extra exercise hai. `n ≥ 2` wale `n × n` board par 4 corners hain, har ek ke 3 moves, `4 × (n − 2)` side squares, har ek ke 5, aur `(n − 2)²` andar ke squares, har ek ke 8.

**Aam galtiyan.**

- Bhool jaana ki `n = 1` 0 deta hai.
- Jahan 2 azaad `if` tests chahiye wahan `else if` use karna.
- Niyam `8 − 3 × walls`, jo kone ka square do baar ginta hai.
- Aakhri row ya column ke liye `n` ki jagah 8 likhna.
- Ladder me corner wali seedhi se pehle side wali seedhi rakhna.
- King ke apne square ke liye `− 1` bhool jaana, jo 3, 5 aur 8 ki jagah 4, 6 aur 9 chhaapta hai.

> **Note:** Grid ke kisi bhi problem me, sabse pehle size 1 aur 2 ke boards test karo. In chhote boards par pehli row hi aakhri row bhi hai, aur ye kai aise niyam tod deta hai jo kaagaz par theek lagte hain.

**Related problems.** `hand-game-winner` bhi apne inputs ko ladder se kuch cases me baantta hai, aur wahan bhi sidhiyon ka order matter karta hai. `rooms-overlap-area` bhi rows aur columns ke saath isi tarah alag alag kaam karta hai: wo har axis par overlap nikaalta hai aur phir guna karta hai.

**Interview follow-up.** Doosre chess pieces ka kya? Knight ek taraf 2 squares aur doosri taraf 1 square chalta hai, isliye uske 8 mumkin jumps hain, aur wahi "har kadam aazmao aur check karo ki board par hai" brute force turant chalta hai. Par `rows × cols` trick knight ke liye nahi chalti, kyunki uske squares rectangle nahi banate. Ek aur follow-up: aise board par jiski deewaren ghoom kar mil jaati hain, ring road ki tarah, jahan row `n` phir se row 1 ko chhooti hai, har square andar wala square hai. Tab `n ≥ 3` par jawab hamesha 8 hai. Tab size 1 aur 2 ke boards kya jawab dete hain, aur kyun?

**2 azaad tests se gino ki king kitni rows aur kitne columns tak pahunch sakta hai, guna karo, aur uska apna square hatao: `rows × cols − 1` har board par sahi hai, 1 × 1 aur 2 × 2 par bhi.**
