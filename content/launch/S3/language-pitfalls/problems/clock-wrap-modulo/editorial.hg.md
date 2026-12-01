## Samasya

**Ek pointer `m` bays ke ring ke bay 0 se shuru hota hai, bays 0 se `m - 1` tak numbered. `n` moves `k` diye hain (`k > 0` par aage, `k < 0` par peeche, `|k|` 10^18 tak), har move ke baad pointer ka bay print karo.**

```
Input:
6 12
5
9
-3
-20
24
-7

Output:
5
2
11
3
3
8
```

Ring me 12 bays hain, ghadi ke dial jaise. 0 + 5 = 5. Phir 5 + 9 = 14, jo ek poore chakkar ke baad 2 hai. Phir 2 - 3 = -1: bay 0 se 1 step peeche bay 11 hai. Phir 11 - 20 = -9, jo bay 3 hai. Phir 24 steps theek 2 poore chakkar hain, to pointer 3 par hi rehta hai. Aakhir me 3 - 7 = -4, jo bay 8 hai.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Ring ghoom kar wapas aata hai.** Bay `m - 1` ke baad phir bay 0 aata hai, aur bay 0 se pehle bay `m - 1`. To position hamesha 0 se `m - 1` tak ka number hai.
- **Moves dono taraf jaate hain.** Positive `k` aage le jaata hai, negative `k` peeche. `k = 0` allowed hai aur kuch nahi badalta.
- **Ek move bahut bada ho sakta hai.** `|k|` 10^18 tak jaata hai, jabki ring me zyaada se zyaada 10^9 bays hain. Bade move ka zyaadatar hissa bas poore chakkar hain, jo kuch nahi badalte.
- **Har move ke baad print karte hain,** to har move ka jawab usse pehle ke saare moves par depend karta hai.

Hal pata nahi, par dhaancha pata hai:

```
read n and m -> pos = 0 -> for each move: pos = (pos + k) taken "around the ring" -> print pos
```

Poori problem ye phrase hai: "ring ke chaaron taraf lena". Maths me ye `m` se division ka remainder hai, aur code me ye `%` operator hai. Jaal is baat me hain ki C++ aur Java me `%` kaise behave karta hai, aur use lene se pehle numbers kitne bade ho jaate hain.

> **Note:** Ye chapter language ke jaalon ke baare me hai. Is problem ka idea school maths ki 1 line hai. Saare lalchaane wale galat solutions `%` use karte hain, aur har ek alag wajah se fail hota hai: negative remainder, ek sum jo `%` se pehle overflow ho gaya, ya ek unsigned type jo galat jagah wrap hota hai.

### Input ke sawaal

- Kitne bays? **`1 ≤ m ≤ 10^9`.** `m = 1` 1 bay ka ring hai: jawab hamesha 0 hai.
- Ek move kitna bada? **`-10^18 ≤ k ≤ 10^18`.** Iske liye 64-bit type chahiye: C++ me `long long`, Java me `long`. Sabse badi 64-bit value 9223372036854775807 hai, lagbhag 9.22·10^18.
- Kitne moves? **40000 tak.** Agar hum bina reduce kiye saare moves jod dein, to total size me 40000 · 10^18 = 4·10^22 tak ja sakta hai. Ye 9.22·10^18 se bahut aage hai.

### Output ke sawaal

- Kitni lines? **Theek `n`,** har move ke baad 1.
- Kaunsi range? **Hamesha 0 se `m - 1` tak.** Negative number kabhi sahi jawab nahi hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** sample, 12 ka ring → `5`, `2`, `11`, `3`, `3`, `8`.

**Kyun ye example?** Ye ghadi ka dial hai, to tum ungli se check kar sakte ho. Isme ek aage ka move hai jo wrap hota hai (5 + 9), ek peeche ka move jo bay 0 paar karta hai (2 - 3), ring se lamba ek peeche ka move (-20), theek 2 poore chakkar ka move (24) aur ek aakhri peeche ka move. 6 me se 3 moves wrap karne se pehle 0 se neeche khatam hote hain.

