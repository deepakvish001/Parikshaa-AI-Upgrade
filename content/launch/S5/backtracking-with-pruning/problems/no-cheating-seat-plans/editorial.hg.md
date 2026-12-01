## Samasya

**Ek exam hall me `c` seats ki `r` rows hain (`r · c ≤ 30`), kuch tooti hui. Theek `m` students ko aise bithane ke tareeke gino ki koi do ek row me bagal-bagal na baithein aur koi do padosi rows me tirchhe na baithein; theek peeche baithna allowed hai. Capacity prune ke saath row-by-row search `countRows(i, prev, left)` likho, aur `countSeatings(hall, m)` jo use taiyaar karta hai.**

```text
Input      Output
1          2
2 3 2
#..
..#
```

Row 1 me achhi seats 2 aur 3 hain, row 2 me achhi seats 1 aur 2. Har row me ek student. Seat 2 ke theek peeche seat 2 chalti hai, aur seat 3 ke peeche seat 1 chalti hai. To 2 placements hain.

## Samasya samjho

Seedhe code par mat koodo. Counting problems laaparwah search ko do baar saza dete hain: wo dheemi hoti hai, aur agar wo ek placement do baar gin le ya ek chhod de, to number bas galat hota hai, koi error chetaavni nahi deta.

> **Note:** Is problem me hume **saari** placements chahiye, ek nahi. Is chapter ki jo searches pehle jawab par ruk jaati hain wo yahan nahi ruk sakti: har wo branch jo abhi bhi placement tak le ja sakti hai, aakhir tak chalni chahiye. To tez hone ka ek hi tareeka hai: aisi branch me **kabhi ghuso hi mat** jo placement tak nahi le ja sakti. Capacity prune isi liye hai.

Statement ko uske **key parts** me todte hain:

- Hall `r` rows aur `c` seats ka ek grid hai; `#` seats use nahi ho sakti.
- Hum **theek `m`** students rakhte hain, har seat par ek.
- **Side ke padosi** mana hain: ek hi row ki seats `j` aur `j + 1`.
- **Tirchhe padosi** mana hain: row `i` seat `j` ke saath row `i + 1` seat `j − 1` ya `j + 1`.
- **Theek peeche** (row `i + 1`, wahi seat `j`) **allowed** hai.
- Students me fark nahi kiya jaata: hum **seats ke sets** ginte hain.
- Ek test me 10 tak halls hain, aur har hall ki ek ginti print karte hain.

Ye raha rule ek tasveer me. `S` ek student hai; `x` wo seat hai jahan koi aur nahi baith sakta; `o` wo seat hai jo theek hai.

```text
row i - 1:   o  x  o  x  o
row i:       o  x  S  x  o
row i + 1:   o  x  o  x  o
```

`S` ke theek aage wali seat aur `S` ke theek peeche wali seat dono `o` hain. Uske left aur right ki seats `x` hain, aur chaaron tirchhi seats bhi.

Koi logic likhne se pehle, un functions ka shape likh lete hain jo hum bharenge:

```cpp
long long countRows(int i, int prev, int left) {
    // base case: left == 0, everyone is seated: one placement
    // capacity prune: left > rest[i], return 0
    // for each good pattern of row i that fits with prev: add countRows(i + 1, pattern, left - its students)
}

long long countSeatings(const vector<string>& hall, int m) {
    // list the good patterns of every row
    // rest[i] = the most students rows i..r-1 could hold, each row on its own
    // return countRows(0, 0, m)
}
```

### Questions about the input

- Hall kitna bada hai? **Zyada se zyada 30 seats**, aur ek row me zyada se zyada 10 seats.
- Kitne students? **0 se `r · c` tak.** Aksar jitne fit ho sakte hain usse zyada; tab jawab 0 hai.
- Kya har seat tooti ho sakti hai? **Haan.**
- Ek test me kitne halls? **10 tak.**
- Jawab kitna bada ho sakta hai? **Ek test ke jawab milkar zyada se zyada `10^5` hain.** To number `int` me fit hota hai, par hum phir bhi 64 bits me ginte hain, aadat ke liye aur follow-ups ke liye.

### Questions about the output

