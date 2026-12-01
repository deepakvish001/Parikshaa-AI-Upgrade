## Samasya

**Even numbers pehle rakho, chhote se bade, aur phir odd numbers, bade se chhote. Numbers negative ho sakte hain. Naya order print karo.**

```
Input:
7
5 8 -2 3 10 -7 1

Output:
-2 8 10 5 3 1 -7
```

Even numbers 8, -2 aur 10 hain. Chhote se bade wo -2, 8, 10 hain. Odd numbers 5, 3, -7 aur 1 hain. Bade se chhote wo 5, 3, 1, -7 hain. Jawab hai evens ke baad odds.

## Samasya samjho

Turant code par mat koodo. Output input hi hai naye order me, to ye sort hai. Sawaal **rule** ka hai: 2 cards me kaun pehle jaata hai?

Statement ko tod kar dekho:

- **Parity pehle aati hai.** Har even card har odd card se pehle jaata hai, values kuch bhi hon. To 1000 (even) −7 (odd) se pehle jaata hai, aur −1000 (even) 1 (odd) se pehle.
- **Evens ke andar chhota pehle.**
- **Odds ke andar bada pehle.** 2 groups ke beech disha ulat jaati hai.
- **Numbers negative ho sakte hain.** −4 even hai, −3 odd hai, aur 0 even hai.

Hal pata nahi, par dhaancha pata hai:

```
read n numbers -> sort with 1 comparator that knows the 3 cases -> print
```

> **Note:** "Even" matlab "2 se divisible", negative numbers ke liye bhi. −4 = 2 · (−2) even hai. −3 = 2 · (−2) + 1 odd hai. 0 = 2 · 0 even hai.

### Input ke sawaal

- Kitne cards? **1 se 8 · 10^4 tak.**
- Numbers kitne bade? **−10^9 se 10^9 tak.** Ye `int` me aate hain. Hum unhe sirf compare karte hain, aur zyada se zyada ek baar negate, to kuch overflow nahi hota.
- Kya numbers repeat ho sakte hain? **Haan.** Barabar numbers output me ek jaise dikhte hain, to unka order maayne nahi rakhta.
- Kya saare numbers even, ya saare odd ho sakte hain? **Haan.** Tab 2 me se ek group khaali hota hai.

### Output ke sawaal

- Kya print karna hai? **`n` numbers 1 line me**, spaces se alag.
- Kya jawab unique hai? **Haan.** Rule kinhi bhi 2 alag numbers ko order karta hai, aur barabar numbers ek jaise print hote hain.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch cards ke sets haath se order karte hain.

**Example 1:** `5 8 -2 3 10 -7 1` → `-2 8 10 5 3 1 -7`.

**Kyun ye example?** Isme dono groups hain, input me mile jule, aur har group me ek negative number. -2 sabse chhota even hai, to wo line shuru karta hai. -7 sabse chhota odd hai, to wo line khatam karta hai. Agar galti se odds ko chhote se bade sort karo, to line -7 ki jagah 5 par khatam hoti hai.

**Example 2:** `-1 -2 -3 -4` → `-4 -2 -1 -3`.

**Kyun ye example?** Har number negative hai, aur aadhe odd hain. Negative numbers ke saath "bada pehle" ajeeb lag sakta hai: -1 -3 se bada hai, to -1 pehle aata hai. Ye example is samasya ka sabse aam bug bhi pakadta hai, ek odd test jo negative numbers par fail hota hai. Hum use jaldi milenge.

**Example 3:** `0 0 9 9 -10` → `-10 0 0 9 9`.

**Kyun ye example?** Isme 0 hai, jo even hai, aur repeat hone wale numbers. Barabar numbers bas paas paas baith jaate hain. Jo rule 0 ko "na even na odd" maane wo yahan galat hota hai.

Haath se humne kya kiya? 2 cards ke liye humne 3 sawaal order me pooche. Kya unki parities alag hain? Tab even wala pehle. Kya dono even hain? Tab chhota pehle. Kya dono odd hain? Tab bada pehle.

Observations:

- Rule 3 cases ke saath 1 comparator me aa jaata hai.
- Har number ka sirf 1 bit pehle level ka faisla karta hai: odd ya even.
- Doosre level ki disha pehle level par nirbhar hai. Isi se ye samasya plain 2-key sort se zyada hai.

### Brute force

Seedha tareeka 2 lists aur selection use karta hai.

```
evens = every even number, odds = every odd number
while evens is not empty: take the smallest, print it, remove it
while odds is not empty:  take the largest, print it, remove it
```

Ye saaf taur par sahi hai: line bilkul waise banata hai jaise rule kehta hai.

