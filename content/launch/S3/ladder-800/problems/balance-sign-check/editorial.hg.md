## Samasya

**`t` notebooks me se har ek me balance 0 se shuru hota hai aur day `i` par `d_i` se badalta hai. Wo days gino jinka end balance `m` se divide karne par remainder `r` chhode. Remainder hamesha 0 se `m - 1` ke beech hota hai, negative balance ke liye bhi.**

```
Input:
3
5 4 2
6 -9 5 4 -3
5 3 0
-3 1 -4 9 -12
1 10 7
7

Output:
3
4
1
```

Notebook 1 me balances 6, -3, 2, 6 aur 3 hain. 4 se divide karne par 2, 1, 2, 2 aur 3 bachte hain. Remainder 2 days 1, 3 aur 4 par aata hai, to jawab 3 hai. Notebook 2 me balances -3, -2, -6, 3 aur -9 hain, aur 3 se divide karne par 0, 1, 0, 0 aur 0 bachte hain: 4 lucky days. Notebook 3 me 1 day hai jiska balance 7 hai, jo 10 se divide karne par 7 chhodta hai.

## Samasya samjho

Apne shabdon me: Kabir likhta hai ki har din uske paise kaise badle. Hume changes se matlab nahi. Hume har din ke baad ke balance se matlab hai, aur har balance ke liye 1 sawaal: `m` se divide karne par kya bachta hai? Agar wo bacha hua `r` hai, to day lucky hai. Hum lucky days ginte hain.

Jo phrases maayne rakhte hain:

- **"Day 0 par uska balance 0 hai".** Balance ek running total hai. Day 3 ke baad ka balance `d_1 + d_2 + d_3` hai. Day 0 khud kabhi nahi gina jaata; days 1 se `n` tak hain.
- **"balance 0 se neeche bhi ja sakta hai".** Yahi line trap chhupati hai. Hume negative number ka remainder chahiye hoga.
- **"hamesha `0, 1, ..., m - 1` me se ek".** Statement khud remainder ki definition deta hai, ek example ke saath: `-7` ko `5` se divide karne par `3` bachta hai. Is example ko do baar padho. C++ ya Java `-7 % 5` ke liye ye print nahi karte.
- **"`-10^9 ≤ d_i ≤ 10^9`" aur "`n` ka sum zyaada se zyaada `2 · 10^5`".** `2 · 10^5` days tak `10^9` rupaye ke baad balance `2 · 10^14` jitna bada ho sakta hai. Ye 32-bit `int` me fit nahi hota, jiski sabse badi value 2147483647 hai.

Chalo definition ko kuch numbers par aaram se check karte hain. `x` ko `m` se divide karne ka remainder wo ek `q` hai jo 0 se `m - 1` ke beech ho aur `x - q`, `m` ka multiple ho.

- `x = 17`, `m = 5`: `17 - 2 = 15`, 5 ka multiple hai, aur 2, 0 se 4 ke beech hai. Remainder 2 hai.
- `x = -7`, `m = 5`: `q = 3` try karo: `-7 - 3 = -10`, 5 ka multiple. Remainder 3 hai.
- `x = -10`, `m = 5`: `-10 - 0 = -10`. Remainder 0 hai.
- `x = -1`, `m = 4`: `-1 - 3 = -4`. Remainder 3 hai.

Ise dekhne ka ek aur tareeka: integers ko `m` ghanton wali ghadi par rakho, jiske ghante 0 se `m - 1` tak numbered hain. 0 se upar chalo to 0, 1, 2, ..., `m - 1`, 0, 1, aur aage. 0 se neeche chalo to `m - 1`, `m - 2`, aur aage. `x` ka remainder wo ghanta hai jahan tum 0 se `x` kadam chalkar khade hote ho. To `-1` ghante `m - 1` par girta hai, kabhi "ghanta -1" par nahi.

### Statement me clue

Is chapter me koi topic tags nahi hain, isliye hum clues dhoondhte hain. Yahan 2 phrases seedha tool ki taraf ishaara karte hain.