- Har hall ka ek number? **Haan**, apni line par.
- Agar `m = 0` ho? **1**: khaali hall ek placement hai.
- Agar students fit nahi ho sakte? **0.**

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
2 x 3 hall, rows #.. and ..#, m = 2   ->  2
```

**Kyun ye example?** Ye pehla sample hai. Ye chhota hai, par isme har row me ek tooti seat hai, ek tirchha joda jo mana hai, ek theek-peeche wala joda jo allowed hai, aur ek branch jise capacity prune kaat deta hai. Hum ise neeche haath se chalayenge.

```text
2 x 2 hall, all good, m = 2   ->  2
```

**Kyun ye example?** 2 × 2 hall me do students ek row share nahi kar sakte, to har row me ek baithta hai. Chaar jodon me se do theek peeche hain (allowed) aur do tirchhe (mana). Jo program sirf **ek** tirchhi disha check karta hai wo yahan 3 ginta hai, aur jo theek peeche ko bhi mana karta hai wo 0 ginta hai. Ek chhota hall rule ki do alag galat-samajh pakad leta hai.

```text
10 x 3 hall, all good, m = 20   ->  1
```

**Kyun ye example?** 3 seats ki row zyada se zyada 2 students leti hai (seats 1 aur 3), to 10 rows zyada se zyada 20 leti hain. `m = 20` ke saath har row `S . S` honi chahiye, aur ye chalta hai, kyunki theek peeche allowed hai. Theek ek placement hai. Jo search aage nahi dekhti wo use dhoondhne se pehle lagbhag bees lakh adhoori seatings se guzarti hai. Capacity prune ke saath search 42 calls karti hai.

**Rule par ek aur nazar: ek column wala hall.** `c = 1` ke saath koi side ka padosi nahi (row me ek hi seat hai) aur koi tirchha nahi (seat `j − 1` ya `j + 1` hai hi nahi). To achhi seats ka har set allowed hai, aur jawab bas "achhi seats me se `m` chuno" hai. 30 achhi seats aur `m = 4` ke liye ye 27405 hai. Ye hall sanity check ka sabse achha dost hai, kyunki iska jawab hum formula se jaante hain. Aur bina bound wali search ka sabse bada dushman bhi: `m = 30` par theek ek placement hai, par jo search aage nahi dekhti wo phir bhi har seat khaali chhodne ki koshish karti hai, aur `2^30` leaves wala tree chalti hai.

### Brute force

Sabse simple sahi idea: achhi seats ki list banao, unme se `m` ka har set try karo, aur wo sets rakho jinme koi do chuni seats side ya tirchhe padosi nahi.

```python
for chosen in combinations(seats, m):
    taken = set(chosen)
    ok = True
    for (i, j) in chosen:
        if (i, j + 1) in taken or (i + 1, j - 1) in taken or (i + 1, j + 1) in taken:
            ok = False
            break
    if ok:
        count += 1
```

Har mana joda apni upar wali ya left wali seat se pakda jaata hai, to har chuni seat ke ye teen padosi check karna kaafi hai. Ye sahi hai, aur hamara `brute.py` chhote halls par theek yahi karta hai. Par sets ki ginti `C(good seats, m)` hai. 30 seats aur `m = 15` ke liye ye `C(30, 15)` hai, lagbhag `1.6 · 10^8`, aur unme se zyaadatar sets apni pehli do seats par hi rule tod dete hain.

### Optimal

**Pehli koshish: seat by seat.** Natural backtracking seats par reading order me chalti hai. Har seat par wo ya to use khaali chhodti hai ya, agar seat achhi hai aur uske left me ya tirchhe aage koi student nahi, to wahan ek student bithati hai. Aakhri seat par wo 1 ginti hai agar theek `m` students rakhe gaye.

```python
def count_cells(pos, placed):
    if pos == r * c:
        return 1 if placed == m else 0
    total = count_cells(pos + 1, placed)            # leave the seat empty
    if placed < m and seat_is_free(pos):
        seat it; total += count_cells(pos + 1, placed + 1); unseat it
    return total