**Example 2:** 999999937 bays ka ring, moves 1000000000000000000, -1000000000000000000, -1 aur 999999999999999999 ke saath → `3969`, `0`, `999999936`, `3967`.

**Kyun ye example?** Moves utne bade hain jitna constraints allow karte hain. 10^18 = 999999937 · 1000000063 + 3969, to 10^18 ka move lagbhag 10^9 poore chakkar aur phir 3969 bays aur hai. Theek utni hi raashi ka peeche ka move 0 par wapas laata hai. Phir 0 se 1 step peeche aakhri bay, 999999936, dena chahiye, -1 nahi.

**Example 3:** 7 bays ka ring aur 10 moves, har ek 1000000000000000000 ka → `1`, `2`, `3`, `4`, `5`, `6`, `0`, `1`, `2`, `3`.

**Kyun ye example?** 10^18 ko 7 se divide karne par remainder 1 bachta hai, to har move "1 bay aage" hai. Jawab bas 1 se 6, 0, 1, 2, 3 ginte hain. Par saare 10 moves ka total 10^19 hai, jo 64 bits me fit nahi hota. Jo bhi program pehle moves jodta hai aur baad me divide karta hai, wo 10th move par toot-ta hai.

Hamare haathon ne kya kiya? Humne kabhi saare moves nahi jode. Har move ke baad humne position ko turant ring par wapas laaya, 0 se `m - 1` tak ka number. Bade move ke liye pehle humne poore chakkar phenk diye, jo `k` ko `m` se divide karne ka remainder hai, aur sirf tab bache hue kuch bays chale.

Observations:

- Ek move ke liye sirf `k mod m` maayne rakhta hai; poore chakkar kuch nahi karte.
- Agar position hamesha 0 se `m - 1` me rakhi jaaye, to usme jo bhi jodte hain wo kabhi bada nahi hota.
- Hume maths wala remainder chahiye: hamesha 0 se `m - 1` tak, negative number ke liye bhi. 12 ke ring par -1 11 hai.

### Brute force

Chalo pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho, Python me, jahan integers ki koi size limit nahi. Saare moves ka exact total rakho, aur har move ke baad remainder ki definition se bay nikaalo: 0 se `m - 1` me wo `r` jisse `total - r` `m` ka multiple ho. Floor division ke saath ye `r = total - m · floor(total / m)` hai.

```
total = 0
for each move k:
    total = total + k                  (exact, any size)
    r = total - m * floor(total / m)
    print r
```

Ye saaf taur par sahi hai. Ye na fast hai na slow, ye bas C++ aur Java me unsafe hai, kyunki `total` ko 76 bits tak chahiye. Hum ise ek checker ki tarah rakhte hain jo kisi `%` operator par depend nahi karta.

### Optimal

Har move ke baad position ko ring par rakho, aur har move ko jodne se pehle reduce karo:

```
pos = 0
for each move k:
    r = k % m                  (C++ / Java: r is in (-m, m), same sign as k)
    pos = ((pos + r) % m + m) % m
    print pos
```

Ye sahi kyun hai? `k % m` aur `k` me poore chakkaron ki ek poori ginti ka fark hai, to `k % m` se chalna usi bay par pahunchata hai jahan `k` se. Move se pehle `pos` `[0, m)` me hai, aur `r` `(-m, m)` me, to `pos + r` `(-m, 2m)` me hai. `m ≤ 10^9` ke saath ye size me zyaada se zyaada 2·10^9 hai: koi overflow mumkin nahi, aakhri step `+ m` me bhi nahi. Phir `(x % m + m) % m` `(-m, 2m)` ke kisi bhi `x` ko `[0, m)` ke maths wale remainder me badal deta hai. To har move ke baad `pos` sahi bay hai. Har move O(1) hai.

Ab jaal. Har ek is code ka ek version hai jo theek dikhta hai.

