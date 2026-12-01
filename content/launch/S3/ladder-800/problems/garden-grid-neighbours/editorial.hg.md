## Samasya

**`t` rooftop gardens me se har ek ke liye, jo gamlon ka grid hai aur jisme paudhon ki height 1 se 9 tak hai, un gamlon ko gino jinka paudha har padosi gamle ke paudhe se strictly lamba hai, jahan padosi wo har gamla hai jo use side se ya corner se chhoota hai.**

```
Input:
2
2 3
152
313
2 2
14
23

Output:
1
1
```

Pehle garden me sirf `5` apne aas-paas ki har cheez se lamba hai: uske padosi `1`, `2`, `3`, `1` aur `3` hain. Doosre garden me sirf `4` jeetta hai: uske padosi `1`, `2` aur `3` hain.

## Samasya samjho

Apne shabdon me: Kavya ki chhat par gamlon ki rows hain. Har gamla 1 digit dikhata hai, uske paudhe ki height. Har gamle ke liye hum uske aas-paas ke gamle dekhte hain aur 1 sawaal poochte hain: kya ye paudha un sabse lamba hai? Jin gamlon ka jawab haan hai unhe gin lete hain, har garden ke liye ek baar.

Jo phrases maayne rakhte hain:

- **"strictly lamba".** Height 5 wala gamla agar height 5 wale doosre gamle ke paas hai to wo nahi jeetta. Barabar hona kaafi nahi. Yahi code me comparison tay karta hai: gamla tab haar jaata hai jaise hi koi padosi uske `>=` ho, sirf `>` nahi.
- **"use side se ya corner se chhoota hai".** To garden ke beech wale gamle ke 8 padosi hain: upar wali row me 3, left me 1, right me 1, aur neeche wali row me 3. Diagonal gamle bhi gine jaate hain.
- **"edge wale gamle ke kam padosi hain; garden ke bahar koi gamla nahi".** Corner gamle ke sirf 3 padosi hain, side wale ke 5, aur 1 row wale garden me gamlon ke zyaada se zyaada 2. 1 gamle wale garden me koi padosi hi nahi, to wo gamla jeetta hai: wo har padosi se lamba hai, kyunki koi padosi hai hi nahi.
- **"`n, m ≤ 100`" aur "`n · m` ka sum zyaada se zyaada 2 · 10^5 hai".** Saare gardens milkar zyaada se zyaada 2 · 10^5 gamle hain, aur har gamle ke zyaada se zyaada 8 padosi. Har gamle ka har padosi check karna zyaada se zyaada 1.6 · 10^6 comparisons hai. Ye bahut chhota hai.

**Statement me clue.** Input characters se bani ek tasveer hai, aur sawaal gamle ke "aas-paas ke gamlon" ke baare me hai. Jab statement grid banata hai aur padosiyon ki baat karta hai, tool hai rows aur columns par loops ka ek jodaa, aur padosiyon ke liye direction steps ki ek chhoti list. Chhote limits bhi yahi kehte hain: koi chaalak idea nahi chahiye, bas har padosi ka dhyaan se check. Asli mushkil idea nahi hai. Mushkil grid ka edge hai, aur wahi is problem ka trap hai.

> **Note:** "Side ya corner se chhoota hai" matlab 8 directions. "Side share karta hai" matlab 4. Har grid statement me ye phrase do baar padho: ye jawab badal deta hai, aur dono versions contests me aate hain.

## Hal tak pahuncho

**Pehla sawaal:** 1 gamle ke padosiyon ki list bina 8 alag `if` blocks likhe kaise banayein?

Har padosi ko gamle se ek step ki tarah likhte hain: row ka badlaav `di` aur column ka badlaav `dj`. 8 steps wo saare pairs hain jahan `di` aur `dj` dono -1, 0 ya 1 hain, bas pair (0, 0) chhodkar, jo khud gamla hai. Row `i` aur column `j` wale gamle se direction `(di, dj)` ka padosi row `r = i + di` aur column `c = j + dj` par hai. Par wo jagah garden ke bahar ho sakti hai: `r` -1 ya `n` ho sakta hai, aur `c` -1 ya `m`. Aisi jagah par koi gamla nahi, to hum use skip karte hain.

Chalo isse chhote cases par haath se check karte hain. Rows aur columns 0 se gine jaate hain.

**Example 1:** sample 1 ka pehla garden, `152` ke neeche `313`.

**Kyun ye example?** Ye top edge par ek jeetne wala dikhata hai. `5` row 0, column 1 par hai. Uske 8 steps ye jagahein dete hain: (-1, 0), (-1, 1), (-1, 2), (0, 0), (0, 2), (1, 0), (1, 1) aur (1, 2). Pehli 3 bahar hain: row -1 hai hi nahi. Baaki 5 me `1`, `2`, `3`, `1` aur `3` hain. Sab 5 se chhote hain, to `5` jeetta hai. Row 1, column 0 wala `3` haarta hai, kyunki `5` use corner se chhoota hai. To jawab 1 hai.

