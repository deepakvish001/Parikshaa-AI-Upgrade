## Samasya

**Ek machine `0 … m − 1` me ek token `x` dikhati hai, aur har press use `f(x) = (x · x + c) mod m` se badal deta hai. `x0` (press 0) se shuru karke, wo pehla press dhoondho jo pehle dikha token dikhata hai, aur uske baad aane wale loop ke tokens ki ginti. Sirf kuch variables use karo.**

```text
Input          Output
2              6 2
11 1 3         1 1
1 0 0
```

Machine 1 dikhati hai `3, 10, 2, 5, 4, 6, 4, …`. Press 6 4 dikhata hai, jo press 4 pehle dikha chuka tha, aur loop `4, 6` hai. Machine 2 me `m = 1` hai, to akela token 0 hai: press 1 hi dohrata hai, aur loop me ek token hai.

## Samasya samjho

Turant code par mat koodo. Is samasya me koi array aur koi list nahi, sirf ek niyam hai. Pehla kaam niyam ke andar chhupi linked list dekhna hai.

> **Note:** "Har value agli value tay karti hai" bina memory ki linked list ki paribhasha hai. Jab bhi finite set par `x → f(x)` jaisa niyam dikhe, `f(x)` ko `x.next` socho.

Chalo statement ko uske **key hisson** me todte hain:

- Tokens ek **sequence** banate hain `x0, x1 = f(x0), x2 = f(x1), …`. Press `i` `x_i` dikhata hai.
- Sambhav tokens ka set **finite** hai (`m` values), to koi token wapas aana hi chahiye.
- Ek baar token wapas aaya, to machine wahi dohrati hai jo usne us token ke baad pehli baar kiya tha: ek **loop**, hamesha ke liye.
- Hume do numbers chahiye: **pehla dohrane wala press** aur **loop ki lambai**.
- `x · x` `10^18` ke kareeb ho sakta hai: **64-bit** number chahiye.
- Hume **`O(1)` memory** use karni chahiye, har token ka record nahi.

Chalo is chapter ki tarah shakal ko naam dete hain. **`mu`** loop se pehle ke tokens ki ginti (tail) hai aur **`lam`** loop ke tokens ki ginti. Tab tokens `x0 … x_{mu+lam−1}` sab alag hain, aur `x_{mu+lam} = x_mu`. To:

- **pehla dohrane wala press `mu + lam` hai;**
- **loop ki lambai `lam` hai.**

Machine 1 me `x0 … x5 = 3, 10, 2, 5, 4, 6` sab alag hain, aur `x6 = 4 = x4`. To `mu = 4`, `lam = 2`, aur jawab `6` aur `2` hain.

Koi logic likhne se pehle, chalo functions ka dhaancha likh lete hain:

```cpp
long long nextToken(long long x, long long c, long long m) {
    // the machine's rule, with 64-bit arithmetic
}

pair<long long, long long> repeatInfo(long long x0, long long c, long long m) {
    // phase 1: find a token on the loop
    // phase 2: count mu
    // count lam
    // return {mu + lam, lam}
}
```

### Input ke baare me sawaal

- Kya `m` 1 ho sakta hai? **Haan.** Tab har token 0 hai aur jawab `1 1` hai.
- Kya `x0` loop par ho sakta hai? **Haan.** Tab `mu = 0` aur pehla dohrav press `lam` hai.
- Kya loop me ek token ho sakta hai? **Haan**, jab `f(x) = x`. Jaise `m = 2`, `c = 0`, `x0 = 1`.
- Numbers kitne bade hain? **`m` `10^9` tak**, to `x · x` lagbhag `10^18` tak.
- Sequences kitne lambe hain? **Saare pehle jawabon ka jod zyada se zyada `2 · 10^5`.** Ek machine poora use kar sakti hai.

### Niyam ke baare me sawaal