```

Ye sahi hai, aur ye har kadam par rule check karti hai, to kabhi tooti seating nahi banati. Par dekho ye teesre example par kya karti hai, 20 students wala poora 10 × 3 hall. Ye khushi-khushi har valid adhoori seating banati hai: ek student wali rows, khaali rows, aur aise hi, aur har ek ko aakhri seat tak le jaati hai, sirf ye dekhne ke liye ki wahan students kam hain. 1 ke jawab ke liye 3885986 calls. 30 × 1 hall par (har row me ek seat, to rule kabhi lagta hi nahi) `m = 30` ke saath, ye 30 seats ka har subset chalti hai: `10^9` se zyada raaste. Hamara wrong solution `wrong-cell-no-capacity.py` yahi search hai, aur ise TLE milta hai.

Samay kahan jaata hai ye dekhne ke liye, 2 students wale poore 2 × 2 hall par seat-by-seat search ke peeche chalo. Seat (0, 0) par wo pehle seat khaali chhodti hai, phir seat (0, 1) par phir khaali, aur aise hi: akela "sab khaali" raasta 0 students dhoondhne ke liye saari 4 seats chalta hai, aur 0 lautata hai. Phir wo ek seat peeche jaati hai aur (1, 1) par student bithati hai, 1 student ke saath aakhir tak jaati hai, 0 lautati hai. Har adhoori seating, wo bhi jo kabhi 2 students tak nahi pahunch sakti, 0 gine jaane se pehle bilkul aakhri seat tak chalti hai. Is hall par ye 2 ke jawab ke liye 18 calls hain. 10 × 3 hall par wahi aadat lakhon ki padti hai.

Ye galat mod hai, aur iska sabak: **rule check peeche dekhta hai, bound aage dekhta hai**. Seat-by-seat search sirf poochti hai "kya ye seat abhi allowed hai?". Wo kabhi nahi poochti "jo students mere paas bache hain kya wo meri bachi seats me fit ho bhi sakte hain?". Wahi doosra sawaal capacity prune hai.

**Ginna dhoondhna nahi hai.** Is chapter ke baaki problems me search pehle poore jawab par ruk jaati hai, to choices ka achha kram use kismat de sakta hai. Ginne wali search ki koi kismat nahi: wo tabhi lautti hai jab har wo branch chal chuki ho jisme abhi bhi placement ho sakti hai. Isse badalta hai ki prune ko kya karna chahiye. Yahan prune tabhi kaam ka hai jab wo aisi branches hataye jinme **koi** placement nahi, aur kabhi aisi branch na hataye jisme ek ho, warna ginti kam hogi. "Jab bache students fit na ho sakein to kaato" theek aisa hi prune hai: sasta, hamesha surakshit, aur bekaar branches me jaldi chalta hai.

**Step 1: ek row ek choice hai.** Seat by seat, search `r · c` chhoti choices karti hai. Ek baar me poori row chunna aasaan aur tez hai. Row ke students ko ek **bit pattern** ki tarah likho: bit `j` 1 hai jab seat `j` use hui ho. Jaise, 5 seats ki row me seats 0 aur 3 par students pattern `01001` banate hain binary me (right se left padho), jo number 9 hai.

Ek pattern **akele** achha hai jab:

- koi do students bagal-bagal na hon: `row & (row >> 1) == 0` (ek se shift karne par har seat apne right padosi ke saath line me aa jaati hai);
- koi tooti seat par na baitha ho: `row & broken == 0`, jahan `broken` me har `#` ke liye bit `j` set hai.

Hum har row ke achhe patterns search se pehle **ek baar** list karte hain. `c` seats ki row ke `2^c` patterns hain, zyada se zyada 1024, par bahut kam me koi do padosi bagal-bagal nahi:

```text
c:              1   2   3   4   5   6   7   8   9   10
good patterns:  2   3   5   8  13  21  34  55  89  144
```

(Ye Fibonacci numbers hain: `c` seats ki row ya to apni aakhri seat khaali chhodti hai, jisse `c − 1` ki row bachti hai, ya use use karti hai aur usse pehle wali khaali chhodti hai, jisse `c − 2` ki row bachti hai.) Tooti seats sirf lists ko chhota karti hain. Row `#..#.` lo (seats 0 aur 3 tooti). Iski `broken` value binary me `01001` hai, yani 9. 5 seat wali row ke 13 achhe patterns me se sirf wo bachte hain jinme seat 0 ya seat 3 par bit nahi: `00000`, `00010`, `00100`, `10000`, `10010`, `10100`. Ye 6 patterns hain, aur ye row zyada se zyada 2 students le sakti hai.

**Step 2: kya ek row aage wali row ke peeche fit hoti hai?** `prev` ko row `i − 1` ka pattern aur `row` ko row `i` ka pattern maano. `row` ki seat `j` wala student `prev` ki seat `j + 1` ya `j − 1` wale student se takrata hai. Shift karke ye test saari seats ke liye ek saath hota hai:

- `(row << 1) & prev` zero nahi hota jab kisi student ke tirchhe aage bade seat number ki taraf koi ho;
- `(row >> 1) & prev` zero nahi hota jab kisi student ke tirchhe aage chhote seat number ki taraf koi ho.

Hum `row & prev` test **nahi** karte: kisi ke theek peeche baithna allowed hai. 5 seats ki row ke liye ek check karke dekhte hain.

```text
prev  = 0 1 0 1 0     (seats 1 and 3 in front)
row   = 0 0 1 0 1     (seats 0 and 2 here; bits are written from seat 4 down to seat 0)

row << 1 = 0 1 0 1 0  -> & prev = 0 1 0 1 0  (not zero: the student at seat 0 has a student diagonally in front, at seat 1)
```

To rows ka ye joda reject hota hai. Agar `row` `0 1 0 1 0` hota (seats 1 aur 3, theek peeche), to dono shift tests 0 dete aur joda theek hota.

**Step 3: recursion.** `countRows(i, prev, left)` ginta hai ki rows `i, i + 1, ..., r − 1` me `left` aur students kitne tareekon se baith sakte hain, jab row `i − 1` `prev` use karti hai. Pehli row ke aage koi row nahi, to hum `prev = 0` se shuru karte hain.