**Example 2:** doosra garden, `14` ke neeche `23`.

**Kyun ye example?** Ye 2 × 2 garden hai, to har gamla corner gamla hai aur uske theek 3 padosi hain. `4` ko `1`, `2` aur `3` dikhte hain: wo jeetta hai. `3` ko `1`, `4` aur `2` dikhte hain: `4` use corner se harata hai. Jawab 1 hai.

**Example 3:** 1 gamle wala garden, height 7.

**Kyun ye example?** Saare 8 steps garden ke bahar jaate hain. Koi padosi lamba nahi, to gamla jeetta hai aur jawab 1 hai, 0 nahi. Jo solution "koi padosi nahi" ko "check nahi hua" samajhta hai, wo yahan galti kar sakta hai.

**Example 4:** garden `811` / `111` / `119`.

**Kyun ye example?** Isme 2 jeetne wale ulte corners me hain. (0, 0) wale `8` ke padosi `1`, `1` aur `1` hain, to wo jeetta hai. (2, 2) wala `9` bhi jeetta hai. Jawab 2 hai. Ye garden yaad rakhna: isse hum ek galat solution todenge.

**Example 5:** garden `55` / `51`.

**Kyun ye example?** Ye ties ke baare me hai. Har `5` baaki 2 `5` ko chhoota hai, to koi `5` apne saare padosiyon se strictly lamba nahi. `1` bhi haarta hai. Jawab 0 hai. Agar tum `>=` ki jagah `>` likhoge, to saare 3 `5` gin loge.

**Lalchaane wala galat raasta.** Python me range check sirf 1 taraf likhna aasaan hai: `if r < n and c < m and g[r][c] >= g[i][j]`. Ye safe lagta hai, kyunki aakhri row ke paar wali jagah error degi, aur check use rok deta hai. Dono samples par chalao: ye `1` aur `1` print karta hai, jo sahi hai. **Lekin ye galat jawab deta hai!** Example 4 par ye 2 nahi, 1 print karta hai. Kyun? (0, 0) wale `8` ke liye step (-1, -1) se `r = -1` aur `c = -1` milte hain. Condition `-1 < 3` true hai, to Python `g[-1][-1]` padhta hai. Python me negative index end se ginta hai: `g[-1]` aakhri row hai, aur `g[-1][-1]` uska aakhri gamla, yaani `9`. Program `8` ko garden ke door wale corner ke gamle se compare karta hai, maan leta hai ki `8` haar gaya, aur koi error bhi nahi deta. Example 3 par haal aur bura hai: akele gamle ke liye `g[-1][-1]` khud wahi gamla hai, `7 >= 7` true hai, aur program 0 print karta hai.

Samples ise chhupa lete hain, kyunki samples me negative index se padha gaya har gamla sanyog se chhota hai. Hidden tests me Example 4 jaise gardens aur 1 gamle wale gardens hain. Is trap par hum aakhir me wapas aayenge.

### Brute force

Ek solution jis par bina edge ke baare me soche bharosa kar sakte hain: har gamle ke liye garden ke har gamle par chalo aur jo use chhoote hain unhe rakho. 2 alag gamle theek tab chhoote hain jab unki rows me zyaada se zyaada 1 ka fark ho aur columns me bhi zyaada se zyaada 1 ka.

```
for each pot (i, j):
    best = true
    for each pot (r, c) of the garden:
        if (r, c) != (i, j) and |r - i| <= 1 and |c - j| <= 1:
            if height(r, c) >= height(i, j): best = false
    if best: count += 1
```

Ye grid ke bahar ka koi index banata hi nahi, kyunki ye sirf asli gamlon par jaata hai. Definition se ye sahi hai. Par iska kharcha har garden me `(n · m)^2` steps hai. Ek 100 × 100 garden ko 10^8 checks chahiye, jo Python me bahut dheema hai. Ise hum zyaada se zyaada 25 gamlon wale gardens par stress test ke liye rakhte hain.

### Optimal

Har gamle ke aas-paas ki sirf 8 jagahein dekho, aur jagah ko tab tak skip karo jab tak wo **dono** taraf se garden ke andar na ho:

```
steps = the 8 pairs (di, dj) from -1..1, without (0, 0)
for each garden:
    count = 0
    for i in 0..n-1:
        for j in 0..m-1:
            ok = true
            for (di, dj) in steps:
                r = i + di;  c = j + dj
                if r < 0 or r >= n or c < 0 or c >= m: skip this step
                if g[r][c] >= g[i][j]: ok = false
            if ok: count += 1
    print count
```

