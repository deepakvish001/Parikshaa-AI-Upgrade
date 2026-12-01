## Samasya

**1 se 10^6 tak ka ek poora number `n` padho. 1 se `n` tak har number ko binary me likho aur saare 1 digits gino. Total chhapo.**

```text
Input:  5
Output: 7
```

Lesson ne dikhaya tha ki digit loop kisi bhi base me chalta hai. 10 ki jagah 2 ke saath, `t % 2` aakhri binary digit deta hai aur `t / 2` use hataata hai. Binary digit hamesha 0 ya 1 hota hai, isliye kisi number ke binary digits jodna uske 1s ginna hai. Ye problem wahi loop 1 se `n` tak har number ke liye chalati hai aur ek chalta hua total rakhti hai. Yahan 2 nayi skills hain. Tum ek `while` loop ko `for` loop ke andar rakhte ho, aur program par bharosa karne se pehle andaaza lagaate ho ki wo kitna kaam karta hai.

## Samasya samjho

**Input.** Ek poora number `n`, Prakruti ke board ka dikhaya aakhri number. Starter ne use padh liya hai.

- Kaunse numbers dikhte hain? 1, 2, 3, …, `n`. 1 aur `n` dono ginte hain. Board 0 kabhi nahi dikhata, par 0 me waise bhi koi 1 nahi hai.
- Hum kya ginte hain? Sirf 1 digits, saare binary digits nahi. 4 binary me `100` hai: 3 digits, par sirf 1 one.
- `n` kitna bada ho sakta hai? 10^6.

**`% 2` aur `/ 2` number ko kaise padhte hain.** 6 lo. Pehle 6 % 2 = 0, aakhri binary digit, aur 6 / 2 = 3. Phir 3 % 2 = 1 aur 3 / 2 = 1. Phir 1 % 2 = 1 aur 1 / 2 = 0, isliye loop rukta hai. Digits 0, 1, 1 nikle, daayein se, isliye 6 binary me `110` hai, aur unka jod 0 + 1 + 1 = 2 uske 1s ki ginti hai. Yahan hamein digits sahi order me kabhi nahi chahiye, kyunki jod ko order se fark nahi padta. Isiliye ye problem binary roop chhapne se aasaan hai.

**Output.** Ek poora number: 1s ki kul ginti.

**Kya 64 bits chahiye?** Code likhne se pehle sabse bade jawab ka andaaza lagaate hain. 2^19 524288 hai aur 2^20 1048576 hai. Isliye 10^6 tak ka har number 2^20 se neeche hai, aur usme zyada se zyada 20 binary digits hain. Agar un sab digits me se har ek 1 hota, tab bhi 10^6 numbers ka total zyada se zyada 20 × 10^6 = 2 × 10^7 hota. Ek `int` lagbhag 2.1 × 10^9 tak rakhta hai. Isliye `int` kaafi se zyada hai. 10^6 ka asli jawab 9884999 hai, us mote andaaze ka lagbhag aadha, kyunki saare binary digits me se lagbhag aadhe 1s hote hain.

> **Note:** Jawab ke size ka andaaza lagana problem hal karne ka hissa hai. Yahan ek jaldi wali seema, 20 digits guna 10^6 numbers, dikhati hai ki total `int` ko overflow nahi kar sakta. Jab seema 2^31 − 1 ke paas ho, 64 bits par jao; jab bahut neeche ho, `int` theek hai.

## Hal tak pahuncho

Pehle ek chhoti table banate hain. 1 se 8 tak har number ko binary me likho, uske 1s gino, aur gino ki inner loop ko kitne round chahiye, jo binary digits ki ginti hai.

| i | binary | 1s | inner rounds | ab tak total |
|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 1 |
| 2 | 10 | 1 | 2 | 2 |
| 3 | 11 | 2 | 2 | 4 |
| 4 | 100 | 1 | 3 | 5 |
| 5 | 101 | 2 | 3 | 7 |
| 6 | 110 | 2 | 3 | 9 |
| 7 | 111 | 3 | 3 | 12 |
| 8 | 1000 | 1 | 4 | 13 |

Aakhri column 8 tak ke har `n` ka jawab deta hai. Ab kuch examples, kaaranon ke saath.

