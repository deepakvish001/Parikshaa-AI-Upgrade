## Samasya

**Har recurrence `T(n) = a · T(n / b) + n^d` ke liye batao ki recursion tree me sabse zyada kaam kaun karta hai: root (`a < b^d`), har level barabar (`a = b^d`), ya leaves (`a > b^d`). Comparison exact hona chahiye, tab bhi jab `b^d` me hazaar digits hon.**

```text
Input              Output
3                  EVEN
2 2 1              LEAVES
8 2 2              ROOT
3 4 1
```

Merge sort, `2 = 2^1`: har level barabar kaam karta hai. `8 > 2^2`: leaves jeetti hain. `3 < 4^1`: root jeetta hai.

## Samasya samjho

Seedha code par mat kudo. Is samasya ke do hisse hain. Pehla hissa theory ka hai, master theorem: ek comparison sab kuch kyun tay karta hai. Doosra hissa dhyaan se kiya gaya hisaab hai: wo comparison bina overflow aur bina rounding ke kaise karein. Zyadatar galat jawab doosre hisse se aate hain. Recursion tree dekh lo to theory chhoti hai; hisaab ko ek chhota idea chahiye jo zindagi bhar kaam aata hai.

> **Note:** Interview me jab kisi divide-and-conquer function ki complexity poochhi jaaye, to teen baatein kaho: recurrence, `a`, `b` aur `d` ki values, aur kaun jeetta hai. "T(n) = 2T(n/2) + n; a = 2, b = 2, d = 1; har level n karta hai; to O(n log n)." Ye samasya theek wahi teesra step hai.

Statement ko uske **key parts** me todte hain:

- `a` wo ginti hai jitni **recursive calls** ek call karti hai.
- `b` batata hai ki har call ka input kitne guna **chhota** hai.
- `n^d` wo kaam hai jo ek call apni recursive calls ke **bahar** karti hai.
- Hum `a` ko `b^d` se compare karte hain aur teen me se ek shabd print karte hain.
- `a` aur `b` `10^18` tak jaate hain, aur `d` 60 tak.

Koi bhi logic se pehle, us function ka shape likhte hain jise hum bharenge:

```cpp
int compareWithPower(long long a, long long b, int d) {
    // return -1 if a < b^d, 0 if a == b^d, 1 if a > b^d
}
```

Ye `a - b^d` ka sign lautata hai. Main program `-1, 0, 1` ko `ROOT`, `EVEN`, `LEAVES` me badalta hai.

### Input ke baare me sawaal

- Kya `d` 0 ho sakta hai? **Haan.** Tab `n^d = 1`: har call me constant kaam. `b^0 = 1`, to sirf `a = 1` `EVEN` hai.
- Kya `a` 1 ho sakta hai? **Haan.** Har level par ek call, binary search jaisa: `T(n) = T(n/2) + 1` `d = 0` ke saath `EVEN` hai.
- `b^d` kitna bada ho sakta hai? `b = 10^18` aur `d = 60` par ye `10^1080` hai. **Koi integer type ise nahi rakhta.**

### Output ke baare me sawaal

- Kya bound khud print karna hai, jaise `n log n`? **Nahi**, sirf shabd. Bound shabd se nikalta hai: `ROOT` matlab `O(n^d)`, `EVEN` matlab `O(n^d log n)`, `LEAVES` matlab `O(n^(log_b a))`.
- Kya "lagbhag barabar" kaafi hai? **Nahi.** `999999999999999999` banaam `10^18` `ROOT` hona chahiye, `EVEN` nahi.

### Tareeke ke baare me sawaal

- Kya hum `log` use kar sakte hain? **Nahi.** Logarithms round hote hain, aur teeno cases exact barabari se alag hote hain.
- Kya hum `pow` ya `double` use kar sakte hain? **Nahi.** `double` lagbhag 16 significant digits rakhta hai, aur hamare numbers me 18 hain.
- Kya hum big integers use kar sakte hain? Python me haan, brute force ki tarah. C aur C++ me ye hain hi nahi. Hume aisa tareeka chahiye jo har jagah chale.

Kaam ko apne shabdon me dobara kehte hain: **`a - b^d` ka sign exact nikaalo, sirf aise numbers use karke jo 64 bits me aate hain.**

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle theory, kyunki wahi batati hai ki ek comparison sach me kaafi hai. `T(n) = a · T(n / b) + n^d` ka recursion tree banao:

