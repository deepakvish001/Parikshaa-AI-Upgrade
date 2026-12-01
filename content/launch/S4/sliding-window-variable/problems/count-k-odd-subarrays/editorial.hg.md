## Samasya

**Postman ki deliveries ke house numbers `a[1..n]` order me diye hain (numbers negative ho sakte hain) aur ek number `k`. Un stretches (lagaataar 1 ya zyada deliveries) ki ginti karo jinme exactly `k` house numbers odd hain.**

```
Input:
6 2
3 -5 4 -2 7 10

Output:
5
```

Odd ghar 3, -5 aur 7 hain. Unme se exactly 2 wale 5 stretches hain `3 -5`, `3 -5 4`, `3 -5 4 -2`, `-5 4 -2 7` aur `-5 4 -2 7 10`. Ghar -5 chowk ke west me hai, isliye uska number negative hai, par wo phir bhi odd hai.

## Samasya samjho

Turant code par mat koodo. Ye problem seedhi ginti jaisi dikhti hai, par isme 3 jaal chhupe hain: negative odd number, `k = 0` wala case, aur ek ginti jo `int` me fit nahi hoti. Statement ko shaanti se dekhne par teenon mil jaate hain, saare 3.

Statement ko uske hisson me todo:

- **Log** delivery ke order me `n` house numbers ki list hai. Order maayne rakhta hai: stretch deliveries ka **lagaataar** run hai.
- **Stretch** apni pehli aur aakhri delivery se tay hota hai, `l ≤ r`. Kul `n · (n + 1) / 2` stretches hain.
- **Stretch ke andar hum kya ginte hain:** **odd** house numbers par gayi deliveries ki ginti. Number ki value maayne nahi rakhti, sirf ye ki wo odd hai ya nahi. To `7`, `-3` aur `999999` sab 1 ginte hain, jabki `4`, `-2` aur `0` 0 ginte hain.
- **Ek hi odd ghar par 2 baar jaana 2 baar ginta hai.** Hum deliveries ginte hain, alag ghar nahi. Alag visitors ginne se yahi farak hai.
- **Exactly `k`**: kam odd deliveries wala stretch nahi ginta, aur zyada wala bhi nahi.

> **Note:** Interview me poochho "kya numbers negative ho sakte hain, aur kya 0 allowed hai?" aur "kya `k` 0 ho sakta hai?". Yahan jawab haan, haan aur haan hain. Har jawab ek case jodta hai jo tumhare code ko sambhalna hai.

Program ka dhaancha:

```
read n, k and a[1..n] -> count the stretches with exactly k odd numbers -> print 1 number
```

### Input ke sawaal

- Kitni deliveries? **1 se 2 · 10^5 tak.**
- House numbers kis range me hain? **-10^6 se 10^6 tak,** aur 0 (post office) allowed hai.
- Kya house number negative aur odd ho sakta hai? **Haan,** jaise -5. Yahi is problem ka jaal hai.
- Kya 0 odd hai? **Nahi.** 0 even hai, to post office samtal side par hai.
- Kya `k` 0 ho sakta hai? **Haan.** Tab hum wo stretches ginte hain jinme koi odd ghar hi nahi.
- Kya `k` log ke odd gharon ki ginti se zyada ho sakta hai? **Haan.** Tab jawab 0 hai.

### Output ke sawaal

- Kya print karna hai? **1 number, stretches ki ginti.**
- Kya ye 0 ho sakti hai? **Haan.**
- Ye kitni badi ho sakti hai? Zyada se zyada `n · (n + 1) / 2`. Jab har house number even ho aur `k = 0`, har stretch ginta hai: `n = 2 · 10^5` ke liye ye `200000 · 200001 / 2 = 20000100000` hai, lagbhag `2 · 10^10`. Ye `int` ki limit `2,147,483,647` se kaafi upar hai, isliye **ginti ko 64 bits chahiye:** C++ me `long long`, Java me `long`.

### Odd numbers aur remainder ka sign

