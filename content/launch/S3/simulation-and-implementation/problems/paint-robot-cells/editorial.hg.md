## Samasya

**Ek robot `n × m` aangan ki ek khaali tile par khada hai. Wo `U`, `D`, `L`, `R` commands follow karta hai; jo command use aangan se bahar ya phoolon ke gamle par le jaaye, wo chhod di jaati hai. Wo jis bhi tile par khada ho use rangta hai, shuru ki tile samet. Alag rangi tiles ki ginti aur aakhri row aur column print karo.**

```
Input:
3 4
3 1
....
.#..
....
RURRUDRULUL

Output:
8
1 2
```

Robot 9 moves karta hai aur kul 10 tiles par khada hota hai, par unme se 2 par 2 baar, isliye 8 alag tiles rangti hain. Wo row 1, column 2 par khatam hota hai.

## Samasya samjho

Ye ek grid simulation hai. Hum koi smart idea nahi dhoondhte; hum robot ko bilkul waise follow karte hain jaise statement kehta hai. Kaam har rule padhne aur use code ki ek line me badalne me hai, isliye pehle checklist likhte hain aur state chunte hain.

Apne shabdon me: Anu ka khilona robot tiles ke aangan par chalta hai, kuch tiles par gamle hain. Wo jis tile par khada ho us par rang tapkaata hai. Commands remote se aati hain. Agar koi command use gamle me ya aangan se bahar le jaaye, to kuch nahi hota. Hume batana hai ki kitni tiles par rang aaya aur aakhir me robot kahan hai.

**Statement se checklist.**

1. **Shuru.** Robot row `r`, column `c` se shuru karta hai. Wo tile kisi bhi command se pehle rangti hai.
2. **Agli tile.** Command ke liye agli tile 1 step door hai: `U` row - 1 hai, `D` row + 1, `L` column - 1, `R` column + 1. Row 1 sabse upar hai.
3. **Ruka hua.** Agar agli tile aangan se bahar hai, ya us par gamla (`#`) hai, to robot wahin rehta hai. Command bas bekaar jaati hai.
4. **Chalo aur rango.** Warna robot wahan jaata hai aur wo tile rangti hai.
5. **Ginti.** Jawab **alag** tiles ginta hai. 2 baar ya 50 baar rangi tile ek hi baar ginti hai.
6. **Output.** Ginti, phir aakhri row aur column.

Dekho ek chhoti galti kitni jagah chhup sakti hai: shuru ki tile (rule 1), rule 3 ki 2 checks ka order, aur rule 5 me shabd "alag". Neeche ka har galat solution inme se 1 chhodta hai.

**State.** Robot ke chalte waqt hum kya rakhte hain?

- `r`, `c`: robot abhi kahan hai.
- `painted`: har tile ke liye 1 true/false flag. Ye rangi tiles ka **set** hai.
- `count`: kitne flags true hain. Hum aakhir me flags gin sakte the, par jis pal flag true ho usi pal 1 jodna utna hi aasaan hai.

Ab limits:

- `n` aur `m` zyaada se zyaada 500 hain, to zyaada se zyaada 250000 tiles. 250000 flags ka array bahut chhota hai.
- Command string me 500000 letters tak hain. To har command par lagbhag constant kaam chahiye.
- Har ginti zyaada se zyaada 250000 aur har coordinate zyaada se zyaada 500 hai. Yahan plain `int` kaafi hai; is problem ke jaal rules me hain, types me nahi.

> **Note:** "Kitni alag" ek set ka sawaal hai, counter ka nahi. Jab bhi statement "alag", "distinct" ya "kam se kam ek baar" kahe, khud se poochho: mera set kya hai, aur "set me pehle se hai" ko `O(1)` me kaise check karun?

Hal ka dhaancha:

```
read grid -> paint start -> for each command: next tile -> if canEnter: move, paint if new -> print
```

## Hal tak pahuncho

Pehle sample 1 haath se. Grid problem me grid ko kaagaz par banao aur ek sikka chalao.