```text
level 0:  1 call   of size n          work  n^d
level 1:  a calls  of size n / b      work  a · (n / b)^d   = n^d · (a / b^d)
level 2:  a^2 calls of size n / b^2   work  a^2 · (n / b^2)^d = n^d · (a / b^d)^2
...
level i:  a^i calls of size n / b^i   work  n^d · (a / b^d)^i
```

Har level apne upar wale level ka `r = a / b^d` guna hai. Total ek **geometric series** `n^d · (1 + r + r^2 + ...)` hai, lagbhag `log_b n` terms ke saath. Geometric series ki sirf teen kahaniyaan hain:

- `r < 1`: terms ghatte hain, pehla term haavi hai. Root jeetta hai: `O(n^d)`.
- `r = 1`: saare terms barabar hain, `log_b n + 1` terms. `O(n^d log n)`.
- `r > 1`: terms badhte hain, aakhri term haavi hai. Aakhri level par `a^(log_b n) = n^(log_b a)` leaves hain: `O(n^(log_b a))`.

Teeno kahaniyaan asli numbers ke saath dekho. `n = 8` lo aur teen recurrences ke har level ko jodo jo sirf `a` me alag hain:

```text
                         level 0   level 1   level 2   level 3 (size 1)   total
T(n) = 2T(n/2) + n^2     64        2·16=32   4·4=16    8·1=8              120
T(n) = 4T(n/2) + n^2     64        4·16=64   16·4=64   64·1=64            256
T(n) = 8T(n/2) + n^2     64        8·16=128  64·4=256  512·1=512          960
```

`a = 2 < 4` par har level apne upar wale ka aadha hai, aur root ka 64 total ke aadhe se zyada hai. `a = 4 = 2^2` par har level 64 hai. `a = 8 > 4` par har level double hota hai, aur akela aakhri level total ke aadhe se zyada hai. Wahi root, wahi `n`, teen alag kahaniyaan, sirf `a` banaam `b^d = 4` se tay.

To poora jawab `r - 1` ka sign hai, jo `a - b^d` ka sign hai. Ab kuch examples dekhte hain.

```text
a = 2, b = 2, d = 1:   b^d = 2,  a = 2   ->  EVEN    (merge sort, n log n)
```

**Kyun ye example?** Ye sabse mashhoor recurrence hai, aur ye seema wala case hai: har level theek `n` kaam karta hai.

```text
a = 8, b = 2, d = 2:   b^d = 4,  8 > 4   ->  LEAVES  (n^3)
```

**Kyun ye example?** Root ka `n^2` kaam bada dikhta hai, par har level ki aath calls usse tez badhti hain. Tree ki leaves `n^(log_2 8) = n^3` kaam karti hain.

```text
a = 999999999999999999, b = 10, d = 18:   b^d = 10^18 > a   ->  ROOT
```

**Kyun ye example?** Ye jaal hai. Dono numbers me 1 ka farak hai, aur wahi 1 case tay karta hai. Jo bhi tareeka round karta hai, wo ise `EVEN` kahega.

### Brute force

Python me brute force ek line ka hai, kyunki Python integers ki koi size limit nahi:

```python
p = b ** d
answer = "ROOT" if a < p else ("EVEN" if a == p else "LEAVES")
```

Ye exact aur sahi hai. `b = 10^18` aur `d = 60` par `p` me 1081 digits hain; Python use pal bhar me bana leta hai, aur `10^4` lines phir bhi tez hain. To Python ke liye ye achha checker hai. Par C, C++ aur saadhe JavaScript numbers me aise integers nahi hain, aur Java ko `BigInteger` chahiye. Hume aisa idea chahiye jise kuch khaas na chahiye.

Lubhaane wale shortcuts brute force se bhi bure hain, kyunki wo **galat** hain:

- Floating point me `log(a) / log(b) == d`: `log(125) / log(5)` `3.0000000000000004` hai, to `125 5 3` `EVEN` nahi aata.
- `double` ki tarah `pow(b, d)`: `(double)999999999999999999` round hokar theek `10^18` ban jaata hai, to `999999999999999999 10 18` `EVEN` dikhta hai.
- Bina check ke `long long` me `p *= b`: `10^18 · 10^18` ghoomkar kisi anjaan number par pahunchta hai.

### Optimal

