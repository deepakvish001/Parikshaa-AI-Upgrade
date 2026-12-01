## Samasya

**Har test ke liye sabse kam button presses print karo jo score `a` ko score `b` bana dein, jahan UP tumhara chuna hua koi bhi positive odd number jodta hai aur DOWN theek 2 ghataata hai.**

```
Input:
5
3 3
2 7
10 14
9 3
0 -8

Output:
0
1
2
3
4
```

3 se 3 tak kuch nahi chahiye. 2 se 7 tak number 5 ke saath UP ka 1 press kaafi hai. 10 se 14 tak gap 4 hai, jo even hai, to 1 odd jump ye nahi kar sakta, par 2 kar sakte hain (jaise `+1` aur `+3`). 9 se 3 tak score ko 6 neeche jaana hai, aur sirf DOWN neeche jaata hai, ek baar me 2: 3 presses. 0 se -8 tak DOWN ke 4 presses.

## Samasya samjho

Meera ek gaon ke mele me game stall chalaati hai, aur score board par 2 buttons hain. UP use koi bhi positive odd number (1, 3, 5, 7, waghaira) type karne deta hai aur use score me jod deta hai. DOWN hamesha theek 2 ghataata hai. Score zero se neeche ja sakta hai. Wo chahti hai ki board `b` dikhaaye, aur wo jitna kam ho sake utni baar press karna chahti hai.

Chalo har rule dhyaan se padhte hain, kyunki har ek maayne rakhta hai.

- **"any positive odd number".** UP 1 jod sakta hai, ya 3, ya 999999999. Ye kabhi 0 ya koi even number nahi jod sakta. To UP ka 1 press score ko hamesha odd amount se badalta hai, aur hamesha upar ki taraf.
- **"exactly 2".** DOWN "koi bhi even number" nahi hai. Ye hamesha 2 hai. 100 neeche jaane me DOWN ke 50 presses lagte hain. Yahi rule is problem ko us cheez se alag banata hai jiski tum shayad ummeed karo.
- **`-2·10^9 ≤ a, b ≤ 2·10^9`.** Har value 32-bit `int` me aa jaati hai (sabse bada `int` 2147483647 hai). Par gap `b − a` `4·10^9` jitna bada ya `−4·10^9` jitna chhota ho sakta hai. Wo `int` me nahi aata.
- **"`t` tests".** `10^4` lines tak. Har test 2 numbers wali 1 line hai, aur jawab har line par 1 number hai.

Input aur output ke sawaal:

- 1 test ka input kya hai? 2 integers `a` aur `b`.
- Output kya hai? 1 integer: presses ki sabse chhoti ginti. Kya ye impossible ho sakta hai? Nahi. Hum dekhenge ki har target tak pahuncha ja sakta hai.
- Jawab kitna bada ho sakta hai? Lagbhag `4·10^9` neeche jaane me lagbhag `2·10^9` presses lagte hain. Wo abhi bhi `int` me aata hai, par bas mushkil se, aur use nikaalne ke liye gap chahiye, jo nahi aata.

> **Note:** Kisi bhi code se pehle likho ki 1 press us number ke saath kya karta hai jiski tumhe parwaah hai. Yahan wo number gap `d = b − a` hai. UP `d` ko odd amount se chhota karta hai. DOWN `d` ko theek 2 se bada karta hai. Poori problem in 2 baaton ke baare me hai.

## Hal tak pahuncho

### The first question to ask

Ye ek **parity** problem hai. Har parity problem ka pehla sawaal hai: **"Har move odd aur even ke saath kya karta hai?"**

- UP ek odd number jodta hai. Odd number jodne se parity palat jaati hai: even score odd ban jaata hai, odd score even ban jaata hai.
- DOWN 2 ghataata hai. 2 ghataane se parity kabhi nahi badalti.

To score ki parity theek utni baar badalti hai jitni baar hum UP dabaate hain. Score ko `b` par khatam hona hai. Agar `a` aur `b` ki parity same hai (gap `d = b − a` even hai), to hum UP even baar dabaate hain: 0, 2, 4, waghaira. Agar gap odd hai, to hum UP odd baar dabaate hain: 1, 3, 5, waghaira.