- **Base case:** agar `left == 0`, to har student ko seat mil gayi. Baaki rows khaali rehni chahiye, aur aisa karne ka theek ek tareeka hai, to 1 lautao. Dhyan do ki ye `i < r` hone par bhi sach hai: hume aakhri row tak chalne ki zaroorat nahi.
- **Warna**, row `i` ke har achhe pattern `row` ke liye jisme `left` se zyada students nahi aur jo `prev` ke peeche fit hota hai, `countRows(i + 1, row, left − students in row)` jodo.

Yahan koi explicit "choose, explore, unchoose" nahi, aur undo karne ko koi array nahi. Choice ek value hai, `row`, jo argument ki tarah neeche jaati hai, aur "unchoose" khud ho jaata hai jab call lautti hai aur loop agla pattern leta hai. Ye backtracking ka sabse saaf roop hai: jab state itni chhoti ho ki saath bheji ja sake, to kuch undo nahi karna padta.

Har placement **theek ek baar** gini jaati hai. Ek placement har row ka pattern tay kar deti hai, to wo tree me choices ke theek ek raaste se milti hai: row 0 ko ye pattern lena hai, row 1 ko wo, aur aise hi. Alag raaste alag placements dete hain. To leaves jodne se har placement ek baar gini jaati hai, jo hume chahiye.

**Step 4: capacity prune.** Loop se pehle `left` ko `rest[i]` se compare karo: rows `i` se `r − 1` zyada se zyada kitne students le sakti hain agar har row **akele** jitni bhar sakti hai utni bhari ho. Hum ise har hall ke liye ek baar, neeche se upar, nikalte hain:

```text
rest[r] = 0
rest[i] = rest[i + 1] + (the most students any good pattern of row i has)
```

Agar `left > rest[i]`, to turant 0 lautao.

Ye surakshit kyun hai? `rest[i]` rows ke beech ka rule nazarandaaz karta hai, to ye sirf **bahut bada** ho sakta hai, kabhi chhota nahi: rows `i..r − 1` ki koi bhi asli seating har row me zyada se zyada "uska apna maximum" rakhti hai, to kul zyada se zyada `rest[i]`. Agar wo bhi `left` se kam hai, to is branch me koi asli seating nahi, aur ise kaatne se kuch nahi khota.

`>` kyun, `>=` kyun nahi? Jab `left == rest[i]`, tab bhi seating ho sakti hai: tab har bachi row ko jitni ho sake utni bhari hona hai, aur ye chal sakta hai, jaise 20 students wale 10 × 3 hall me. Hamara wrong solution `wrong-capacity-ge.java` `>=` use karta hai aur 6 students wale poore 3 × 3 hall ke liye 0 deta hai, jiska jawab 1 hai.

Prune hall ke ant ka bhi dhyan rakhta hai: jab `i == r` aur `left > 0`, to `rest[r] = 0 < left`, to call 0 lautati hai. Hume "rows khatam" ke liye alag base case nahi chahiye.

**Base case pehle kyun aata hai.** `countRows` ke upar ke do checks ka kram maayne rakhta hai. Agar hum pehle prune test karte, to `left == 0` wali call use pass kar leti (0 kabhi `rest[i]` se zyada nahi) aur loop me chali jaati. Wahan sirf khaali pattern me zyada se zyada 0 students hain, to search khaali patterns ke saath row dar row neeche chalti, aur `i == r` par `masks[r]` dhoondhti, jo hai hi nahi. `left == 0` hote hi 1 lautane se chalna aur crash dono bachte hain. Ye sahi ginti bhi hai: jab bithane ko koi nahi bacha, to baaki rows bharne ka ek hi tareeka hai unhe khaali chhodna, aur wo ek tareeka hai. Aur pehli row ke liye `prev = 0` bas kehta hai "aage koi nahi", to aage wali row ka har achha pattern fit hota hai.

**Prune kitna bachata hai?** Ye rahe teen searches ke call counts: prune ke saath hamari row-by-row search, wahi search uske bina (wo sirf aakhri row par rukti hai), aur uske bina seat-by-seat search.

```text
hall               m    answer   rows + prune   rows, no prune   seat by seat
first sample       2         2              8               11             26
2 x 2              2         2              8               11             18
3 x 3, full        6         1             14              102            206
10 x 3, full      20         1             42          1924309        3885986
6 x 5, full       18         1             54           540015        1364609
3 x 10, full      15         6            529           330769         975939
30 x 1, full      30         1             61     over 6 * 10^7  over 6 * 10^7
30 x 1, full      27      4060          62929     over 6 * 10^7  over 6 * 10^7
10 x 3, full      14     40210         213520          1898077        3852393
```