"Odd" kaise test karein? Pehla idea `x % 2 == 1` hai. Chalo ise -5 par check karte hain. C, C++, Java aur JavaScript me remainder `%` **left number ka sign** leta hai: `-5 % 2` `-1` hai, `1` nahi. To `-5 % 2 == 1` false hai, aur -5 even maan liya jaata. Python alag hai: wahan `-5 % 2` `1` hai, kyunki Python ka `%` right number ka sign leta hai.

Har language me safe test hai **`x % 2 != 0`**: odd number ka remainder `1` ya `-1` hota hai, kabhi `0` nahi. Ek aur safe test `x & 1` hai, jo aakhri bit dekhta hai; two's complement me rakhe negative numbers ke liye bhi odd number ki aakhri bit 1 hoti hai.

Ab task aur uske jaal pata hain. Chalo method dhoondhte hain.

## Hal tak pahuncho

Pehle nazariye me ek chhota badlaav. Har house number ko **odd ho to 1 aur even ho to 0** se badlo. Sample 1 ban jaata hai:

```
a:    3  -5   4  -2   7  10
odd:  1   1   0   0   1   0
```

Ab stretch tab fit hai jab uske 1s aur 0s ka jod exactly `k` ho. House numbers khud chale gaye; sirf odd aur even ka pattern bacha hai. Neeche ke saare examples ye 0/1 row use karte hain.

**Example 1:** Sample 1, `a = 3 -5 4 -2 7 10`, `k = 2` → `5`.

**Kyun ye example?** Isme ek negative odd number hai, odd numbers ke beech even numbers hain, aur kai jagah shuru aur khatam hone wale stretches hain. Iska jawab itna chhota hai ki haath se list ho sake.

**Example 2:** `a = 2 -4 1 6 8`, `k = 0` → `6`.

**Kyun ye example?** `k = 0` bina odd ghar wale stretches maangta hai. Wo even runs `2 -4` aur `6 8` ke andar ke stretches hain, har ek me 3. Yahin `k - 1 = -1` wala `atMost(k - 1)` saamne aata hai, jaise hum dekhenge.

**Example 3:** `a = -1 -3 -7 -9`, `k = 1` → `4`.

**Kyun ye example?** Har number negative aur odd hai. Exactly 1 odd ghar wala stretch ek akeli delivery hai, to jawab 4 hai. `x % 2 == 1` wala program (C++, Java, C ya JavaScript me) 0 odd ghar dekhta hai aur 0 print karta hai.

**Example 4:** `a = 0 -3 0 0 5 0 0`, `k = 2` → `6`.

**Kyun ye example?** Isme sirf 2 odd ghar hain, deliveries 2 aur 5 par, aur unke aas paas even ghar. Fit stretch ko dono pakadne honge: wo delivery 1 ya 2 par shuru hota hai (2 choices) aur delivery 5, 6 ya 7 par khatam (3 choices), to `2 · 3 = 6`. Ye dikhata hai ki odd gharon ke paas ke even ghar hi ginti ko multiply karte hain.

Chalo delivery 1 se shuru karte hain aur Example 1 haath se ginte hain. Stretch ki **aakhri** delivery fix karo aur har pehli delivery dekho. 0/1 row `1 1 0 0 1 0` use karte hue:

- Delivery 1 par khatam: akela jod, pehli delivery 1 ke liye, `1` hai. Kisi me 2 nahi.
- Delivery 2 par khatam: pehli deliveries 1, 2 ke liye jod `2, 1`. **1 stretch** (1 se).
- Delivery 3 par khatam: jod `2, 1, 0`. **1 stretch** (1 se).
- Delivery 4 par khatam: jod `2, 1, 0, 0`. **1 stretch** (1 se).
- Delivery 5 par khatam: jod `3, 2, 1, 1, 1`. **1 stretch** (2 se).
- Delivery 6 par khatam: jod `3, 2, 1, 1, 1, 0`. **1 stretch** (2 se).