Ye proof ka pehla aadha hai. Doosra aadha size ke baare me hai.

### Small cases by hand

Chalo `a = 0` fix karte hain aur chhote targets `b` try karte hain. Hum haath se sabse kam presses dhoondhte hain.

- `b = 0`: 0 presses.
- `b = 1`: 1 ke saath UP. 1 press.
- `b = 2`: gap even hai, to hume 0 ya 2 UPs chahiye. 0 UPs sirf neeche ja sakte hain. To 2 UPs: `+1`, `+1`. 2 presses.
- `b = 3`: 3 ke saath UP. 1 press.
- `b = 4`: `+1`, `+3`. 2 presses.
- `b = -2`: DOWN. 1 press.
- `b = -4`: DOWN, DOWN. 2 presses.
- `b = -1`: gap odd hai, to kam se kam 1 UP chahiye. `+1` se 1 milta hai, phir DOWN se -1. 2 presses.
- `b = -3`: `+1`, phir DOWN 2 baar: 1, -1, -3. 3 presses.
- `b = -5`: `+1`, phir DOWN 3 baar. 4 presses.

**Example A:** `a = 0`, `b = -3` → 3.

**Kyun ye example?** Ye wo case hai jo zyaada log galat karte hain. Score ko 3 neeche jaana hai, par DOWN sirf 2 se chalta hai. DOWN ke 2 presses -4 dete hain, 1 zyaada door, aur ek hi press me theek 1 upar aane ka koi raasta nahi... siwaay 1 ke saath UP ke. To imaandaar jawab 3 hai, 2 nahi.

**Example B:** `a = 10`, `b = 14` → 2.

**Kyun ye example?** Upar jaana aasaan hai, par even gap 1 odd jump se band nahi hota. Ye dikhata hai ki "upar" hamesha 1 press nahi hota.

**Example C:** `a = 2000000000`, `b = -2000000000` → 2000000000.

**Kyun ye example?** Ye sabse bada gap hai. `b − a = −4000000000` `int` me nahi aata, to ye example tay karta hai ki tumhara program gap ko sahi se nikaalta bhi hai ya nahi. 2 me se har number fit hota hai; unka difference nahi.

### The guess

Table se hum guess karte hain, `d = b − a` ke saath:

- `d = 0`: 0.
- `d > 0` aur odd: 1.
- `d > 0` aur even: 2.
- `d < 0` aur even: `|d| / 2`.
- `d < 0` aur odd: `1 + (|d| + 1) / 2`.

Guess ko table par check karo. `b = -3`: `d = −3`, `1 + 4 / 2 = 3`. Haan. `b = -1`: `1 + 2 / 2 = 2`. Haan. `b = -4`: `4 / 2 = 2`. Haan.

Table proof nahi hai. Chapter ki sabse badi warning bilkul yahi hai: jo pattern 10 chhote cases par fit ho, wo phir bhi galat ho sakta hai. To chalo ise prove karte hain.

### The proof

Maan lo hum UP `k` baar aur DOWN `m` baar dabaate hain. UP presses odd numbers `u_1, ..., u_k` jodte hain, aur unka sum `S` hai. Final score ke liye presses ka order maayne nahi rakhta, to:

`b = a + S − 2m`, yaani `d = S − 2m`.

Ab `S` ke baare me 3 facts:

1. `S` ki parity `k` jaisi hai, kyunki ye `k` odd numbers ka sum hai.
2. `S ≥ k`, kyunki har odd number kam se kam 1 hai.
3. `k = 0` hone par `S = 0`.

Fact 1 aur `d = S − 2m` se, `d` ki parity `k` ki parity ke barabar hai. Ab har case.

**Case `d > 0`.** Tab `S = d + 2m > 0`, to `k ≥ 1`. Agar `d` odd hai, to `k` odd hai, to `k ≥ 1`, aur total `k + m ≥ 1`. Hum `d` ke 1 UP se wahan pahunchte hain. Agar `d` even hai, to `k` even hai aur kam se kam 1, to `k ≥ 2`, aur total kam se kam 2 hai. Hum UP 1 aur UP `d − 1` se wahan pahunchte hain (dono odd, dono positive, kyunki `d ≥ 2`).