1. **"day `i` ke baad ka balance"**, jab changes din-ba-din diye hon. Ye running total hai, jise prefix sum bhi kehte hain. Hume prefix sums ka array nahi chahiye: har din update hone wala 1 variable kaafi hai, kyunki har din ek baar check hota hai aur phir bhool jaate hain.
2. **"balance 0 se neeche ja sakta hai"** saath me **"remainder `r` chhode"**, aur uske baad negative number ka hal kiya hua example. Jab statement mehnat karke negative number ka remainder define kare, to wo chetavni de raha hai ki seedha `%` shayad match na kare. Codeforces style me aisa sentence lagbhag kabhi sajawat nahi hota.

> **Note:** Agar statement negative number ka remainder define kare aur `-7` aur `3` jaisa example de, to ek bhi line likhne se pehle check karo ki tumhari language ka `%` negative numbers ke saath kya karta hai.

## Hal tak pahuncho

Task lagbhag zyaada hi aasaan lagta hai: jodo, divide karo, compare karo, gino. 800 problems me ye aam baat hai. Mushkil idea me nahi; mushkil un 2 details me hai jo constraints aur definition chhupate hain. Isliye hum jaan-boojhkar aise examples karte hain jo un details ko chhoote hain.

**Example 1:** `m = 4`, `r = 2`, changes `6 -9 5 4 -3`.

**Kyun ye example?** Ye sample 1 ka pehla notebook hai, aur iske beech me ek negative balance hai. Balances hain 6, phir `6 - 9 = -3`, phir `-3 + 5 = 2`, phir 6, phir 3. Ab 4 se remainders: 6 se 2 bachta hai, kyunki `6 - 2 = 4`. Balance -3 se 1 bachta hai, kyunki `-3 - 1 = -4`. Phir 2 se 2, 6 se 2 aur 3 se 3. Days 1, 3 aur 4 lucky hain: jawab 3 hai. Dhyaan do ki negative wala day lucky nahi tha. Uska sahi remainder 1 hai, aur `r` 2 hai.

**Example 2:** `m = 5`, `r = 3`, changes `4 -6`.

**Kyun ye example?** Ye wo case hai jo samples nahi dikhate. Balances 4 aur -2 hain. 4 ka remainder 4 hai. -2 ka remainder 3 hai, kyunki `-2 - 3 = -5`. To day 2 lucky hai, aur jawab 1 hai. Is chhote notebook ko yaad rakho; ye thodi der me ek bug pakdega.

**Example 3:** `m = 1`, `r = 0`, changes `5 -7 2`.

**Kyun ye example?** Ye sabse chhota `m` hai. Har integer 1 ka multiple hai, to har remainder 0 hai. Balances 5, -2 aur 0 sab 0 chhodte hain, aur saare 3 days lucky hain. Agar tumhara code kabhi `m - 1` se divide kare ya `m = 1` ko alag treat kare, to ye case use dikha dega.

**Example 4:** 80000 days, har ek me `d_i = 10^9`, `m = 7`.

**Kyun ye example?** Ye size ke baare me hai, sign ke baare me nahi. 3 days ke baad balance `3 · 10^9` hai, jo pehle hi 2147483647 se bada hai. Saare days ke baad ye `8 · 10^13` hai. Agar balance `int` me rahe, to day 2 ke baad wo kisi negative number par ghoom jaata hai, aur uske baad ka har remainder galat balance se nikalta hai.

To plan saaf hai: balance rakho, har din uska sahi remainder nikaalo, gino. Ab ise 2 tareekon se likhte hain.

### Brute force

Brute force definition ko shabd-dar-shabd follow karta hai. Har din ke liye hum 0 se `m - 1` tak har `q` try karte hain, aur wo rakhte hain jiske liye `bal - q`, `m` ka multiple ho.

```
bal = 0, lucky = 0
for each day i:
    bal = bal + d[i]
    for q in 0 .. m - 1:
        if bal - q is a multiple of m: rem = q
    if rem == r: lucky = lucky + 1
print lucky
```

