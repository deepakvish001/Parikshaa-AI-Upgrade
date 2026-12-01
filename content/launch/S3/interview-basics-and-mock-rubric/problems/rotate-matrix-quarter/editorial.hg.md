## Samasya

**Tiles ka ek `n` × `m` board aur `q` commands diye hain, har ek ek quarter turn clockwise (`R`) ya anticlockwise (`L`). Saare commands ke baad board print karo.**

```
Input:
2 3 1
ABC
DEF
R

Output:
DA
EB
FC
```

1 turn clockwise. 2 × 3 board 3 × 2 ban jaata hai, aur left column, neeche se upar padha hua, nayi upar wali row hai.

## Samasya samjho

"Matrix rotate karo" interviewers ka pasandeeda sawaal hai, aur zyaadatar candidates ne 4-way swap wala square version dekha hai. Yahi khatra hai. Interviewer rubric ke 4 hisse score karta hai (problem solving, coding, communication aur testing), aur jo problem tumhe lagti hai tum jaante ho, usme problem solving ke marks use milte hain jo check karta hai ki ye version kaise alag hai.

**Pehle ye sawaal poochho.**

1. **Input format: kya diya hai, aur kis roop me?** Pehli line me `n`, `m` aur `q` hain. Phir `n` rows, har ek `m` tiles ki string, bina spaces. Phir 1 line jisme saare `q` commands `L` aur `R` ki 1 string ki tarah hain. To hum rows ko strings ki tarah padhte hain, numbers ki tarah nahi.
2. **Kya board hamesha square hai?** Nahi. `n` aur `m` alag hain, aur statement kehta hai ki turn ke baad `n` × `m` board `m` × `n` ban jaata hai. Ye sawaal pehla jaal kholta hai: textbook wala in-place rotation sirf `n = m` ke liye chalta hai.
3. **`R` kis taraf hai?** Clockwise, saamne se dekhne par. Statement ek example bhi deta hai: `DEF` ke upar `ABC` par `R` dene se `DA`, `EB`, `FC` milta hai. Ye sawaal doosra jaal kholta hai: ulti direction har us test ko pass karti hai jiska net turn 0 ya 2 hai.
4. **Ranges: kitne commands, kitna bada board?** `q` 200000 tak hai, aur board 500 × 500 = 250000 tiles tak. Har command par board ek baar ghumaana 200000 · 250000 = 5·10^10 tile moves hai. Ye sawaal teesra jaal kholta hai: commands ek ek karke nahi karne.
5. **Edge cases: 1 row, 1 column, 1 tile?** Sab allowed hain. Akeli row akela column ban jaati hai. `g[0]` padhne wala code theek hai kyunki `n ≥ 1`, par 2 rows maan lene wala code nahi.
6. **Output format: kya print karna hai?** Aakhri board, har row ke liye 1 line, bina spaces. Uska shape net turn par nirbhar hai: 1 ya 3 quarters ke baad `m` rows, 0 ya 2 ke baad `n`.
7. **Expected complexity?** Input padhna hi O(q + n · m) hai. Interviewer isse slow kuch nahi chahta.

> **Note:** Sawaal 2 aur 3 poochhne me 10 seconds lagte hain, aur interview me "jaani hui" rotation problem fail hone ki ye 2 sabse common wajah hain. Inhe poochhna interviewer ko dikhata hai ki tum yaad se code nahi karte.

Interview ki shuruaat aisi sun sakti hai: "Board chauda ya lamba ho sakta hai, to turn rows aur columns ki ginti badal deta hai, aur main in place swap karne ki jagah naya board banaunga. `R` clockwise hai. 200000 commands ho sakte hain, par 4 quarter turns board ko wapas le aate hain, to mujhe sirf net turn modulo 4 chahiye, aur phir zyaada se zyaada 3 asli turns."

Hal pata nahi, par dhaancha pata hai:

```
read the board and the commands -> net turn modulo 4 -> turn at most 3 times -> print
```

## Hal tak pahuncho

Hum bol kar sochte hain, sabse slow sahi idea se tez wale tak. Pehle khud turn, kaagaz par.

**Example 1:** `DEF` ke upar `ABC`, command `R`.

**Kyun ye example?** Ye square nahi hai, to dikhata hai ki shape kaise badalta hai. Board pakdo aur clockwise ghumao. Left column, A ke neeche D, girkar upar wali row ban jaata hai; left se right padhne par ye `D A` hai, kyunki D neeche tha. Beech ka column `E B` deta hai, aur right column `F C`. To naya board `DA`, `EB`, `FC` hai: 2 ki 3 rows.

Ab ise formula ki tarah likho, kyunki code hum formula ka hi karte hain. Purane board me `n` rows hain. Naye board me `m` rows hain, aur naye board ki row `i` purane board ka column `i` hai, neeche se upar padha hua:

```
new[i][j] = old[n - 1 - j][i]      for 0 <= i < m, 0 <= j < n
```

Example 1 par `n = 2` ke saath check karo: `new[0][0] = old[1][0] = D`, `new[0][1] = old[0][0] = A`. Row 0 `DA` hai. Ye chalta hai.

Formula aata kahan se hai? 1 tile ka peecha karo. Row `r`, column `c` par baithi tile left edge se `c` steps aur bottom edge se `n - 1 - r` steps door hai. Clockwise turn ke baad left edge top edge ban jaata hai aur bottom edge left edge. To tile row `c` aur column `n - 1 - r` par pahunchti hai. `i = c` aur `j = n - 1 - r` rakho, to `r = n - 1 - j`, aur formula mil jaata hai. Ise aise bol kar nikaalne me 1 minute lagta hai aur ye yaad karne se kahin zyaada safe hai: yaad kiya formula hi wo jagah hai jahan direction ulat jaati hai.

**Example 2:** `12`, `34`, `56` (3 × 2), command `L`.

**Kyun ye example?** Ye doosri direction hai, lambe board par. Ise anticlockwise ghumao: right column 2, 4, 6 upar wali row me aata hai, upar se neeche padha hua: `246`. Left column `135` deta hai. 3 × 2 board 2 × 3 ban jaata hai. Anticlockwise formula clockwise wale ka mirror hai: `new[i][j] = old[j][m - 1 - i]`. Code me iski zaroorat nahi padegi, kyunki 1 anticlockwise turn 3 clockwise turns ke barabar hai, par ye achcha check hai: is board par `new[0][0] = old[0][1] = 2`, `246` ki pehli tile. Jo program 2 directions ulat deta, wo yahan `531` aur `642` print karta: wahi tiles, mirror order me.

**Example 3:** `CD` ke upar `AB`, commands `LLLLLRL`.

**Kyun ye example?** Ye ginti ke baare me hai. 6 `L` aur 1 `R` hain, to net turn 1 - 6 = -5 quarters hai, matlab 5 quarters anticlockwise. 4 quarters board ko wapas laate hain, to 5 anticlockwise quarters 1 anticlockwise quarter hain, jo 3 clockwise quarters ke barabar hai. Jawab `AC` ke upar `BD` hai. Yahi wo example hai jahan negative remainder kaat-ta hai, jaise hum dekhenge.

Sawaalon se nikle edge cases, code se pehle likhe hue:

- 1 tile: har turn wahi board deta hai.
- 1 row: 1 turn use 1 column bana deta hai.
- Net turn 0 (jaise `RL`, ya `LLLL`): board nahi badalta.
- Net turn 2: board ulta ho jaata hai, aur shape nahi badalta.
- `R` se zyaada `L`: negative net turn.

### Brute force

Bol kar kaho: "Sabse simple sahi cheez wahi karna hai jo visitor karta hai: har command par board ek baar ghumao."

