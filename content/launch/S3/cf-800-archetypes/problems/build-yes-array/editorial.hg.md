## Samasya

**Har test ke liye `n` alag alag positive integers print karo jinka sum theek `s` ho, ya `-1` agar aisi koi list nahi; koi bhi valid list accept hoti hai.**

```
Input:
4
3 10
4 10
4 3
1 5

Output:
1 2 7
1 2 3 4
-1
5
```

3 winners aur 10 rupees: `1 + 2 + 7 = 10`, aur `2 3 5` ya `1 4 5` bhi accept hote. 4 winners aur 10 rupees: ek hi tareeka hai `1 2 3 4`. 4 winners aur 3 rupees: har ek ko 1 rupaya bhi nahi, to `-1`. 1 winner ko poore 5 rupees milte hain.

## Samasya samjho

Mrs. Kulkarni Nagpur ke ek school ki principal hain. Quiz ke `n` winners hain, aur unke paas theek `s` rupees ki prize money hai. Har winner ko rupees ka positive poora number milna chahiye, koi 2 winners same amount nahi paa sakte, aur saare `s` rupees baante jaane chahiye.

Chalo rules ek ek karke padhte hain.

- **"different positive integers".** Har amount kam se kam 1 hai, aur saare `n` amounts alag hain. To 3 winners aur 10 rupees ke liye `1 1 8` allowed nahi, chahe sum sahi ho.
- **"sum is exactly `s`".** Zyaada se zyaada `s` nahi. Har rupaya use hota hai.
- **"any valid list is accepted".** Kai jawab ho sakte hain, to ek **checker** tumhari list padhta hai. Wo 3 cheezein test karta hai: theek `n` numbers hain, wo sab alag positive integers hain, aur unka jod `s` hai. Numbers ka order maayne nahi rakhta.
- **"or `-1`".** Jab koi list nahi hoti, to line bilkul `-1` hai.
- **`1 ≤ n ≤ 10^5`, `1 ≤ s ≤ 10^18`, `n` ka sum zyaada se zyaada `10^5`.** `s` ko 64 bits chahiye. Saath hi `n(n + 1) / 2`, jo hume chahiye hoga, `n = 10^5` ke liye lagbhag `5·10^9` tak pahunchta hai: wo 2147483647 se upar hai, to use bhi 64 bits chahiye, chahe `n` khud chhota ho.

Output ke sawaal:

- Kitni lines? `t`, har test ki 1.
- Line par kya hai? Ya to spaces se alag `n` numbers, ya `-1`.
- Kya numbers sorted hone chahiye? Nahi. Hamare jawab sanyog se sorted hain.

Checker line kaise padhta hai? Pehla sample test lo, 3 winners aur 10 rupees. Wo `1 2 7`, `7 2 1`, `2 3 5` aur `5 4 1` accept karta hai. Wo `1 1 8` (2 barabar amounts), `0 3 7` (0 positive nahi), `1 2 6` (sum 9 hai) aur `1 2 3 4` (3 winners ke liye 4 numbers) reject karta hai. Aur agar koi list nahi, to wo sirf `-1` accept karta hai. Jab list hai, tab `-1` galat hai, chahe wo kisi doosre test ke liye "valid line" ho.

> **Note:** "Print any" problem me checker ki 3 conditions tumhari to-do list hain. Yahan: ginti, sab alag aur positive, exact sum. Is problem ka har galat solution unme se theek 1 todta hai.

## Hal tak pahuncho

### The first question to ask

Ye ek **YES/NO aur direct construction** problem hai. Aisi problem ka pehla sawaal hai: **"Sabse sasta possible jawab kya hai? Agar wo bhi fit nahi hota, to jawab NO hai. Agar fit hota hai, to kya main usi se seedha jawab bana sakta hoon?"**

`n` alag positive integers ka sabse chhota total kya ho sakta hai? Amounts ko sort karo: `a_1 < a_2 < ... < a_n`. Sabse chhota kam se kam 1 hai. Agla bada hai, to kam se kam 2. `k`-th kam se kam `k` hai. To total kam se kam hai

`1 + 2 + ... + n = n(n + 1) / 2`.