**Jaal 1: `%` negative ho sakta hai.** Pehli koshish `pos = (pos + k) % m;` hai. Yahan `pos + k` overflow bhi nahi kar sakta: `pos < 10^9` aur `|k| ≤ 10^18`. **Lekin ye galat jawab deta hai!** Sample par ye `5`, `2`, `-1`, `-9`, `3`, `-4` print karta hai. C++ aur Java me `a % b` `a` ka sign rakhta hai. Rule ye hai ki `a / b` 0 ki taraf round hota hai, aur `a % b` wo hai jo bachta hai: `a - (a / b) · b`. To `-3 % 12` -3 hai, 9 nahi, kyunki `-3 / 12` 0 hai. Python alag hai: uska `//` neeche round karta hai, to uska `%` pehle se 9 deta hai.

Fixes:

- C++: `((x % m) + m) % m`. Andar wala `%` `(-m, m)` me value deta hai. `m` jodne se wo positive ho jaati hai. Bahar wala `%` khud `m` ko wapas 0 par laata hai. Ye tabhi chalta hai jab `x % m + m` overflow na kare, isiliye `x` chhota hona chahiye, jaise hamare code me.
- Java: `Math.floorMod(x, m)`. Ye `m` ke sign wala remainder deta hai, to `m > 0` ke liye ye hamesha `[0, m)` me hai. Hamari machine par `-3 % 12` ne -3 print kiya aur `Math.floorMod(-3, 12)` ne 9.

> **Note:** Negative remainder sirf ek galat print hua number nahi hai. Index ki tarah use karne par `pos = -1` ke saath `a[pos]` array ki shuruaat se pehle padhta hai: Java me ye `ArrayIndexOutOfBoundsException` phenkta hai, aur C++ me ye undefined behaviour hai. Jab bhi kisi aisi cheez ka `%` lo jo negative ho sakti hai, poochho ki kaunsa sign bahar aata hai.

**Jaal 2: sab jodo, end me reduce karo.** Doosri koshish `floorMod` se jaal 1 se bachti hai, par kaam ek alag tareeke se bachati hai: ye `total += k` rakhti hai aur `Math.floorMod(total, m)` print karti hai. Total ek `long` hai, to kaafi bada lagta hai. **Lekin ye galat jawab deta hai!** Example 3 par ye `1`, `2`, `3`, `4`, `5`, `6`, `0`, `1`, `2` aur phir `3` ki jagah `1` print karta hai. 10th move total ko 10^19 bana deta hai. Sabse bada `long` 9223372036854775807 hai, to total 2^64 = 18446744073709551616 se wrap hota hai. Hamari machine par total -8446744073709551616 ban gaya. Wo number 7 ke multiple se alag doori par hai: kyunki 2^64 ko 7 se divide karne par remainder 2 bachta hai, wrap ke baad har jawab 2 bays se hata hua hai, aur har agle wrap ke saath aur bigadta hai. C++ me yahi code upar se undefined behaviour bhi hai.

Ye pehle moves par pass kyun hota hai? Kyunki bug ko dikhne se pehle ek hi disha me lagbhag 10 bahut bade moves chahiye. Ek laaparwaah tester ke sample me 3 moves hote hain. Hamare tests me +10^18 aur -10^18 ke paas ke moves ki lambi lines hain, aur random tests jahan total 9.22·10^18 se bahut aage bhatak jaata hai.

Fix order hai: pehle reduce, phir jodo. `k % m` size me 10^9 se chhota hai, to `pos + k % m` kabhi overflow nahi karta, chahe kitne bhi moves aayein.

**Jaal 3: "unsigned bana do, phir negative ho hi nahi sakta".** Teesra programmer jaal 1 ka negative output dekhta hai aur `pos` ko `unsigned long long` bana deta hai. Ab kuch negative print nahi hota. **Lekin ye galat jawab deta hai!** Sample par ye `5`, `2`, `3`, `11`, `11`, `4` print karta hai. Unsigned type -3 ko 9 nahi banata. Wo -3 ko 2^64 - 3 = 18446744073709551613 bana deta hai: remainder 2^64 ke ring ke chaaron taraf liya jaata hai, hamare `m` ke ring ke nahi. Phir `% m` sahi jawab tabhi deta hai jab 2^64 hamare ring ke poore chakkaron ki ek ginti ho, yaani jab `m` 2^64 ko divide kare. `m = 12` ke liye 2^64 remainder 4 chhodta hai, to har peeche ka move 4 bays zyaada door pahunchta hai: 3rd move par 11 ki jagah (2 - 3 + 4) % 12 = 3. 8 bays ke ring par, ya kisi bhi power of 2 par, unsigned version sanyog se sahi hai, isiliye hamare tests har size ke rings use karte hain.