Do baatein saaf dikhti hain. Jab `m` us maximum ke paas hai jo fit ho sakta hai, prune lakhon calls ko kuch darjan me badal deta hai, kyunki lagbhag har branch bekaar hai aur bound use turant dekh leta hai. Jab `m` chhota hai aur jawab bada, prune phir bhi madad karta hai, par search ko waise bhi har placement par jaana hai, to calls ki ginti jawab ka ek chhota multiple hai. Isi liye statement jawabon ke sum ko seemit karta hai: jo search placements ek-ek karke list karti hai wo placements ki ginti se tez kabhi nahi ho sakti.

Chalo dekhte hain ki 20 students wale poore 10 × 3 hall ki 42 calls theek kahan se aati hain. 3 seats ki har row ke paanch achhe patterns hain: `000`, `001`, `010`, `100`, `101`, aur sirf `101` me 2 students hain. Row index `i` par abhi bhi `left = 2 · (10 − i)` students bache hain, jo theek `rest[i]` hai. To 2 se kam students wala koi bhi pattern itne students chhodta hai jitne neeche ki rows nahi le sakti, aur row `i + 1` ki call shuru hote hi kat jaati hai.

- Row index 0 ke aage koi row nahi. Patterns `000`, `001`, `010` aur `100` har ek ek call karte hain jo turant kat jaati hai: 4 calls. Phir `101` row index 1 ki call karta hai.
- Rows 1 se 9 ke aage `101` hai. Pattern `010` tirchhe test se bina call ke chhoot jaata hai. `000`, `001` aur `100` har ek ek call karte hain jo kat jaati hai: har row me 3 calls, kul 27. Phir `101` ek row aur gehra jaata hai.
- Nauwa `101` `countRows(10, 101, 0)` tak pahunchta hai, base case.

Ye 1 (pehli call) + 4 + 1 + 27 + 9 = 42 calls hain. Search kabhi bhatakti nahi: wo har galat pattern me ek kadam jhaankti hai, bound "nahi" kehta hai, aur wo aage badh jaati hai.

**Pehle sample ka hand run.** Hall ye hai:

```text
row index 0:   # . .     good patterns: 000, seat 1 (010), seat 2 (100)
row index 1:   . . #     good patterns: 000, seat 0 (001), seat 1 (010)
rest = [2, 1, 0]         each row holds at most 1 student on its own
m = 2
```

(Patterns seat 2 se seat 0 ki taraf likhe hain, to `010` seat 1 hai, row ki doosri seat. Statement seats 1 se ginta hai, code 0 se.) Row ke achhe patterns badhte kram me try hote hain: row index 0 ke liye 0, phir 2 (`010`), phir 4 (`100`).

```text
countRows(0, 0, 2)         left 2 <= rest[0] = 2
  row 000 -> countRows(1, 000, 2)     left 2 > rest[1] = 1: cut, 0
  row 010 -> countRows(1, 010, 1)     left 1 <= 1
      row 000 -> countRows(2, 000, 1)   left 1 > rest[2] = 0: cut, 0
      row 001: (001 << 1) & 010 = 010, diagonal: skipped
      row 010 -> countRows(2, 010, 0)   left == 0: 1          (straight behind)
    returns 1
  row 100 -> countRows(1, 100, 1)
      row 000 -> countRows(2, 000, 1)   cut, 0
      row 001 -> countRows(2, 001, 0)   left == 0: 1          (two seats apart)
      row 010: (010 << 1) & 100 = 100, diagonal: skipped
    returns 1
returns 2
```

Ye `countRows` ki 8 calls hain. Unme se teen capacity prune se kat jaati hain, rows ke do jode kisi call se pehle tirchhe test se chhoot jaate hain, aur do calls base case tak pahunchti hain. Jawab 2 hai.

**Doosra run: 2 × 2 hall, aur do galat-samajh kya karti hain.** Hall me `..` ki do rows hain, to har row ke achhe patterns `00`, `01` (seat 0) aur `10` (seat 1) hain; `11` me do students bagal-bagal hain. `rest = [2, 1, 0]` aur `m = 2`. Khaali pehli row kat jaati hai (2 students ek row me fit nahi ho sakte). Row index 0 me `01` ke saath, row index 1 `00` (cut), `01` (theek peeche: ek placement) aur `10` (`(10 >> 1) & 01 = 01`, tirchha: chhoota) try karti hai. Row index 0 me `10` ke saath, row index 1 `00` (cut), `01` (`(01 << 1) & 10 = 10`, tirchha: chhoota) aur `10` (theek peeche: ek placement) try karti hai. Jawab 2 hai.