Ise `need` kaho. Aur `1 2 ... n` ispar pahunchta hai. To `need` bilkul sabse chhota possible total hai.

Ek chhoti table ise saaf karti hai:

- `n = 1`: `need = 1`. Koi bhi `s ≥ 1` chalta hai: 1 winner ko `s` milta hai.
- `n = 2`: `need = 3`. `s = 2` fail hota hai (`1 1` dohraata hai), `s = 3` `1 2` deta hai.
- `n = 3`: `need = 6`. `s = 5` fail hota hai, `s = 6` `1 2 3` deta hai, `s = 7` `1 2 4` deta hai.
- `n = 4`: `need = 10`.
- `n = 5`: `need = 15`.

Numbers tezi se badhte hain: `n = 10^5` ke liye `need = 5000050000`.

### Small cases by hand

**Example 1:** `n = 3`, `s = 10`.

**Kyun ye example?** Ye normal case hai: minimum se zyaada paisa. `need = 6`, aur 4 rupees extra hain. `1` aur `2` do, aur aakhri winner ko baaki milta hai: `10 − 3 = 7`. List `1 2 7` chalti hai, aur `1 3 6`, `1 4 5` aur `2 3 5` bhi.

**Example 2:** `n = 4`, `s = 10`.

**Kyun ye example?** Yahan `s = need` bilkul. Ek bhi faltu rupaya nahi, aur ek hi list hai `1 2 3 4`. Ye sabse tight YES hai. Jo program `s ≥ need` ki jagah `s > need` likhta hai wo yahan `-1` print karta hai, jo galat hai.

**Example 3:** `n = 4`, `s = 9`.

**Kyun ye example?** Ye sabse tight NO hai, `need = 10` se 1 rupaya kam. Bahut log sirf check karte hain "kya har winner ke liye kam se kam 1 rupaya hai?" Yahan `9 ≥ 4`, to wo check YES kehta hai. Par 4 alag positive amounts ka jod kam se kam 10 hai, to sahi jawab `-1` hai. Ye case samples me nahi hai.

**Example 4:** `n = 3`, `s = 10^18`.

**Kyun ye example?** Amounts ko 64 bits me aana chahiye: `1`, `2` aur `10^18 − 3`. Ye dikhata hai ki `s` `int` nahi ho sakta, aur JavaScript me plain number bhi nahi, kyunki `10^18` `2^53` se upar hai.

Edge cases, code se pehle likhe hue:

- `n = 1`: ek hi list hai, khud `s`.
- `s = need`: ek hi list hai `1 2 ... n`.
- `s = need − 1`: sabse paas wala NO.
- `n ≤ s < need`: har ek ko 1 rupaya dene ke liye kaafi, par alag amounts ke liye nahi.
- `n = 10^5` aur `10^18` ke paas `s`: sab kuch 64-bit, aur lambi output line.

### The guess

Examples se:

- Agar `s < n(n + 1) / 2`: `-1` print karo.
- Warna `1, 2, ..., n − 1` aur phir `s − (1 + 2 + ... + (n − 1))` print karo.

### The proof

**NO wala hissa.** Upar humne dikhaaya ki koi bhi `n` alag positive integers ka jod kam se kam `need` hai. To agar `s < need`, koi list nahi, aur `-1` sahi hai.

**YES wala hissa.** Maan lo `s ≥ need`. Hamari list `1, 2, ..., n − 1` aur `last = s − (n − 1)n / 2` hai. Hum checker ki 3 conditions check karte hain.

1. Isme `n` numbers hain: `n − 1` chhote aur `last`.
2. Wo alag positive integers hain. `1, ..., n − 1` alag aur positive hain. Aur `last = s − (n − 1)n / 2 ≥ need − (n − 1)n / 2 = n`. To `last ≥ n`, jo har chhote number se bada hai. To saare `n` numbers alag hain.
3. Sum `(n − 1)n / 2 + last = s` hai. Bilkul.

To jab bhi `s ≥ need`, list valid hai, aur jab `s < need`, koi list nahi. Rule dono taraf exact hai. `n = 1` ke liye ye list `s` deta hai, jo sahi hai: 1 winner ko sab kuch milta hai.