- Kya agla token maujooda token ke alawa kisi aur cheez par nirbhar hai? **Nahi.** Na press number par, na pehle ke tokens par. Yahi use "next" pointer banata hai.
- Kya do alag tokens ka agla token ek ho sakta hai? **Haan**, jaise `x` aur `m − x` ka hamesha hota hai, kyunki `(m − x)^2` ka remainder `x^2` jaisa hi hai. To kai tokens ek token ki taraf point kar sakte hain, jaise ring-road problem me kai stops ek stop ki taraf point karte the.
- Kya `x0` se har token tak pahuncha ja sakta hai? **Nahi**, aksar unka bahut chhota hissa. Baaki ki hume kabhi parwah nahi.

### Output ke baare me sawaal

- Har machine ke do numbers: **`mu + lam`** aur **`lam`**. Dono kam se kam 1 hain, kyunki ek token par atki machine bhi use press 1 par dohrati hai.
- Kya press 0 gina jaata hai? Press 0 shuruaat hai, `x0`. Wo kabhi "dohrav" nahi, par baad ka press use dohra sakta hai.
- Kya jawab kabhi `m` se zyada hota hai? **Nahi.** Kisi ke dohrane se pehle zyada se zyada `m` alag tokens aa sakte hain, to `mu + lam ≤ m`.

### Token wapas kyun aana hi chahiye?

Sirf `m` alag tokens hain. Presses `0, 1, …, m` `m + 1` tokens dikhate hain, to pigeonhole principle se unme do barabar hain: zyada se zyada press `m` tak koi token wapas aa chuka hota hai. Aur ek baar `x_i = x_j` jahan `i < j`, to machine screen ke token ka shuddh function hai, to `x_{i+1} = x_{j+1}`, `x_{i+2} = x_{j+2}`, aur aage aise hi: `i` se `j − 1` tak ka hissa hamesha dohrata hai. Wahi hissa loop hai. Koi bhi random cheez use tod nahi sakti, kyunki machine ke paas token ke alawa koi memory nahi.

Ab time ka budget. Ek sequence me `2 · 10^5` tak tokens ho sakte hain. Koi bhi `O(L)` tareeka theek hai. Jo tareeka har naye token ko **saare** pichhlon se compare karta hai wo `O(L^2) = 2 · 10^{10}` hai: bahut dheema.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
m = 1,  c = 0, x0 = 0:   0, 0, …                      answer: 1 1   (mu = 0, lam = 1)
```

**Kyun ye example?** Sabse chhoti machine. Press 1 phir 0 dikhata hai. Ye check karta hai ki ek token ka loop `lam = 1` deta hai, `0` nahi.

```text
m = 10, c = 3, x0 = 2:   2, 7, 2, …                   answer: 2 2   (mu = 0, lam = 2)
```

**Kyun ye example?** Shuruaat loop par hai. Pehla dohrav press `lam` hai, aur jo tareeka tail maanta hai wo yahan toot jaata hai.

```text
m = 100, c = 0, x0 = 2:  2, 4, 16, 56, 36, 96, 16, …  answer: 6 4   (mu = 2, lam = 4)
```

**Kyun ye example?** Ek tail aur kai tokens ka loop. Isse hum dekhenge ki do pointers jis round me milte hain wo jawab kyun nahi.

Kuch observations:

- **Observation 1.** Kyunki `f` theek ek agla token deta hai, sequence ek linked list me walk hai jiske nodes numbers `0 … m − 1` hain aur `next` `f` hai. Aisi list me har walk loop me khatam hota hai: rho shakal `ρ`.
- **Observation 2.** Hume poori list kabhi nahi chahiye. Hum sirf ek walk follow karte hain, `x0` se, aur koi bhi `next` ek multiplication aur ek remainder se zaroorat par nikaal sakte hain.
- **Observation 3.** Is chapter me linked lists ke liye jo seekha (milna, dobara shuru karna, ek chakkar lagana) wo `nxt[x]` ki jagah `f(x)` ke saath chalta hai. Size `m` ka koi array kabhi nahi banta, jo maayne rakhta hai kyunki `m` `10^9` ho sakta hai.

### Brute force

Har token pehli baar kis press par dikha, ye ek dictionary (hash map) me yaad rakho. Button tab tak dabao jab tak maujooda token usme pehle se na ho:

```python
first = {}
press, x = 0, x0
while x not in first:
    first[x] = press
    press += 1
    x = (x * x + c) % m