Ye seedha sahi hai: kahin bhi negative number ka `%` nahi, sirf ek test "kya ye `m` ka multiple hai". Par iski keemat har din `m` steps hai. `m = 10^9` aur `2 · 10^5` days ke saath ye `2 · 10^14` steps hain, kisi bhi time limit se bahut aage. Hum ise chhote cases check karne ke liye rakhte hain, jahan `m` zyaada se zyaada 7 hai.

### Optimal

Hume sahi remainder 1 step me chahiye. Har language me ek operator `%` hai. Sawaal ye hai ki left side negative ho to wo kya lautata hai.

- **Python** me `-7 % 5` `3` hai. Python ka `%` divisor ka sign leta hai, to `m > 0` ke saath result hamesha 0 se `m - 1` ke beech hota hai. Ye pehle se statement se match karta hai.
- **C++, Java, C aur JavaScript** me `-7 % 5` `-2` hai. Ye languages quotient ko 0 ki taraf round karti hain: `-7 / 5` `-1` hai, aur `-7 - 5 · (-1) = -2`. Result left side ka sign leta hai.

**Lalchane wala galat mod.** C++ me tum natural line likhte ho `if (bal % m == r) lucky++;`, sahi 64-bit `bal` ke saath. 2 samples chalate ho aur dono pass. Submit karte ho. **Lekin ye galat jawab deta hai!** Example 2 dekho: balance -2 aur `m = 5`. C++ `-2 % 5 = -2` nikaalta hai. Wo 3 nahi hai, to day 2 nahi gina jaata, aur program 1 ki jagah 0 print karta hai. Samples pass kyun hue? Kyunki samples me koi negative balance lucky nahi hai. Notebook 1 me -3 hai jiska sahi remainder 1 hai, aur `r` 2 hai: dono tarah se lucky nahi. Sample 1 ke notebook 2 me negative balances 3 ke multiples hain, aur multiple ke liye dono versions 0 dete hain. Samples bas wo 1 case kabhi test nahi karte jo program ko todta hai.

Ab dekho C++ ka result "theek `m` se door" kyun hai. Kisi negative `x` ke liye jo `m` ka multiple nahi, C++ `-(m - 1)` se `-1` tak ki value deta hai. Sahi remainder wo value plus `m` hai. `x = -2`, `m = 5` ke liye: `-2 + 5 = 3`. Positive `x` ke liye C++ value pehle se sahi hai, aur `m` jodne se wo `m` ya usse zyaada ho jaayegi. To hum `m` jodte hain aur phir ek baar aur `% m` lete hain:

```
rem = ((bal % m) + m) % m
```

Chalo ise `m = 5` ke saath 3 values par check karte hain:

| `bal` | C++ me `bal % m` | `+ m` | phir se `% m` | sahi remainder |
|---|---|---|---|---|
| 17 | 2 | 7 | 2 | 2 |
| -2 | -2 | 3 | 3 | 3 |
| -10 | 0 | 5 | 0 | 0 |

Saari 3 rows match karti hain. Doosra `% m` hi positive case aur multiple case ko sahi rakhta hai.

Ye hamesha sahi kyun hai? C++ me `bal % m` koi number `s` hai jiske liye `bal - s`, `m` ka multiple hai aur `-m < s < m`. Tab `s + m`, 1 se `2m - 1` tak hai, yaani positive, aur `bal - (s + m)` ab bhi `m` ka multiple hai. Positive number ke liye `%` har language me ek jaisa kaam karta hai, to `(s + m) % m` theek wahi `q` hai jo 0 se `m - 1` ke beech hai aur definition maangti hai. Overflow bhi nahi: `s + m`, `2 · 10^9` se neeche hai, jo 64-bit `long long` me aaram se fit hota hai.

Java me iske liye library method bhi hai: `Math.floorMod(bal, m)` positive `m` ke liye 0 se `m - 1` tak ka remainder deta hai. Dono forms theek hain; lamba form har language me chalta hai, isliye use ratt lena faayde ka hai.