**Example 1:** 3 × 4 aangan, row 2, column 2 par gamla, shuru (3, 1), commands `RURRUDRULUL`.

**Kyun ye example?** Isme har rule 1 chhoti si chaal me hai: gamla 1 command rokta hai, edge doosri rokti hai, aur robot 2 tiles par 2 baar chalta hai. Ye apni shuru ki tile par kabhi wapas bhi nahi aata.

```
start           (3, 1)  painted 1
R -> (3, 2)     new     painted 2
U -> (2, 2)     pot: stay at (3, 2)
R -> (3, 3)     new     painted 3
R -> (3, 4)     new     painted 4
U -> (2, 4)     new     painted 5
D -> (3, 4)     already painted
R -> (3, 5)     outside: stay at (3, 4)
U -> (2, 4)     already painted
L -> (2, 3)     new     painted 6
U -> (1, 3)     new     painted 7
L -> (1, 2)     new     painted 8
```

Ginti 8 hai aur robot (1, 2) par hai. Output match karta hai.

**Example 2:** 1 × 1 aangan, commands `UDLR`.

**Kyun ye example?** Ye sabse chhota aangan hai. Har command use bahar le jaati, isliye saari 4 chhodi jaati hain. Sirf shuru ki tile rangi hai, jo rule 1 se rangi, kisi move se nahi. Jawab 1 aur `1 1` hai. Jo program sirf move par rangta hai wo yahan 0 print karta hai.

**Example 3:** bina gamlon ka 2 × 2 aangan, shuru (1, 1), commands `RDLURDLU`.

**Kyun ye example?** Robot square ka 2 baar chakkar lagaata hai aur shuru par wapas aata hai. Wo 8 baar chalta hai aur har move safal hai, par sirf 4 alag tiles hain. Jo program har move par 1 jodta hai wo 9 print karta hai. Ye example "visits" aur "tiles" ka fark sabse saaf dikhata hai.

**Corner cases**, coding se pehle likhe hue:

- Har command ruki: jawab 1 aur shuru ki tile.
- 4 gamlon se ghira robot: wahi.
- 1 chhoti line par aage-peeche chalna: bahut moves, kam tiles.
- Charon 4 edges se bahar dhakka, neeche aur daayen edges samet, jahan agla index `n` ya `m` hai.
- 1 row ya 1 column ka aangan.
- Robot shuru par kabhi nahi lautta: shuru ki tile phir bhi ginni hai.

### Brute force

"Kitni alag tiles" ka sabse seedha jawab hai har tile likh lena, phir aakhir me alag wali ginna. Isliye brute force simple `if` checks se commands follow karta hai aur har command ke baad robot ki position ek list me jodta hai, sabse pehle shuru ki position. Aakhir me wo list ko set banata hai aur set ka size aur aakhri position print karta hai.

```
path = [(r, c)]
for each command:
    (nr, nc) = next tile
    ok = (nr, nc) is inside
    if ok and grid[nr][nc] is a pot: ok = false
    if ok: (r, c) = (nr, nc)
    path.append((r, c))
print size of set(path), then r, c
```

Ye saaf taur par sahi hai: robot ki kabhi bhi rahi positions ka set theek rangi tiles ka set hai. Dhyaan do ki ye pehle "andar" check karta hai aur grid tabhi padhta hai jab `ok` abhi bhi true ho. List me `k + 1` entries hain, aur hashing ke saath set banana lagbhag `O(k)` hai. Is problem ke liye ye asal me kaafi tez hai; brute force phir bhi likhne layak hai kyunki ye itna simple hai ki hum use checker ki tarah bharosa karte hain.

### Optimal

Brute force poora path rakhta hai, 500001 positions tak, sirf aakhir me repeats phenkne ke liye. Hum unhe turant phenk sakte hain. Har tile ka ek flag rakho. Jab robot kisi tile par pahunche, uska flag dekho: agar false hai, to set karo aur `count` me 1 jodo; agar true hai, kuch mat karo. Flag array hi rangi tiles ka set hai, aur "kya ye tile set me hai?" 1 array read hai.

