## Samasya

**Seats 1, 2, 3, ... row by row numbered hain, har row me `w` seats, har row baayein se daayein. `t` orders me se har ek ke liye seat `a` se seat `b` tak ke kam se kam steps print karo, jahan 1 step same row ki padosi seat par ya theek aage ya peeche wali seat par jaata hai.**

```
Input:
3
4 2 11
5 6 4
1 3 7

Output:
3
4
4
```

Har row me 4 seats ke saath, seat 2 row 1, jagah 2 par hai, aur seat 11 row 3, jagah 3 par. Vinod 2 rows peeche aur 1 jagah side me chalta hai: 3 steps. Har row me 5 seats ke saath, seat 6 row 2 ki pehli seat hai aur seat 4 row 1 ki jagah 4: 1 row aur 3 jagah, 4 steps. Har row me 1 seat ke saath har seat apni alag row hai, to seats 3 aur 7, 4 rows door hain.

## Samasya samjho

Apne shabdon me: seat numbers bas grid par likhe labels hain. Grid me `w` columns hain aur jitni chahiye utni rows. Hume dono labels ko grid positions me badalna hai, aur phir grid par walk ke steps ginne hain.

Chalo `w = 4` ke liye hall banate hain. Row 1 screen ke sabse paas hai.

```
row 1:   1   2   3   4
row 2:   5   6   7   8
row 3:   9  10  11  12
```

Jo phrases maayne rakhte hain:

- **"1, 2, 3, ... numbered"**. Pehli seat 1 hai, 0 nahi. Yahi line trap chhupati hai.
- **"row 1 ko 1 se `w` tak numbers, row 2 ko agle `w` numbers"**. To seat `w` row 1 ki aakhri seat hai, aur seat `w + 1` row 2 ki pehli seat. Drawing me 4 row 1 ke right end par hai aur 5 row 2 shuru karta hai.
- **"1 step ... same row me padosi seat, ya theek aage ya peeche wali seat"**. Steps baayein, daayein, aage ya peeche jaate hain, ek baar me 1 seat. Tirchhe steps nahi, aur 1 row ke end se agli row ki shuruaat tak koi chhalang nahi. Seat 4 aur seat 5 ke numbers padosi hain, par hall me wo padosi nahi: seat 4 row 1 ke ekdam daayein hai, aur seat 5 row 2 ke ekdam baayein.
- **"`1 ≤ w, a, b ≤ 10^9`"**. Hum ye hall memory me nahi bana sakte. Hume seat ki row aur jagah ke liye formula chahiye.

### Statement me clue

Clue shabdon ki jodi me hai: **"1 se numbered"** ke saath **"row by row, har row me `w` seats"**. Jo number grid me row by row chalta hai wo flattened grid hai. Use wapas kholne ka tool `w` se integer division aur remainder hai. Aur jab bhi aisi numbering 0 ki jagah 1 se shuru ho, formula ko 1 ka shift chahiye. Wahi shift aisa 800 problem test karta hai.

Doosra clue movement rule hai: **"same row me padosi seat, ya theek aage ya peeche"**. Khaali grid par 4 dishaon wale moves ek seedhe distance formula ki taraf ishaara karte hain: rows ka farak plus jagah ka farak.

> **Note:** "1 se numbered" plus "row by row" ka matlab: 1 ghatao, `w` se divide karo, 1 wapas jodo. Jab bhi 1-based grid numbering dikhe, ye sentence khud se bolo.

## Hal tak pahuncho

Solution ke 2 hisse hain: seat ki row aur jagah dhoondho, phir walk napo. Dono pehle haath se karte hain.

**Example 1:** `w = 4`, seat 11.

**Kyun ye example?** Ye row ke beech ki seat hai, aasaan case. Drawing me 11 row 3, jagah 3 par hai. Kya ye division se mil sakta hai? Agar hum 0 se number karein, seat 11 number 10 ban jaati hai. Tab `10 / 4 = 2`, remainder 2. 0 se row index 2, 1 se row 3 hai, aur 0 se jagah index 2, 1 se jagah 3 hai. To row = `(11 - 1) / 4 + 1 = 3` aur jagah = `(11 - 1) % 4 + 1 = 3`. Match hota hai.

**Example 2:** `w = 4`, seat 4.

**Kyun ye example?** Ye row ki aakhri seat hai, jahan mushkil rehti hai. Drawing kehti hai row 1, jagah 4. Hamara formula: `(4 - 1) / 4 + 1 = 0 + 1 = 1`, aur `(4 - 1) % 4 + 1 = 3 + 1 = 4`. Sahi. Ab shift ke bina formula try karo: `4 / 4 = 1` aur `4 % 4 = 0`. Agar ise "0 se row 1" padho, to ye row 2, jagah 0 hai: aisi jagah jo hai hi nahi. Agar ise "row 1" padho, jagah phir bhi 0 hai. Dono tarah galat. Row ke right end ki har seat, jiska number `w` ka multiple hai, bina shift wale formula ko todti hai.