> **Note:** YES/NO construction ko 2 proofs chahiye. "Impossible jab ..." ko ek bound chahiye jo har jawab ko maanna pade. "Warna possible" ko ek thos jawab chahiye jise tum har rule par check karo. Hamari `1 ... n−1` plus baaki wali list wahi thos jawab hai.

### Brute force

Chhote `n` aur `s` ke liye hum search kar sakte hain. Amounts ko badhte order me chuno. Agla amount pichhle se kam se kam 1 zyaada hai; aakhri amount bilkul utna hona chahiye jitna bacha hai.

```
find(k, prev, rem):          # k amounts left, each > prev, sum rem
    if k == 1: return [rem] if rem > prev else none
    for v = prev + 1, prev + 2, ...  while v + (v+1) + ... + (v+k-1) <= rem:
        rest = find(k - 1, v, rem - v)
        if rest: return [v] + rest
    return none
```

Loop tabhi rukta hai jab `v` se aage ke sabse chhote possible amounts bhi zyaada ho jaayein, to search kabhi asli jawab nahi chhodti. Ye chhote numbers ke liye theek hai, aur sabse-chhota-pehle choices ke saath bade `s` ke liye bhi jaldi jawab dhoondh leti hai. Hum ise checker ke saath reference test karne ke liye use karte hain.

### Optimal

```
need = n * (n + 1) / 2          (64-bit)
if s < need: print -1
else: print 1, 2, ..., n-1, s - (need - n)
```

Dhyaan do `need − n = 1 + 2 + ... + (n − 1)`, to aakhri number `s − (need − n)` hai.

Time: numbers print karne ke liye har test O(n), to kul O(`n` ka sum).

Sample 1 par: `3 10`: `need = 6 ≤ 10`, `1 2` aur `10 − 3 = 7` print karo. `4 10`: `need = 10 ≤ 10`, `1 2 3` aur `10 − 6 = 4` print karo. `4 3`: `need = 10 > 3`, `-1` print karo. `1 5`: `need = 1 ≤ 5`, koi chhote numbers nahi, aakhri `5 − 0 = 5`.

### Why put the rest on the last winner?

Doosre bantwaare zyaada fair lagte hain, to chalo dekhte hain wo mushkil kyun hain.

- **"Sabko lagbhag `s / n` do."** `n = 3` aur `s = 9` ke liye ye `3 3 3` hai. Saare amounts barabar hain, jo chahiye uska ulta. Ise theek karne ka matlab rupees idhar udhar karna hai, galat hone wale kai chhote cases ke saath.
- **"`1 ... n` do, phir faltu rupees ek ek karke baanto."** Ye chalta hai, par isko loop chahiye aur ye proof ki baantte waqt koi 2 amounts barabar nahi hote.
- **"`1 ... n − 1` do, aur baaki sab aakhri winner ko."** Aakhri amount kam se kam `n` hai, to wo hamesha baaki sab se bada hai. Kuch barabar nahi ho sakta, aur loop karne ko kuch nahi.

Aakhri wala sabse seedha construction hai jo saaf sahi hai. "Print any" problems me wo jawab chuno jise prove karna sabse aasaan ho, wo nahi jo sabse sundar dikhe.

### A wrong turn that fits the samples

Bahut logon ka pehla idea hota hai: "har winner ko kam se kam 1 rupaya chahiye, to `s ≥ n` hone par possible hai". Phir wo `1, 2, ..., n − 1` aur baaki print karte hain. Ise samples par check karo: `3 10`, `4 10`, `4 3` aur `1 5`, aur sample 2 par, `2 1000000000000000000`, `6 21` aur `5 4`. Har ek me "`s ≥ n`" aur "`s ≥ need`" same YES ya NO dete hain. To ye program dono samples pass karta hai.

**Lekin ye galat jawab deta hai!** Example 3 par, `n = 4`, `s = 9`: `9 ≥ 4`, to ye `1 2 3` aur `9 − 6 = 3` print karta hai. List `1 2 3 3` 2 winners ko same amount deti hai. Checker use reject karta hai. Bhoola hua rule "alag" hai. Hamara `wrong-at-least-n.py` bilkul yahi program hai, aur ye har us hidden test par fail hota hai jahan `n ≤ s < n(n + 1) / 2`.