Har "sabse chhota lo" poori list par chalta hai. 8 · 10^4 cards ke saath ye lagbhag 3.2 · 10^9 steps tak hai. Bade tests ke liye bahut dheema, par chhote tests par achha checker.

### Optimal

Library sort lagbhag n · log2(n) comparisons karta hai. n = 8 · 10^4 par log2(n) lagbhag 16 hai, to lagbhag 1.3 · 10^6 comparisons. Hum use 3 cases ek comparator ke roop me dete hain.

**Odd test.** Sab kuch "kya x odd hai?" ko sahi test karne par tika hai. Natural test `x % 2 == 1` hai. **Lekin ye galat jawab deta hai!** C++, Java, C aur JavaScript me `%` operator left number ka sign rakhta hai. To −3 % 2 −1 hai, 1 nahi. Test `x % 2 == 1` −3 ke liye false hai, aur −3 even maana jaata hai.

`%` aisa kyun karta hai? In languages me `/` 0 ki taraf round karta hai. To −3 / 2 −1 hai, −2 nahi. Rule `a == (a / b) * b + a % b` sach rehna chahiye, to −3 % 2 = −3 − (−1) · 2 = −1 hona chahiye. Remainder left number ka sign leta hai.

2 safe tests hain:

- `x % 2 != 0`. Odd number ka remainder 1 ya −1 hota hai, kabhi 0 nahi. Even number ka remainder hamesha 0 hota hai.
- `x & 1`. Two's complement me −3 ka sabse neeche ka bit 1 hai, bilkul 3 ki tarah. Ye C++ aur Java me `int` aur `long` par chalta hai.

Python alag hai: uske `%` ka result right number ka sign leta hai, to −3 % 2 1 hai. Isi wajah se Python me `x % 2 == 1` chalta hai, aur isi wajah se ye bug Python se C++ ya Java me le jaana aasaan hai.

Chalo Example 2 par bug dekhte hain: `-1 -2 -3 -4`. `x % 2 == 1` ke saath inme se koi number odd nahi ginta. Sab evens ki tarah chhote se bade sort hote hain: -4 -3 -2 -1. Sahi jawab -4 -2 -1 -3 hai.

Isi bug ka ek doosra roop hai, aur wo dekhna mushkil hai. Koi pehla level "remainders compare karo" likhta hai: `if (x % 2 != y % 2) return x % 2 < y % 2;`. 2 positive numbers ke liye ye chalta hai, kyunki remainders 0 aur 1 hain. Ab −3 aur 4 lo. Remainders −1 aur 0 hain, aur −1 < 0, to −3 4 se **pehle** rakha jaata hai. Negative odd number evens ke aage kood jaata hai. Example 2 par line −4 aur −2 ki jagah −1 aur −3 se shuru hoti hai. In languages me remainder saaf "0 ya 1" flag nahi hai, to pehle use `bool` banao, `x % 2 != 0` ki tarah, aur 2 flags compare karo.

Chalo sahi test kuch values par trace karte hain, taaki yaad rahe:

- x = 7: 7 % 2 1 hai, aur 1 != 0, to 7 odd hai.
- x = −3: −3 % 2 −1 hai, aur −1 != 0, to −3 odd hai.
- x = −4: −4 % 2 0 hai, to −4 even hai.
- x = 0: 0 % 2 0 hai, to 0 even hai.

`!= 0` test saare 4 cases me, har language me sahi jawab deta hai. Yahi aadat banani hai.

> **Note:** C++, Java, C ya JavaScript me parity test ke liye `x % 2 != 0` ya `x & 1` likho. `x % 2 == 1` har negative odd number ke liye galat hai.

**C++: 3 cases wala 1 lambda.**

```cpp
sort(vals.begin(), vals.end(), [](long long x, long long y) {
    bool ox = x % 2 != 0, oy = y % 2 != 0;
    if (ox != oy) return !ox;   // an even number before an odd one
    if (!ox) return x < y;      // 2 evens: small first
    return x > y;               // 2 odds: big first
});
```

Lambda ka capture khaali `[]` hai, kyunki use bahar se kuch nahi chahiye: 2 numbers kaafi hain. Line 1 2 parities nikalti hai. Line 2 alag parities sambhalti hai: jab `x` even ho tab `true` lautati hai, kyunki tab `x` pehle jaata hai. Lines 3 aur 4 barabar parities sambhalti hain, parity se chuni disha ke saath.