Rules ko hum saaf naam wale chhote helpers me baant-te hain, jaise ye chapter sikhaata hai:

```
inside(nr, nc)   = 0 <= nr < n and 0 <= nc < m
canEnter(nr, nc) = inside(nr, nc) and grid[nr][nc] == '.'
```

Phir main loop hi checklist hai:

```
painted[r][c] = true; count = 1          (rule 1)
for each command ch:
    (nr, nc) = (r, c) + step(ch)          (rule 2)
    if canEnter(nr, nc):                  (rule 3)
        (r, c) = (nr, nc)                 (rule 4)
        if not painted[r][c]:             (rule 5)
            painted[r][c] = true; count += 1
print count, then r + 1, c + 1            (rule 6)
```

Ye sahi kyun hai? `count` hamesha true flags ki ginti ke barabar hai, kyunki wo theek tab badhta hai jab koi flag false se true hota hai. Aur flag theek tab true hai jab robot us tile par khada ho chuka ho: shuru ki tile rule 1 se set hoti hai, aur har safal move nayi tile set karta hai. To `count` un alag tiles ki ginti hai jin par robot khada hua, aur yahi jawab hai.

Har command kuch comparisons leti hai. `k` commands aur banaane ke liye `n · m` flags ke saath kul `O(n · m + k)` hai.

**Galat mod 1: moves gino.** Pehla program jo kai log likhte hain sirf ek counter rakhta hai: 1 se shuru, har safal move par 1 jodo. Lagta hai "tile rangna = 1 aur rangi tile". **Lekin ye galat jawab deta hai!** Sample 1 par robot 9 baar chalta hai, to ye program 10 print karta hai. Asli jawab 8 hai, kyunki beech ke moves `D` aur `U` pehle se rangi tiles par aate hain. Sample 3 par ye 4 tiles ke aangan ke liye 9 print karta hai. Rule 5 dobara padho: "alag" tiles. Counter ne use chhod diya.

**Galat mod 2: edge se pehle gamla check karna.** Rule 3 me 2 conditions hain, aur unhe usi order me likhna natural hai jisme kahani unhe bolti hai: "agar `grid[nr][nc]` gamla hai, ya `(nr, nc)` bahar hai". Par pehli condition grid ko us jagah padhti hai jo shayad hai hi nahi. Python me neeche ki edge se bahar ka step `grid[n]` maangta hai aur program `IndexError` se crash hota hai. Upar se bahar ka step `grid[-1]` maangta hai, aur Python chupchaap **aakhri** row de deta hai, kyunki Python me -1 ka matlab "aakhri" hai. C++ me yahi order `vector` ke bahar ki memory padhta hai: behaviour undefined hai, aur program crash ho sakta hai ya kachra padh sakta hai. Java me ye `ArrayIndexOutOfBoundsException` phenkta hai. Fix hamesha ek hai: pehle `inside` check karo, aur `&&` (ya `and`) use karo, jo left side false hote hi ruk jaata hai. To bahar ki tile ke liye `grid[nr][nc]` kabhi nahi padha jaata.

**Galat mod 3: shuru ki tile bhoolna.** Agar tum sirf "jab robot kisi tile par jaaye" tab rangte ho, to shuru ki tile tabhi rangti hai jab robot us par wapas aaye. Sample 1 par robot kabhi nahi lautta, isliye ye program 7 print karta hai. Sample 2 par ye 0 print karta hai, jo statement ke hisaab se namumkin hai. Rule 1 chhodna aasaan hai kyunki wo loop se pehle hota hai.

**Galat mod 4: set ki jagah list.** Kuch log rangi tiles ek plain list me rakhte hain aur `if (r, c) not in tiles` poochhte hain. Jawab sahi aata hai, par har `in` poori list chalta hai. Jab robot 500 × 500 aangan ko row-dar-row saaf karta hai, lagbhag har step nayi tile hai, list 250000 tak badhti hai, aur kul kaam lagbhag 250000 · 250000 / 2 ≈ 3·10^10 steps hai. Time khatam ho jaata hai. Flag array (ya hash set) `O(1)` me jawab deta hai.