```
for each command c:
    if c == R: board = turn clockwise(board)
    else:      board = turn anticlockwise(board)
print board
```

Ye saaf taur par sahi hai, jab tak har akela turn sahi ho aur har shape par chale. Isliye ye chhote tests ke liye hamara checker hai. Iski keemat har command par 1 poora turn hai: `q · n · m` tile moves, sabse bade test ke liye 5·10^10. C++ me bhi ye ek minute hai.

Keemat bolo aur phir wo observation jiska interviewer intezaar kar raha hai: "Is kaam ka zyaadatar hissa cancel ho jaata hai. Ek hi direction me 4 turns kuch nahi karte, aur ek `L` ek `R` ko undo karta hai."

### Optimal

2 tathya 200000 commands ko zyaada se zyaada 3 turns me badal dete hain:

1. **Turns jud jaate hain.** `R` +1 quarter hai, `L` -1 quarter, aur order maayne nahi rakhta, kyunki har ek usi centre ke around rotation hai. To sirf `R count - L count` maayne rakhta hai. Ise kaagaz par dekh sakte ho: `R` ke baad `L` har tile ko wapas uski jagah rakh deta hai, aur `L` ke baad `R` bhi. To koi bhi `L` kisi bhi `R` ko cancel karta hai, string me wo kahin bhi hon, aur jo bachta hai wo 1 direction me turns ki ek line hai.
2. **4 quarters ek poora chakkar hain.** To sirf net turn modulo 4 maayne rakhta hai: 0, 1, 2 ya 3 quarters clockwise.

Phir hum utne clockwise turns karte hain, har ek upar wale formula se. 3 clockwise turns 1 anticlockwise turn ke barabar hain, to 1 turn function kaafi hai.

```
turn = 0
for each command c:
    if c == R: turn = (turn + 1) mod 4
    else:      turn = (turn + 3) mod 4      (-1 and +3 are the same modulo 4)
repeat turn times:
    board = turn clockwise(board)           (n x m becomes m x n)
print board
```

Ye sahi kyun hai? Har command kul rotation ko +1 ya -1 quarter badalta hai, aur saare commands ke baad board sirf kul par nirbhar hai, modulo 4. Hamara `turn` theek wahi kul modulo 4 hai, 0 aur 3 ke beech rakha hua. `turn` baar clockwise ghumaana wahi rotation deta hai, to wahi board deta hai jo brute force.

Example 3 par: commands `turn` ko 3, 2, 1, 0, 3, 0, 3 me badalte hain. Aakhri value 3 hai: 3 clockwise turns. `AB/CD` `CA/DB` banta hai, phir `DC/BA`, phir `BD/AC`. Ye milta hai.

**Galat mod 1: yaad se square rotation.** Bahut logon ne rotation aise seekha: "transpose karo, phir har row reverse karo", `n` × `n` array par in place. `n` rows aur `n` columns wale board ke liye likha hua, ye `n` × `n` result banata hai. **Lekin ye galat jawab deta hai!** Example 1 (2 rows, 3 columns) par ye `DA` aur `EB` print karta hai aur teesra column kho deta hai; lambe board par ye row ke aakhir se aage padhta hai. Sawaal 2 isi ko rokne ke liye hai.

**Galat mod 2: directions ulat do.** Agar tum board ko peeche se socho, ya ye mila do ki kaunsa index reverse hota hai, to `L` aur `R` jagah badal lete hain. Example 1 par program `CF`, `BE`, `AD` print karta hai. Khatra ye hai ki jab bhi net turn 0 ya 2 ho ye sahi hai, to aadhe random tests pass ho jaate hain. Koi bhi loop likhne se pehle statement wale example par direction check karo.

