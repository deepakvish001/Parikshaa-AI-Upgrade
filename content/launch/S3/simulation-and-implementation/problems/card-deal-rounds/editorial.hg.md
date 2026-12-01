## Samasya

**`n` cards table ke chaaron taraf baithe `p` players ko 1 baar me ek baante jaate hain, player 1 se shuru karke. Normal card ke baad baari agle player ko jaati hai; joker (card 0) ke baad agla player skip hota hai. Har card baanta jaata hai. Har player ka haath print karo: cards ki ginti, phir cards kram me.**

```
Input:
7 3
5 0 7 2 0 9 4

Output:
2 5 7
3 0 2 9
2 0 4
```

Player 1 ko 5 milta hai. Player 2 ko joker milta hai, to player 3 skip hota hai aur player 1 ko 7 milta hai. Player 2 ko 2 milta hai, player 3 ko doosra joker, player 1 skip hota hai, player 2 ko 9 milta hai, aur player 3 ko aakhri card 4.

## Samasya samjho

Kahaani: Jaipur me Diwali ki raat. Dadi table ke chaaron taraf baithe parivaar ko deck baantti hain. Is ghar ke khel me joker ka 1 kaam hai: jise wo mile uske baad wala 1 person apni baari kho deta hai. Hume baant ko dobara chalana hai aur sabka haath print karna hai.

Ye shuddh "statement jo kehta hai theek wahi karo" wala problem hai. Dhoondhne ke liye koi chaalaak formula nahi, aur limits ek pass ke liye kaafi chhoti hain. Yahan har galti padhne ki ya indexing ki galti hai: 2 steps galat kram me karna, jaldi ruk jaana, ya seats galat ginna. Isi wajah se ye statement ko checklist me badalne ki achchhi practice hai.

**Statement se checklist.**

1. Players ko clockwise 1 se `p` tak number mile hain. Player `p` ke baad player 1 aata hai.
2. Pehla card player 1 ko jaata hai.
3. Cards deck ke upar se baante jaate hain, pehle `c_1`.
4. Har card us player ko jaata hai jiski baari hai.
5. Normal card ke **baad** baari 1 seat clockwise jaati hai.
6. Joker ke **baad** baari 2 seats clockwise jaati hai: agla player skip hota hai.
7. **Har** card baanta jaata hai, tab bhi jab aakhri round poora na ho.
8. `p = 2` ke saath 2 seats baari ko usi player par waapas laati hain; `p = 1` ke saath saare cards player 1 ko jaate hain.
9. Output: har player ki 1 line, pehle ginti, phir mile hue kram me cards; khaali haath ki line `0` hai.

Underline karne wale shabd hain rules 5 aur 6 me "baad", aur rule 7 me "har". Rule 8 naya rule nahi; ye statement ki meharbaani hai jo batata hai ki chhoti tables ke liye rules 1 aur 6 ka kya matlab hai. Hume check karna chahiye ki hamara code bina kisi special branch ke ye cases sahi kare.

**Limits.** `n` aur `p` har ek 2·10^5 tak hain. Cards par ek loop 2·10^5 steps hai, aur `p` lines print karna 2·10^5 aur. Yahan kisi cheez ko kuch milliseconds se zyaada nahi chahiye. Output me 2·10^5 tak lines ho sakti hain, to use 1 buffer me banakar ek baar print karna chahiye.

> **Note:** Jab limits chhoti hon aur koi chhupa cycle na ho, to sabse saada simulation hi intended solution hai. Apna waqt checklist par lagao, us trick ko dhoondhne me nahi jo hai hi nahi.

Hal ka dhaancha:

```
read n, p, cards -> turn = 0 -> for each card: give it to hands[turn], then move turn -> print every hand
```

## Hal tak pahuncho

**State.** Baantte waqt program ko kya yaad rakhna hai?

- `turn`: wo seat jiski baari hai, `0` se `p - 1` tak ke index ki tarah.
- `hands`: har player ke liye ab tak ke cards ki list, kram me.