Hume `b^d` khud nahi chahiye. Hume sirf ye jaanna hai ki wo `a` se chhota, barabar ya bada hai. Aur jaise hi aadha bana guna `a` paar karta hai, jawab pata chal jaata hai: guna sirf badhta hai (kyunki `b ≥ 2`), to `b^d` `a` se bada hoga.

To step by step guna karo, aur jaldi ruko:

```python
def compare_with_power(a, b, d):
    p = 1
    for _ in range(d):
        if p > a // b:     # then p * b > a
            return -1      # b^d > a: ROOT
        p *= b
    return 0 if p == a else (1 if a > p else -1)
```

`p * b > a` ki jagah `p > a // b` kyun? Kyunki `p * b` hi wo number hai jo overflow kar sakta hai. Positive integers ke liye dono tests ek hi baat kehte hain: `p · b > a` theek tab sach hai jab `p > a / b`, aur integer division ke saath `p > ⌊a / b⌋` wahi hai jo `p > a / b`, kyunki `p` poora number hai. Aur jab tak hum aage badhte hain, `p ≤ a // b`, to agla `p * b ≤ a ≤ 10^18`: ye hamesha 64 bits me aata hai.

Hum jaldi rukkar `ROOT` kyun keh sakte hain? Kyunki aadhe bane gune sirf badhte hain. `i` steps ke baad `p = b^i`. Agar kisi `i < d` ke liye `b^i · b > a`, to `b^d = b^(i+1) · b^(d-i-1) ≥ b^(i+1) > a`, kyunki har extra factor kam se kam 2 hai. To ek baar guna `a` paar kar le, wo kabhi wapas neeche nahi aata, aur jawab tay hai.

Aur kya `p > a // b` bilkul wahi test hai jo `p · b > a`? Chhote numbers par jaancho, `a = 10`, `b = 3` ke saath, to `a // b = 3`:

```text
p    p · 3    p · 3 > 10 ?    p > 10 // 3 = 3 ?
1    3        no              no
2    6        no              no
3    9        no              no
4    12       yes             yes
```

Dono columns har row par milte hain. Aam taur par, `p · b > a` ka matlab `p > a / b` hai, aur kyunki `p` poora number hai, `p > a / b` wahi hai jo `p > ⌊a / b⌋`. Neeche round karna jawab kabhi nahi badalta.

Pehle sample par ise haath se chalate hain, pehli line se:

```text
a = 2, b = 2, d = 1:  p = 1;  1 > 2 // 2 = 1? no;  p = 2.  end: p == a  -> 0  -> EVEN
a = 8, b = 2, d = 2:  p = 1;  1 > 4? no; p = 2;  2 > 4? no; p = 4.  end: 8 > 4  -> 1  -> LEAVES
a = 3, b = 4, d = 1:  p = 1;  1 > 3 // 4 = 0? yes  -> -1  -> ROOT
```

Teeno `EVEN LEAVES ROOT` se milte hain. Aakhri line dekho: hum guna karte hi nahi. `3 // 4 = 0`, aur `p = 1 > 0` pehle se bata deta hai ki `4^1 > 3`.

Ab doosra sample, jahan shortcuts fail hote hain:

```text
a = 10^18,        b = 10, d = 18:  p goes 10, 100, ..., 10^18 (18 steps, each check passes)  -> p == a  -> EVEN
a = 10^18 - 1,    b = 10, d = 18:  at p = 10^17: is 10^17 > (10^18 - 1) // 10 = 99999999999999999? yes  -> ROOT
a = 125,          b = 5,  d = 3:   p = 5, 25, 125  -> p == a  -> EVEN
a = 1,            b = 10^18, d = 0: no steps, p = 1 == a  -> EVEN
a = 2,            b = 10^18, d = 60: 1 > 2 // 10^18 = 0? yes  -> ROOT
```

Humne jis bhi value ko chhua wo zyada se zyada `10^18` hai. Koi logarithm nahi, koi `double` nahi, koi big integer nahi. Loop ne asli kaam sirf un lines par kiya jahan `b^d` `a` ke paas hai; baaki par wo ek-do checks ke baad ruk gaya.