Ab bugs. Jo program sirf `(row << 1) & prev` test karta hai wo pehla tirchha skip chook jaata hai, to `01` ke peeche `10` bhi gina jaata hai: jawab 3 ho jaata hai. Jo program `row & prev` bhi test karta hai wo dono theek-peeche placements phenk deta hai: jawab 0 ho jaata hai. Ek column wale hall par koi bhi bug kuch nahi badalta, to sirf ek column wale tests inhe kabhi nahi pakdenge.

**Recursion tree.** Wahi run ek tree ki tarah; `1` wali leaf ek placement hai, `cut` capacity prune hai, `skip` tirchha test hai.

```text
countRows(0, 000, 2)
+-- 000 -> countRows(1, 000, 2)          cut
+-- 010 -> countRows(1, 010, 1)
|   +-- 000 -> countRows(2, 000, 1)      cut
|   +-- 001                              skip
|   +-- 010 -> countRows(2, 010, 0)      1
+-- 100 -> countRows(1, 100, 1)
    +-- 000 -> countRows(2, 000, 1)      cut
    +-- 001 -> countRows(2, 001, 0)      1
    +-- 010                              skip
```

**Kya patterns ka kram maayne rakhta hai?** Jo search pehle jawab par rukti hai, uske liye sabse bhari rows pehle try karna use jaldi dhoondh sakta hai. Yahan hum kabhi jaldi nahi rukte: prune se bachi har branch apne ant tak chalti hai, aur kisi bhi kram me total wahi hai. To hum patterns ko bas badhte kram me try karte hain, aur apni mehnat prune par lagate hain.

**Recursion kitni gehri jaati hai?** Har row ka ek frame, plus aakhri row ke baad wali call ka ek: zyada se zyada `r + 1 ≤ 31`. Har language bina bade stack ke ise sambhaal leti hai.

## Code likho

`countSeatings` `masks[i]` (row `i` ke achhe patterns) aur `rest` banata hai, aur `countRows(0, 0, m)` bulata hai. `countRows` upar wali recursion hai. Main function `t` halls padhta hai aur har line par ek ginti print karta hai.

[[code-tabs]]

Har language ki kuch baatein.

- Pattern me students ginna: Python `bin(row).count("1")` use karta hai, C++ `__builtin_popcount`, Java `Integer.bitCount`. C aur JavaScript ek chhota loop, `bitsOf`, use karte hain jo neeche ka bit jodta hai aur shift karta hai.
- Counter `long long` hai (Java me `long`). Hamare tests ke jawab `int` me fit hote hain, par bahut saare nateeje jodne wala counter overflow ki classic jagah hai, to hum aadat se 64 bits use karte hain.
- C me patterns ek fixed array `masks[30][1 << 10]` me baithte hain: 30 rows, aur 10 seats ki row ke saare 1024 patterns ki jagah.
- Java hall ki rows `in.next()` se padhta hai, jo agla word lautata hai, to `#..#` jaisi row ek string ki tarah aati hai.
- JavaScript me `<<` aur `>>` 32-bit integers par kaam karte hain, jo zyada se zyada 10 bits ke patterns ke liye kaafi hai.
- Har hall `masks` aur `rest` shuru se dobara banata hai. C++, Java aur JavaScript versions inhe globals me rakhte hain jinhe `countSeatings` overwrite karta hai; C version apne fixed arrays overwrite karta hai aur har row ke liye `mask_count[i]` reset karta hai. Inhe reset karna bhoolne par pichhle hall ke patterns agle me ghus jaate.

Main loop `r`, `c` aur `m` padhta hai, phir rows ke liye `r` words. Kyunki row me kabhi space nahi hota, word by word padhna surakshit hai, aur use farak nahi padta ki rows `\n` se khatam hoti hain ya `\r\n` se.

> **Note:** Do shift tests, `(row << 1) & prev` aur `(row >> 1) & prev`, poora tirchha rule hain. Inme se sirf ek likhna is problem ka sabse aam bug hai, aur ye phir bhi kai tests pass kar leta hai, kyunki jis hall me har student kisi ke theek peeche baitha ho wo gayab disha se kabhi nahi milta. Hamara 2 × 2 edge test ise pakadne ke liye hai.

## Jaancho aur seekho

Chalo pehle sample par search dekhte hain. View `rest` dikhata hai, to tum har cut hote dekh sakte ho.

[[visual:hall-seating-dry-run]]

**Sanity checks.** Kuch jawab tum bina program ke nikal sakte ho:

- `m = 0` 1 deta hai, aur achhi seats se bada `m` 0 deta hai.
- Ek column wale hall (`c = 1`) me koi side padosi aur koi tirchha nahi, to jawab "achhi seats me se `m` chuno" hai: 30 achhi seats aur `m = 4` ke liye, `C(30, 4) = 27405`.
- `c` achhi seats ki ek row `m` students ke saath `C(c − m + 1, m)` deti hai: `c = 10` aur `m = 5` ke liye ye `C(6, 5) = 6` hai.
- Har row me 3 seats wala poora hall `m = 2r` ke saath 1 deta hai: har row `S . S` honi chahiye.
- Har row me 2 seats wala poora hall `m = r` ke saath 2 deta hai. Har row ek student leti hai, left ya right. Alag taraf students wali do padosi rows tirchhe padosi hain, to saare students ek hi taraf, ek doosre ke theek peeche baithne chahiye: sab left ya sab right. 2 seats ki 5 rows wala hamara edge test ye check karta hai.

Agar program in par sehmat hai, to shifts aur prune shayad sahi hain.

### What is the time complexity?

Patterns banana `O(r · 2^c)` leta hai, har hall par zyada se zyada `30 · 1024` kadam. Search khud backtracking hai, to hum use uski calls ki ginti se naapte hain. Har call ya to placement tak pahunchti hai, ya prune se turant kat jaati hai, ya aise patterns try karti hai jo neeche placements ya cuts tak le jaate hain. Hamare tests par calls ki ginti jawab ke lagbhag 16 guna se kam rahi, plus kati branches ke liye kuch das hazaar calls; ratio tab sabse zyada hai jab jawab chhota ho, aur bade jawab par 5 ke kareeb. Ek test ke jawab milkar zyada se zyada `10^5` hone par, ye zyada se zyada lagbhag das lakh calls hain: Python me second ka ek hissa. Prune ke bina Time complexity jawab par nahi, **saari** adhoori seatings ki ginti par tikti hai, aur wahi seat-by-seat search ko time out karata hai.

### What is the space complexity?

Worst case me pattern lists ke liye `O(r · 2^c)` (kuch hazaar numbers), `rest` ke liye `O(r)`, aur recursion stack ke liye `O(r)`. Aur kuch store nahi hota: current seating sirf stack par baithi calls ke arguments me rehti hai. Sabse bade hall ko bhi bas kuch kilobytes chahiye, to yahan memory kabhi problem nahi; time hai.

### Interesting observations

- **Bada unit chunne se rules saste ho gaye.** Seat by seat, tirchhe rule ko har student ke liye chaar seat lookups chahiye. Row by row, poori row ke liye ek saath do shifts aur do `&`. Isi idea ne lesson ki bitmask queens ko tez banaya tha.
- **`row & (row >> 1)` ek vaakya ki tarah padha jaata hai.** Right me ek shift har student ko ek seat left le jaata hai, padosi ki seat par. Agar koi student kisi doosre student par aa gire, to dono bagal-bagal the, aur `&` zero nahi hota. Pattern `01101` ke liye shift `00110` deta hai, aur `&` `00100` hai: seats 2 aur 3 ke students padosi hain. `10101` ke liye shift `01010` deta hai, `&` 0 hai, aur pattern achha hai.
- **State bheji jaati hai, rakhi nahi jaati.** Kyunki `prev` aur `left` arguments hain, undo karne ko kuch nahi. Ise is chapter ke parcel wale problem se milao, jahan har call ke aas-paas ek `used` array set aur clear karna padta hai.
- **Bound ka tight hona zaroori nahi.** `rest[i]` rows ke beech ka rule poori tarah nazarandaaz karta hai, aur phir bhi poore 10 × 3 hall ko lagbhag bees lakh calls se 42 par le aata hai. Dheela bound nikalna sasta hai aur zyaadatar bekaar branches pehle hi kaat deta hai; tight bound nikalna mehenga hai. Dheele se shuru karo. Ek tighter bound ek baar me do rows dekhta: do padosi rows **milkar** tirchhe rule ke saath zyada se zyada kitne students le sakti hain. Har row me 2 seats wale halls par ye kahin tez hota, kyunki `01` aur `10` ki do rows takrati hain. Par iske liye rows ke har jode ki ek table chahiye, aur hamari limits par simple bound pehle hi tez hai.
- **Ginne wali searches sirf apne jawab jitni tez hoti hain.** Koi pruning placements ko ek-ek karke dekhne wali search ko placements ki ginti se tez nahi bana sakti. Jawabon par limit ki yahi imaandaar wajah hai, aur yahi wajah hai ki agle chapters memory laate hain.

### How we checked the prunes

Humne har test par teen versions chalaye: reference, prune ke bina wahi search, aur seat-by-seat search, aur saare chhote tests par unke jawab milaye. Upar ki table ke call counts unhi runs se aaye hain. Brute force, jo rows ya bit patterns ke baare me kuch nahi jaanta, 16 tak seats wale har test par reference se sehmat raha, tooti seaton se bhare halls samet.

### How we chose the tests

