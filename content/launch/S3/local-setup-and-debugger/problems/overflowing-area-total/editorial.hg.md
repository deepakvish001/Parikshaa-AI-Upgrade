## Samasya

**Ek row me `n` rectangular fields hain. `q` sawaalon ke jawab do: fields `l` se `r` tak ka total area, ya kitne fields ka area kam se kam `A` hai.**

```
Input:
4 4
3 4
5 5
2 7
6 1
1 1 4
1 2 3
2 14
2 26

Output:
57
39
2
0
```

Areas hain 3 · 4 = 12, 5 · 5 = 25, 2 · 7 = 14 aur 6 · 1 = 6. Fields 1 se 4 tak ka total 12 + 25 + 14 + 6 = 57 hai. Fields 2 se 3 tak ka total 25 + 14 = 39 hai. Kam se kam 14 area wale fields wo hain jinka area 25 aur 14 hai, to jawab 2 hai. Kisi field ka area kam se kam 26 nahi hai, to last jawab 0 hai.

Ye problem aasaan lagti hai, aur idea aasaan hai bhi. Mushkil hissa ye hai ki numbers bade hain. Ye problem us chapter me hai jo apni machine par kaam karne ke baare me hai, kyunki iske lubhaane wale galat solutions me aise bugs hain jo tumhara compiler aur tumhara debugger seconds me dikha dete hain, agar tum unse poocho.

## Samasya samjho

Seedha code par mat kudo. Pehle pakka karo ki poocha kya gaya hai.

Statement ko hisson me todo:

- **Area matlab `w · h`.** Har field ki 2 sides hain, aur hum unhe multiply karte hain.
- **Type 1 ka sawaal ek range ke baare me hai.** `1 l r` fields `l, l + 1, ..., r` ke areas ka sum poochta hai. Fields input wala order rakhte hain.
- **Type 2 ka sawaal saare fields ke baare me hai.** `2 A` poochta hai ki `n` fields me se kitno ka area `≥ A` hai. Yahan fields ka order matter nahi karta.
- **"Kam se kam `A`" me `A` shaamil hai.** Jis field ka area theek `A` hai, wo gina jaata hai.

Solution ka shape, use jaanne se pehle:

```
read the fields -> compute the areas once -> prepare 2 helpers -> answer each question fast -> print all answers at once
```

> **Note:** 2 tarah ke sawaal alag helpers maangte hain. Range sum ko fields input order me chahiye. "Area kam se kam `A`" ki ginti ko order ki bilkul parwaah nahi, to uske liye hum areas sort kar sakte hain. Hum dono rakhenge: sums ke liye order me areas, aur counts ke liye ek sorted copy.

### Input ke baare me sawaal

- Kitne fields aur sawaal? **Har ek 1 se 10^5 tak.** Agar har sawaal har field ko dekhe, to 10^5 · 10^5 = 10^10 steps. Bahut slow, jaise hum dekhenge.
- Ek side kitni badi hai? **1 se 10^9 tak.** 32-bit `int` 2147483647 tak rakhta hai, to har side `int` me fit hoti hai.
- Ek area kitna bada hai? **10^9 · 10^9 = 10^18 tak.** Ye `int` me fit nahi hota. Ye C++ ke 64-bit `long long` ya Java ke `long` me fit hota hai, jo lagbhag 9.2 · 10^18 tak rakhte hain.
- Ek total kitna bada hai? Statement promise karta hai ki **saare areas ka sum zyada se zyada 4 · 10^18 hai**. To har range sum bhi 64 bits me fit hota hai. Is promise ke bina, 10^18 area wale 10^5 fields ko lagbhag 10^23 chahiye hota, aur koi built-in type use nahi rakh paata.
- `A` kitna bada hai? **10^18 tak.** Ise bhi 64-bit variable me padhna hoga.

### Output ke baare me sawaal

- Ek jawab kitna bada ho sakta hai? Type 1 ka jawab 4 · 10^18 ho sakta hai. Type 2 ka jawab zyada se zyada `n` hai.
- Kya jawab unique hai? **Haan.** Har jawab 1 number hai.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Chalo chhote cases haath se dekhte hain aur dekhte hain kya hota hai.