Yahi chapter ka sabak 1 line me hai: samples me sanyog se `n` aur `n(n + 1) / 2` ke beech ka koi case nahi tha. Pattern "har ek ko kam se kam 1" unse fit hota hai, aur sirf lower bound `need` ka proof hi wo gap dhoondhta hai.

### Another wrong turn: `>` instead of `≥`

Hamara `wrong-strict.cpp` `if (s <= need) print -1` likhta hai. Ye savdhaan lagta hai, par ye case `s = need` phenk deta hai, jahan ek hi jawab `1 2 ... n` hai. Sample 1 me `4 10` hai, to ye program samples par hi fail hota hai. Jab tum bound likho, to theek boundary test karo: `need − 1`, `need` aur `need + 1`.

### The size trap

`n` zyaada se zyaada `10^5` hai, to use `int` me rakhna natural hai. Par `n = 10^5` ke liye `n * (n + 1)` lagbhag `10^10` hai. Java aur C++ me `int` product 2 se bhaag dene se pehle hi ghoom jaata hai. Hamara `wrong-int-need.java` `int need = n * (n + 1) / 2` nikaalta hai. `n = 10^5` ke liye ise 5000050000 ki jagah 705082704 milta hai. Tab check `s < need` NO ki jagah YES kehta hai, aur aakhri amount galat hai, to sum galat hai.

- **C++:** `long long need = 1LL * n * (n + 1) / 2;`, ya `n` ko shuru se `long long` me padho, jaise hamara reference karta hai.
- **Java:** `long need = (long) n * (n + 1) / 2;`. Cast multiplication se pehle hona chahiye. `(long) (n * (n + 1))` bahut der hai: product pehle hi ghoom chuka hai.
- **JavaScript:** `need` zyaada se zyaada lagbhag `5·10^9` hai, number ke roop me exact, par `10^18` tak ka `s` nahi: `s` ko `BigInt` se padho, aur `s − BigInt(need − n)` print karo.
- **Python:** koi limit nahi.

> **Note:** Jo value `int` me aati hai wo phir bhi aisa product bana sakti hai jo nahi aata. Sirf input numbers nahi, apna sabse bada expression dekho.

## Code likho

Type karne se pehle checks:

- Kya `need` 64 bits me nikla hai, multiplication se pehle cast ke saath?
- Kya test `s < need` hai (taaki `s = need` YES ho)?
- `n = 1` ke liye kya code sirf `s` print karta hai?
- Kya output 1 buffer me banta hai? Ek test `10^5` tak numbers print kar sakta hai.

[[code-tabs]]

C++ code `n` aur `s` ko `long long` me padhta hai, `1 ... n−1` aur aakhri amount ko 1 string me jodta hai, aur use ek baar print karta hai. Java code `StringBuilder` ke saath yahi karta hai. Python code har line `" ".join` se banata hai.

## Jaancho aur seekho

Chalo code ko sample 1 par dekhte hain.

[[visual:prize-list-dry-run]]

Code pehle test ke liye `need` nikaalta hai, phir line banata hai. `3 10` ke liye minimum 6 hai, to line `1 2 7` hai: chhote amounts `1 2` 3 rupees lete hain, aur bache 7 aakhri winner ko jaate hain. `4 10` ke liye minimum 10 hai, bilkul `s`, to line `1 2 3 4` hai. `4 3` ke liye minimum 10, 3 se zyaada hai: `-1`. `1 5` ke liye minimum 1 hai, aur 1 winner ko 5 milte hain.

Kyunki koi bhi valid list accept hoti hai, test loop `cmp` nahi, checker use karta hai:

```
for i in $(seq 1 300); do
  echo "$i 20 8 mixed" | python3 gen.py > t.in
  python3 reference.py < t.in > r.out
  python3 brute.py < t.in > b.out
  python3 checker.py t.in r.out r.out > /dev/null || { echo "reference bad on $i"; break; }
  python3 checker.py t.in r.out b.out > /dev/null || { echo "brute bad on $i"; break; }
done
```

Chhote `n` aur `s` ke liye search aur formula har YES aur NO par sehmat hain, aur checker dono lists accept karta hai.