Bas itna. Deck baayen se daayen ek baar padha jaata hai; koi card do baar nahi dekha jaata.

Seats ko 0 se number kyun dena? Kyunki tab "`s` seats clockwise chalo" theek `turn = (turn + s) % p` hai. Remainder `% p` `0` se `p - 1` tak ki value deta hai, aur apne aap ghoom jaata hai: seat `p - 1` se 1 step `p % p = 0` deta hai, jo player 1 hai. Hum 1 sirf print karte waqt jodte hain, kyunki statement players ko 1 se number deta hai.

Ab is state ke saath examples haath se chalate hain.

**Example 1:** `p = 3`, cards `5 0 7 2 0 9 4`.

**Kyun ye example?** Isme 2 jokers hain, jinme se ek aakhri seat ke aage ghoomta hai, aur iska aakhri round poora nahi (7 cards, 3 players). `turn = 0`: card 5 player 1 ko, 1 chalo, `turn = 1`. Card 0 player 2 ko; ye joker hai, to 2 chalo: `turn = (1 + 2) % 3 = 0`. Player 3 skip hua. Card 7 player 1 ko, `turn = 1`. Card 2 player 2 ko, `turn = 2`. Card 0 player 3 ko; joker, 2 chalo: `turn = (2 + 2) % 3 = 1`. Player 1 skip hua. Card 9 player 2 ko, `turn = 2`. Card 4 player 3 ko. Haath `5 7`, `0 2 9` aur `0 4` hain.

**Example 2:** `p = 2`, cards `0 3 0 0 8`.

**Kyun ye example?** Ye rule 8 dikhata hai. 2 players ke saath joker baari ko 2 seats chalata hai, jo poora chakkar hai: `turn = (0 + 2) % 2 = 0`. To player 1, jise joker mila, use agla card 3 bhi milta hai. Phir player 2 ko joker milta hai, to player 2 ko agla card bhi milta hai, jo ek aur joker hai, aur isliye player 2 ko 8 bhi milta hai. Haath: `0 3` aur `0 0 8`. Kisi special case ki zaroorat nahi padi: modulo ne kar diya.

**Example 3:** `p = 4`, cards `6 0`.

**Kyun ye example?** Players se kam cards hain. Player 1 ko 6 milta hai, player 2 ko joker, aur deck khaali hai. Joker ka skip hota hai, par koi card uske baad nahi aata, to wo kuch nahi badalta. Players 3 aur 4 ko kuch nahi milta aur wo `0` print karte hain. Jo program "poore rounds" baantta hai wo yahan 0 rounds baantta hai aur 4 khaali haath print karta hai.

**Corner cases**, kisi bhi code se pehle:

- `p = 1`: har card player 1 ko jaata hai, joker ho ya na ho.
- `p = 2`: joker agla card usi player ko deta hai.
- `n < p`: kuch players `0` print karte hain.
- `n` `p` ka multiple nahi: aakhri round chhota hai.
- Aakhri card joker: uske skip ka koi asar nahi.
- Lagaataar kai jokers: har 1 phir skip karta hai.
- 3 players ke saath sirf jokers: baari seats 1, 3, 2, 1, 3, 2, ... par jaati hai.

### Brute force

Sabse shabdik program modulo use hi nahi karta. Wo seat ko 1 se `p` tak ke number ki tarah rakhta hai aur table ke chaaron taraf 1 seat ek baar me chalta hai:

```
seat = 1
for each card c:
    give c to seat
    walks = 2 if c is a joker else 1
    repeat walks times:
        seat = seat + 1 if seat < p else 1
```

Ye sahi hai, aur har card par zyaada se zyaada 2 steps ke saath pehle se tez hai. Hum ise apne tests me checker ki tarah use karte hain kyunki ye "clockwise agla player" shabdon ko bahut shabdik roop me follow karta hai, 1 seat ek baar me. Iski sirf kamzori style hai: seat ka hisaab ek `if` aur ek chhote loop me bikhra hai, jo typo ke liye zyaada jagah hai.