Ek galat mod dekhne laayak hai: "`d` zyada se zyada 60 hai aur `b` kam se kam 2, to `b^d` 64 bits me aata hai". Ye sirf `b = 2` ke liye sach hai: `2^60` lagbhag `1.15 · 10^18` hai. `b = 3` ke liye `3^60` lagbhag `4 · 10^28` hai, aur `b = 10^18` ke liye to `b^2` bhi nahi aata. **Seekh: code jo sabse bada value banata hai use jaancho, sirf jo sabse bada value padhta hai use nahi. Yahan inputs aa jaate hain, unki power nahi.**

> **Note:** Jaldi rukna sirf speed ki chaal nahi, yahi hisaab ko surakshit banata hai. Ye "guna se pehle compare karo" pattern tab wapas aata hai jab bhi guna overflow kar sakta ho: `x * y` se pehle `x > LIMIT / y` check karna C, C++ aur Java me ye poochhne ka standard tareeka hai ki "kya `x · y` `LIMIT` paar karega?".

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya check `p > a / b` guna se **pehle** hota hai? Haan.
- Kya `d = 0` chalta hai? Loop zero baar chalta hai, `p = 1`, aur hum `1` ko `a` se compare karte hain. Haan.
- Kya `a`, `b` aur `p` 64-bit (`long long`, `long`) hain? Haan. JavaScript me ye `2^53` paar karte hain, isliye hum `BigInt` lete hain.
- Kya kahin `double`, `log` ya `pow` hai? Nahi.
- Kya hum theek `ROOT`, `EVEN`, `LEAVES`, capitals me, print karte hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam us theory me tha jo sab kuch ek comparison tak le aati hai, aur us comparison ko bina overflow ke karne me. Agar tum ye do ideas bolkar samjha sakte ho, to ye code kisi bhi language me ek minute me dobara likh sakte ho.

## Jaancho aur seekho

Pehle sample par code ko chalte dekho: pehli line ek baar guna karti hai aur barabari paati hai, doosri do baar guna karti hai aur `a` se neeche rehti hai, teesri guna karne se pehle hi ruk jaati hai.

[[visual:master-case-dry-run]]

### Time complexity kya hai?

Har line par zyada se zyada `d ≤ 60` gune aur checks, to har line `O(d)`. Poore program ki Time complexity `O(t · d)` hai, zyada se zyada `6 · 10^5` chhote steps. Asal me loop aur jaldi rukta hai: `p` har step par kam se kam double hota hai aur kabhi `10^18` paar nahi karta, to `d` bada hota tab bhi ye lagbhag 60 baar se zyada nahi chalta.

### Space complexity kya hai?

`O(1)`: teen numbers aur ek counter.

### Tumhare code ke liye teen shabdon ka matlab

- `ROOT`: upar ka kaam haavi hai. Example: `T(n) = 2T(n/2) + n^2` `O(n^2)` hai. Recursion ko chalaak banana madad nahi karta; upar ka kaam sasta karo.
- `EVEN`: har level ki cost barabar hai, to wo cost tum `log n` baar dete ho. Merge sort, `O(n log n)`. Binary search, `T(n) = T(n/2) + 1`, `d = 0` ke saath `EVEN` hai: `O(log n)`.
- `LEAVES`: calls ki ginti phat padti hai. Karatsuba, `T(n) = 3T(n/2) + n`, `O(n^1.585)` hai; seedha `T(n) = 4T(n/2) + n` `O(n^2)` hai. Yahan `a` ghataana (kam calls) madad karta hai.

### Ginti se ek jaanch

Teeno kahaniyaan ek chhote experiment se dikhti hain. Aisa function likho jo loop ke `n^d` steps kare aur phir khud ko `n / b` par `a` baar bulaaye, aur badhte `k` ke saath `n = b^k` ke steps gino. `2 2 1` ke liye ginti ko `n` se bhaag do to `k` badhne par wo har baar lagbhag 1 badhti hai: yahi `EVEN` ka `log n` hai. `8 2 2` ke liye ginti ko `n^3` se bhaag do to wo ek constant ke paas tik jaati hai: yahi `n^(log_2 8) = n^3` wala `LEAVES` hai. `2 2 2` ke liye ginti ko `n^2` se bhaag do to wo 2 ke paas tikti hai: yahi `ROOT` hai. Lesson ne `3T(n/2) + n` ke liye yahi jaanch use ki thi, jahan ginti leaves ki ginti ki lagbhag 3 guna rahi.

### Master theorem kahan fit nahi hota