answer = (press, press - first[x])
```

Loop rukne par `press` pehla dohrane wala press (`mu + lam`) hai, aur `first[x]` wo press jahan wo token pehli baar dikha (`mu`), to fark `lam` hai. Ye `L = mu + lam` ke saath `O(L)` time aur dictionary ke liye `O(L)` memory hai. `L ≤ 2 · 10^5` ke saath ye aaram se samaata hai, aur pass hota hai. Apne tez code ko isi se jaanchna chahiye.

Dekho humne kya **nahi** kiya: array `seen[0 … m − 1]` ko `10^9` cells chahiye. Dictionary sirf wahi tokens rakhti hai jo humne sach me dekhe. Ye pehle se ek seekh hai: jab values ki range bahut badi ho par walk chhota, to wo rakho jo dekhte ho, wo nahi jo ho sakta hai.

Pehle ke linked-list problems jaisa saada `seen` array kyun nahi? Kyunki `seen` array token se index hota hai, aur tokens `10^9 − 1` tak jaate hain. Ek arab cells ka boolean array lagbhag ek gigabyte hai, memory limit ka chaar guna, aur uska zyadatar hissa kabhi chhua bhi nahi jaayega. Is "list" ka node set bahut bada hai; sirf walk chhota hai. Yahi wo haalat hai jahan `O(1)`-memory tareeka ek achhi extra cheez se aage badh kar swabhavik chunav ban jaata hai.

Hash map ke bina, beginner tokens ko ek saadi list me rakhta hai aur har naye token ke liye list scan karta hai:

```python
history = []
while x not in history:     # a linear scan each time
    history.append(x)
    x = f(x)
```

Wo scan har token par `O(L)` hai, to kul `O(L^2)`: `L = 2 · 10^5` par lagbhag `2 · 10^{10}` comparisons. Yahi **TLE** wala idea hai, aur hamare `anti` tests me itne lambe sequences hain.

### Optimal

Hum sequence par Floyd ka tareeka teen steps me use karte hain. `next_token` ke liye `f` likho.

**Phase 1: loop par pahuncho.** `slow = f(x0)`, `fast = f(f(x0))`. Jab tak alag hain: `slow = f(slow)`, `fast = f(f(fast))`. Round `r` ke baad `slow` `x_r` hai aur `fast` `x_{2r}`. End check karne ko kuch nahi, kyunki `f` hamesha agla token deta hai. Wo pehle `r ≥ 1` par milte hain jahan `x_r = x_{2r}`. Ye theek tab hota hai jab `r ≥ mu` (dono loop par) aur `2r − r = r` `lam` ka multiple ho. To wo `r` rounds baad milte hain, jahan `r` `lam` ka wo sabse chhota multiple hai jo kam se kam `mu` (aur kam se kam 1) ho.

Hum pehla move loop se pehle kyun likhte hain, dono pointers ko `x0` par rakh kar upar test karne ki jagah? Kyunki shuru me `slow == fast == x0`, aur upar `while slow != fast` ka test kuch hone se pehle hi rok deta. Pehle ek move, phir test, is chapter ke har Floyd loop wala "chalo, phir compare karo" kram hi hai; bas likhne ka tareeka badalta hai. C me `do … while` loop bhi use kar sakte ho, jo pehle test se pehle ek baar chalta hai.

**Phase 2: tail gino.** `slow` ko wapas `x0` par rakho aur `fast` ko wahin rehne do jahan wo mile (`x_r`). Dono ko ek-ek press chalao aur barabar hone tak moves gino. `j` moves ke baad `slow` `x_j` hai aur `fast` `x_{r+j}`. Ye theek tab barabar hain jab `j ≥ mu` (kyunki `r` `lam` ka multiple hai, dono loop par aane ke baad poore chakkaron ki doori par hain), aur pehle kabhi nahi, kyunki `j < mu` ke liye token `x_j` tail par hai aur sirf ek baar aata hai. To ginti theek **`mu`** hai, aur wo `x_mu` par rukte hain, loop ka pehla token.

**Phase 3: loop gino.** `x_mu` se tab tak press karo jab tak wapas na aao:

```python
lam = 1
cur = f(slow)
while cur != slow:
    cur = f(cur)
    lam += 1