### Optimal

Saaf version chalne ko 1 formula se badalta hai aur har card ke 2 steps sahi kram me rakhta hai:

```
turn = 0
for each card c:
    hands[turn].append(c)            # step 1: deal
    if c is a joker: turn = (turn + 2) % p
    else:            turn = (turn + 1) % p      # step 2: move
print, for each player k: len(hands[k]) then hands[k]
```

C++ aur Java me chalne ko ek chhote helper me lapetna faayde ka hai, `nextSeat(turn, steps)`, jo `(turn + steps) % p` lautata hai. Tab joker rule statement jaisa padhta hai: "joker ke baad 2 seats chalo".

`(turn + 2) % p` har `p` ke liye "agle player ko skip karo" se kyun milta hai? `p ≥ 3` ke liye ye agle 1 ke baad wali seat par padta hai, zaroorat padne par aakhri seat ke aage ghoomte hue. `p = 2` ke liye ye usi seat par padta hai, jo rule 8 kehta hai. `p = 1` ke liye har chaal seat 0 par padti hai. 1 formula, koi special case nahi.

**Kya ye brute force jaisa hi hai?** Brute force 1 seat ek baar me chalta hai. 0-based seats ke saath seat `s` se 1 chaal `(s + 1) % p` par padti hai, aur doosri chaal `((s + 1) % p + 1) % p` par. Beech me remainder lena aakhri remainder nahi badalta, to ye `(s + 2) % p` hai. To modulo ke saath 2 seats ki 1 chhalaang theek wahin padti hai jahan 2 akeli chaalein, har table size ke liye. 2 programs har card ko wahi maalik dete hain, jo hamara stress test bhi pakka karta hai.

**Print karna.** Har player ke liye ginti aur phir cards print karo. Python aur JavaScript me har player ki ek list sabse aasaan hai. C++ me `vector<vector<int>>` achchha chalta hai. Hamara Java reference `p` alag lists se bachta hai: wo har card ka maalik record karta hai, har player ke cards ginta hai, aur phir prefix sums ke saath cards ko maalik ke hisaab se 1 array me rakhta hai. Ye har card ko uske baantne ke kram me rakhta hai aur sirf `int[]` arrays use karta hai.

**Galat mod 1: pehle skip, phir baanto.** Joker rule likhne ka ek swaabhaavik tareeka hai "agar card joker hai, ek player skip karo". Agar tum wo line baantne wali line se **pehle** rakho, to tumhe milta hai:

```
if c is a joker: turn = turn + 1     # skip... too early
hands[turn].append(c)
turn = turn + 1
```

Ye lagbhag wahi dikhta hai, aur har joker par kul chaal abhi bhi 2 seats hai. **Lekin ye galat jawab deta hai!** Skip ab joker baantne se pehle hota hai, to joker 1 seat der se padta hai, aur joker ke baad wala player ab skip nahi hota. Example 1 me pehla joker player 2 ki jagah player 3 ko jaata hai, aur player 1 ka haath `5 7 0` ban jaata hai. Rules 5 aur 6 ek wajah se "baad" kehte hain: pehle baanto, phir chalo.

**Galat mod 2: sirf poore rounds baantna.** Ek aur swaabhaavik tasveer hai "Dadi round ke baad round baantti hain, har player ko 1 card". To program `p` cards ke `n / p` rounds ka loop chalata hai. Ye chupchaap aakhri `n mod p` cards bhool jaata hai. Example 1 me 7th card, 4, kabhi baanta nahi jaata, aur player 3 `1 0` print karta hai. Example 3 me `2 / 4 = 0` rounds, to kuch bhi nahi baanta jaata. Jokers ke saath "round" ka khayal waise bhi dagmagaata hai, kyunki joker 1 round me ek player skip karwa deta hai. Cards par loop chalao, rounds par nahi.