Total: `0 + 1 + 1 + 1 + 1 + 1 = 5`. Mil gaya.

Observations:

- **Fix aakhri delivery ke liye, pehli delivery right jaane par jod sirf ghatta hai (ya waisa rehta hai).** Har baar hum ek 1 ya ek 0 hataate hain. To exactly `k` jod wali pehli deliveries 1 lagaataar range banati hain, aur at most `k` wali ek range jo aakhri delivery tak pahunchti hai.
- **0/1 row ki saari values 0 ya 1 hain, kabhi negative nahi.** Isi se window kaam karti hai. Lesson ne chetaya tha ki negative numbers ke saath sum window fail hoti hai; yahan house numbers negative hain, par jo row hum jodte hain wo nahi.
- **Jab aakhri delivery right jaati hai, "at most `k`" range ka shuru kabhi peeche nahi jaata.** Delivery jodne se jod sirf badh sakta hai.
- **Odd gharon ke aas paas ke even ghar ginti ko multiply karte hain,** jaise Example 4 dikhata hai.

**Pehle ek galat raasta.** Chalo window ko seedhe "exactly `k`" par use karte hain: `right` badhao, jab tak window me `k` se zyada odd ghar hain `left` shrink karo, aur jab exactly `k` hon, 1 jodo. Example 1 par ye deliveries 2 se 6 me se har ek par 1 jodta hai: total 5. Chal gaya! Chalo Example 4 aazmaate hain: window me pehli baar 2 odd ghar delivery 5 par aate hain, aur ye deliveries 5, 6, 7 par 1 jodta hai: total 3. **Lekin ye galat jawab hai!** Jawab 6 hai. Window `0 -3 0 0 5` me exactly 2 odd ghar hain, aur `-3 0 0 5` me bhi, jo 1 baad shuru hota hai. Har aakhri delivery par 1 jodna unme se sirf sabse lamba ginta hai. Iski jagah `right - left + 1` jodna bahut zyada ginta hai: wo `0 0 5`, `0 5` aur `5` bhi jodega, jinme 1 odd ghar hai. **Seekh: window "at most `k`" ko 1 number me bata sakti hai, `right - left + 1`, par "exactly `k`" pehli deliveries ki aisi range hai jo `right` tak nahi pahunchti. Example 1 ne bug chhupa liya kyunki uske pehle odd ghar ke aage koi even ghar nahi hai.**

### Brute force

Seedha tareeka: har pehli delivery se right chalo, odd ghar gino.

```
ans = 0
for l = 1 .. n:
    odd = 0
    for r = l .. n:
        if a[r] % 2 != 0: odd += 1
        if odd > k: stop this l
        if odd == k: ans += 1
print ans
```

Ye sahi hai: har stretch ek baar dekha jaata hai, aur `odd` uske odd gharon ki ginti hai. Jaldi rukna safe hai kyunki lambe stretch me kabhi kam odd ghar nahi hote.

Ye kitna dheema hai? Jab `k` `l` ke baad ke odd gharon ki ginti jitna ya zyada ho, jaldi rukna kuch nahi bachaata: jaise saare even gharon ke saath `k = 0`, ya `k` poore log ke odd gharon ke barabar. Tab har walk ant tak jaati hai, jo `n = 2 · 10^5` ke liye `n · (n + 1) / 2 ≈ 2 · 10^10` steps hain. Hamara C++ version aise tests par 10 second se zyada chalta hai, jabki limit 1 second hai.

Barbaadi kahan hai? Har naya `l` abhi bani ginti phenk deta hai, jabki agli walk usse 1 delivery chhod kar sab share karti hai.

### Optimal

"At most `k`" window me fit hota hai. "Exactly `k`" 2 "at most" ginti ka farak hai:

```
exactly(k) = atMost(k) - atMost(k - 1)
```

Exactly `k` odd gharon wala stretch `atMost(k)` me gina jaata hai par `atMost(k - 1)` me nahi. Kam wala dono me gina jaata hai aur cancel ho jaata hai. Zyada wala kisi me nahi.