**Case `d < 0`.** `g = |d| = −d` likho. Tab `2m = S − d = S + g`, to fact 2 se `m = (S + g) / 2 ≥ (k + g) / 2`. Total hai

`k + m ≥ k + (k + g) / 2`.

Ye `k` ke saath badhta hai, to hume sabse chhota allowed `k` chahiye. Agar `g` even hai, to `k` even hai, aur `k = 0` allowed hai: total kam se kam `g / 2` hai, aur DOWN ke `g / 2` presses wahan pahunchte hain. Agar `g` odd hai, to `k` odd hai, to `k ≥ 1`: total kam se kam `1 + (1 + g) / 2` hai. Hum UP 1 aur phir DOWN ke `(g + 1) / 2` presses se wahan pahunchte hain: score 1 upar jaata hai aur `g + 1` neeche, yaani kul milaakar `g` neeche.

**Case `d = 0`.** 0 presses, aur isse chhota kuch nahi.

Har case me lower bound tak pahuncha jaata hai, to formula bilkul minimum hai. Ye ye bhi dikhata hai ki har target tak pahuncha ja sakta hai, to jawab hamesha hota hai.

> **Note:** "Sabse kam moves" wale jawab ke proof ke 2 aadhe hote hain: ek lower bound ("tum isse kam me nahi kar sakte") aur ek construction ("ye raha theek utne moves wala tareeka"). Agar tumhare paas sirf construction hai, to tumhare paas upper bound hai, jawab nahi.

### Brute force

Chhote numbers ke liye hum computer ko search karne de sakte hain. Har score ek node hai. Score `v` se hum `v − 2` par ja sakte hain, ya `v + 1`, `v + 3`, `v + 5`, waghaira par. `a` se breadth-first search `b` tak sabse kam presses dhoondh leti hai. Ise finite rakhne ke liye hum sirf `[min(a, b), max(a, b)]` se thodi chaudi window ke scores allow karte hain.

```
dist[a] = 0; queue = [a]
while queue not empty:
    v = pop front
    if v == b: return dist[v]
    for w in [v - 2] + [v + 1, v + 3, ... up to the window end]:
        if w is in the window and has no dist yet:
            dist[w] = dist[v] + 1; push w
```

Ye slow hai: `W` chaudai wali window me `W` nodes hain, har ek ke `W / 2` tak edges. `4·10^9` tak ke gap ke saath ye bekaar hai. Par chhote tests par ye hamare formula ko ek seedhi search se check karti hai, aur hum formula ko aise hi test karte hain.

### Optimal

Proof seedha program de deta hai. `d = b − a` ko 64-bit integer me nikaalo, phir case chuno.

```
d = b - a                      (64-bit)
if d == 0:            answer 0
else if d > 0:        answer 1 if d is odd else 2
else if d is even:    answer -d / 2
else:                 answer 1 + (-d + 1) / 2
```

Chalo ise sample 1 par check karte hain. `3 3`: `d = 0`, jawab 0. `2 7`: `d = 5`, positive aur odd, jawab 1. `10 14`: `d = 4`, positive aur even, jawab 2. `9 3`: `d = −6`, even, jawab 3. `0 -8`: `d = −8`, jawab 4. Sab milte hain.

Sample 2 me 2 extreme tests hain. `-2000000000 2000000000`: gap `4000000000` hai, positive aur even, to jawab 2 hai, jaise UP 1 aur phir UP 3999999999. `2000000000 -2000000000`: gap `−4000000000` hai, even, to jawab DOWN ke `4000000000 / 2 = 2000000000` presses hai. Dono jawab chhote tests wali unhi 4 lines se aate hain; bas `d` ka type kaafi bada hona chahiye.

### A wrong turn: the pattern that fits the samples