**Example 3:** `w = 4`, seat 4 se seat 5 tak.

**Kyun ye example?** Numbers me 1 ka farak hai, par seats door hain. Seat 4 row 1, jagah 4 hai. Seat 5 row 2, jagah 1 hai. Vinod 1 row peeche aur 3 jagah baayein jaata hai: 4 steps. Jo program seat numbers par ginta hai, ya numbers ko 0 se padhta hai, wo yahan galat hota hai.

**Example 4:** `w = 5`, seat 6 se seat 4 tak.

**Kyun ye example?** Ye sample 1 ka order 2 hai. Seat 6 row `(6 - 1) / 5 + 1 = 2`, jagah `(6 - 1) % 5 + 1 = 1` hai. Seat 4 row 1, jagah 4 hai. Walk: 1 row aur 3 jagah, 4 steps. Number ka farak sirf 2 hai, jo dikhata hai ki walk `|a - b|` se nahi padha ja sakta.

**Example 5:** `w = 1`.

**Kyun ye example?** Har row me 1 seat hai, to har seat number `w` ka multiple hai. Seat `s` row `s`, jagah 1 hai. Jawab `|a - b|` hai. Bina shift wala formula har seat ke liye row `s` aur jagah 0 deta hai, aur galtiyan kat jaati hain. Ye dhyaan dene layak hai: galat formula sahi jawab de sakta hai jab har seat "ek hi tarah galat" ho.

### Brute force

Brute force numbering ko shabd-dar-shabd follow karta hai. Row 1, jagah 1 par number 1 ke saath shuru karo. Har agle number ke liye agli jagah par jao, aur jagah `w` ke baad agli row ki jagah 1 par koodo. Jab chahiye wala number mil jaaye, ruko.

```
place(s):
    row = 1, col = 1
    repeat s - 1 times:
        col = col + 1
        if col > w: row = row + 1, col = 1
    return row, col
answer = |row(a) - row(b)| + |col(a) - col(b)|
```

Ye saaf-saaf statement ki numbering hai, bina kisi division ke. Iski keemat har seat `s` steps hai, to `10^9` tak ke seat numbers aur `10^4` orders ke saath ye bahut slow hai. Hum ise chhote seat numbers par formula check karne ke liye use karte hain.

### Optimal

**Hissa 1: row aur jagah.** 0 par khiskao, divide karo, wapas khiskao:

```
row(s)   = (s - 1) / w + 1
place(s) = (s - 1) % w + 1
```

Ye sahi kyun hai? Seats ko 0 se number karo: seat `s` ko number `s - 1` milta hai. 0-based numbers ke saath row index `r` me theek numbers `r · w` se `r · w + w - 1` tak hain. To number `x` ka 0-based row index `x / w` hai, neeche round kiya hua, aur 0-based jagah `x % w`. Dono me 1 jodne se wo statement ki 1-based row aur jagah ban jaate hain. Shift aur unshift hi row ke right end ko chalate hain: row 1 ki aakhri seat `w` hai, uska 0-based number `w - 1` hai, aur `(w - 1) / w = 0`, to wo row 1 me rehti hai.

**Hissa 2: walk.** Rows ko `ra`, `rb` aur jagahon ko `ca`, `cb` kaho. Har step row ko 1 se ya jagah ko 1 se badalta hai, dono ko kabhi nahi. To hume row badalne wale kam se kam `|ra - rb|` steps aur jagah badalne wale kam se kam `|ca - cb|` steps chahiye: kul kam se kam `|ra - rb| + |ca - cb|` steps. Aur itne kaafi hain: pehle row ke saath jagah `cb` tak chalo, phir seedha aage ya peeche row `rb` tak. Us raaste ki har seat maujood hai, kyunki har row me saari `w` jagah hain aur rows hamesha kaafi hain. To jawab theek ye hai:

```
|ra - rb| + |ca - cb|
```

**Lalchane wala galat mod.** Bahut log grid formulas 0-based arrays ke saath seekhte hain: `row = s / w`, `col = s % w`. Yahan dobara use karne par C++ code `ra = a / w; ca = a % w;` hai aur `b` ke liye bhi wahi. Dono samples chalate ho, aur dono pass. **Lekin ye galat jawab deta hai!** Example 3 check karo: `w = 4`, seats 4 aur 5. Code seat 4 ko row 1, jagah 0 deta hai, aur seat 5 ko row 1, jagah 1. Ye 1 step print karta hai. Sahi jawab 4 hai.