> **Note:** Grids ke liye `n · m` flags ka ek flat array, index `r · m + c` ke saath, aksar sabse simple painted set hai. C++ me `n * m` size ka `vector<char>`, Java me `boolean[n][m]`, Python me `bytearray(n * m)`.

**C++ details.** Rows ko `vector<string>` me padho. Helpers ko lambdas ki tarah likho jo `n`, `m` aur `grid` capture karein: `auto inside = [&](int nr, int nc) {...}`. Flags ko `vector<char>` me rakho, `vector<bool>` me nahi, jo bits pack karta hai aur chhoone me slow hai. Command string ko `cin >> cmds` se 1 `string` me padho.

**Java details.** Har row `br.readLine()` se padho aur `char[]` banao. `inside` aur `canEnter` ko `static` fields `n`, `m`, `grid` par `static` methods banao. Command string 1 `readLine()` se padho: `BufferedReader` ke liye 500000 characters theek hain. Use kabhi `Scanner` se ek baar me 1 character karke mat padho.

**Python details.** Ek dictionary har letter ko uske row aur column step se jodti hai. Command loop 500000 baar chalta hai, jo limit ke andar aaraam se hai jab har step kuch simple operations ho.

## Code likho

Type karne se pehle code ko checklist se milao:

- Rule 1: kya loop se pehle shuru ki tile rangi aur `count` 1 set hua?
- Rule 3: kya edge check pehle aata hai, `&&` se juda?
- Rule 4: kya ruki command `r` aur `c` ko waisa hi chhodti hai? (`nr`, `nc` naye variables me nikaalo; safal hone par hi wapas copy karo.)
- Rule 5: kya `count` sirf tab badhta hai jab flag true ho?
- Rule 6: kya row aur column 1-based print hote hain? Andar hum 0-based rakhte hain, isliye `r + 1` aur `c + 1` print karte hain.

0-based ya 1-based ka sawaal ek classic galti hai. Program ke andar ke liye 1 convention chuno (hum 0-based lete hain, array indexes se milaane ke liye), padhte waqt ek baar aur print karte waqt ek baar badlo, aur beech me kabhi mat milaao.

[[code-tabs]]

C++ code `r`, `c`, flags ka `vector<char>` aur ek `count` rakhta hai, 2 lambdas `inside` aur `canEnter` ke saath. Java code me wahi 2 helpers `static` methods hain aur flags ka `boolean[][]`. Python code me `can_enter` ek nested function hai aur flags ka `bytearray`. Loop ke andar `row` aur `col` set karne wali line sirf neeche ke dry run ke liye hai, har command ke baad 1-based position dikhaane ke liye.

## Jaancho aur seekho

Chalo code ko sample 1 par dekhte hain.

[[visual:rangoli-dry-run]]

Robot row 3, column 1 se `count = 1` ke saath shuru karta hai. `R` use column 2 par le jaata hai: `count` 2 hai. `U` gamle se takraata hai, to position wahi rehti hai aur `count` 2 rehta hai. 2 aur `R` commands column 4 par `count` ko 4 tak laati hain. `U` (2, 4) rangta hai: 5. `D` aur `U` purani tiles par padte hain, aur unke beech ka `R` edge se takraata hai: teeno 3 me `count` 5 rehta hai. Phir `L`, `U`, `L` 3 nayi tiles rangte hain: 8. Robot row 1, column 2 par khatam hota hai.

Pehle saare 3 samples chalao. Phir corner cases haath se:

- 4 gamlon se ghira robot, commands `UDLRUDLR`: har command ruki. Jawab 1, aur shuru ki tile.
- 1 × 3 row, column 1 se shuru, `RRLLRRLL`: 8 moves par sirf 3 tiles. Jawab 3, aur `1 1`.
- 4 × 1 column jiski row 3 me gamla hai, row 1 se shuru, `DDDDUUUU`: robot row 2 tak pahunchta hai, 3 commands tak wahin atka rehta hai, phir upar laut-ta hai. Jawab 2, aur `1 1`.