**Example 1:** upar wala sample, jawab 57, 39, 2 aur 0 ke saath.

**Kyun ye example?** Sawaal `2 14` me ek field hai jiska area theek 14 hai. Jo program sirf `A` se strictly bade areas ginta hai, wo 2 ki jagah 1 print karta hai. Numbers chhote hain, to overflow wale bugs yahan chhupe rehte hain. Ek galat program ye sample pass karke bhi galat ho sakta hai.

**Example 2:**

```
3 4
100000 100000
1000000000 3
65536 32768
1 1 3
2 2147483648
2 3000000001
1 3 3
```

Jawab hain 15147483648, 3, 1 aur 2147483648.

**Kyun ye example?** Har side `int` me fit hoti hai, par koi area nahi. Areas hain 10000000000, 3000000000 aur 2147483648. Aakhri wala 2^31 hai, sabse bade `int` se sirf 1 zyada. Agar product `w · h` 32 bits me hota hai, to ye areas 1410065408, -1294967296 aur -2147483648 ban jaate hain. Tab total galat hai, aur counts bhi galat hain: negative area kabhi kisi cheez se "kam se kam" nahi hota.

**Example 3:**

```
1 2
1000000000 1000000000
1 1 1
2 1000000000000000000
```

Jawab hain 1000000000000000000 aur 1.

**Kyun ye example?** Ye problem ka sabse bada single area hai, 10^18, aur `A` bhi sabse bada value hai. Field ka area `A` ke barabar hai, to wo gina jaata hai. Ye check karta hai ki `A` 64-bit number ki tarah padha gaya hai aur comparison "kam se kam" hai, "se zyada" nahi.

Hum kya notice karte hain?

- **Areas kabhi nahi badalte.** Field padhte waqt hum har area 1 baar nikaalte hain. Phir har sawaal stored areas use karta hai.
- **Range sum 2 running totals ka difference hai.** Agar `pre[i]` pehle `i` areas ka sum hai, to fields `l` se `r` ka sum `pre[r] - pre[l - 1]` hai.
- **"Kam se kam `A`" ki ginti sorted list me ek search hai.** Agar areas sorted hain, to saare areas `≥ A` list ke end par ek saath baithe hain.
- **Har number jo area, sum ya `A` hai, use 64 bits chahiye.** Sirf `n`, `q`, `l`, `r` aur type 2 ka jawab chhote hain.

Par pehle ek slow solution banate hain jis par hum poora bharosa karein.

### Brute force

Har sawaal ke liye fields ko seedha dekho.

```
for each question:
    if type 1: total = 0; for i from l to r: total = total + w[i] * h[i]; print total
    if type 2: count = 0; for i from 1 to n: if w[i] * h[i] >= A: count = count + 1; print count
```

Ye sahi kyun hai? Ye statement ka rule har field par lagata hai, beech me koi chalaaki nahi.

Kitna fast hai? Type 1 ka sawaal saare `n` fields cover kar sakta hai, aur type 2 ka sawaal hamesha saare `n` dekhta hai. `n = q = 10^5` ke saath ye 10^10 steps tak hai. C++ me bhi ye kai seconds hai. Humne naapa: 10^5 fields aur type 2 ke 10^5 sawaalon wale hamare test par, is scan ke C++ version ne hamari machine par lagbhag 4 seconds liye. Limit 1 second hai. Ye method hum sirf chhote tests ke checker ki tarah rakhte hain, Python me likha hua, jahan integers kabhi overflow nahi hote.

### Optimal

Hum dono observations use karte hain.

**Helper 1: sums ke liye running totals.** Size `n + 1` ka ek array `pre` banao:

- `pre[0] = 0`
- `pre[i] = pre[i - 1] + area[i]`

Tab `pre[i]` fields 1 se `i` tak ka total area hai. Fields `l` se `r` ka total, fields 1 se `r` ka total minus fields 1 se `l - 1` ka total hai. Yaani `pre[r] - pre[l - 1]`. Aage wala extra 0 matlab `l = 1` ko koi special case nahi chahiye: `pre[0]` 0 hai.