**Ek aur lalchane wala fix jo fail hota hai.** Kuch log "minus sign hata dete hain" aur `abs(bal) % m` nikaalte hain. `bal = -2`, `m = 5` ke liye ye 2 deta hai. Sahi remainder 3 hai. Ghadi wali tasveer batati hai kyun: 0 se 2 kadam neeche chalne par tum ghante 3 par girte ho, ghante 2 par nahi. `abs` number ko 0 ke doosri taraf palat deta hai, jo ghadi par ghoomne jaisa nahi hai.

**Doosri detail: balance ka size.** Balance `2 · 10^5 · 10^9 = 2 · 10^14` jitna bada ho sakta hai. C++ me `long long bal` use karo, Java me `long bal`. JavaScript me `Number` `2^53` tak exact hai, lagbhag `9 · 10^15`, to yahan saada `Number` kaafi hai. Python me integers kabhi overflow nahi hote.

To har notebook ke liye poora algorithm:

```
bal = 0, lucky = 0
for each day i:
    bal = bal + d[i]             (64-bit)
    rem = ((bal % m) + m) % m    (true remainder)
    if rem == r: lucky = lucky + 1
print lucky
```

Ye har change ek baar padhta hai aur uske liye constant kaam karta hai.

## Code likho

Typing se pehle statement se ek checklist:

- Kya balance 64-bit integer hai (C++ me `long long`, Java me `long`)?
- Kya remainder aise nikala gaya ki wo hamesha 0 se `m - 1` ke beech ho, negative balance ke liye bhi?
- Kya har notebook ki shuruaat me `bal` aur `lucky` wapas 0 kiye gaye?
- Kya hum sirf days 1 se `n` gin rahe hain, day 0 nahi?
- Kya output har line par 1 number hai, input ke order me?

C++ me hum `ios::sync_with_stdio(false)` ke baad `cin` se padhte hain aur output 1 string me banate hain. Java me hum ek chhote byte reader se padhte hain jo `-` sign samajhta hai, aur `StringBuilder` se ek baar print karte hain. Python version saare tokens ek saath padhta hai. Uski line `rem = bal % m` ko kisi fix ki zaroorat nahi, par ek comment batata hai kyun, taaki baad me koi use "fix" karke galat na kar de.

[[code-tabs]]

C++ aur Java versions me `m` aur `r` bhi 64-bit hain. Unke size ke liye ye zaroori nahi, par isse remainder wali line ka har number ek hi type ka rehta hai, to 1 expression ke andar `int` aur `long long` ka mel nahi hota.

## Jaancho aur seekho

Chalo code ko sample 1 par chalta dekhte hain.

[[visual:balance-sign-dry-run]]

Notebook 1 ke liye remainders 2, 1, 2, 2 aur 3 aate hain, aur counter 3 tak pahunchta hai. Notebook 2 ke liye remainders 0, 1, 0, 0 aur 0 hain, aur counter 4 tak pahunchta hai. Notebook 3 me 1 day hai jiska remainder 7 hai, jo `r` ke barabar hai. Output 3, 4 aur 1 hai, jaisa expected tha.

Sahi code ke liye samples pass hote hain, par C++ ke saade `bal % m == r` ke liye bhi pass hote hain. To yahan samples trap ke baare me kuch prove nahi karte. Hum apne tests jodte hain, har ek 1 galti par nishana:

- `m = 5`, `r = 3`, changes `-2 -5 -5`. Balances -2, -7 aur -12 sab 3 chhodte hain. Jawab 3 hai. Saada C++ `%` -2, -2 aur -2 deta hai, aur 0 print karta hai.
- `m = 7`, `r = 0`, changes `-7 -7 14 -21`. Har balance 7 ka multiple hai, to har version 4 print karta hai. Ye test control hai: ye dikhata hai ki negative multiples safe hain.
- Lagbhag `10^9` ke 80000 days, `m = 7`. `int` balance day 2 ke baad ghoom jaata hai. Jawab poori tarah alag aate hain.
- `m = 2`, `r = 1`, changes `-1 -2 -2`. Balances -1, -3 aur -5 sab odd hain, to saare 3 days lucky hain. C++ aur Java me `-1 % 2` `-1` hai, jo theek `odd-sum-split` wala bug hai.