> **Note:** Unsigned types 2^64 (ya 2^32) modulo wrap hote hain, jo sirf theek usi size ke rings ke liye sahi hai. Sign "theek" karne ke liye unsigned use mat karo. Remainder theek karo.

**C++.** `m` aur `k` ko `long long` me padho. `pos = ((pos + k % m) % m + m) % m` nikaalo. 3 operations size me 3·10^9 se neeche rehte hain. Output 1 string me banao aur fast I/O lines ke baad ek baar print karo.

**Java.** `BufferedReader` aur `StringTokenizer` se padho, `k` ko `Long.parseLong` se parse karo, aur `pos = Math.floorMod(pos + k % m, m)` likho. `floorMod` ke `int` aur `long` dono ke versions hain; `long` arguments ke saath ye `long` lautata hai.

**Python.** `pos = (pos + k) % m` pehle se sahi hai: Python ka `%` `m` ke sign ko follow karta hai, aur uske integers kabhi overflow nahi karte. Isiliye Python reference baaki se 1 line chhota hai.

**JavaScript.** 10^18 tak ka `k` 2^53 se aage hai, to use `BigInt` me padho aur `BigInt(k) % BigInt(m)` lo. Dhyaan rakho: `BigInt` ka `%` left side ka sign rakhta hai, bilkul C++ ki tarah, to result ko ab bhi `+ m` wala fix chahiye. Remainder 10^9 se chhota hai, to wo wapas plain `number` ban sakta hai.

**C.** C++ ki tarah: `long long`, `%lld`, aur `((x % m) + m) % m`. C99 se C me bhi `%` left side ka sign rakhta hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `k` ko jodne se pehle `% m` se reduce kiya gaya hai, taaki koi sum lagbhag 2·10^9 se aage na badhe?
- Kya har print hui value `[0, m)` me laayi gayi hai: C++ me `(x % m + m) % m`, Java me `Math.floorMod`?
- Kya position ek signed type hai, `unsigned` nahi?
- Kya `m = 1` har baar 0 print karta hai?
- JavaScript: kya `k` padhte waqt `BigInt` hai?

[[code-tabs]]

C++ code har move ke baad `((pos + k % m) % m + m) % m` se `pos` ko `[0, m)` me rakhta hai. Java code `Math.floorMod` ke saath yahi karta hai. Python code ko sirf `(pos + k) % m` chahiye, kyunki Python ka `%` pehle se maths wala remainder deta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalaate hain aur pointer ko ghadi ke chaaron taraf ghoomte dekhte hain.

[[visual:ring-dry-run]]

Move 1 +5 hai: 0 se bay 5. Move 2 +9 hai: 5 + 9 = 14, aur 12 ke ring par 14 bay 2 hai. Move 3 -3 hai: 2 - 3 = -1, aur -1 bay 11 hai, 0 se 1 step pehle. Move 4 -20 hai: is ring par -20 wahi hai jo -20 + 24 = +4, to 11 + 4 = 15, jo bay 3 hai. Move 5 +24 hai, theek 2 chakkar: pointer 3 par rehta hai. Move 6 -7 hai, jo +5 jaisa hai: 3 + 5 = 8.

### Apni machine par kaise pakdo

Jaal 1 1 chhote input se dikh jaata hai: 12 ka ring aur akela move `-1`. Jawab 11 hai; jo program -1 print kare usme negative remainder wala bug hai. Jaal 2 ko 1 disha me bahut bade moves ki lambi line chahiye: 7 ke ring aur 1000000000000000000 ke 10 moves ki file banao, jaise Example 3 me, aur check karo ki 10th jawab 3 hai. Apna C++ code `-fsanitize=undefined` se build karo: agar tumhara code moves ko ek total me jodta hai, to ye 10th move par signed overflow report karta hai. Jaal 3 8, 16 ya 1024 bays ke rings par chhupta hai, to hamesha aise ring par test karo jiska size power of 2 na ho, jaise 12.