Example 1 me areas 12, 25, 14 aur 6 hain. To `pre` hai `0 12 37 51 57`.

- `1 1 4`: `pre[4] - pre[0] = 57 - 0 = 57`.
- `1 2 3`: `pre[3] - pre[1] = 51 - 12 = 39`.

**Helper 2: counts ke liye sorted areas.** Areas ko ek list `S` me copy karo aur sort karo. Example 1 ke liye `S` hai `6 12 14 25`. Area `≥ A` wale fields `S` ke end par ek block hain. Block pehli us position se shuru hota hai jiska value `≥ A` hai. Wahi position C++ me `lower_bound(A)` aur Python me `bisect_left(S, A)` deta hai. To count `n - lower_bound(A)` hai.

- `2 14`: pehla value `≥ 14` position 2 par hai (14 wala). Count 4 - 2 = 2 hai.
- `2 26`: koi value `≥ 26` nahi, to `lower_bound` end deta hai, position 4. Count 4 - 4 = 0 hai.

> **Note:** `lower_bound(A)` pehla value `≥ A` hai, aur `upper_bound(A)` pehla value `> A`. "Kam se kam `A`" ke liye hume `lower_bound` chahiye. `upper_bound` ke saath sawaal `2 14` block ko 14 ke baad se shuru karta aur 1 print karta.

Chalo Example 2 bhi chalaate hain, jahan numbers bade hain. Areas hain 10000000000, 3000000000 aur 2147483648.

- `pre` hai `0 10000000000 13000000000 15147483648`.
- `1 1 3`: `pre[3] - pre[0] = 15147483648`.
- `1 3 3`: `pre[3] - pre[2] = 15147483648 - 13000000000 = 2147483648`.
- Sorted, `S` hai `2147483648 3000000000 10000000000`.
- `2 2147483648`: pehla value `≥ 2147483648` position 0 par hai, to count 3 - 0 = 3 hai.
- `2 3000000001`: pehla value `≥ 3000000001` position 2 wala 10000000000 hai, to count 3 - 2 = 1 hai.

Jawab hain 15147483648, 3, 1 aur 2147483648. Sahi. Method chhote aur bade numbers ke liye same hai. Bas types kaafi chaude hone chahiye.

**Ye sahi kyun hai?** Type 1 ke liye: `pre[r]` areas 1 se `r` tak jodta hai, aur `pre[l - 1]` areas 1 se `l - 1` tak. Unka difference theek areas `l` se `r` hai, har ek 1 baar. Type 2 ke liye: sort karne se ye nahi badalta ki kin fields ka area `≥ A` hai, wo bas unhe hilata hai. Sorted order me `lower_bound(A)` se aage har value `≥ A` hai, aur usse pehle har value `< A`. To wahan se end tak ka block theek wahi fields hain jo hume chahiye.

**Kitna fast hai?** Padhna aur `pre` banana O(n) hai. Sort O(n log n) hai, lagbhag 10^5 · 17 ≈ 1.7 · 10^6 steps. Type 1 ka har sawaal 1 subtraction hai, O(1). Type 2 ka har sawaal 1 binary search hai, lagbhag 17 steps. Kul O(n log n + q log n), kuch million steps. Ye C++ me kuch milliseconds me aur Python me 1 second se kaafi kam me chalta hai.

### 64 bits kahan chahiye

Idea ho gaya. Ab wo hissa jahan zyadatar log ye problem haar jaate hain.

**C++: product ka type store se pehle tay hota hai.** Ye line dekho:

```cpp
int w, h;
cin >> w >> h;
long long area = w * h;   // WRONG
```

Ye safe lagti hai: `area` ek `long long` hai. Par C++ pehle `w * h` nikaalta hai, aur dono `int` hain, to product `int` product hai. Wo overflow hota hai, aur sirf uske baad tuta hua value `long long` me copy hota hai. Fix ye hai ki product 64-bit banao:

```cpp
long long w, h;           // or: long long area = 1LL * w * h;
cin >> w >> h;
long long area = w * h;
```