```

Counter 1 se shuru hota hai kyunki pehla press `cur = f(slow)` loop ke `lam` steps me se ek hai. Ek token ka loop turant `lam = 1` deta hai.

Phir `mu + lam` aur `lam` print karo.

**Phase 2 bahut jaldi kyun nahi ruk sakta?** Maan lo `slow` aur `fast` `j < mu` moves ke baad barabar the. Tab `x_j = x_{r+j}` jahan `r ≥ 1`, to token `x_j` sequence me do baar aata hai. Par do baar aane wala token loop par hai, aur `j < mu` wala `x_j` paribhasha se tail par hai. Ye virodh hai, to pehli barabari theek `j = mu` par hai. Yahi chhoti daleel poori wajah hai ki tareeka `mu` deta hai, uske aas-paas ka kuch nahi.

Chalo machine 1 par teeno phase chalate hain: `m = 11`, `c = 1`, `x0 = 3`. Sequence hai `x0 … x7 = 3, 10, 2, 5, 4, 6, 4, 6`.

```text
Phase 1   round   slow (x_r)   fast (x_2r)
            1        10           2
            2         2           4
            3         5           4
            4         4           4      -> meet after r = 4 rounds (4 is the smallest multiple of 2 that is >= mu = 4)

Phase 2   moves   slow   fast
            0       3      4
            1      10      6
            2       2      4
            3       5      6
            4       4      4             -> equal after 4 moves: mu = 4

Phase 3   cur = f(4) = 6, lam = 1;  cur = f(6) = 4 = slow, lam = 2

answer: mu + lam = 6, lam = 2
```

Table ka har number sequence se jaancha ja sakta hai: jaise phase 2 me 3 moves ke baad `slow = x3 = 5` aur `fast = x7 = 6`.

Teesra example, `m = 100`, `c = 0`, `x0 = 2`, milne wale round aur jawab ka fark dikhata hai. Iska sequence hai `x0 … x9 = 2, 4, 16, 56, 36, 96, 16, 56, 36, 96`, `mu = 2` aur `lam = 4` ke saath.

```text
Phase 1   round   slow (x_r)   fast (x_2r)
            1         4          16
            2        16          36
            3        56          16
            4        36          36      -> meet after r = 4 rounds

Phase 2   moves   slow   fast
            0       2     36
            1       4     96
            2      16     16             -> mu = 2

Phase 3   from 16: 56, 36, 96, back to 16   -> lam = 4