Teen shabd bahut kuch dhakte hain, par sab kuch nahi. Theorem ko **ek hi** size `n / b` ki `a` calls, `n^d` jaisa kaam, aur ek **factor** se ghatne wala size chahiye. `T(n) = T(n - 1) + 1` (recursion ki tarah likha loop) 1 se ghatta hai, factor se nahi; uska tree `n` calls ki ek chain hai. `T(n) = 2T(n - 1) + 1` (towers of Hanoi) chain ke har level par double hota hai aur `O(2^n)` hai. `T(n) = T(n/2) + T(n/4) + n` me do alag sizes hain. In sab ke liye recursion tree par wapas jaao aur levels khud jodo; theorem sirf sabse aam shape ka shortcut hai.

### Dilchasp observations

- `n` ka size jawab me kabhi nahi aata. Sirf recursion ka **shape** maayne rakhta hai.
- `a = 1` aur `d = 0` hi `d = 0` wala akela `EVEN` case hai; har doosra `a` `LEAVES` deta hai, kyunki har call ka constant kaam guna bahut si calls leaves ki ginti se haavi hota hai.
- Random numbers me `EVEN` cases kam hote hain: `a` ko `b` ki exact power hona chahiye. Isiliye hamare tests me ye jaan-boojhkar bahut hain.

### Aam galtiyan

- `double` me `log(a) / log(b)` ko `d` se compare karna: `125 5 3` aur `1000 10 3` jaisi exact powers par galat.
- `double` me `pow(b, d)`: `10^18 - 1` ko `10^18` se alag nahi kar sakta.
- Bina check ke `p *= b` guna karna: overflow, aur ghooma hua value kuch bhi ho sakta hai, 0 bhi.
- `p > a / b` ki jagah `p * b > a` check karna: check khud overflow karta hai.
- `d = 0` bhoolna: kuch code `p = b` se shuru hota hai aur `d = 0` ke liye `b^1` paata hai.

### Apna code kaise test karo

Random lines par Python brute force (`b ** d`) se milao, aur jaan-boojhkar teen parivaar jodo: exact powers `a = b^d`, unke padosi `b^d - 1` aur `b^d + 1`, aur bade `b` ya bade `d` wale bahut bade `b^d`. 16 ya zyada digits wali exact powers har floating-point tareeke ko pakadti hain; bahut bade wale har overflow ko.

### Hamare tests kaunse edge cases jaanchte hain

`a = 1` aur `a > 1` ke saath `d = 0`, aisi exact powers jinke logarithms exact nahi (`125 5 3`, `243 3 5`, `1000 10 3`, `10^15 10 15`), exact power se ek neeche aur ek upar, `10^18 - 1` banaam `10^18`, `d = 60` ke saath `b = 10^18`, range ke top par exact powers `2^59` aur `10^18`, aur har parivaar ki `10^4` lines.

### Interview follow-ups

- "Bound bhi print karo." `LEAVES` ke liye `n^(log_b a)` print karo; jab `a` `b` ki exact power ho to exponent integer hai, warna "lagbhag" kaho aur decimal do.
- "Agar `f(n)` `n^d log n` ho to?" Extended master theorem: `EVEN` case me ye `n^d log^2 n` ban jaata hai. `a` ko `b^d` se compare karna phir bhi pehla step hai.
- "`T(n) = T(n - 1) + n` ka kya?" Size factor se nahi ghatta, to master theorem lagu nahi hota. Chain banao: levels `n, n - 1, ..., 1` hain, to `O(n^2)`.
- "Do alag calls, jaise `T(n) = T(n/2) + T(n/3) + n`?" Bachchon ke sizes milkar `5n/6 < n` hain, to har level apne upar wale se kam kaam karta hai, aur root jeetta hai: `O(n)`. Is chapter ki samasya `exam-bundle-three-way` teen alag calls wala recurrence exact nikaalti hai, aur uska tree banaati hai.
- "Kya `a ≤ 10^18` asli hai?" Asli code ke liye nahi, par ye exact tareeka maangta hai. Wahi `p > LIMIT / b` check asli code me likha jaata hai jab badhti capacity ya counter ko overflow se pehle rokna ho.

**Reflection: recursion tree recurrence ko geometric series me badal deta hai, aur geometric series sirf ye dekhti hai ki uska ratio 1 se neeche, barabar ya upar hai. Theory samasya ko ek comparison tak le aati hai; dhyaan se kiya hisaab, guna overflow hone se pehle rukkar, us comparison ko exact banata hai.**