Samples pass kyun hue? Dhyaan se dekho ki 0-based reading kya karti hai. Jo seat row end par nahi, uske liye ye sahi row minus 1 aur sahi jagah deti hai. Agar **dono** seats aisi hain, dono rows 1 se hi galat hain, aur rows ka farak ab bhi sahi hai. Row end wali seat ke liye ye sahi row aur jagah 0 deti hai. Agar **dono** seats row ends par hain, dono jagah `w` ki jagah 0 hain, aur jagahon ka farak ab bhi sahi hai. To galtiyan tab tak kat jaati hain jab tak 2 me se theek 1 seat row end par na ho. Sample 1 me seats 2, 11, 6 aur 4 apne `w` ke liye row ends par nahi, aur `w = 1` ke saath dono seats hamesha row ends par hain. Sample 2 me seat 37, 10 ka multiple nahi, aur seats 9 aur 26, 6 ke multiples nahi. Samples bas 2 tarah ki seats ko kabhi milate nahi.

Aadha fix bhi utna hi bura hai. Kuch log jagah 0 dekhte hain, sirf jagah ko `(s - 1) % w + 1` se theek karte hain, aur row `s / w + 1` hi rakhte hain. Tab row end wali seat ko sahi jagah milti hai par wo 1 row zyaada peeche girti hai: `w = 4` ke saath seat 4 ki row 2 nikalti hai. Seats 4 aur 5 par ye 4 ki jagah 3 print karta hai. Dono lines ko shift chahiye.

> **Note:** Shift number par divide karne se **pehle** lagana hai. `(s - 1) / w + 1` aur `s / w` zyaadatar seats par sahmat hain, aur theek un seats par alag hain jinhe tum test karna bhoolte ho: har row ki aakhri seat.

Ek ginti wala galat mod bhi hai: `d = |a - b|` lo aur kaho "`d / w` rows aur `d % w` jagah". Sample 1 ke order 2 par ye 4 ki jagah `0 + 2 = 2` deta hai, kyunki ye bhool jaata hai ki 1 row ki shuruaat se pichhli row ke end tak ka walk poori chaudai paar karta hai. Seat numbers grid me doori nahi naapte; positions naapti hain.

## Code likho

Typing se pehle statement se ek checklist:

- Kya hum divide karne aur remainder lene se pehle seat number se 1 ghatate hain?
- Kya hum row aur jagah dono me 1 wapas jodte hain, ya kisi me nahi? Dono me 1 jodne se ya kisi me nahi jodne se farak nahi badalta, par mila-jula nahi karna.
- Kya hum dono farakon ka absolute value lete hain?
- Kya types kaafi chaude hain? Yahan har value zyaada se zyaada `10^9` hai, aur jawab lagbhag `10^9` tak, to `int` fit ho jaata. Phir bhi hum C++ me `long long` aur Java me `long` use karte hain, taaki `a - 1`, `w` aur farak kabhi chinta na banein.
- Kya output har order ki 1 line hai?

C++ me `long long` ka absolute value `llabs` hai, C ka `abs` nahi, jo `int` leta hai. Java me `Math.abs` ka `long` version hai, jo argument ke type se chuna jaata hai. JavaScript me `/` fraction deta hai, to row ko `Math.floor` chahiye; seat numbers positive hain, to `Math.floor` aur fraction hatana ek hi baat hai.

[[code-tabs]]

Saare 5 versions row aur jagah ke liye wahi 2 lines use karte hain. Unke upar ka comment batata hai ki `- 1` aur `+ 1` kyun hain, taaki baad me padhne wala unhe "simplify" karke hata na de.

## Jaancho aur seekho

Chalo code ko sample 1 par chalta dekhte hain.

[[visual:seat-walk-dry-run]]

Order 1 ke liye code seat 2 ke liye row 1, jagah 2 aur seat 11 ke liye row 3, jagah 3 dhoondhta hai, aur `2 + 1 = 3` print karta hai. Order 2 ke liye wo row 2, jagah 1 aur row 1, jagah 4 dhoondhta hai, aur `1 + 3 = 4` print karta hai. Order 3 ke liye, `w = 1` ke saath, wo rows 3 aur 7 dhoondhta hai, dono jagah 1 par, aur 4 print karta hai.

Ab wo tests jo samples chhod dete hain. Har ek theek 1 seat row end par rakhta hai:

- `w = 4`, seats 4 aur 5: expected 4. 0-based program 1 print karta hai, half-fixed program 3.
- `w = 3`, seats 3 aur 1: row 1 ka right end aur left end, expected 2.
- `w = 7`, seats 14 aur 1: row 2 ke right end se pehli seat tak, expected `1 + 6 = 7`.
- `w = 10`, seats 100 aur 91: row 10 ka right end aur left end, expected 9.
- `w = 5`, seats 10 aur 15: dono row ends par, expected 1. Har program ise sahi karta hai, isiliye ye kaafi nahi.
- `w = 10^9`, seats 1 aur `10^9`: 1 row, `999999999` jagah.

Phir stress test: brute force, jo seats ko 1-1 karke number karta hai, vs hamara formula, `w` 1 se 6 tak aur seat numbers 40 tak wale bahut saare chhote orders par. Itne chhote `w` ke saath lagbhag 4 me se 1 seat row end par hoti hai.

```
for i in $(seq 1 300); do
  echo "$i 100 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./sol < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

Saare 300 rounds match hue. 0-based program ko `./sol` banane par loop pehle hi seed par ruk gaya.

**Time complexity:** har order O(1), kul O(t).

**Space complexity:** output ke alawa O(1).

Dilchasp baatein:

- **1-based numbering bhes badli hui 0-based numbering hai.** 1 se khiskao, 0-based formula use karo, wapas khiskao. Ye 1 idea rows aur columns, 1 se shuru hone wale hafte ke din, pages, floors aur bahut kuch hal karta hai.
- **Galat formulas kat sakte hain.** 0-based reading dono seats ke liye galat hai, par walk sirf farakon par nirbhar hai, to galtiyan tab tak kat jaati hain jab tak 2 seats alag tarah ki na hon. Isiliye kuch samples par jaldi ka check kaafi nahi.
- **Grid par doori labels ki doori nahi.** Seats 4 aur 5 me 1 number ka farak hai aur 4 steps ki doori.

Aam galtiyan:

- 1-based numbers par `s / w` aur `s % w` use karna.
- Sirf jagah, ya sirf row theek karna.
- Walk ko `|a - b|` se ya `|a - b| / w + |a - b| % w` se naapna.
- C me `long long` par `llabs` ki jagah `abs` use karna: `abs` `int` leta hai aur value kaat deta hai.

Ye problem jo trap sikhata hai: **1-based numbering ko 0-based padhne se off-by-one.** Statement seats ko 1 se number karta hai, par jaana-pehchaana grid formula `s / w`, `s % w` 0 maanta hai. Ye theek row ke right end wali seats par toot-ta hai, aur tab jab 2 me se sirf 1 seat aisi ho. Jo samples 2 tarah ki seats ko nahi milate wo pass hote hain, aur hidden tests WA ke saath fail hote hain. Har submit se pehle statement me "numbered" ya "indexed" shabd dhoondho, check karo ki ginti kahan se shuru hoti hai, aur boundary item haath se test karo: yahan row ki aakhri seat, jaise `s = w`.

> **Note:** Number ko position me badalne wale kisi bhi formula par bharosa karne se pehle 3 values haath se test karo: pehla item (`s = 1`), pehle group ka aakhri item (`s = w`), aur doosre group ka pehla item (`s = w + 1`).

Related problems: is chapter me `garden-grid-neighbours` (ek aur grid, jahan trap uske kinaare ke bahar padhna hai) aur CP statements padhne wale chapter me `inclusive-range-count` (ginti kahan shuru aur khatam hoti hai, usse ek aur off-by-one).

Interview follow-ups:

- **Agar rows saanp ki tarah numbered hon: row 1 baayein se daayein, row 2 daayein se baayein, aur aage?** Row aur 0-based jagah pehle jaise nikaalo. Agar row even hai, to 1 wapas jodne se pehle jagah `w - 1 - place` ban jaati hai. Walk formula wahi rehta hai.
- **Agar beech ka aisle har row ko baante, to use paar karne me 1 extra step lage?** Aisle jagah `w / 2` aur jagah `w / 2 + 1` ke beech hai. Jab 2 jagahein uske alag taraf hon, jawab me 1 jodo.
- **Agar hume row aur jagah milein aur seat number print karna ho?** Formula ulta karo: `s = (row - 1) · w + place`. Yahan `(row - 1) · w`, `10^18` tak pahunch sakta hai, to inputs `int` me fit hon tab bhi 64-bit integers chahiye.

**1-based number ko `(s - 1) / w + 1` aur `(s - 1) % w + 1` se position me badlo, aur row ki aakhri seat hamesha haath se test karo: wahi jagah hai jahan 0-based formula chupchaap toot-ta hai.**