Anti tests searches ko alag karne ke liye bane hain. Har ek me aise halls hain jahan `m` utne students hain jitne zyada se zyada fit ho sakte hain: jawab chhota hai, par kam students wali har adhoori seating sirf rule check karne wali search ko theek lagti hai. Ek test me das poore 10 × 3 halls seat-by-seat search ko lagbhag 40 million (chaar crore) calls padte hain, aur reference ko lagbhag 400. Akela 30 students wala 30 × 1 hall aur bhi sakht hai. Bade random tests ulti taraf jaate hain: wo `m` aisa chunte hain ki jawab utne bade hon jitne limit allow kare, jo reference ke liye sabse dheema case hai, aur wo phir bhi second ke ek hisse me chalte hain.

### Common mistakes

- **Sirf ek diagonal.** `(row << 1) & prev` test karna par `(row >> 1) & prev` nahi, ek taraf tirchhe aage baithne deta hai. 2 students wala 2 × 2 hall 3 deta hai. (`wrong-one-diagonal.py`)
- **Theek peeche ko mana karna.** Test me `row & prev` jodna rule ko galat padhna hai. 2 students wala 2 × 1 hall 0 deta hai, aur zyaadatar poore halls 0 dete hain. (`wrong-front-blocked.cpp`)
- **Prune me `>=`.** Ye un branches ko kaat deta hai jahan har bachi row poori bhari honi chahiye, jo aksar placements wali akeli branch hoti hai. (`wrong-capacity-ge.java`)
- **Capacity prune nahi.** Sahi, par poore halls par search 1 ke jawab ke liye lakhon adhoori seatings chalti hai. (`wrong-cell-no-capacity.py`, TLE)
- **Rows aur columns ko mila dena** patterns banate waqt: bit `j` row ki seat `j` honi chahiye, aur `broken` usi row se banna chahiye.
- **`m = 0` ke liye 0 lautana.** Khaali seating ek placement hai; base case `left == 0` prune se pehle aana chahiye.
- **Pichhle hall ke patterns rakhna.** Ek test me 10 tak halls ke saath, jo lists halls ke beech saaf nahi hoti wo pehle ke baad har hall ko galat patterns deti hain.

### Edge cases our tests check

- Ek seat `m` = 0 aur 1 ke saath, achhi aur tooti.
- Ek seat ki 30 rows har seat use karke, aur sirf 4 use karke (bada jawab).
- Sabse chaudi rows (10 seats), forced seats wali akeli rows, aur rows jahan tooti seats students ko alag rakhti hain.
- Halls jahan `m` fit ho sakne se ek zyada hai, aur halls jahan har row poori bhari honi chahiye.
- Saari seats tooti, 0 aur 1 student ke saath.
- Ek test me das poore 10 × 3 halls: seat-by-seat search ke liye sabse dheema input.
- Tooti seaton wale random halls, brute force ke liye kaafi chhote, aur limit jitne bade jawab wale bade halls.

### Interview follow-ups

- **"Jawab par limit hata do."** Tab placements list karna bekaar hai; 15 students wale 30 × 1 hall ka jawab `C(30, 15)` hai. Dhyan do ki `countRows(i, prev, left)` jab bhi un teen arguments ke saath bulaya jaata hai, wahi number lautata hai. Har nateeja pehli baar yaad rakh lo (memoisation), aur search `r · 2^c · m` numbers ki ek table ban jaati hai. Ye dynamic programming hai, ek agle module ka vishay.
- **"Hall zyada se zyada kitne students le sakta hai?"** Nonzero ginti wala sabse bada `m` dhoondho, ya recursion ko ginti ki jagah sabse achha number lautane wala bana do.
- **"0 se `r · c` tak har `m` ka jawab ek saath do."** Search bina target ke chalao aur har call se ek chhoti list lautao: neeche ki rows ki kitni seatings 0 students use karti hain, kitni 1, aur aise hi. Numbers ki jagah lists jodne se saare jawab ek pass me mil jaate hain.
- **"Theek peeche bhi mana hai."** Fit test me `row & prev` jodo. Prune wahi rehta hai, aur ginti ghat jaati hai.
- **"Kuch students dost hain aur unhe do rows door baithna hai."** Ab choice aage wali ek row se zyada par tikti hai, to `prev` ko aakhri do patterns banna hoga. Search badhti hai, par code ka shape wahi rehta hai: rules ko jo chahiye wo arguments me bhejo.
- **"Reading order me pehli placement print karo."** Tab kram maayne rakhta hai: patterns aise try karo ki sabse pehli seats pehle aayein, aur is chapter ki baaki searches ki tarah pehli poori seating par ruk jao.

**Reflection: jab sab kuch ginna ho, to tezi kabhi bekaar branch me na ghusne se aati hai. Choice ka aisa unit chuno jo rules ko sasta bana de, aur har kadam se pehle poocho "kya baaki abhi bhi fit ho sakta hai?".**