**Time complexity:** O(n). Har move 1 remainder, 1 addition aur 1 fix hai.

**Space complexity:** output ke alaawa O(1).

Dilchasp observations:

- **`%` 2 tarah ke hote hain.** C++, Java, C aur JavaScript quotient ko 0 ki taraf round karte hain, to remainder ka sign left side wala hota hai. Python neeche round karta hai, to remainder ka sign `m` wala hota hai. Maths ko doosra wala chahiye.
- **Jaldi reduce karo.** Ring par position ko ring ke size se zyaada kabhi nahi chahiye. Har step ke baad use reduced rakhna hi overflow ko namumkin banata hai, bada type nahi.
- **Unsigned bhi ek ring hai, bas galat wala.** Ye 2^64 par wrap hota hai, jo hamare ring se tabhi milta hai jab `m` 2^64 ko divide kare.

Humne ise kaise test kiya:

- Brute force, jo exact total rakhta hai aur floor division use karta hai, ne har chhota test check kiya.
- Samples 1 aur 2 me peeche ke moves hain jo bay 0 paar karte hain, jo jaal 1 ko pakadte hain.
- +10^18 ya -10^18 ke paas ke 40000 moves ki lines koi bhi running total 10 moves ke baad 9.22·10^18 ke paar le jaati hain, jo jaal 2 ko pakadti hain.
- Har size ke rings, aur jaan-boojhkar aise sizes jo powers of 2 nahi, jaal 3 ko pakadte hain. 1 edge test 8 ka ring use karta hai, jahan jaal 3 sanyog se chalta hai aur jaal 1 nahi.
- Edge tests `m = 1`, `k = 0` aur `m` ke exact multiples wale moves bhi cover karte hain.

Aam galtiyan:

- `(pos + k) % m` aur result print karna, negative ho ya nahi.
- Saare moves ko `long long` / `long` me jodna aur remainder sirf end me lena.
- Minus sign chhupaane ke liye `unsigned` par switch karna.
- Sirf 1 `%` ke saath `(x + m) % m`: ye tabhi sahi hai jab `x` pehle se `-m` se bada ho.
- JavaScript me 10^18 ke move ko `number` ki tarah parse karna, jo use round kar deta hai.

Is chapter ke related problems: `circular-shift-queries` (phir se ring par positions, kai queries ke saath) aur `product-limit-check` (ek alag jagah jahan 64-bit value ki jagah khatam hoti hai).

Interview follow-ups:

- **Agar `m` bhi 10^18 tak ho sake?** Tab `pos + k % m` 2·10^18 tak ja sakta hai, ab bhi 9.22·10^18 se neeche, to wahi code chalta hai. Sirf lagbhag 4.6·10^18 se bada `m` `pos + r + m` ko overflow karayega.
- **Agar moves multiply hon, "`pos · k` par jump karo"?** Tab 10^18 se chhote 2 numbers ka product 64 bits me fit nahi hota; C++ me `__int128` use karo ya Java me `Math.multiplyHigh` aur `BigInteger`, ya ek mulmod routine.
- **Agar ye bhi ginna ho ki pointer kitni baar bay 0 se guzarta hai?** Har move ke liye wo ginti floor division ke saath `floor((pos + k) / m)` hai; C++ aur Java me jab remainder negative ho to quotient ko 1 se theek karna padta hai, phir wahi sign wali problem.

**Revision card:** `m` ke ring par har move ko pehle `k % m` se reduce karo, use pehle se `[0, m)` me rakhi position me jodo, aur sign theek karo: C++ me `((x % m) + m) % m`, Java me `Math.floorMod(x, m)`, Python me plain `%`. Saare moves ko pehle ek total me kabhi mat jodo (10^18 ke 10 moves 64 bits overflow karte hain), aur negative remainder chhupaane ke liye kabhi `unsigned` par switch mat karo.

**Har move ke baad position ko ring par rakho: pehle reduce, phir jodo, aur C++ aur Java me remainder ko khud non-negative banao.**