**Udaharan 1:** `5` → `7`

Kyun ye example? Ye pehla sample hai. Table se: 1 + 1 + 2 + 1 + 2 = 7. 5 = `101` dekho: inner loop pehle 1, phir 0, phir 1 leta hai, isliye 1 + 0 + 1 = 2 jodta hai. Beech ka 0 kuch nahi jodta, par loop phir bhi us par ek round lagata hai.

**Udaharan 2:** `8` → `13`

Kyun ye example? Ye doosra sample hai, aur 2 ki power par khatam hota hai. 8 = `1000` me 4 binary digits hain par sirf ek 1. Jo program 1s ki jagah digits gine, wo yahan 1 nahi, 4 jodega.

**Udaharan 3:** `1` → `1`

Kyun ye example? Ye sabse chhota input hai. Outer loop ek baar chalta hai, inner loop ek baar chalta hai, aur 1 % 2 = 1 jodta hai. Jo loop `i` ko 0 se `n − 1` tak chalaye, wo sirf 0 dekhta hai aur 0 chhapta hai.

**Udaharan 4:** `7` → `12`

Kyun ye example? 7 = `111` me sab ones hain. 1, 3, 7, 15 jaise numbers (yaani 2^k − 1) ke liye total ka ek saaf roop hai: k × 2^(k − 1). 7 ke liye k = 3, isliye 3 × 4 = 12. Bade inputs par program ko haath se check karne ka ye achha tareeka hai: 1023 = 2^10 − 1 se 10 × 512 = 5120 milta hai.

**Observations.**

- `i` ke liye inner loop `i` ke har binary digit par ek baar chalta hai, isliye 1 ke liye 1 round, 2 aur 3 ke liye 2 round, 4 se 7 ke liye 3 round, aur aage aise hi. 2^(k − 1) se 2^k − 1 tak ke saare numbers ko k round chahiye.
- Har round `t % 2` jodta hai, jo 0 ya 1 hai. Isliye total sirf un rounds par 1 badhta hai jo 1 dekhte hain.
- Total numbers ke saath badhta rehta hai. Use ek baar, outer loop se pehle, 0 set karna hai, aur uske andar kabhi reset nahi karna.
- Inner loop apne number ko khatam kar deta hai, isliye wo `i` ki ek copy `t` par kaam karta hai. Outer loop ko aage badhne ke liye `i` abhi bhi chahiye.

**Kitna kaam hai?** Loop ke andar loop ke liye ye sabse zaroori sawaal hai. Outer loop `n` baar chalta hai. 10^6 tak ke kisi bhi number ke liye inner loop zyada se zyada 20 baar chalta hai. Isliye inner rounds ki kul ginti zyada se zyada 20 × 10^6 = 2 × 10^7 hai. 10^6 ke liye asli ginti 18951445 hai, us seema ke paas, kyunki 10^6 se neeche ke zyada tar numbers me 19 ya 20 binary digits hain. Ek computer C, C++ ya Java me ek second me lagbhag 10^8 se 10^9 simple steps karta hai, isliye 2 × 10^7 steps me second ke kuch sauven hisse lagte hain. Python me har step dheema hai, par 2 × 10^7 simple steps phir bhi time limit me aa jaate hain.

> **Note:** Loop ke andar loop ke liye guna karo: (outer loop kitni baar chalta hai) × (inner loop zyada se zyada kitni baar chalta hai). Yahan wo 10^6 × 20 hai. Agar guna lagbhag 10^8 ya kam ho, to simple program aksar kaafi tez hota hai.

**Ise 2 hisson me banao.** Pehle sirf andar wala hissa likho aur test karo: ek number `t` ke liye, `t > 0` tak `t % 2` jodo. Ise 5 (jawab 2), 8 (jawab 1) aur 7 (jawab 3) par check karo. Jab ye chal jaaye, tabhi ise `for` loop me lapeto aur total ko bahar le jao. Loop ke andar loop ko 2 kadmon me banane ka matlab hai ki jab kuch galat ho, to tumhe pata hai ki kaunsa loop dekhna hai.

### Brute force

Language se har number tumhare liye binary me likhwao:

```text
total ← 0
FOR i FROM 1 TO n:
    s ← i written in binary, as text
    total ← total + (number of '1' characters in s)
PRINT total
```

Python me `bin(5)` text `"0b101"` hai, aur `.count("1")` uske 1 characters ginta hai. Hamara test tool ise jawab check karne ke liye use karta hai. Ye chhota hai, par wo base 2 digit loop chhupa deta hai jo ye chapter sikhata hai, aur C me aisa bana-banaya tool nahi hai.

### Optimal

```text
READ n
ones ← 0
FOR i FROM 1 TO n:
    t ← i
    WHILE t > 0:
        ones ← ones + t % 2
        t ← t / 2
PRINT ones
```

Outer loop ek number chunta hai. Inner loop lesson wala digit loop hai, 10 ki jagah 2 ke saath. Kyunki har binary digit 0 ya 1 hai, line `ones ← ones + t % 2` theek tab 1 jodti hai jab digit 1 ho.

Dono approaches lagbhag barabar kaam karte hain, O(n · log n), kyunki number ko binary me likhne me bhi har binary digit ka ek step lagta hai. Loop wala version jaanna zaroori hai, kyunki wo har language me chalta hai aur samjhata hai ki text wala version andar kya karta hai.

**Ek galat mod: 0 se `n − 1` tak ginna.** Programming me kai loops 0 se shuru hote hain aur `n` se pehle rukte hain. Agar tum aadat se `for (i = 0; i < n; i++)` likhte ho, to 0 gina jaata hai (wo kuch nahi jodta) aur `n` chhoot jaata hai. `n` = 5 ke liye program 1 + 1 + 2 + 1 = 5 jodta hai aur 7 ki jagah 5 chhapta hai. Kahani kehti hai ki board 1 se `n` dikhata hai, isliye loop `for (i = 1; i <= n; i++)` hona chahiye.

**Ek aur galat mod: 1s ki jagah digits ginna.** Lesson ka digit-count loop har round 1 jodta hai: `count = count + 1`. Agar tum wo line yahan copy karo, to har binary digit ginte ho, 0s bhi. `n` = 5 ke liye ye 7 ki jagah 1 + 2 + 2 + 3 + 3 = 11 deta hai. Table ka inner rounds column dekho: yahi wo galat program jodta hai. Ilaaj hai khud digit, `t % 2`, jodna, 1 nahi.

**Ek aur jaal: total reset karna.** Agar `ones = 0` outer loop ke andar likha ho, to har number ginti phir se shuru karta hai. Aakhir me sirf `n` ke 1s bachte hain: 5 ke liye ye 2 chhapta hai. Reset ek baar, outer loop se pehle, rakho.

## Code likho

Submit se pehle ye check karo:

- Kya outer loop `i` ko 1 se `n` tak, `i <= n` ke saath, chalata hai?
- Kya `ones = 0` ek baar, outer loop se pehle, set hai?
- Kya inner loop ek copy `t = i` par kaam karta hai, khud `i` par nahi?
- Kya inner loop `t % 2` jodta hai, 1 nahi?
- Kya wo 2 se bhaag deta hai, 10 se nahi?
- Kya total ek baar, dono loops ke baad, chhapta hai?

[[code-tabs]]

JavaScript me odd `t` ke liye `t / 2` fraction deta hai, isliye code `Math.floor(t / 2)` use karta hai. Python me isi kaaran `t // 2` likho. C, C++ aur Java me saari values normal `int` me, aur JavaScript me `Number` me, aati hain.

## Jaancho aur seekho

Chalo code ko pehle sample, `5`, par dry-run karte hain.

[[visual:binary-ones-dry-run]]

| i | inner loop me t ki values | jode gaye digits | i ke baad ones |
|---|---|---|---|
| 1 | 1 | 1 | 1 |
| 2 | 2, 1 | 0, 1 | 2 |
| 3 | 3, 1 | 1, 1 | 4 |
| 4 | 4, 2, 1 | 0, 0, 1 | 5 |
| 5 | 5, 2, 1 | 1, 0, 1 | 7 |