Phir brute force ke saamne stress test:

```
for i in $(seq 1 500); do
  echo "$i 4 4 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

4 × 4 aangan, jisme lagbhag 4 me se 1 tile par gamla hai, aur 20 random commands, baar-baar edges, gamlon aur purani tiles se takraate hain. Hamara code saare 500 seeds par brute force se match hua.

> **Note:** Hamare bade tests me poore 500 × 500 aangan ka row-dar-row sweep hai (lagbhag 250000 nayi tiles), 500000 commands tak kuch tiles par aage-peeche chalta robot hai, aur baar-baar neeche-daayen kone me dhakka deta robot hai. Har 1 alag galat mod ko nishaana banata hai: slow list, move counter aur chhoota hua edge check.

**Time complexity:** `O(n · m + k)`: hum `n · m` flags ek baar banate hain aur har command par `O(1)` kaam karte hain.

**Space complexity:** grid aur flags ke liye `O(n · m)`. (Brute force ko iski jagah path ke liye `O(k)` chahiye.)

Dilchasp baatein:

- **Visits tiles nahi hain.** Counter "kitne moves" ka jawab deta hai; set "kitne alag" ka. Padho statement kaunsa maangta hai.
- **Grid chhoone se pehle edge check karo.** `inside(nr, nc) && grid[nr][nc] == '.'` sirf isi order me safe hai.
- **Python ka -1 bugs chhupaata hai.** Negative index Python me crash nahi karta; wo chupchaap doosre sire se padhta hai. Grid me ye edge ko wrap-around bana deta hai.
- **Shuru ginti me hai.** Loop se pehle hone wali cheezein bhoolna sabse aasaan hai.

Humne kaise test kiya:

- Brute force ne har chhota test check kiya.
- 1 × 1 aangan aur kabhi na lautne wala robot chhooti shuru ki tile pakadte hain.
- Aage-peeche chalna aur 2 × 2 loop move counter pakadte hain.
- Neeche aur daayen edges me dhakke galat check order pakadte hain.
- Poora sweep set ki jagah list pakadta hai.

Aam galtiyan:

- Alag tiles ki jagah moves ginna.
- Andar hai ye check karne se pehle `grid[nr][nc]` padhna.
- Shuru ki tile na rangna.
- Pehle `r`, `c` badalna aur phir check karna, jisse ruki command bhi robot ko hila deti hai.
- 0-based coordinates print karna.

Is chapter ki related problems: `gravity-drop-grid` (ek aur grid jo step-by-step badalta hai) aur `robot-loop-far-steps` (ek robot jiski command string itni baar dohraati hai ki hume cycle dhoondhni padti hai).

Interview follow-ups:

- **Agar robot un gamle wali tiles ko bhi rangta ho jinse takraata hai?** To gamle me ruki command us tile ko bhi rangti hai: ruke branch me doosra flag check jodo, par sirf jab tile andar ho.
- **Agar sabse zyaada baar rangi tile chahiye?** Flags ki jagah counters rakho, har baar robot ke tile par khade hone par 1 jodo, aur aakhir me maximum lo.
- **Agar aangan 10^9 × 10^9 ka ho, bina gamlon ke?** Flag array fit nahi hota. Rangi tiles ko `r · m + c` values ke hash set me rakho: memory commands ki ginti ke saath badhti hai, aangan ke saath nahi.
- **Agar command string `10^18` baar dohraaye?** Tab har step simulate nahi kar sakte; hum wo pal dhoondhte hain jab robot ki state dohraati hai. `robot-loop-far-steps` ke peeche yahi idea hai.

**Revision card:** position aur har tile ka 1 flag. Shuru ki tile rango, phir har command ke liye: agli tile, `canEnter` (pehle andar, phir gamla nahi), chalo, aur 1 sirf tab jodo jab flag true ho. 1-based print karo.

**Jab statement "alag" kahe to counter nahi, set rakho, aur jab grid par kadam rakho to tile dekhne se pehle check karo ki tum andar ho.**