Phir ek stress test: bahut saare chhote random notebooks par brute force vs solution, changes -12 se 12 tak aur `m` 1 se 7 tak. Chhoti values se negative balances bahut aam ho jaate hain.

```
for i in $(seq 1 300); do
  echo "$i 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./sol < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

Saare 300 rounds match hue. `./sol` ki jagah saade `bal % m == r` wale program ke saath loop pehle hi seed par ruk gaya.

**Time complexity:** har notebook O(n), poore input ke liye O(`n` ka sum). C++ solution sabse bada input lagbhag 0.01 seconds me padhta hai aur Python wala lagbhag 0.05 seconds me.

**Space complexity:** input ke alawa O(1): 1 balance aur 1 counter.

Dilchasp baatein:

- **Running total ko array nahi chahiye.** Har balance banne ke turant baad ek baar use hota hai, to 1 variable kaafi hai.
- **Remainder number ki property hai, language ki nahi.** -7 ko 5 se divide karne par 3 bachta hai. C++ aur Java ka `%` alag number deta hai, aur wo number unke liye galat nahi; bas alag definition hai. Hamara kaam translate karna hai.
- **`m` ka multiple har language me safe hai.** Isiliye negative numbers wale itne saare tests phir bhi pass ho jaate hain: wo sanyog se remainder 0 par girte hain.

Aam galtiyan:

- C++, Java, C ya JavaScript me `bal % m == r` use karna.
- `abs(bal) % m` use karna.
- Balance ko 32-bit `int` me rakhna.
- Har notebook ke liye `bal` aur `lucky` reset karna bhoolna, jisse pichhle notebook ka balance agle me ghus jaata hai.
- `r = 0` hone par day 0 ko ginna.

Ye problem jo trap sikhata hai: **negative `%`.** C++, Java, C aur JavaScript me `x % m` ka sign `x` wala hota hai, to negative balance 0 se `m - 1` ki jagah `-(m - 1)` se 0 tak ka remainder deta hai. -2 jaisa lucky day `m = 5`, `r = 3` ke saath chupchaap chhoot jaata hai, aur kyunki samples aksar us case se bachte hain, bug sirf hidden tests par WA ban kar dikhta hai. Har submit se pehle apne code ke har `%` ko dekho aur poocho: kya left side negative ho sakti hai? Agar haan, to `((x % m) + m) % m` likho.

> **Note:** Yahi trap ulti chalti ghadi wale problems me, negative shifts wale circular arrays me, aur negative values wale hash functions me aata hai. Fix hamesha wahi ek line hai.

Related problems: is chapter me `savings-target-day` (ek running balance, din-ba-din dekha gaya) aur Codeforces 800 families wale chapter me `odd-sum-split` (`m = 2` ke saath wahi `%` sign trap).

Interview follow-ups:

- **Agar hume days `i < j` ke un pairs ki ginti chahiye jinka remainder same ho?** Map me gino ki har remainder kitne days par aata hai, phir har count `c` ke liye `c · (c - 1) / 2` jodo. Same remainder ka matlab hai ki un 2 days ke beech ke paise `m` ka multiple hain.
- **Agar `m` negative ho sakta?** Tab statement ko remainder phir se define karna hoga. Aam choice `|m|` se remainder hai, 0 se `|m| - 1` tak.
- **Agar values `10^18` tak jaayein?** Tab balance 64-bit range paar kar sakta hai. C++ me sum ke liye `__int128` use karo, ya har step par sirf `bal % m` rakho: `bal = ((bal + d % m) % m + m) % m`. Sum ka remainder sirf hisson ke remainders par nirbhar karta hai.

> **Note:** Running total ki jagah sirf uska remainder rakhna overflow se bachne ka standard tareeka hai, jab sirf remainder poocha gaya ho.

**Jab bhi C++ ya Java me `%` ki left side negative ho sakti hai, `((x % m) + m) % m` likho; jo sample sanyog se negatives se bach jaaye wo kuch prove nahi karta.**