`i` = 5 ke baad outer loop khatam hota hai aur program 7 chhapta hai. Inner rounds gino: 1 + 2 + 2 + 3 + 3 = 11. Yahi kaam hai, aur yahi bilkul wo hai jo "digits gino" wali galti chhapegi.

**Bade inputs haath se check karna.** Sab-ones wale numbers use karo: 1023 = 2^10 − 1 se 10 × 512 = 5120, 65535 = 2^16 − 1 se 16 × 32768 = 524288, aur 524287 = 2^19 − 1 se 19 × 2^18 = 4980736 milta hai. Ek kadam aage, 2 ki power sirf ek 1 jodti hai: 1024 se 5121. In checks ko computer nahi chahiye, isliye ye tumhare program ko kisi aisi cheez se test karte hain jis par tumhe bharosa hai.

**Time complexity (samay) kya hai?** O(n · log n): `n` numbers, aur har ek ke liye number ke log2 jitne round. `n` = 10^6 ke saath ye zyada se zyada lagbhag 2 × 10^7 inner rounds hai. **Space** O(1) hai: bas `i`, `t` aur `ones`.

**Agar `n` 10^9 hota to?** Tab numbers me 30 tak binary digits hote, aur loop ko lagbhag 10^9 × 30 = 3 × 10^10 round chahiye hote: bahut dheema. Total bhi lagbhag 1.5 × 10^10 hota, 2^31 − 1 se aage, isliye use 64 bits chahiye hote. Is problem ki seemaayen aisi chuni gayi hain ki simple loop kaafi ho; neeche ka interview follow-up tez tareeka dikhata hai.

**Dilchasp observations.**

- `i` badhne par aakhri binary digit 1, 0, 1, 0, … chalta hai, isliye lagbhag aadhe numbers odd hain. Har doosre binary column ke liye bhi yahi sach hai, isiliye saare binary digits me se lagbhag aadhe 1s hain.
- `n` = 2^k − 1 ke liye total bilkul k × 2^(k − 1) hai. k columns me se har ek me 0 se 2^k − 1 tak ke 2^k numbers me se theek aadhon me 1 hai.
- 2^k − 1 se 2^k jaane par sirf ek 1 judta hai, kyunki 2^k ek 1 ke baad zeros hai: 1023 se 5120 milta hai, aur 1024 se 5121.
- 10^6 ka jawab 9884999 hai, lagbhag 9.9 × 10^6, `int` ke andar surakshit.

**Aam galtiyan.**

- 0 se `n − 1` tak loop chalana, jisse khud `n` chhoot jaata hai.
- Har round 1 jodna, jo saare binary digits ginta hai.
- Outer loop ke andar total reset karna.
- Inner loop khud `i` par chalana, jisse outer loop toot jaata hai.
- Aadat se 10 se bhaag dena, jo binary nahi, decimal digits leta hai.
- "Surakshit rehne ke liye" 64 bits par jaana galat nahi hai, par ye jaanna achha hai ki wo kyun zaroori nahi.

> **Note:** Pehle kuch cases ki chhoti table, jaise 1 se 8 wali, sabse achha test data hai jo tum haath se bana sakte ho. Ye har chhote `n` ka sahi jawab deti hai, aur turant dikhati hai ki galat program kaunsa column jod raha hai.

**Related problems.** `lucky-ticket-next` bhi lagataar kai numbers par digit loop chalata hai, par wo us pehle number par rukta hai jo test paas kare. `decimal-to-binary` sirf 1s ginne ki jagah ek number ke binary digits sahi order me chhapta hai.

**Interview follow-up.** Kya tum har number par gaye bina total nikaal sakte ho? Hint: column dar column gino. Aakhri binary column me har doosre number me 1 hai, agle column me har 4 me se 2 numbers me, uske agle me har 8 me se 4 me, aur aage aise hi. Har column ke liye `n` tak ke poore blocks gino aur aakhri block ka hissa jodo. Isme 2 × 10^7 ki jagah lagbhag 20 steps lagte hain.

**1 se `n` tak har `i` ki copy par base 2 digit loop, `ones += t % 2` aur `t /= 2`, chalao, loop se pehle 0 set kiya ek hi total rakho, aur kaam ka andaaza lagao: 10^6 × 20 steps tez hai, aur total `int` me aata hai.**