Ye comparator sahi kyun hai? Chalo check karte hain ki ye strict order hai. `x == y` ke liye parities barabar hain, aur `x < y` aur `x > y` dono false hain, to `comp(x, x)` false hai. Ye kabhi `comp(x, y)` aur `comp(y, x)` dono nahi kehta: alag parities `!ox` aur `!oy` deti hain, aur inme theek 1 true hai; barabar parities `<` ya `>` use karti hain, jo dono ek saath sach nahi ho sakte. Transitivity bhi hai. Ise jodi (parity, sign wali value) se sort ki tarah socho: even number ke liye (0, x) aur odd ke liye (1, −x). Dictionary order me jodiyan asli order banati hain, aur hamare 3 cases un jodiyon ki comparison jaise hi jawab dete hain.

**Java: `Integer[]` par `Arrays.sort`.**

```java
Arrays.sort(vals, (x, y) -> {
    boolean ox = x % 2 != 0, oy = y % 2 != 0;
    if (ox != oy) return ox ? 1 : -1;
    if (!ox) return Integer.compare(x, y);
    return Integer.compare(y, x);   // sides swapped: big first
});
```

Comparator sirf objects ke array par chalta hai, to numbers `Integer[]` me rakhe hain. Jab parities alag hon, comparator −1 lautata hai agar `x` even ho (to `x` pehle) aur 1 agar `x` odd ho. 2 odds ke liye `Integer.compare(y, x)` ke sides badle hue hain, jo bada number pehle rakhta hai.

Ye comparator sahi kyun hai? Ye negative number theek tab lautata hai jab `x` pehle aana chahiye aur positive theek tab jab `y` pehle aana chahiye. Barabar numbers ke liye 0 lautata hai. Aur `compare(x, y)` aur `compare(y, x)` ke sign hamesha ulte hote hain, kyunki 2 parity jawab ulte hain aur `Integer.compare` symmetric hai.

**Comparator ki jagah key.** Upar proof wali jodi khud code bhi ban sakti hai. Python me key `(x % 2, x if x % 2 == 0 else -x)` hi poora hal hai: Python ka `%` 0 ya 1 deta hai, aur odd number ko negate karne se "bada pehle" "chhota pehle" ban jaata hai. C++ ya Java me yahi idea har number ko 1 `long` me pack karta hai: odd wale `2 · 10^9 − x` par aur even wale `x` par. Tab har even key zyada se zyada 10^9 hai, aur har odd key kam se kam 10^9 + 1, to keys ka plain sort sahi order deta hai. Kuch overflow nahi hota: sabse badi key 3 · 10^9 se neeche hai, `long` ke bahut andar. Comparator zyada saaf hai, isliye references use karte hain.

**JavaScript.** JavaScript ka `%` bhi left sign rakhta hai, to reference `x % 2 !== 0` test karta hai. Saari values 2^53 se neeche hain, aur differences `x − y` zyada se zyada 2 · 10^9 hain, to `x − y` lautana exact hai. Is size ke JavaScript numbers ke liye Java wala overflow jaal hai hi nahi.

Chalo Example 3 par rule check karte hain: `0 0 9 9 -10`. Parities hain even, even, odd, odd, even. Evens 0, 0, -10 chhota pehle sort karne par -10, 0, 0 dete hain. Odds 9, 9 dete hain 9, 9. Line hai -10 0 0 9 9. Sahi.

Doosra lalchaane wala galat mod hai 2 alag sorts karna aur dishayein mila dena: evens bada pehle aur odds chhota pehle. Jaldi me rule padho to ye aasaan hai. Example 1 par ye 10 8 -2 -7 1 3 5 print karta hai. Dono groups sahi jagah hain, par har ek ulta hai. 2 sorts me baantna apne aap me galat nahi. Bas disha 2 jagah aa jaati hai, aur har jagah galti ka mauka hai.

**1 sort ya 2?** Sahi kiya jaaye to 2-sort wala tareeka bhi sahi hai: evens aur odds me baanto, evens upar sort karo, odds neeche, aur jodo. C++ me ye `std::partition` se evens ko aage le jaana hai, phir har hisse par `sort`, doosra `greater<long long>()` ke saath. Java me ye 2 lists aur 2 sorts hain. Keemat wahi O(n log n). 1-comparator wale tareeke ka 1 fayda hai: poora rule 1 function me baitha hai, to tum use haath se numbers ki jodiyon par test kar sakte ho, aur wo har us jagah lag jaata hai jo comparator leti hai, jaise `set` ya priority queue. Ye chapter comparators ke baare me hai, isliye references 1 use karte hain.

## Code likho

Rule saaf ho to code chhota hai. Pehle sanity checks:

- Kya odd test `x % 2 != 0` (ya `x & 1`) hai, kabhi `x % 2 == 1` nahi?
- Jab parities alag hon, kya even number pehle jaata hai?
- Kya 2 evens chhota pehle aur 2 odds bada pehle jaate hain?
- Kya C++ me `comp(x, x)` false hai?
- Java me kya array `Integer[]` hai, aur kya tum ghatav ki jagah `Integer.compare` use karte ho?
- Kya output ek string me banakar ek baar print hota hai?