answer: 6 4
```

Milna 4 rounds baad hua, par pehla dohrav press 6 hai. Dono sirf tab ek hote hain jab tail khaali ho.

Machine 2 (`m = 1`): `slow = f(0) = 0`, `fast = 0`: wo turant milte hain. Phase 2: `slow = x0 = 0 = fast`, zero moves, `mu = 0`. Phase 3: `f(0) = 0`, to `lam = 1`. Jawab `1 1`.

Ab galat mod. Har ek asli bug hai jo hamare tests pakadte hain.

**Galat mod 1: token `int` me.** `m` `10^9` ke kareeb ho to token `10^9` ke kareeb ho sakta hai, aur `x · x` `10^18` ke kareeb. `int` zyada se zyada `2147483647` rakhta hai, to 46340 se upar kisi bhi `x` ka square ghoom jaata hai. Java me nateeja chupchaap galat hota hai; C aur C++ me signed overflow undefined behaviour hai. Doosre sample ki teesri machine `x0 = 50000` se shuru hoti hai, jiska square, `2.5 · 10^9`, pehle hi bahut bada hai. **Seekh: multiply karne se pehle poochho ki product kitna bada ho sakta hai. Yahan `long long` / `long` (ya JavaScript me `BigInt`, kyunki `10^18` `2^53` se upar hai).**

**Galat mod 2: milne ka round jawab.** "Slow aur fast `r` rounds baad mile, to pehla dohrav press `r` hai." Machine 1 par `r = 4` par jawab 6 hai. Teesre example (`m = 100`, `x0 = 2`) par `r = 4` (`lam = 4` ka sabse chhota multiple jo kam se kam `mu = 2` ho) par jawab 6 hai. Round `r` `mu + lam` ke barabar sirf tab hai jab `mu = 0`. **Seekh: phase 1 saabit karta hai ki loop hai aur us par utarta hai; khud kuch nahi naapta. Naapna phase 2 aur phase 3 karte hain.**

**Galat mod 3: remainder galat jagah.** `(x * x + c) % m` ki jagah `x * x % m + c` likhna. Operator precedence `%` ko `+` se pehle baandhti hai, to code pehle remainder nikaalta hai aur phir `c` jodta hai. Tab tokens `m` ya zyada ho sakte hain, aur jo machine simulate ho rahi hai wo alag hai. Doosre sample me machine 2 (`m = 7`, `c = 0`) bug chhupa leti hai, par machine 1 (`m = 10`, `c = 3`) use turant pakad leti hai. **Seekh: formula brackets ke saath bilkul waisa likho jaisa paribhashit hai, aur aisa case test karo jahan `c` 0 na ho.**

> **Note:** Dhyan do ki teen me se do bugs pointers ke baare me hain hi nahi; wo hisaab ke baare me hain. Jis samasya me "list" formula se banti hai, wahan formula data structure ka hissa hai. Pehle formula ko akele test karo, pehle das tokens print karke aur unhe haath ke hisaab se milakar.

**Teen problems, ek tareeka.** Is chapter ne ab wahi teen phase teen alag "lists" par use kiye hain:

```text
problem                    node        next            start
ring-road-loop-entry       stop i      nxt[i]          s
roll-call-repeat-number    slip i      a[i]            n + 1
token-machine-repeat       token x     (x*x + c) % m   x0
```

Sirf "next" ka matlab badalta hai. Agar kisi naye problem ke liye ye table bhar sakte ho, to use pehle hi hal kar chuke ho.

> **Note:** Kal bina dekhe is table ki apni copy yaad se banao. Baaton ko dimaag se wapas nikaalna (retrieval practice) unhe dobara padhne se kahin behtar bithata hai, aur table itni chhoti hai ki ek minute me dobara ban jaaye.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya har token 64-bit integer hai, aur kya formula brackets ke saath `(x * x + c) % m` hai? Haan.
- Kya phase 1 `f(x0)` aur `f(f(x0))` se shuru hota hai, aur chalne ke **baad** barabari test karta hai? Haan.
- Kya phase 2 sirf `slow` ko `x0` par dobara shuru karta hai, dono ko ek press chalata hai, aur ginta hai? Haan; zero moves bhi sahi `mu` hai.
- Kya phase 3 counter 1 se shuru karta hai? Haan.
- Kya hum pehle `mu + lam` aur doosra `lam` print karte hain? Haan.

Cheezein kitni badi ho sakti hain? Ye rahi har step ki sabse badi value, har type ki sabse badi value ke saath:

```text
value                   largest here            int (32-bit)      long long / long (64-bit)
token x                 999999999               2147483647  ok    ok
x * x                   999999998000000001      too big           9223372036854775807  ok
x * x + c               about 10^18 + 10^9      too big           ok
```

To token khud 32 bits me aa jaata hai, aur yahi bug ko lalchaane wala banata hai: input `int` me theek padha jaata hai, aur sirf multiplication tootta hai.

JavaScript me numbers sirf `2^53 ≈ 9 · 10^15` tak exact hain, isliye reference tokens ke liye `BigInt` use karta hai. Python me integers kabhi overflow nahi hote. C, C++ aur Java me `long long` / `long` lagbhag `9.2 · 10^18` tak rakhta hai, aur `x · x + c < 10^18 + 10^9` samaa jaata hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: phase 1 ki daud, phase 2 me `mu` ki ginti, aur phase 3 ka ek chakkar.

[[visual:token-machine-dry-run]]

### Time complexity kya hai?

Maan lo `L = mu + lam`. Phase 1 `r < mu + lam` rounds chalta hai, har ek me `f` ke 3 evaluations. Phase 2 `mu` moves, har ek me 2 evaluations, aur phase 3 `lam` evaluations. Har evaluation `O(1)` hai. To Time complexity har machine par `O(L)` hai, aur poore input par `O(2 · 10^5)`: `f` ke lagbhag das laakh evaluations.

Machine 1 par ginti itni chhoti hai ki dikh jaaye: phase 1 ne 4 rounds kiye (12 evaluations), phase 2 ne 4 moves (8 evaluations), phase 3 ne 2 evaluations. 6 alag tokens ke sequence ke liye 22 evaluations, har token par lagbhag `3.7`, jo "har token par kuch evaluations" wale andaaze se milta hai.

### Space complexity kya hai?

Kuch 64-bit variables: `O(1)`. Dictionary wala brute force `L` tak tokens rakhta hai, aur token se index hone wale array ko `m = 10^9` cells chahiye, jo asambhav hai.

### Dilchasp observations

- Yahan "list" me `m` nodes hain, `10^9` tak, aur hum usme se kuch bhi store nahi karte. Floyd ko sirf niyam chahiye.
- Random jaise lagne wale niyam par `m` values me walk aksar lagbhag `sqrt(m)` steps ke baad dohrata hai, ek mashhoor birthday-paradox asar. Isiliye `m = 10^9` wale sequences ek arab ki jagah das-bees hazaar presses ke baad dohrate hain.
- Yahi niyam, `x → x · x + c mod m`, bade numbers ko factors me todne ke ek jaane-maane tareeke ka dil hai, jo bina kuch store kiye loop pakadne ke liye Floyd ke do pointers use karta hai. Cycle detection sirf linked lists ke liye nahi.
- `c` ko 1 se bhi badalne par aksar poora sequence badal jaata hai, to lagbhag same settings wali machines me bhi `mu` aur `lam` bahut uchhalte hain. Koi shortcut formula nahi; chalna hi padta hai.
- Jawab un tokens par kabhi nirbhar nahi jo machine nahi dikhati. `10^9` sambhav tokens me se ek machine shayad kuch hazaar hi dikhaye, aur hum sirf unhe dekhte hain.
- `mu` aur `lam` sequence ko poori tarah batate hain: unhe jaan kar tum `i` ko loop me ghata kar bata sakte ho ki koi bhi press `i` kya dikhata hai.

### Aam galtiyan

- `int` tokens aur overflow hota `x * x`.
- `(x * x + c) % m` ki jagah `x * x % m + c`.
- `mu + lam` ki jagah milne ka round print karna.
- Lap counter 0 se shuru karna, jisse fixed point "koi loop nahi" jaisa dikhta hai.
- Teen numbers galat kram me padhna: line `m c x0` hai, `x0 c m` nahi.
- Pehle move se pehle `slow == fast` test karna: dono `x0` se shuru hote hain, to loop turant khatam.
- Pehle jawab ke liye `mu + lam` ki jagah `mu` print karna: `mu` wo press hai jahan loop **shuru** hota hai, wo nahi jo **dohrata** hai.

### Haath se jawab kaise jaanchein

Chhote `m` ke liye har press ka token likho jab tak koi token dohra na jaaye. Dohrav ka press number pehla jawab hai, aur pichhli copy tak ki doori doosra. `m = 100`, `c = 0`, `x0 = 2` ke liye: presses 0 se 6 dikhate hain `2, 4, 16, 56, 36, 96, 16`; press 6 press 2 ko dohrata hai; jawab 6 aur 4. Agar tumhara program aise case par alag kahe, to uske pehle das tokens print karo: bug lagbhag hamesha formula me hota hai.

### Jawab `mu + lam` kyun, `mu` kyun nahi?

Statement us pehle press ko poochhta hai jo **purana** token dikhaye. Press `mu` loop ka pehla token dikhata hai, par press `mu` par wo token **naya** hai; wo purana tab banta hai jab `lam` presses baad wapas aata hai. Koi sawaal in do me se kaunsa number maangta hai, ye chunna off-by-`lam` galtiyon ka aam srot hai, to statement ka har "pehli baar" do baar padho.

### Ek input me kai machines

10,000 tak machines ho sakti hain, par unke sequences milakar zyada se zyada `2 · 10^5` tokens hain, to kul kaam chhota hai. Har machine alag hai: tareeka unke beech koi state nahi rakhta. Machine ke teen numbers seedhe 64-bit values ki tarah padho, aur print karne se pehle output ek string me banao.

### Edge cases jo hamare tests check karte hain

`m = 1`; shuruaat par fixed points (`f(x) = x`); do tokens jo adla-badli karte hain; loop par shuruaat; chhote loops ke saath lambi tails; sabse bade `m`, `c` aur `x0`; `10^9` ke kareeb `m` ke saath 46340 se upar shuruaat, jahan `int` pehle press par hi overflow hota hai; 10,000 tak chhoti machines; aur lagbhag `10^5` aur `2 · 10^5` tokens ke akele sequences, jahan purane tokens ki list scan karna bahut dheema hai.

### Tests aise kyun dikhte hain

Bade-`m` wale tests `int` hisaab ko turant galat kar dete hain. `mu > 0` wale tests (lagbhag har random machine) milne ke round ko `mu + lam` se alag karte hain. `c > 0` aur `m` ke kareeb tokens wale tests galat jagah ke remainder ko pakadte hain. Aur lambe sequences list scan ke liye hain: `2 · 10^5` tokens par use lagbhag `2 · 10^{10}` comparisons chahiye, jabki Floyd ko lagbhag das laakh steps.

### Interview follow-ups

- "Kya `f` ke kam evaluations me loop dhoondh sakte ho?" Ek variant hai jo ek pointer ko badhti do ki powers me chalata hai aur doosre ko reset karta hai; ye kam evaluations me seedha `lam` deta hai. Floyd prove karne me sabse saral hai, aur yahan uska kharcha pehle se linear hai.
- "Press `i = 10^18` kya dikhata hai?" Ghatao: agar `i < mu` to seedha nikaalo; warna press `mu + (i − mu) mod lam` wahi token dikhata hai, aur wo press chhota hai.
- "Agar machine kabhi-kabhi ek random number jod de to?" Tab agla token sirf maujooda par nirbhar nahi, sequence ab list nahi, aur ye sab lagu nahi hota: dohrav ka matlab loop nahi.
- "Array par wahi idea?" Haan: `roll-call-repeat-number` `i → a[i]` ko niyam ki tarah padhta hai.
- "Asli linked list par wahi idea?" `ring-road-loop-entry` aur `parikrama-path-lengths`.

**Reflection ek naye idea ko purane se jodta hai: niyam `x → f(x)` ek aisi linked list hai jiska `next` store hone ki jagah nikaala jaata hai, to is chapter ka har tool (daudte pointers, ek ko dobara shuru karna, ek chakkar chalna) ek arab sambhav values wale sequence ko teen variables se naap leta hai.**