**Window ke saath `atMost(lim)`.** `odd` rakho, `a[left..right]` me odd gharon ki ginti. Har `right` ke liye `a[right]` jodo; jab tak `odd > lim`, `a[left]` bahar karo aur `left` chalao. Tab `left` se `right` tak har pehli delivery achhi hai: `right - left + 1` jodo.

```
atMost(lim):
    if lim < 0: return 0
    odd = 0, left = 0, total = 0
    for right = 0 .. n - 1:
        if a[right] % 2 != 0: odd += 1
        while odd > lim:
            if a[left] % 2 != 0: odd -= 1
            left += 1
        total += right - left + 1
    return total
```

Chalo Example 1 chalaate hain (positions 0 se, jaise code me):

| right | a[right] | odd? | `atMost(2)` window | jode | total | `atMost(1)` window | jode | total |
|---|---|---|---|---|---|---|---|---|
| 0 | 3 | 1 | 0..0 | 1 | 1 | 0..0 | 1 | 1 |
| 1 | -5 | 1 | 0..1 | 2 | 3 | 1..1 | 1 | 2 |
| 2 | 4 | 0 | 0..2 | 3 | 6 | 1..2 | 2 | 4 |
| 3 | -2 | 0 | 0..3 | 4 | 10 | 1..3 | 3 | 7 |
| 4 | 7 | 1 | 1..4 | 4 | 14 | 2..4 | 3 | 10 |
| 5 | 10 | 0 | 1..5 | 5 | 19 | 2..5 | 4 | 14 |

`atMost(2) = 19`, `atMost(1) = 14`, aur `19 - 14 = 5`. `atMost(1)` me `right = 4` par 7 se 2 odd ghar ho jaate hain, to window `a[1] = -5` hataati hai (odd hai, to `odd` wapas 1 hota hai) aur `left` 2 ban jaata hai. Dhyaan do ki -5 dono baar odd gina gaya, kyunki test `% 2 != 0` hai.

Example 4, `0 -3 0 0 5 0 0`, `k = 2` ke saath: `atMost(2)` har stretch hai, `7 · 8 / 2 = 28`. `atMost(1)` 22 hai (har wo stretch jo deliveries 2 aur 5 dono ko nahi pakadta). `28 - 22 = 6`.

**`k = 0` wala case.** Tab hume `atMost(-1)` chahiye: zyada se zyada -1 odd gharon wale stretches. Kisi stretch ki ginti negative nahi hoti, to jawab 0 hai. Par loop dekho: `while odd > -1` tab bhi true hai jab `odd = 0`, to `left` `right` ke paar bhaag jaata aur `odd` galat ho jaata. Isiliye `atMost` **`if lim < 0: return 0`** se shuru hota hai. Us line ke saath `exactly(0) = atMost(0) - 0`. Example 2 par `atMost(0)` 5 deliveries ke liye 1, 2, 0, 1, 2 jodta hai: total 6. 0 delivery 3, ghar 1 par aata hai: loop `while odd > 0` window khaali kar deta hai aur `left = right + 1`.

**Ek tasveer jo jawab check karti hai.** Route par odd ghar mark karo. `k ≥ 1` ke liye fit stretch `k` padosi odd ghar pakadta hai aur koi aur nahi. Wo group se pehle wale odd ghar ke baad kahin bhi shuru ho sakta hai aur group ke baad wale odd ghar se pehle kahin bhi khatam. To `k` padosi odd gharon ka har group (uske theek pehle ke even ghar + 1) · (uske theek baad ke even ghar + 1) stretches deta hai. Example 1 me odd ghar deliveries 1, 2 aur 5 hain. Group {1, 2} ke pehle 0 even ghar hain aur baad me 2 (deliveries 3 aur 4): `1 · 3 = 3`. Group {2, 5} ko delivery 2 par shuru hona hoga, kyunki delivery 1 odd hai, aur uske baad 1 even ghar hai (delivery 6): `1 · 2 = 2`. Total `3 + 2 = 5`, window jitna hi. Window ye ginti groups ko kabhi list kiye bina hamare liye kar deti hai.