[[code-tabs]]

C++ aur Java code line by line milte hain: numbers padho, 3-case comparator ke saath 1 sort, print. C++ ek chhote haath se likhe parser se padhta hai jo minus sign sambhalta hai. Java `StreamTokenizer` use karta hai jisme sirf digits aur `-` word characters hain, to har number string ki tarah wapas aata hai aur `Integer.parseInt` use `int` banata hai. C me `qsort` compare function me wahi 3 cases hain. Barabar numbers ke liye wo 0 lautata hai, kyunki C compare function ko 2 barabar items par 0 lautana hota hai.

> **Note:** Java me 8 · 10^4 numbers ko `Integer` objects me box karne me thoda time aur memory lagti hai, par limit se bahut kam. Laakhon numbers ke liye packed `long` key use karo aur primitive `long[]` sort karo.

## Jaancho aur seekho

Chalo code ko 5 cards par chalate hain: `7 -4 -3 2 0`. Hum har card ka padha jaana, sort, aur line ka banna dekhte hain.

[[visual:parity-dry-run]]

7 aur −3 odd hain; −4, 2 aur 0 even hain. Python trace −3 % 2 ko 1 dikhata hai, kyunki Python ka `%` 2 ka sign follow karta hai. Sort ke baad evens pehle chhote se bade aate hain: −4, 0, 2. Phir odds bade se chhote: 7, −3. Line hai −4 0 2 7 −3.

**Time complexity:** sort ke liye O(n log n) comparisons, n = 8 · 10^4 par lagbhag 1.3 · 10^6. Har comparison O(1) hai. Padhna aur print karna O(n) hai.

**Space complexity:** numbers aur output ke liye O(n).

Dilchasp observations:

- **Comparator sort ke andar disha badal sakta hai.** Doosra level ek group ke liye "chhota pehle" aur doosre ke liye "bada pehle" chalta hai.
- **`%` operator ka sign hota hai.** C++, Java, C aur JavaScript me remainder left number ka sign leta hai. Python me right number ka.
- **Comparator aur key ek hi rule ke 2 roop hain.** Jodi (parity, value ya −value) comparator ko sahi saabit karti hai, aur seedhe key ki tarah bhi use ho sakti hai.

Humne kaise test kiya:

- Brute force, 2 lists aur selection, har chhote test ko jaanchta hai.
- Zyada tar negative odd numbers wale tests `x % 2 == 1` pakadte hain.
- Jin tests me evens aur odds dono ulte order me hain wo galat disha pakadte hain.
- Sirf odds, sirf evens, sirf 6 alag values, aur ±10^9 ke paas ki values wale tests edges check karte hain.

Aam galtiyan:

- Odd ko `x % 2 == 1` se test karna.
- Odds ko chhote se bade sort karna.
- 0 ko odd, ya special case maanna.
- Aadat se Java comparator se `x - y` lautana. Yahan wo fit hota hai, par badi values par overflow hota hai.
- `int[]` wale `Arrays.sort` ko comparator dena.

Is chapter ke related problems: `sort-by-absolute` (har number se nikali value par comparator) aur `sort-by-digit-sum` (tie-break ke saath nikali hui key).

Interview follow-ups:

- **Agar O(1) extra memory ke saath in place karna ho aur tez bhi rakhna ho?** Pehle 2-pointer partition se evens ko aage le jao, O(n) me. Phir 2 hisson ko alag sort karo, har range par `std::sort` se.
- **Agar rule ho "3 ke multiples pehle"?** Wahi pattern: sign dhyan me rakh kar `x % 3 != 0` nikalo, ya 0 se 2 tak remainder paane ke liye `((x % 3) + 3) % 3` use karo.
- **Agar values 9 · 10^18 tak badi ho sakein?** Comparator `long long` aur `long` ke saath tab bhi chalta hai. Packed key `2 · 10^9 − x` fit nahi hogi, to comparator rakho.
- **Agar barabar numbers ko input order rakhna ho, jaise har card ki ek id bhi ho?** C++ me `stable_sort` use karo, ya input position ko aakhri level ki tarah jodo.

**Revision card:** 1 comparator, `ox = x % 2 != 0`; alag parities: even pehle; 2 evens: `x < y`; 2 odds: `x > y`; kabhi `x % 2 == 1` nahi, kyunki −3 % 2 −1 hai; O(n log n).

**Parity ko `x % 2 != 0` se test karo, aur ek comparator ko har group ke liye disha badalne do.**