**Galat mod 3: negative remainder.** C++ aur Java me `(r - l) % 4` `r - l` ka sign rakhta hai. Example 3 par wo `-5 % 4 = -1` hai, aur loop `for (t = 0; t < net; t++)` kabhi nahi chalta: board bina ghume print hota hai. Python ka `%` hamesha 0 se 3 deta hai, isiliye ye bug un logon se chhupta hai jo Python me prototype karte hain. Ise har `L` par 3 jod kar theek karo, jaise hamara code karta hai, ya `((r - l) % 4 + 4) % 4` likh kar.

**Galat mod 4: har command par ek baar ghumao.** Ye brute force hai. Ye har chhota test pass karta hai aur bade board ke saath 200000 commands par time khatam ho jaata hai.

> **Note:** Yahan ka har galat mod ek aise tathya ke baare me hai jo tum 1 sentence me pooch sakte the: shape, direction, ginti. Rotation formula khud aasaan hissa hai.

**C++.** Board ko `vector<string>` me rakho. Turn `vector<string> res(m, string(n, ' '))` banata hai aur `res[i][j] = g[n - 1 - j][i]` bharta hai. Rows aur command string `cin >>` se padho. Output 1 string me banao. Turn ke baad `n` aur `m` badal jaate hain, to unhe har baar abhi ke board se lo, input se nahi.

**Java.** `char[][]` lo, aur turn ek naya `char[m][n]` lautaata hai. `BufferedReader` se padho: `readLine()` har row deta hai; commands 200000 tak characters ki 1 line hain, jo `readLine()` aaraam se sambhaalta hai. `L` par 3 jod kar `turn` non-negative rakho, kyunki negative left side par Java ka `%` negative hota hai. 1 `StringBuilder` se print karo.

**Python aur JavaScript.** Python me 1 clockwise turn `["".join(col) for col in zip(*g[::-1])]` hai: rows ulti karo, phir columns padho. Python me `%` kabhi negative nahi hota, par JavaScript me hota hai, bilkul Java jaisa.

## Code likho

Plan 2 sentences me bolo, phir type karo: "Main net turn modulo 4 ginta hoon, har L par 3 jod kar taaki wo positive rahe. Phir main utni baar `new[i][j] = old[n - 1 - j][i]` se clockwise ghumaata hoon, har baar naya `m` × `n` board bana kar." Chalaane se pehle sanity checks:

- Kya turn function abhi ke board ke sizes use karta hai, input ke nahi?
- Kya wo `n` tiles ki `m` rows banata hai?
- Kya `turn` hamesha 0 aur 3 ke beech hai?
- Kya Example 1 `DA`, `EB`, `FC` deta hai, wahi direction jo statement dikhata hai?

[[code-tabs]]

C++ code `turn` ginta hai, phir `vector<string>` par `rotateRight` ko zyaada se zyaada 3 baar call karta hai. Java code `char[][]` par wahi karta hai. Python code commands ko 1 1 karke ginta hai aur `zip` se ghumaata hai. Line `rows = len(g)` sirf isliye hai taaki dry run har turn ke baad shape dikha sake.

## Jaancho aur seekho

Chalo code ko ek chhote board par chalte dekhte hain jo tests me se nahi hai: `DEF` ke upar `ABC`, commands `RRLRR`.

[[visual:turn-dry-run]]

5 commands padhte hue net turn 1, 2, 1, 2 aur 3 chalta hai. Phir 3 clockwise turns: board `DA EB FC` (3 × 2) banta hai, phir `FED CBA` (2 × 3), phir `CF BE AD` (3 × 2). 5 ki jagah 3 turns, aur 200000 commands ke saath bhi zyaada se zyaada 3 hi.

**Ise kaise test karein.** Har clarify jawab 1 test banta hai:

- Shape: Example 1 (chauda) aur Example 2 (lamba) ka shape badalna chahiye.
- Direction: Example 1 ko `DA`, `EB`, `FC` dena chahiye, `CF`, `BE`, `AD` nahi.
- Negative net turn: Example 3 ko `BD`, `AC` dena chahiye.
- Net turn 0 aur 4 commands: 2 × 4 board par `LLLL` ko use bina badle print karna chahiye.
- 1 row aur 1 column: net `L` ke saath `ABCDE` 5 lines deta hai, `E` se neeche `A` tak.
- Speed: 200000 commands ke saath 500 × 500 board ek second se kaafi kam me khatam hona chahiye.