Samples ko phir se dekho. Neeche jaane wale har case ka gap even hai: −6, −8, aur sample 2 me −4000000000. Ek lubhaane wala shortcut hai: "neeche jaate hue jawab `|d| / 2` upar round kiya hua hai". Upar round karne se `−6` 3 deta hai aur `−8` 4. Ye saare samples se milta hai.

**Lekin ye galat jawab deta hai!** `a = 4`, `b = 1` lo. Gap −3 hai, aur "aadha, upar round" 2 kehta hai. Ise 2 presses me karke dekho. 2 DOWNs 0 dete hain, 1 nahi. 1 UP aur 1 DOWN `4 + u − 2` dete hain, aur wo 1 ke barabar sirf `u = −1` par hota hai, jo positive odd number nahi hai. 2 UPs sirf upar jaate hain. Koi raasta kaam nahi karta, aur proof ne yahi kaha tha: odd gap ko odd baar UP chahiye, kam se kam 1, aur phir DOWN ko us UP ko bhi cancel karna hota hai. Sahi jawab 3 hai. Hamara galat solution `wrong-half-up.py` bilkul yahi karta hai. Ye dono samples pass karta hai aur odd neeche wale gaps wale hidden tests par fail hota hai.

Chapter ka sabak: yahan ke samples tumhe phansaane ke liye nahi chune gaye the. Bas unme koi odd neeche wala gap nahi tha. Unse fit hone wala pattern ek guess hai. Proof hi batata hai ki odd case ko 1 press aur chahiye.

### Another wrong turn: "DOWN takes any even number"

Agar tumne pehle koi milti-julti paheli dekhi hai, to shayad tumhe wo version yaad ho jisme doosra button koi bhi even number ghataata hai. Us version me neeche jaana hamesha 1 ya 2 presses hai. Hamara galat solution `wrong-any-even.cpp` wahi yaad use karta hai. Sample 1 par ye `9 3` ke liye 1 print karta hai, jahan jawab 3 hai. Jo statement tumhare paas hai wo padho, jo yaad hai wo nahi.

### The third trap: the size of the gap

Java me agar tum `a` aur `b` ko `int` me padho aur `int d = b − a` nikaalo, to `a = 2000000000` aur `b = −2000000000` ke liye asli gap `−4000000000` ghoom kar `294967296` ban jaata hai. Tab program sochta hai ki score ko even amount upar jaana hai aur 2000000000 ki jagah 2 print karta hai. Hamara `wrong-int-gap.java` sample 2 par aise hi fail hota hai. C++ me wahi code aur bura hai: signed overflow undefined behaviour hai.

- **C++:** `long long a, b` me padho aur `long long d = b − a` nikaalo.
- **Java:** `long` use karo, aur `Long.parseLong` se ya minus sign sambhaalne wale reader se parse karo.
- **JavaScript:** gap zyaada se zyaada `4·10^9` hai, `2^53` se bahut neeche, to plain numbers exact hain.
- **Python:** integers kabhi overflow nahi hote.

> **Note:** "Har value `int` me aati hai" ka matlab kabhi ye nahi ki "har difference aata hai". `−2·10^9` se `2·10^9` tak ki values ke saath, ek hi subtraction ko 33 bits chahiye.

Ek aur C++ aur Java detail: negative numbers par `%` ka sign. Dono languages me `−3 % 2` `−1` hai, 1 nahi. To "kya `d` odd hai?" ko `d % 2 != 0` likhna chahiye, kabhi `d % 2 == 1` nahi. Python me `−3 % 2` 1 hai, to wahan dono form chalte hain, par `!= 0` ki aadat zyaada safe hai.

## Code likho

Type karne se pehle checks:

- Kya gap 64 bits me nikala gaya hai?
- Kya "odd" `!= 0` se test hota hai, taaki negative numbers par bhi chale?
- Kya `d = 0` par 0 print hota hai?
- Kya output 1 buffer me banta hai aur ek baar print hota hai?

[[code-tabs]]

C++ aur Java code `a` aur `b` ko 64-bit values ki tarah padhte hain, gap nikaalte hain aur 4 me se 1 case chunte hain. Java reader minus sign khud sambhaalta hai. Python code saare tokens ek saath padhta hai aur jawab ek list me rakhta hai, jise wo aakhir me join karta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalte dekhte hain.