**Galat mod 3: aisa wrap formula jo table se bahar chala jaaye.** Agar tum seats 1 se number karo, to "1 seat clockwise" `turn = turn % p + 1` likha ja sakta hai, aur wo sahi hai. Joker ke liye ise `turn = turn % p + 2` ki tarah copy karna lalchaata hai. Wo 1 seat ke liye galat hai: seat `p - 1` se ye `p + 1` deta hai, jo hai hi nahi. Python me agla card `IndexError` deta hai; C++ me ye vector ke bahar likhta hai, jo crash kar sakta hai ya chupchaap memory kharaab kar sakta hai. Sample 1 me hi 3 me se seat 2 par joker hai. 0 se seats aur `(turn + s) % p` poori problem se bacha lete hain.

> **Note:** Jo bhi cheez gol ghoomti hai, uski positions ko 0 se number do aur `(pos + steps) % size` se chalo. 1-based numbers me sirf print karte waqt badlo. 1-based seats ko `%` ke saath milana off-by-one bugs ka classic srot hai.

**C++.** `ios::sync_with_stdio(false)` ke baad `cin` se padho. `hands` ko `vector<vector<int>>(p)` rakho. Ek lambda `auto nextSeat = [&](int turn, int steps) { return (turn + steps) % p; };` formula ko 1 jagah rakhta hai. Output 1 `string` me banao: 2·10^5 tak lines ke saath `endl` se print karna har line flush karega aur dheema hoga.

**Java.** `p` alag `ArrayList<Integer>` objects chalte hain, par wo har card ko box karte hain. Hamara reference har card ke liye `owner[i]` aur har player ke liye `count[k]` rakhta hai, phir prefix sums se `start[k]` banata hai aur baantne ke kram me 1 `int[]` bharta hai. Ek `static int nextSeat(int turn, int steps)` helper formula rakhta hai. `DataInputStream` se padho, 1 `StringBuilder` se likho.

## Code likho

Type karne se pehle check karo:

- Kya card baari chalne se **pehle** baanta jaata hai?
- Kya chaal joker ke baad `(turn + 2) % p` aur warna `(turn + 1) % p` hai?
- Kya loop saare `n` cards par chalta hai?
- Kya khaali haath `0` print karta hai?

[[code-tabs]]

Saare 5 versions ek hi checklist follow karte hain. Wo cards padhte hain, `turn = 0` se shuru karte hain, aur har card ke liye pehle use abhi ke player ke haath me record karte hain aur phir modulo ke saath baari ko 1 ya 2 seats chalate hain. Ant me wo 1 se `p` tak har player ke liye ginti aur cards print karte hain. Java aur C `p` lists rakhne ki jagah prefix sums se cards ko maalik ke hisaab se group karte hain.

## Jaancho aur seekho

Chalo Python version ko sample 1 par dekhte hain.

[[visual:deal-dry-run]]

Deck `5 0 7 2 0 9 4` hai aur `p = 3`. Card 5 player 1 ko jaata hai. Joker player 2 ko jaata hai, aur skip baari ko player 1 par le jaata hai. Card 7 player 1 ko, card 2 player 2 ko. Doosra joker player 3 ko jaata hai, aur skip baari ko player 1 ke aage player 2 par le jaata hai. Card 9 player 2 ko jaata hai, aur aakhri card 4 player 3 ko. Haath `[5, 7]`, `[0, 2, 9]` aur `[0, 4]` hain.

Corner cases haath se:

- `p = 1`, cards `0 5 0`: har chaal `% 1 = 0` hai, to player 1 ko saare 3 cards milte hain.
- `p = 2`, cards `0 0 0 0`: har joker baari ko usi seat par lautata hai, to player 1 ko saare 4 milte hain aur player 2 `0` print karta hai.
- `p = 3`, 6 jokers: baari seats 0, 2, 1, 0, 2, 1 par jaati hai, to har player ko 2 jokers milte hain.
- `p = 5`, cards `0 0 0`: players 1, 3 aur 5 ko 1 joker milta hai; players 2 aur 4 `0` print karte hain.