Ye sahi kyun hai? 8 steps theek un jagahon tak pahunchte hain jo gamle ko side ya corner se chhooti hain. Range check theek un jagahon ko hatata hai jahan gamla nahi. To loop gamle ko theek uske asli padosiyon se compare karta hai, wahi set jo brute force dhoondhta hai. Gamla theek tab gina jaata hai jab koi asli padosi uske `>=` na ho, yaani "har padosi se strictly lamba". Jis gamle ka koi asli padosi nahi, uska `ok` true rehta hai aur wo gina jaata hai, jaisa statement kehta hai.

Kharcha har gamle par 8 checks hai, to poore input par zyaada se zyaada 1.6 · 10^6 checks.

**1 corner gamle ka poora check.** Example 4 me (0, 0) wala `8` lo aur loop ko step by step follow karo. Step (-1, -1) se (-1, -1) milta hai: `r` 0 se neeche hai, skip. Steps (-1, 0) aur (-1, 1) bhi row -1 dete hain: skip, skip. Step (0, -1) column -1 deta hai: skip. Step (0, 1) se (0, 1) milta hai, `1` wala asli gamla: chhota hai, aage badho. Step (1, -1) column -1 deta hai: skip. Steps (1, 0) aur (1, 1) asli gamle `1` aur `1` dete hain: chhote. To 8 me se 5 steps skip hote hain, 3 compare hote hain, aur aakhir me `ok` abhi bhi true hai. `8` gina jaata hai. Har corner par sahi check yahi kaam karta hai, aur 1-sided check theek inhi skip wali jagahon par galti karta hai.

> **Note:** Range check ko 1 poori line me likho, Python me `0 <= r < n and 0 <= c < m`, ya C++ aur Java me skip karne ke liye `r < 0 || r >= n || c < 0 || c >= m`. Hamesha 4 hisse. 2 hisson wala check grid problems ka sabse aam bug hai.

**C++ details.** Grid ek `vector<string>` hai, aur digits characters ki tarah sahi compare hote hain: `'9' > '5'` kyunki digit characters order me hain. C++ me `g[-1]` padhna undefined behaviour hai. Ye crash kar sakta hai, memory ke kisi aur hisse ke bytes padh sakta hai, aur tumhari machine par chalta hua bhi lag sakta hai. Isliye range check padhne se pehle aana chahiye. Count aaram se `int` me aata hai.

**Java details.** Har row `BufferedReader.readLine()` se padho aur use `char[]` bana lo. Java me `g[-1]` `ArrayIndexOutOfBoundsException` phenkta hai, to check bhoolne par chupchaap galat jawab ki jagah runtime error milta hai. Ye asal me Python se zyaada meharbaan hai: bug turant dikh jaata hai. Saare jawab ek `StringBuilder` me banao aur ek baar print karo.

**Ek aur idea: zeros ka border.** Kuch log grid ko `(n + 2) × (m + 2)` size ke grid me copy karte hain, jiske chaaron taraf `0` heights ka frame hota hai. Tab har asli gamle ki 8 jagahein maujood hoti hain, aur range check ki zaroorat nahi. Kyunki har height kam se kam 1 hai, `0` kabhi gamle ko nahi harata. Ye chalta hai, par har index ko 1 se shift karna padta hai. Yahan seedha check chhota hai.

## Code likho

Type karne se pehle statement se ek checklist:

- Kya hum saare 8 padosi dekhte hain, diagonal wale bhi?
- Kya range check `r` aur `c` dono ko dono ends, 0 aur size, se test karta hai?
- Kya "padosi gamle ko rokta hai" ke liye `>=` use karte hain, taaki ties haarein?
- Kya har garden ke liye `count` 0 se shuru karte hain, aur har garden ki 1 line print karte hain?

[[code-tabs]]

Python version padosi wala loop ek chhote function `sunny` me rakhta hai, jo pehle hi barabar ya lambe padosi par `False` return kar deta hai. C++, Java, C aur JavaScript versions ek flag `ok` rakhte hain aur garden ke bahar ki jagahon ko `continue` se skip karte hain. Saare 5 versions range ke saare 4 sides check karte hain.

## Jaancho aur seekho

Chalo sample 1 par code ko chalte hue dekhte hain: gardens `152` / `313` aur `14` / `23`.

[[visual:garden-grid-dry-run]]

Pehle garden me code 6 gamle dekhta hai. Sirf row 0, column 1 wala gamla apne saare checks paar karta hai: `5`. Doosre garden me wo 4 gamle dekhta hai, aur sirf row 0, column 1 wala `4` bachta hai. Jawab 1 aur 1 hain, jaisa expected tha.

Pehle 2 samples chalao. Phir upar ke chhote cases haath se chalao, kyunki wo galat ideas todne ke liye bane hain:

- `811` / `111` / `119`: expected 2. Ye 1-sided range check todta hai.
- 1 × 1 garden `7`: expected 1. Ye 1-sided range check todta hai, aur wo har code jo bhool jaata hai ki akela gamla jeetta hai.
- `55` / `51`: expected 0. Ye `>=` ki jagah `>` todta hai.
- `12` / `31`: expected 1. `3` jeetta hai, aur `2` ko `3` sirf ek corner se harata hai. Jo version 4 directions dekhta hai wo 2 kehta hai, kyunki wo corner use kabhi dikhta hi nahi.

Phir stress test: brute force ko solution ke against bahut saare chhote random gardens par chalao, heights 1 se 4, taaki ties aur edge par jeetne wale aksar aayein.

```
for i in $(seq 1 300); do
  echo "$i 30 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 solution.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

Jab humne ise chalaya, saare 300 rounds match hue. Solution ki jagah 1-sided check rakhne par loop round 1 me ruk gaya: random gardens me 1 row wale gardens hain, aur wahan `g[-1]` wahi row hai, to har gamla khud se compare hota hai aur haar jaata hai.

Time ke liye: sabse bade input me 2 · 10^5 gamle hain. Python solution ko lagbhag 0.1 seconds lagte hain, C++ solution ko lagbhag 0.01 seconds.

**Time complexity:** har garden me O(n · m): har gamle par 8 checks, to poore input ke liye O(`n · m` ka sum).

**Space complexity:** 1 garden ko memory me rakhne ke liye O(n · m).

Dilchasp baatein:

- **Steps ki list 8 `if` blocks se behtar hai.** 4 steps ke saath wahi loop "side share karta hai" solve karta hai. List badlo, code nahi.
- **Input me row ke andar spaces nahi hain.** Har row `152` jaisa 1 word hai, to hum use string ki tarah padhte hain, 3 numbers ki tarah nahi. Number reader se padhoge to `152` number 152 ban jaayega aur gamle kho jaayenge.
- **Bina padosi wala gamla jeetta hai.** "Har padosi se lamba" tab true hai jab koi padosi hi na ho. Code ko ye muft me milta hai, kyunki `ok` true se shuru hota hai.
- **Digits characters ki tarah compare hote hain.** Humne heights ko kabhi numbers me nahi badla.

Aam galtiyan:

- Statement "side ya corner" kehta hai, phir bhi sirf 4 padosi dekhna.
- Jahan ties ko haarna chahiye wahan `>` likhna.
- Agle garden ke liye `count` reset karna bhoolna.
- **Is problem ka trap: border par grid ke bahar chale jaana.** Padosi ki jagah row -1, row `n`, column -1 ya column `m` ho sakti hai. Python me index -1 fail nahi hota: wo chupchaap aakhri row ya aakhri column padh leta hai, to code gamle ko garden ki doosri taraf ke gamle se compare karta hai aur bina error ke galat number print karta hai. C++ me `g[-1]` undefined behaviour hai: garbage, crash, ya aisa result jo machine to machine badalta hai. Java me ye exception phenkta hai. Yahan samples 1-sided check ke saath pass ho jaate hain, to wo tumhe chetawani nahi de sakte. Grid problem ke har submit se pehle wo line dhoondho jo padosi padhti hai aur check karo ki wo saari 4 conditions se surakshit hai: `r >= 0`, `r < n`, `c >= 0`, `c < m`. Phir 1 × 1 grid aur 1 row wala grid test karo.

Related problems: is chapter me `neighbour-equal-count` (har value ko uske bagal wali se compare karna, list se bahar gaye bina) aur `pattern-proof-tiles` (ek chhota grid pattern jo guess par bharosa karne se pehle haath se check hota hai).

Interview follow-ups:

- **Agar sirf 4 side wale padosi gine jaayein?** 4 steps (-1, 0), (1, 0), (0, -1) aur (0, 1) use karo. Baaki sab wahi rehta hai.
- **Agar jeetne walon ki positions print karni hon?** Har jeetne wale ke liye `(i + 1, j + 1)` row by row jodo aur print karo. Count us list ki length hai.
- **Agar gamla tab jeete jab wo har padosi jitna lamba ho ya usse zyaada?** Check me `>=` ko `>` se badlo. Tab jis garden me har gamle ki height same hai, wahan har gamla jeetta hai, to jawab 0 ki jagah `n · m` hai.
- **Agar garden 10^4 × 10^4 ho?** Ye 10^8 gamle hain. Tareeka wahi hai, par tum input row by row padhoge, memory me ek baar me sirf 3 rows rakhoge, aur C++ ya Java use karoge.

**Padosi padhne se pehle range ke saare 4 sides check karo: Python me negative index kabhi fail nahi hota, wo chupchaap grid ka doosra edge padh leta hai.**