> **Note:** Odd ko `x % 2 != 0` (ya `x & 1`) se test karo, kabhi `x % 2 == 1` se nahi. C++, Java, C aur JavaScript me `-5 % 2` `-1` hai. `== 1` wala program sirf positive numbers wale har test ko paas karta hai, isiliye ye galti aasaani se chhoot jaati hai.

**Ye tez kyun hai?** `right` `n` baar chalta hai aur `left` zyada se zyada `n` baar, aur har kadam `O(1)` kaam karta hai. 2 calls kul `O(n)` dete hain: `n = 2 · 10^5` ke liye lagbhag `8 · 10^5` seedhe steps.

**Ye sahi kyun hai?** Fix `right` ke liye loop sabse chhote aise `left` par rukta hai jisme zyada se zyada `lim` odd ghar hon, aur har bada `left` chhota stretch deta hai jisme odd ghar zyada nahi hote. To `right` par khatam hone wale theek `right - left + 1` stretches gine jaate hain, aur har stretch apni aakhri delivery par gina jaata hai.

**C++.**

```cpp
long long atMost(const vector<int>& a, int lim) {
    if (lim < 0) return 0;
    long long total = 0;
    int odd = 0, left = 0;
    for (int right = 0; right < (int)a.size(); right++) {
        if (a[right] % 2 != 0) odd++;
        while (odd > lim) {
            if (a[left] % 2 != 0) odd--;
            left++;
        }
        total += right - left + 1;
    }
    return total;
}
// answer: atMost(a, k) - atMost(a, k - 1)
```

**Java.**

```java
static long atMost(int[] a, int lim) {
    if (lim < 0) return 0;
    long total = 0;
    int odd = 0, left = 0;
    for (int right = 0; right < a.length; right++) {
        if (a[right] % 2 != 0) odd++;
        while (odd > lim) {
            if (a[left] % 2 != 0) odd--;
            left++;
        }
        total += right - left + 1;
    }
    return total;
}
// answer: atMost(a, k) - atMost(a, k - 1)
```

Dono `% 2 != 0` use karte hain. Dono languages me negative number ka `%` negative ya 0 hota hai, to yahi test har sign ke liye chalta hai.

**Ek aur tareeka: prefix counts.** Maano `P[i]` pehli `i` deliveries me odd gharon ki ginti hai, `P[0] = 0` ke saath. `l + 1` se `r` tak ke stretch me `P[r] - P[l]` odd ghar hain. To hume aise pairs `l < r` chahiye jinme `P[l] = P[r] - k`. `r` ko 1 se `n` tak chalao, `seen[v]` rakho = kitne pichhle prefixes ki value `v` thi (`seen[0] = 1` se shuru karo), aur har baar `seen[P[r] - k]` jodo. Ye bhi `O(n)` hai, aur `k = 0` bina special case ke sambhalta hai. Ye prefix-sum chapter ka idea hai; window is chapter ki. Dono jaanna achha hai, aur prefix wala tareeka tab bhi chalta hai jab row me 0 aur 1 ke alawa values hon, jab tak hum exact sum ginte hain.

**Complexity ke dabbe.** Brute force `O(n^2)` hai. Sorting madad nahi kar sakti, kyunki deliveries ka order hi poori baat hai. Binary search prefix counts par (wo kabhi ghatte nahi) har range end `O(log n)` me dhoondh sakta hai, jo `O(n log n)` deta. Window ya prefix counts `O(n)` dete hain, aur isse behtar nahi ho sakta, kyunki saare `n` numbers padhne hi padenge.

## Code likho

Code se pehle sanity checks:

- Kya odd test har jagah `% 2 != 0` (ya `& 1`) hai, add step me bhi aur remove step me bhi?
- Kya negative `lim` ke liye `atMost` 0 lautaata hai?
- Kya shrink `while` hai?
- Kya har `right` ke liye `right - left + 1` joda jaata hai, tab bhi jab window khaali ho?
- Kya jawab `atMost(k) - atMost(k - 1)` hai, dono 64-bit?

**2 calls ko alag rakho.** `atMost` apne `odd = 0`, `left = 0` aur `total = 0` se shuru hota hai. Agar ye function ke bahar shared variables hote, to doosra call wahan se shuru hota jahan pehla ruka, `left` log ke ant ke paas, aur wo lagbhag kuch nahi ginta. Local variables wala function ye galti namumkin bana deta hai, jo chhote program me bhi `atMost` ko function ki tarah likhne ki achhi wajah hai.

**Input size ke baare me.** `2 · 10^5` numbers ko fast input chahiye: C++ me `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)`, Java me `In` class. Output 1 number hai.

**Overflow kaisa dikhta hai.** `2 · 10^5` even house numbers aur `k = 0` wale test me jawab `20000100000` hai. `int` ginti wala Java program `-1474736480` print karta hai: na crash, na warning, bas ek galat number.

**Ise brute force ke saath test karo.** Ek chhota loop jo -9 se 9 tak ke 10 numbers tak ke random logs banata hai, dono programs chalata hai aur pehle farak par rukta hai, `== 1` wala bug kuch hi koshishon me pakad leta hai, kyunki uske banaaye aadhe odd numbers negative hote hain. "Har window par 1 jodo" aur "akela `atMost(k)` print karo" bhi utni hi jaldi pakde jaate hain. Overflow ye nahi pakad sakta; uske liye jaan boojh kar bada test chahiye.

[[code-tabs]]

5 programs same steps hain: padho, `atMost` 2 baar call karo, farak print karo. Python ka `%` `-5 % 2` ke liye `1` deta hai, to wahan `x % 2 == 1` sanyog se chal jaata, par hum Python me bhi `!= 0` likhte hain, taaki code har language me ek jaisa padha jaaye. JavaScript ke numbers lagbhag `9 · 10^15` tak poore numbers theek rakhte hain, hamari ginti se kaafi upar.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain aur dono calls dekhte hain: pehle at most 2 odd ghar, phir at most 1.

[[visual:k-odd-stretches-dry-run]]

Pehla call 1, 2, 3, 4, 4, 5 jodta hai (total 19), doosra 1, 1, 2, 3, 3, 4 (total 14), aur `19 - 14 = 5` print hota hai.

**Time complexity:** `O(n)`: har call `right` aur `left` ko zyada se zyada `n` baar `O(1)` kaam ke saath chalata hai, aur 2 calls hain. `n = 2 · 10^5` ke liye ye `10^6` se kam steps hain, jabki brute force ke lagbhag `2 · 10^10`.

**Space complexity:** house numbers ke liye `O(n)`; window ko khud sirf 3 integers chahiye.

Dilchasp observations:

- **Sirf parity maayne rakhti hai.** Numbers ko 0/1 row me badalne se problem bina negative values wali row par "exactly `k` jod wale subarrays gino" ban jaati hai, jahan window chalti hai.
- **Negative input hamesha window nahi todte.** Maayne us cheez ka sign rakhta hai jo hum jodte hain, yahan 0 aur 1, original numbers ka sign nahi.
- **`atMost(-1)` 0 hona chahiye, bhaagta hua loop nahi.** 1 line ka guard ise theek karta hai.
- **`%` har language me same nahi.** C, C++, Java aur JavaScript left number ka sign rakhte hain; Python right number ka.
- **Even ghar multiply karte hain, odd ghar seema banate hain.** `k` odd gharon ka har group 2 gap sizes ka product deta hai, to lambe even runs ginti ko tezi se badhate hain jabki odd ghar tay karte hain ki stretches kahan shuru aur khatam ho sakte hain.
- **Ginti `n` me quadratic hai.** `2 · 10^5` deliveries ke saath ye `2 · 10^10` tak pahunchti hai.