`1LL * w * h` ke saath pehla multiplication `long long` times `int` hai, to `w` pehle chauda hota hai aur poora product 64-bit hai. Hamara reference sides ko seedha `long long` me padhta hai.

**Overflow ke baad kaunsa number milta hai?** `int` sahi result ke sirf aakhri 32 bits rakhta hai, signed number ki tarah padhe hue. Practice me iska matlab: sahi value lo, aur 2^32 = 4294967296 tab tak jodo ya ghatao jab tak wo -2147483648 aur 2147483647 ke beech na aa jaaye. 100000 · 100000 = 10000000000 ke liye 2 baar 4294967296 ghatao aur milta hai 10000000000 - 8589934592 = 1410065408. 1000000000 · 3 = 3000000000 ke liye 1 baar ghatao aur milta hai -1294967296. 65536 · 32768 = 2147483648 ke liye 1 baar ghatao aur milta hai -2147483648. Sakhti se dekho to C++ me signed overflow undefined behaviour hai, to compiler kuch bhi kar sakta hai. Normal machine par yahi wrapping dikhti hai. Rule jaanna kaam aata hai: jab debugger lagbhag 10^10 ki jagah 1410065408 dikhaye, tum wrap haath se check karke pakka ho sakte ho.

**C++: running totals bhi 64-bit.** `vector<long long> pre(n + 1)`. Agar `pre` ek `vector<int>` hota, to 2147483647 se aage ka har total store hote waqt 32 bits tak kat jaata, bhale hi `area` sahi ho.

**Java: wahi trap, aur koi warning bhi nahi.** Java me bhi `int w, h; long area = w * h;` `int` me multiply karta hai aur phir chauda karta hai. Java ise undefined bhi nahi kehta: wo chupchaap wrap karta hai. `long area = (long) w * h;` likho, ya sides ko `long` ki tarah padho. Hamara Java reference har number ko ek chhote byte reader se `long` ki tarah padhta hai. Wo `StreamTokenizer` use nahi karta, kyunki wo numbers ko `double` me rakhta hai, aur `double` 2^53 ke upar exact nahi hai. `A` 10^18 ho sakta hai, usse bahut upar.

> **Note:** JavaScript me `Number` ek `double` hai, to 2^53 ≈ 9 · 10^15 se upar ke areas apne aakhri digits kho dete hain. Hamara JavaScript reference areas aur totals ko `BigInt64Array` me `BigInt` ki tarah rakhta hai, jiska `sort()` numbers compare karta hai. Python ke integers ki koi limit nahi, to Python reference ko koi dhyaan nahi chahiye.

### Lubhaane wale galat raaste

**Galat raasta 1: `int w, h` ke saath `long long area = w * h`.** Ye is problem ka main trap hai.

**Lekin ye galat jawab deta hai!** Example 2 par field `100000 100000` ko 10000000000 ki jagah area 1410065408 milta hai. Field `1000000000 3` ko -1294967296 milta hai, aur `65536 32768` ko -2147483648. Program 15147483648, 3, 1 aur 2147483648 ki jagah -2032385536, 0, 0 aur -2147483648 print karta hai. Dhyaan do ki pehla galat area positive hai: overflow hamesha negative number nahi deta, to "ye negative nahi hai" kuch saabit nahi karta.

**Galat raasta 2: running totals `int` me.** Areas sahi hain, par `pre` ek `vector<int>` hai. Example 2 par ye -2032385536, 3, 1 aur -2147483648 print karta hai. Counts sahi hain, kyunki wo areas use karte hain, `pre` nahi. Sirf sums toot-te hain. Aadha sahi program poore galat program se zyada mushkil se pakda jaata hai.

**Galat raasta 3: `lower_bound` ki jagah `upper_bound`.** Ye areas `> A` ginta hai. Example 1 par sawaal `2 14` 2 ki jagah 1 print karta hai. Hamare kai tests me bahut copies wale areas aur kisi area ke barabar `A` hain, to ye aksar pakda jaata hai.