1-row test ek baar formula se haath se chalao, kyunki yahi shape hai jahan index ki galtiyan dikhti hain. Board `ABCDE` me `n = 1` aur `m = 5` hai. 1 clockwise turn 1 tile ki 5 rows deta hai: `new[i][0] = old[0][i]`, to rows upar se `A` se `E` tak hain. 3 clockwise turns (net `L`) use ulta kar dete hain: `E` se `A`. Agar tumhara code 5 tiles ki 1 line print karta hai, to usne ghume hue sizes ki jagah input ke sizes use kiye.

Partial scores wale OA ko socho. Ulti direction net turn 0 ya 2 wala har test rakhti hai: aksar aadhe points. Negative `%` har us test ko rakhta hai jisme kam se kam utne `R` hon jitne `L`. Square-only version har square test rakhta hai. Inme se har ek 50 ya zyaada score karke "lagbhag sahi" dikh sakta hai, aur time ke dabaav me debug karne ke liye ye sabse bura bug hai.

Phir stress test: chhote random boards aur command strings, brute force tez code ke khilaaf.

```
for i in $(seq 1 500); do
  echo "$i $((i % 4 + 1)) $((i % 5 + 1)) 9 random" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Sizes 1 × 1 se 4 × 5 tak chalte hain, to chaude, lambe aur square sab boards aate hain. Hamara solution saare 500 par brute force se mila. Ulti direction wala version bilkul pehle test par fail hua, jiska net turn 3 hai.

> **Note:** Speed ke liye worst case jaan boojh kar test karo. `q = 200000` aur 500 × 500 board ke saath hamare Python code ne hamari machine par second ka chhota hissa liya, jabki har command par ek baar ghumaana ek minute me khatam nahi hua.

**Time complexity:** O(q + n · m): commands par 1 pass, phir `n · m` tiles ke zyaada se zyaada 3 turns.

**Space complexity:** board aur ghumi hui copy ke liye O(n · m).

Interview follow-ups:

- **Kya square board ko in place, O(1) extra memory se ghuma sakte ho?** Haan: ek baar me 4 tiles swap karo, layer by layer, ya transpose karke har row reverse karo. Non-square board par ye nahi chalta, kyunki shape badal jaata hai.
- **Agar visitor har command ke baad board dekhna chahe?** Tab har jawab original board hai jo chalte net turn se ghuma hai. 4 sambhav boards ek baar pehle se bana lo, aur har baar sahi wala print karo.
- **Agar commands board ko left se right flip bhi kar sakein?** Turns aur flips milkar 8 states banate hain. State ko (net turn, flipped ya nahi) ki tarah track karo aur aakhir me ek baar lagao.
- **Agar board tiles ki jagah numbers ki list ho, aur disk par bahut bada?** Net turn phir bhi pehle nikalta hai. Phir ghuma hua board original se column by column likha ja sakta hai, to tum input ek baar padhte ho aur kabhi 2 copies nahi rakhte.
- **Agar hume sirf 1 tile chahiye, aakhri board ki row `r`, column `c` wali?** Use formula se zyaada se zyaada 3 baar peeche map karo, koi board banaye bina: ginti ke baad O(1).

**Revision card:** net turn = (R − L) mod 4, non-negative rakha hua; phir `new[i][j] = old[n − 1 − j][i]` se zyaada se zyaada 3 clockwise turns, aur `n` × `m` `m` × `n` ban jaata hai. O(q + n · m).

**Yaad se rotate karne se pehle 3 cheezein poochho: kya ye square hai, right kis taraf hai, aur kitne turns: ye jawab code ko formula se zyaada tay karte hain.**