Humne ise kaise test kiya:

- Kai `n` ke liye `s = need − 1`, `need` aur `need + 1` wale tests `≥` ki jagah `>` ko pakadte hain.
- `n ≤ s < need` wale tests "har ek ko kam se kam 1" wale check ko pakadte hain.
- `n = 10^5` wale tests `int` `need` ko pakadte hain.
- `10^18` ke paas `s` wale tests 32-bit `s` aur JavaScript number ko pakadte hain.

Haath se checks:

- `1 1`: `need = 1`, line `1` hai.
- `2 2`: `need = 3 > 2`, to `-1`. 2 positive amounts me ek hi bantwaara `1 1` hai.
- `2 3`: `1 2`.
- `100000 5000049999`: `need` se 1 kam, to `-1`.
- `100000 5000050000`: bilkul `need`, line `1 2 ... 100000` hai.

**Time complexity:** har test O(n), input ke liye O(`n` ka sum).

**Space complexity:** output line ke liye O(n).

Dilchasp observations:

- **Sabse sasta jawab YES ya NO tay karta hai.** "Alag positive integers" ke liye sabse sasti list `1 2 ... n` hai.
- **Faltu paisa 1 insaan ko jaata hai.** Sab aakhri winner par daalne se baaki amounts jaise ke taise rehte hain aur aakhri sabse bada ban jaata hai, to kuch takra nahi sakta.
- **"Print any" ne ise aasaan banaaya.** Hume fair ya santulit bantwaara nahi chahiye tha, bas valid.

Aam galtiyan:

- `s ≥ n(n + 1) / 2` ki jagah `s ≥ n` check karna.
- Jahan `≥` chahiye wahan `>` likhna.
- `n * (n + 1)` ko `int` me nikaalna.
- `s` ko `int` me, ya JavaScript number me padhna.

Is chapter ki related problems: `alternating-string-make` (YES/NO bound wala ek aur construction) aur `pattern-proof-tiles` (ek guess jise bharosa karne se pehle prove karna padta hai).

Interview follow-ups:

- **Agar amounts zyaada se zyaada `m` bhi hone chahiye to?** Tab sabse bada possible total `m + (m − 1) + ... + (m − n + 1)` hai, aur 2 bounds ke beech har `s` chalta hai: `1 ... n` se shuru karo aur amounts ko 1 rupaya karke badhaao, sabse bade se neeche ki taraf.
- **Agar saare amounts even hone chahiye to?** Sab kuch 2 se bhaag do: possible jab `s` even ho aur `s / 2 ≥ n(n + 1) / 2`.
- **Agar hume sirf YES ya NO chahiye, list nahi, to?** Tab print karne ko bas comparison `s ≥ n(n + 1) / 2` hai, jo har test O(1) hai, aur `n` `10^9` tak bhi ho sakta hai (tab `need` lagbhag `5·10^17` hai, ab bhi 64 bits ke andar).
- **Agar hum sabse bada amount jitna ho sake utna chhota chahte hain to?** `1 ... n` se shuru karo aur faltu rupees 1 karke baanto, sabse bade amount se neeche ki taraf, round ke baad round. `n = 4`, `s = 20` ke liye: `need = 10`, to 10 rupees faltu hain. 2 poore rounds `3 4 5 6` dete hain (sum 18), aur aakhri 2 rupees 2 sabse badon ko jaate hain: `3 4 6 7`. Sabse bada 7 hai, aur wo 6 nahi ho sakta: zyaada se zyaada 6 wale 4 alag positive amounts ka jod zyaada se zyaada `3 + 4 + 5 + 6 = 18` hai, 20 se kam.

**Revision card:** possible bilkul tab jab `s ≥ n(n + 1) / 2` (`n` alag positive integers ka sabse chhota total). Jawab: `1, 2, ..., n − 1` aur `s − n(n − 1) / 2`, jo kam se kam `n` hai. 64-bit `need` aur `s`; `≥`, `>` nahi; `s ≥ n` kaafi nahi.

**Construction ke liye pehle sabse sasta jawab dhoondho: wahi NO ki wajah bhi hai aur YES ka shuruaati point bhi.**