**Galat raasta 4: har sawaal par fields scan karo.** Ye C++ me brute force hai. Sahi hai, par hamare sabse bade tests par 10^10 steps tak chahiye aur TLE milta hai.

### Tools ise kaise pakadte hain

Ye chapter tumhari apni machine ke tools ke baare me hai. Upar ka har bug submit se pehle inme se kisi ek se mil sakta hai. Example 2 ka input `in.txt` me save karo, aur galat program us par chalao.

**Galat raasta 1 aur UBSan.** Sanitizers on karke build karo:

```
g++ -std=c++17 -g -Wall -Wextra -fsanitize=address,undefined main.cpp -o main
./main < in.txt
```

Program phir bhi chalta hai, par jo sabse pehli line wo print karta hai wo undefined behaviour sanitizer ka message hai:

```
main.cpp:15:28: runtime error: signed integer overflow: 100000 * 100000 cannot be represented in type 'int'
```

Ye file, line, column, 2 values aur type batata hai. Poora bug 1 line me. C++ me signed overflow undefined behaviour hai, to UBSan program chalte waqt har signed `+`, `-` aur `*` check karta hai. Dekho `-Wall -Wextra` ne compile time par kya kaha: kuch nahi. Compiler nahi jaan sakta ki `w` aur `h` kitne bade honge. Sanitizer asli values dekhta hai.

**Galat raasta 1 debugger ke saath.** Agar sanitizer nahi hai, to debugger bhi ye dikhata hai. `-g -O0` ke saath build karo, product ke baad wali line par breakpoint lagao, aur values dekho:

```
(gdb) break 16
(gdb) run < in.txt
Breakpoint 1, main () at main.cpp:16
(gdb) print w
$1 = 100000
(gdb) print h
$2 = 100000
(gdb) print area
$3 = 1410065408
(gdb) print (long long) w * h
$4 = 10000000000
```

Debugger tumhare liye ek expression nikaal sakta hai. Jab `area` aur `(long long) w * h` alag hon, tumne bug pa liya.

**Galat raasta 2: UBSan chup hai, `-Wconversion` aur watch nahi.** Int-prefix program ko unhi sanitizers ke saath build karo, aur wo bina kisi message ke galat sums print karta hai. Kyun? Sum `pre[i - 1] + area` `long long` me nikalta hai, kyunki `area` `long long` hai. Wo sum overflow nahi hota. Phir value ek `int` me store hoti hai. Bahut bada value chhote type me store karna conversion hai, overflow nahi, aur GCC ka UBSan ise check nahi karta. Jo warning flag ise dekhta hai wo `-Wconversion` hai, jo `-Wall -Wextra` ka hissa nahi hai:

```
main.cpp:18:29: warning: conversion from 'long long int' to '__gnu_cxx::__alloc_traits<std::allocator<int>, int>::value_type' {aka 'int'} may change value [-Wconversion]
   18 |         pre[i] = pre[i - 1] + area;
```

Lamba type name bas GCC ka tareeka hai `vector<int>` ke element type ko likhne ka: end padho, `{aka 'int'}`. Debugger me us line par ruko aur use step over karo:

```
(gdb) break 18
(gdb) run < in.txt
Breakpoint 1, main () at main.cpp:18
(gdb) print area
$1 = 10000000000
(gdb) next
(gdb) print pre[i]
$2 = 1410065408
```

Value 10000000000 ki tarah andar gaya aur 1410065408 ki tarah bahar aaya. Tum `pre[i]` par watch bhi laga sakte ho aur program ko har badlaav par rukne de sakte ho.

> **Note:** Har tool alag tarah ka bug pakadta hai. UBSan program chalte waqt signed overflow pakadta hai. `-Wconversion` compile time par chhote type me store hua value pakadta hai, par wo kai harmless lines par bhi warn karta hai, to use dhoondhne ke liye use karo, rule ki tarah nahi. Debugger kuch bhi pakadta hai, par sirf wahan jahan tum dekhte ho.