Humne kaise test kiya:

- Brute force ne har chhota test check kiya, dono sign ke numbers ke saath.
- Aise logs jahan har odd number negative hai `x % 2 == 1` pakadte hain; Sample 3 pehle hi pakadta hai.
- `k = 0` wale tests (Sample 2, saare odd wale logs, saare even wale logs) `atMost(-1) = 0` check karte hain.
- Pehle odd ghar ke aage even gharon wale logs har window par 1 jodna pakadte hain.
- Har sample akela `atMost(k)` pakadta hai.
- `k = 0` ke saath `2 · 10^5` even numbers, aur bahut kam odd gharon wala log jisme `k` unki ginti ke barabar hai, ginti ko `2^31 - 1` ke paar le jaate hain aur `int` ginti pakadte hain.
- `2 · 10^5` deliveries ke logs jahan `k` odd gharon ki ginti jitna ya zyada hai, brute force ki har walk ko ant tak le jaate hain aur `O(n^2)` hal pakadte hain.

Aam galtiyan:

- Odd test ke roop me `x % 2 == 1`.
- `lim < 0` guard bhoolna, to `k = 0` toot jaata hai.
- Akela `atMost(k)` print karna.
- Jab bhi 1 window me exactly `k` hon, 1 jodna, ya `right - left + 1` jodna.
- Ginti `int` me rakhna.
- 2 calls ke beech `left`, `odd` ya `total` share karna, to doosra call galat jagah se shuru hota hai.

Is chapter ki related problems: `exact-k-distinct-subarrays` (wahi "at most minus at most", odd numbers ki jagah alag values ke saath), `count-subarrays-sum-at-most` (bina negative values wale jod par "at most" ginti, is problem ka wo aadha hissa jo window akele karti hai) aur `shortest-k-ones-window` (0/1 row par window jo `k` ones wala sabse chhota stretch dhoondhti hai).

Interview follow-ups:

- **Agar exactly `k` aise numbers wale stretches ginne hon jo 3 se divide hote hain?** Wahi: har number ko 1 banao agar `x % 3 == 0` (ye test negative numbers ke liye safe hai, kyunki remainder dono taraf 0 hai) aur warna 0.
- **Agar kam se kam `k` odd ghar chahiye?** Wo saare stretches minus `atMost(k - 1)` hai.
- **Agar log badhta rahe aur har nayi delivery ke baad jawab dena ho?** Prefix-count wala tareeka ye karta hai: har nayi delivery `O(1)` me `seen[P - k]` jodti hai.
- **Agar odd ginti nahi, house numbers ka jod exactly `k` chahiye?** Tab values negative ho sakti hain, window toot jaati hai, aur hash map ke saath prefix-count wala tareeka auzaar hai.
- **Agar `k` har sawaal me badle?** Odd gharon ki positions store karo; har `k` ke liye jawab `k` padosi odd gharon ke groups par (pehle ke even ghar + 1) · (baad ke even ghar + 1) ka jod hai, jo har sawaal `O(n)` hai.
- **Agar route ek loop ho aur stretch aakhri delivery se pehli par lipat sake?** Na lipatne wale stretches pehle jaise gino. Lipatne wala stretch ek suffix plus ek prefix hai, to wo poora loop minus 1 non-empty stretch hai jo na pehli delivery chhoota hai na aakhri. To deliveries 2 se `n - 1` ke andar exactly `(total odd) - k` odd gharon wale stretches gino, us chhoti row par `atMost` ke wahi 2 calls ke saath.

**Revision card:** odd/even ko 1/0 banao; `exactly(k) = atMost(k) - atMost(k - 1)`; `atMost(-1) = 0`; odd test `x % 2 != 0`; `O(n)`; 64-bit ginti.

**Kisi number ko odd test karne se pehle poochho ki `%` minus sign ke saath kya karta hai: `x % 2 != 0` har sign ke liye sahi hai, `x % 2 == 1` sirf aadhe ke liye.**