[[visual:score-gap-dry-run]]

`3 3` ke liye gap 0 hai, aur jawab 0. `2 7` ke liye gap 5 hai: 1 odd jump. `10 14` ke liye gap 4 hai: 2 jumps. `9 3` ke liye gap −6 hai, even, to 3 drops. `0 -8` ke liye gap −8 hai: 4 drops.

Humne ise kaise test kiya:

- Breadth-first search wala brute −20 se 20 tak ke har pair `a`, `b` par formula se milta hai, aur odd neeche wale gaps wale kai random tests par bhi.
- Haath se checks: `4 3` (gap −1) 2 deta hai, `4 1` (gap −3) 3 deta hai, `-7 7` (gap 14) 2 deta hai, `7 -7` (gap −14) 7 deta hai.
- `2·10^9` ke paas `a` aur `−2·10^9` ke paas `b` wale tests `int` gap ko pakadte hain.

Jo stress loop humne chalaaya, formula ko search se milaate hue:

```
for i in $(seq 1 200); do
  echo "$i 50 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

Saare 200 inputs mile. Aadha-upar-round wale guess ke saath wahi loop pehle ya doosre seed par ruk jaata hai, kyunki random chhote tests me odd neeche wale gaps baar baar aate hain.

**Time complexity:** har test O(1), to input ke liye O(t).

**Space complexity:** output buffer ke liye O(t), uske alawa O(1).

Dilchasp observations:

- **Pehle parity, phir size.** Gap ki parity ne tay kiya ki UPs ki ginti odd hai ya even. Phir gap ke size ne tay kiya ki kitne DOWNs.
- **Upar jaana sasta hai, neeche jaana mehnga.** Upar kabhi 2 presses se zyaada nahi, kyunki UP koi bhi odd amount jod sakta hai. Neeche gap ka lagbhag aadha lagta hai, kyunki DOWN fixed hai.
- **Odd neeche wale case me theek 1 press zyaada lagta hai.** Ye hai "1 ka 1 UP, phir drops", aur proof dikhata hai ki isse sasta kuch nahi.

Aam galtiyan:

- Odd neeche wale gap ke liye `|d| / 2` ko upar round karna.
- Koi doosri paheli yaad karna jisme DOWN koi bhi even number leta hai.
- `b − a` ko `int` me nikaalna.
- C++ ya Java me odd ko `d % 2 == 1` se test karna, jo negative odd `d` ke liye false hai.

Is chapter ki related problems: `odd-sum-split` (ek aur jawab jo parity tay karti hai) aur `parity-swap-sort` (ek parity rule jo limit karta hai ki kaunse moves possible hain).

Interview follow-ups:

- **Agar DOWN 2 ki jagah theek `k` ghataaye to?** Tab parity wala argument modulo `k` remainder wala argument ban jaata hai, aur neeche jaane ka jawab lagbhag `|d| / k` plus ek chhota fix hota hai. Guess karne se pehle `k = 3` ke chhote cases haath se nikaalo.
- **Agar UP ki bhi limit ho, jaise zyaada se zyaada 9?** Tab upar jaane me lagbhag `d / 9` presses lagte hain, aur parity rule ab bhi aakhri 1 ya 2 presses tay karta hai.
- **Agar sirf ginna nahi, presses print bhi karne hon to?** Proof unhe pehle se deta hai: `d` ka 1 UP; ya UP 1 aur UP `d − 1`; ya `g / 2` DOWNs; ya UP 1 aur `(g + 1) / 2` DOWNs.

**Revision card:** `d = b − a` 64 bits me. `d = 0`: 0. `d > 0`: odd ho to 1, warna 2. `d < 0`: even ho to `|d| / 2`, odd ho to `1 + (|d| + 1) / 2`. Proof: UPs parity palatte hain, to unki ginti ki parity `d` jaisi hai; `S ≥ k` lower bound deta hai.

**Samples se fit hone wala pattern ek guess hai; parity proof ne hi neeche jaate odd gap ke liye wo extra press dhoondha.**