**Ek bug jo sample chhupa deta hai, aur `-D_GLIBCXX_DEBUG`.** Maan lo tum `vector<long long> pre(n, 0)` likhte ho, 1 element chhota. Tab loop `pre[n]` likhta hai, end ke paar. Normal `-O2` build ke saath program ne Example 1 par sahi jawab print kiye: write aisi memory me gira jise koi use nahi kar raha tha. `-D_GLIBCXX_DEBUG` ke saath vector par har `[]` check hota hai, aur program turant ruk jaata hai:

```
Error: attempt to subscript container with out-of-bounds index 4, but
container only holds 4 elements.
```

`-fsanitize=address` bhi aise kai writes pakadta hai. Judge par wahi bug bade test par crash kar sakta hai ya garbage print kar sakta hai.

**Java me galat raasta 1, aur `java -ea`.** Java me overflow ka sanitizer nahi hai, par `assert` hai. Asserts default me off hote hain aur `-ea` se on hote hain. Testing ke waqt product ke baad 1 line jodo:

```java
long area = w * h;
assert area > 0 : "area " + area + " from " + w + " x " + h;
```

Tab `java -ea Main < in.txt` 2nd field par ruk jaata hai:

```
Exception in thread "main" java.lang.AssertionError: area -1294967296 from 1000000000 x 3
```

Dhyaan se dekho: 1st field assert pass kar gaya. Uska galat area 1410065408 positive hai. Assert sirf wahi check karta hai jo tum usse kehte ho. Debugging ke waqt ek mazboot test `Math.multiplyExact(w, h)` hai, jo kisi bhi `int` overflow par `ArithmeticException` throw karta hai.

**Galat raasta 3 aur sample.** Koi tool `upper_bound` ko flag nahi karta: ye legal code hai jiska matlab alag hai. Ise pakadne ka tareeka aisa test hai jahan `A` kisi area ke barabar ho, jaise Example 1 me `2 14`. Sample locally chalao, expected output se compare karo, aur farak wahi saamne hai.

**Galat raasta 4 aur `time`.** Ek chhoti script se sabse bada input banao, aur apna program time karo:

```
python3 gen.py > big.txt
time ./main < big.txt
```

10^5 fields aur type 2 ke 10^5 sawaalon par scan ne hamari machine par lagbhag 4 seconds liye. Reference ne kuch milliseconds liye. Submit se pehle hamesha sabse bada input locally try karo. Slow program bhi ek bug hai.

## Code likho

Plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya sides `long long` / `long` me padhi gayi hain, ya product `1LL * w * h` likha hai?
- Kya `pre` 64-bit hai, size `n + 1`, `pre[0] = 0` ke saath?
- Kya `A` 64-bit variable me padha gaya hai?
- Kya count `n - lower_bound(A)` hai, `upper_bound` nahi?
- Kya jawab 1 string me jama karke ek baar print hote hain?

[[code-tabs]]

C++ aur Java ka code line by line milta hai: `n` aur `q` padho, har field ko 64-bit `w` aur `h` me padho, area aur running total store karo, areas ki ek copy sort karo, phir har sawaal ka jawab 1 subtraction ya 1 binary search se do. C++ library ka `lower_bound` use karta hai. Java ek chhota `lowerBound` loop likhta hai, kyunki `Arrays.binarySearch` barabar key ki koi bhi copy deta hai, pehli nahi. Python `bisect_left` use karta hai. C Java jaisa hi karta hai. JavaScript `BigInt` use karta hai.

## Jaancho aur seekho

Chalo Python reference ko Example 1 par chalaate hain aur har field ka area, running totals aur jawab dekhte hain.

[[visual:area-total-dry-run]]

4 fields areas 12, 25, 14 aur 6 dete hain, aur `pre` badhkar 12, 37, 51 aur 57 hota hai. Phir 2 sums me se har ek 1 subtraction hai, aur 2 counts me se har ek sorted list `6 12 14 25` me 1 search hai.

**Time complexity:** O(n log n + q log n). `pre` banana O(n) hai, areas sort karna O(n log n), ek sum O(1) aur ek count O(log n). Brute force ko O(q · n) chahiye, 10^10 steps tak.

**Space complexity:** `pre` aur sorted areas ke liye O(n).

Dilchasp observations:

- **Expression ka type uske hisson se tay hota hai, is se nahi ki wo kahan store hota hai.** `int` hisson ke saath `long long area = w * h` ek `int` product hai. Contest code ka ye sabse aam overflow bug hai.
- **Overflow normal dikh sakta hai.** 100000 · 100000 1410065408 ban gaya, ek positive aur bharose layak size ka number. "Output theek lag raha hai" par bharosa mat karo.
- **2 sawaal, 2 helpers.** Sums ko input order chahiye, counts ko nahi. Dono rakhna sasta hai.
- **Tools ghoorne se behtar hain.** UBSan ne galat raasta 1 ko 1 run me pakda, debugger watch ne galat raasta 2, `-D_GLIBCXX_DEBUG` ne end ke paar ka write pakda jise sample ne chhupa diya tha.

Humne ise kaise test kiya:

- Python me brute force ne har chhota test check kiya.
- Jin tests me har side kam se kam 46341 hai, wo har area ko 2^31 se aage le jaate hain aur har field par `int` product tod dete hain.
- Area 65536 · 65536 = 2^32 wala test `int` product ko theek 0 bana deta hai.
- Jin tests me har area `int` me fit hota hai par totals nahi, wo sirf `int` running totals todte hain.
- Ek test jahan saare 4 areas 10^18 hain sabse bada total, 4 · 10^18, chhoota hai.
- Bahut barabar areas aur kisi area ke barabar `A` wale tests `upper_bound` pakadte hain.
- 10^5 fields aur 10^5 sawaalon wale tests scan ka time khatam kar dete hain.

Aam galtiyan:

- 2 `int` values multiply karke product `long long` me store karna.
- Running totals `int` me rakhna.
- `A` ko `int` me padhna.
- "Kam se kam" ke liye `upper_bound` use karna.
- `pre` ko `n + 1` ki jagah size `n` ka banana.
- Java me 2^53 se upar ke values ke liye `StreamTokenizer` use karna.
- Sirf sample par test karna, jahan har number chhota hai.

Is chapter ki related problems: `first-broken-entry` (ek ledger jahan bugs logic me hain, aur debugger watch unhe dhoondhta hai) aur `shelf-position-lookup`.

Interview follow-ups:

- **Agar fields sawaalon ke beech apna size badal sakte hain?** Tab `pre` aur sorted list purane ho jaate hain. Fenwick tree updates ke saath range sums O(log n) me rakhta hai, aur ordered multiset areas sorted rakhta hai. Ye aage ke chapters me aate hain.
- **Agar count sirf fields `l` se `r` par ho?** Tab 1 sorted list kaafi nahi. Merge sort tree ya sawaalon ka offline sort ise O(log² n) ya behtar me answer karta hai.
- **Agar total par koi promise na hota?** Tab 10^18 ke 10^5 areas ke sum ko lagbhag 77 bits chahiye. C++ me `__int128` use karo aur use haath se print karo, Java me `BigInteger`, Python me kuch nahi badalta.
- **Agar hume `l..r` me sabse bade field ka area chahiye?** Wo range maximum hai, O(n log n) kaam ke baad sparse table se har sawaal O(1) me.
- **Bina sanitizers ke apne C++ code ko overflow ke liye kaise check karoge?** Product ko saath me `__int128` ya `long double` me nikaalo aur compare karo, ya `__builtin_mul_overflow(w, h, &area)` use karo, jo product fit na hone par true deta hai.

**Revision card:** area = 64-bit product (`1LL * w * h` ya 64-bit sides); `pre[0] = 0`, `pre[i] = pre[i - 1] + area`, sum = `pre[r] - pre[l - 1]`; areas sort karo, count = `n - lower_bound(A)`; overflow `-fsanitize=undefined` se dhoondho, conversions `-Wconversion` ya watch se, galat indexes `-D_GLIBCXX_DEBUG` se; O(n log n + q log n).

**2 ints ka product int hi hai, chahe tum use kahin bhi store karo: multiplication 64-bit banao, phir 1 subtraction aur 1 binary search har sawaal ka jawab dete hain.**