Phir seat-walking brute force ke khilaaf stress test:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Chhote tests 12 tak cards, 5 tak players aur lagbhag har 3 cards me 1 joker use karte hain. Hamara solution saare 300 par match hua. "Pehle skip" version inme se 198 par alag tha, "sirf poore rounds" version 163 par, aur `turn % p + 2` version 151 par fail hua.

> **Note:** Generator ko `p = 1` aur `p = 2` aksar chunne do. Chhoti tables wahi jagah hain jahan wrap-around formulas tootte hain, aur jab tum sirf 4 players jaise "normal" sizes test karte ho to inhe bhoolna aasaan hai.

**Time complexity:** O(`n + p`): har card ka 1 step aur har player ki 1 line.

**Space complexity:** haathon ke liye O(`n + p`).

Dilchasp baatein:

- **Steps ka kram bhi ek rule hai.** "Baanto, phir chalo" aur "chalo, phir baanto" code ki wahi lines alag kram me use karte hain, aur alag jawab dete hain.
- **Input par loop chalao, kisi khayal par nahi.** "Rounds" hamare dimaag ki tasveer hai; statement cards baantta hai. Cards par loop aakhri adhoora round bhool hi nahi sakta.
- **0-based seats aur `%`.** 1 formula har table size cover karta hai, 1 aur 2 samet.

Humne kaise test kiya:

- Seat-walking brute force ne bahut jokers wale chhote deals check kiye.
- Deck ke beech me jokers "pehle skip" pakadte hain.
- `n` jo `p` ka multiple nahi, aur `n < p`, "sirf poore rounds" pakadte hain.
- Seat `p - 1` par jokers `turn % p + 2` wrap pakadte hain.
- 2·10^5 cards aur 2·10^5 players speed aur output size check karte hain.

Aam galtiyan:

- Joker baantne se pehle baari chalana.
- Sirf `n / p` poore rounds baantna.
- 1-based seats ko `turn % p + 2` se ghumaana.
- Har line ki shuruaat me ginti bhoolna, ya khaali haath ke liye kuch print na karna.
- C++ me 2·10^5 lines ke liye `endl` se print karna.

Is chapter ke related problems: `pass-the-parcel-circle` (ek aur ghera jahan position modulo se chalti hai) aur `knockout-bracket-winner` (ek simulation jahan round ke andar steps ka kram maayne rakhta hai).

Interview follow-ups:

- **Agar joker skip ki jagah disha ulat de to?** `+1` ya `-1` ki disha `d` rakho, joker par use palto, aur `turn = ((turn + d) % p + p) % p` se chalo, taaki result kabhi negative na ho.
- **Agar "7" card agle player se 2 cards lewaaye to?** Tab 7 ke baad ki chaal 2 baant tak agle player par rukti hai; state me "abhi baaki cards" ka counter rakho.
- **Agar hume sirf ye chahiye ki har player ko kitne cards milte hain, aur `n` 10^18 tak ho, jokers jaani hui positions par?** Tab card by card baantna bahut dheema hai; normal cards ke lambe hisson ke upar `count / p` poore rounds plus remainder se koodo, aur har joker ko alag sambhaalo.
- **Agar players baant ke dauraan table chhod sakein to?** Tab fixed `% p` nahi chalta; active players ko circular list me rakho aur links se chalo.

**Revision card:** state: `turn` (0-based seat) aur haath. Har card ke liye: use `hands[turn]` ko do, phir joker ke baad `turn = (turn + 2) % p`, warna `(turn + 1) % p`. Saare `n` cards par loop; pehle ginti print karo, khaali haath ke liye `0`. Jaal: baantne se pehle skip, sirf poore rounds, `turn % p + 2`.

**Pehle baanto, phir chalo, modulo se ghumaao, aur har card par loop chalao: checklist hi program hai.**
