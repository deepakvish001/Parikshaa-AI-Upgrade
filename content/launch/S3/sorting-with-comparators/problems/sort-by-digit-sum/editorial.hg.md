## Samasya

**`n` ticket numbers ko unke digit sum se sort karo, sabse chhota pehle; jin numbers ka digit sum same ho wo chhote number se bade number ki taraf jaate hain. Unhe print karo.**

```
Input:
6
91 1000 23 5 110 14

Output:
1000 110 5 14 23 91
```

Digit sums ye hain: 91 ka 10, 1000 ka 1, 23 ka 5, 5 ka 5, 110 ka 2 aur 14 ka 5. To 1000 (sum 1) pehla hai aur 110 (sum 2) agla. Phir 3 numbers ka sum 5 hai: 5, 14 aur 23, chhote se bade. 91 (sum 10) aakhri hai.

## Samasya samjho

Sorting ek library call hai. Hamara kaam use sahi **rule** dena hai. Chalo rule dheere padhte hain.

- **Har number ki ek chhupi key hai: uska digit sum.** 507 ki key 5 + 0 + 7 = 12 hai. Key input me nahi hai. Hum use number se nikalte hain.
- **Rule ke 2 level hain.** Pehle digit sum, chhota pehle. Sirf jab sums barabar hon, tab number khud, chhota pehle.
- **Hum numbers print karte hain, keys nahi.** Key sirf order tay karti hai.
- **Numbers repeat ho sakte hain.** Agar 7 do baar aaye, to dono copies print hoti hain, ek ke baad ek. Barabar numbers ek jaise dikhte hain, to output phir bhi unique hai.

Hal ka dhaancha:

```
read n numbers -> work out each digit sum -> sort by (digit sum, number) -> print the numbers
```

> **Note:** Jab sort key item se calculate hoti hai, to code se pehle 2 sawaal poochho: item kitna bada ho sakta hai, aur 1 key me kitna kaam hai? Yahan item 10^18 tak hai aur 1 key me zyada se zyada 19 digit steps hain.

### Input ke sawaal

- Kitne numbers? **1 se 4 · 10^4 tak.**
- Kitne bade? **0 se 10^18 tak.** Asli jaal yahi hai. Sabse bada 32-bit `int` 2,147,483,647 hai, lagbhag 2 · 10^9. 10^18 jaise number ko 64 bits chahiye: C++ me `long long`, Java me `long`. Ye phir bhi 2^63 se neeche hai, lagbhag 9.2 · 10^18, to signed 64-bit type kaafi hai.
- Digit sum kitna bada? Sabse bada 999,999,999,999,999,999 ka hai: 18 nines, to 18 · 9 = 162. Sabse chhota 0 hai, number 0 ke liye. 10^18 ka khud digit sum 1 hai. Ek chhota `int` har key rakh leta hai.
- Leading zeros? **Nahi.** Har number aam tareeke se likha hai.

### Output ke sawaal

- Kya print karna hai? **`n` numbers 1 line me**, spaces se alag, sorted order me.
- Kya order unique hai? **Haan.** Jo 2 numbers dono levels par barabar hain wo barabar hi hain, to unhe badalne se dikhne me kuch nahi badalta.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhoti lists haath se sort karte hain.

**Example 1:** `91 1000 23 5 110 14` → `1000 110 5 14 23 91`.

**Kyun ye example?** Sabse chhote digit sum wale numbers sabse chhote numbers nahi hain: 1000 pehle aata hai aur 5 teesre number par. Isme same sum, 5, wala 3 ka ek group bhi hai, jo input me 23, 5, 14 ki tarah diya hai. Unhe 5, 14, 23 ki tarah aana hai, to input order tie ka rule nahi hai.

**Example 2:** `19 100000000000000009 109 28` → `19 28 109 100000000000000009`.

**Kyun ye example?** Saare 4 numbers ka digit sum 10 hai, to sirf doosra level faisla karta hai. Numbers ki tarah 19 < 28 < 109 < 100000000000000009. Text ki tarah "100000000000000009" < "109" < "19" < "28", kyunki text letter by letter compare hota hai. Ye example us code ko pakadta hai jo ties ko strings compare karke todta hai. Bada number 2^32 se bhi bahut upar hai.

**Example 3:** `1000000000000000000 0 999999999999999999` → `0 1000000000000000000 999999999999999999`.

**Kyun ye example?** Isme extremes hain. 0 ka digit sum 0 hai. 10^18, sabse bada allowed number, ka digit sum 1 hai. 999,999,999,999,999,999 10^18 se chhota hai par uska digit sum sabse bada hai, 162, to wo aakhir me aata hai. 32-bit numbers padhne wala code yahan toot jaata hai.

**Ties kitni baar hote hain?** Bahut baar, aur hum ise prove kar sakte hain. Key 0 se 162 tak ka ek poora number hai, to sirf 163 alag keys hain. 4 · 10^4 numbers ko 163 dabbon me daalo, har key ka 1 dabba. Agar har dabbe me zyada se zyada 245 numbers hote, to dabbe zyada se zyada 163 · 245 = 39,935 numbers rakhte, jo 4 · 10^4 se kam hai. To poore size ke test par kam se kam 1 key kam se kam 246 numbers ki hoti hai. Yahan ties koi corner case nahi; ye aam baat hain, aur doosra level asli kaam karta hai.

Har baar haath se humne kya kiya? Har number ke liye humne **pehle uska digit sum nikala**, aur phir jodiyan compare ki: chhota sum pehle; tie par chhota number pehle. Ye pair (digit sum, number) hai, level by level compare kiya hua, **lexicographic order** me.

Observations:

- Sort ko 2 numbers `a` aur `b` ke liye ek rule chahiye. Rule ye hai: `digitSum(a)` ko `digitSum(b)` se compare karo, phir `a` ko `b` se.
- Dono levels "chhota pehle" chalte hain, to apne built-in order ke saath ek pair `(digitSum, value)` bilkul hamara rule hai.
- Key me thoda kaam lagta hai. Sawaal ye hai ki wo kaam **kab** karein: har number ke liye ek baar, ya har comparison ke andar.

### Brute force

Seedha tareeka selection sort hai: jo number pehle aana chahiye wo dhoondho, print karo, hatao, aur dohraao.

```
while numbers are left:
    best = the first number left
    for each number x left:
        if (digitSum(x), x) < (digitSum(best), best):
            best = x
    print best and remove it
```

Ye saaf taur par sahi hai. Par isme lagbhag n · (n − 1) / 2 comparisons lagte hain, aur ye version har ek me 2 digit sums nikalta hai. n = 4 · 10^4 ke liye ye lagbhag 8 · 10^8 comparisons hain, har ek me 38 tak digit steps. Bahut zyada slow. Phir bhi chhote tests par checker ki tarah kaam ka hai.

### Optimal

Library sort lagbhag n · log2(n) comparisons karta hai: n = 4 · 10^4 ke liye log2(n) lagbhag 15 hai, to lagbhag 6 · 10^5 comparisons. Ab hum tay karte hain ki digit sums kahan nikale jaayein.

**1 key nikalna.** Digit sum ek chhote loop se aata hai. `x % 10` aakhri digit hai, aur `x /= 10` use hata deta hai. 507 ke liye: aakhri digit 7 hai, aur 507 50 ban jaata hai; phir 0, aur 50 5 ban jaata hai; phir 5, aur 5 0 ban jaata hai, to loop ruk jaata hai. Sum 7 + 0 + 5 = 12 hai. 10^18 tak ke number me zyada se zyada 19 digits hain, to 1 key me zyada se zyada 19 rounds lagte hain. Python me reference loop chhod deta hai: text ka har digit ek byte hai, aur '7' ka byte 55 hai, to har byte se 48 ghataane par digit mil jaata hai.

**Way 1: key comparator ke andar nikalo.** C++ me ye ek lambda hai jo dono taraf `digitSum` bulata hai:

```cpp
sort(v.begin(), v.end(), [](long long a, long long b) {
    int sa = digitSum(a), sb = digitSum(b);
    if (sa != sb) return sa < sb;
    return a < b;
});
```

Ye sahi hai. Har comparison 2 digit sums karta hai, har ek zyada se zyada 19 digits ka, to poora sort lagbhag 6 · 10^5 · 2 · 19, yaani karib 2.3 · 10^7 digit steps karta hai. Ye O(n log n · 19) hai, aur C++ me ek second se kaafi kam me chalta hai. To is samasya ke liye Way 1 theek hai.

**Way 2: har key ek baar nikalo, phir pairs sort karo.** Har number ke liye ek pair (digit sum, value) banao, phir pairs sort karo:

```cpp
vector<pair<int, long long>> rows;
rows.push_back({digitSum(value), value});
sort(rows.begin(), rows.end());
```

Ab digit sums me kul 4 · 10^4 · 19, lagbhag 7.6 · 10^5 steps lagte hain, sort se pehle ek baar. Har comparison sirf 2 chhote numbers dekhta hai. Ye O(n · 19 + n log n) hai. Hamare references Way 2 use karte hain.

Jab Way 1 bhi pass hota hai to Way 2 kyun? Kyunki keys hamesha itni sasti nahi hoti. Maan lo key hoti "number ke kitne divisors hain", 10^6 tak ke numbers ke liye. √x tak har d try karke divisors ginne me har key par lagbhag 1,000 steps lagte hain. Way 1 6 · 10^5 · 2 · 1,000, lagbhag 1.2 · 10^9 steps karta: bahut slow. Way 2 4 · 10^4 · 1,000, lagbhag 4 · 10^7 steps karta: fast. Rule: **agar key bhaari hai, to har item ke liye use ek baar nikalo aur pairs sort karo.**

> **Note:** Python ka `sort(key=...)` tumhare liye pehle se Way 2 karta hai: wo har item par key function ek baar bulata hai, results rakhta hai, aur unhi ko compare karta hai. Compare function ke saath `functools.cmp_to_key` Way 1 hai: function har comparison par chalta hai. Jab ho sake `key=` ko chuno.

**Ye strict weak ordering kyun hai?** `std::pair` ka `operator<` `.first` ko `<` se compare karta hai; sirf jab koi first chhota na ho tab wo `.second` ko `<` se compare karta hai. Koi cheez khud se pehle nahi jaati, kyunki `x < x` dono levels par false hai. Ye transitive hai, kyunki numbers ki ek fixed list ko level by level compare karna transitive hai, dictionary order ki tarah. Aur 2 pairs tabhi "tie" hain jab dono hisse barabar hon, aur barabari chain hoti hai. To pairs par plain `sort` safe hai. Way 1 ka lambda wahi rule likha hua hai: wo har level par `<` use karta hai aur aage sirf barabari par badhta hai.

**Java: ek record aur ek comparator.** Hum ek `record Item(int key, long value)` rakhte hain aur ek lambda se sort karte hain:

```java
Arrays.sort(items, (a, b) -> {
    if (a.key() != b.key()) return Integer.compare(a.key(), b.key());
    return Long.compare(a.value(), b.value());
});
```

`Integer.compare` aur `Long.compare` compare karke −1, 0 ya 1 return karte hain, to ye kabhi overflow nahi karte. Yahan `a.value() - b.value()` `long` me bhi khatarnak hota: 10^18 − 0 fit hota hai, par ye aadat tab toot jaati hai jab values negative ho sakti hain. Chain `Comparator.comparingInt(Item::key).thenComparingLong(Item::value)` wahi rule hai. Key har `Item` bante waqt ek baar nikalti hai, to ye Way 2 hai.

**Numbers padhna.** C++ me values `long long` me jaati hain. Java me `Long.parseLong` ya `long` accumulator wala haath se likha reader chalta hai. Ek jaal: Java ka `StreamTokenizer` numbers ko `double` ki tarah padhta hai, aur `double` sirf lagbhag 15 se 16 exact digits rakhta hai, to 999,999,999,999,999,999 galat aata. JavaScript me `Number` bhi ek `double` hai, to hum har value ko print ke liye text ki tarah aur compare ke liye `BigInt` ki tarah rakhte hain. Python ke integers ki koi limit nahi.

Chalo rule ko Example 2 par check karte hain. Pairs (10, 19), (10, 100000000000000009), (10, 109) aur (10, 28) hain. Saare pehle hisse 10 hain, to doosre hisse faisla karte hain, numbers ki tarah: 19, 28, 109, 100000000000000009. Sahi.

Ab lalchane wale galat mod.

Pehla galat mod hai sirf digit sum se sort karna aur ties sort par chhod dena. Python me `values.sort(key=digit_sum)` poora dikhta hai. **Lekin ye galat jawab deta hai!** Python ka sort stable hai, to barabar sums wale numbers apna input order rakhte hain. Example 1 me sum 5 wala group 23, 5, 14 ki tarah aata hai, input order, 5, 14, 23 ki jagah. C++ me plain `sort` to stable bhi nahi, to ties kisi bhi order me aa sakte hain. Tie ka rule statement ka hissa hai, to use key ka hissa hona chahiye.

Doosra galat mod hai numbers ko strings rakhna aur ties ko string comparison se todna. Ye natural lagta hai, kyunki digit sum text se aasaani se padh lete hain. Par text letter by letter compare hota hai: "109" < "19", kyunki doosre letter par '0' < '9'. Tab Example 2 100000000000000009 109 19 28 print karta hai. Agar strings rakhni hain, to pehle length se compare karo aur phir text se; bina leading zeros wale numbers ke liye ye values compare karne jaisa hi hai.

Teesra galat mod hai 32-bit `int` ya `unsigned int` me padhna. 10^18 4,294,967,295 se bahut upar hai, to value ghoom kar wrap ho jaati hai aur uski key aur print hua number dono galat hote hain. Example 3 me aisa code 999,999,999,999,999,999 ki jagah 2808348671 print karta hai.

> **Note:** Jo value statement me fit hoti hai wo hamesha tumhare type me fit nahi hoti. `int` likhne se pehle sabse badi input value ko 2,147,483,647 se milao. Usse bada kuch bhi ho to C++ me `long long` aur Java me `long` chahiye.

## Code likho

Pehle sanity checks:

- Kya har value 64 bits me rakhi hai: C++ me `long long`, Java me `long`, JavaScript me `BigInt` ya text?
- Kya 0 ka digit sum 0 hai? (`while (x > 0)` loop turant 0 deta hai.)
- Kya key har number ke liye ek baar nikalti hai, har comparison me nahi?
- Kya levels **digit sum, phir value** hain, dono chhota pehle, aur kya value number ki tarah compare hoti hai?
- Java me kya comparator `Integer.compare` aur `Long.compare` use karta hai, subtraction nahi?
- Kya output 1 string me banakar ek baar print hota hai?

[[code-tabs]]

C++ aur Java solutions milte hain: ek number padho, uska digit sum ek baar nikalo, pair rakho, sort karo, aur values print karo. C++ me `pair<int, long long>` ko pehle se sahi order pata hai, to `sort` ko lambda nahi chahiye. Java me ek `record` 2 hisse rakhta hai aur lambda unhe compare karta hai. C solution key aur `long long` value ke saath ek `struct` rakhta hai, aur uska `qsort` compare function har level par −1, 0 ya 1 return karta hai.

## Jaancho aur seekho

Chalo code ko 5 numbers par chalate hain: `46 300 7 1000 25`. Hum dekhte hain har pair kaise banta hai, sort, aur output.

[[visual:digit-sum-dry-run]]

Pairs (10, 46), (3, 300), (7, 7), (1, 1000) aur (7, 25) hain. Sort ke baad: (1, 1000), (3, 300), (7, 7), (7, 25), (10, 46). Sum 7 wale 2 numbers value se lagte hain, 7 pehle 25 baad me. Output 1000 300 7 25 46 hai.

**Time complexity:** keys nikalne me O(n · 19) aur sort ke liye O(n log n) comparisons, har ek O(1). n = 4 · 10^4 ke liye ye lagbhag 7.6 · 10^5 digit steps aur 6 · 10^5 comparisons hain.

**Space complexity:** pairs aur output ke liye O(n).

Dilchasp observations:

- **Key calculate hoti hai, di nahi jaati.** Kai sorting problems key ko item ke andar chhupa dete hain: digit sum, length, ginti. Pehle use dhoondho.
- **Key kab nikalte ho, ye maayne rakhta hai.** Comparator ke andar uski keemat lagbhag 2 · n log n baar chukani padti hai; pehle se nikali ho to sirf n baar.
- **Text wale numbers value wale numbers se alag sort hote hain.** Lengths alag hain, to "109" < "19" bhale hi 19 < 109.

Humne kaise test kiya:

- Brute force, ek selection sort jo text se digit sums nikalta hai, ne har chhota test check kiya.
- Jin tests me bahut saare numbers ka 1 digit sum hai, random order me, wo input order par chhode gaye ties ko pakadte hain.
- Jin tests me tie wale numbers ki lengths alag hain, wo text ki tarah compare kiye ties ko pakadte hain.
- 10^17 se 10^18 tak ki values wale tests 32-bit padhai ko pakadte hain.

Aam galtiyan:

- Numbers ko `int` me padhna.
- Sirf digit sum se sort karna.
- Tie wale numbers ko strings ki tarah compare karna.
- 18 digit numbers Java ke `StreamTokenizer` se padhna, jo unhe `double` bana deta hai.
- Bhaari key function ko comparator ke andar bulana.

Is chapter ke related problems: `sort-words-by-length` (ek aur calculate ki hui key, word ki length) aur `word-frequency-rank` (aisi key jo sort se pehle ginte ho).

Interview follow-ups:

- **Agar digit sums bade se chhote jaane chahiye, par ties phir bhi chhota pehle?** Pair (−digit sum, value) use karo, ya Java me sirf pehle `Integer.compare` ki 2 sides badal do.
- **Agar har number me 10^5 tak digits ho sakte hain?** Tab wo kisi built-in type me fit nahi hote. Unhe strings rakho. Key phir bhi digits ka sum hai. Ties ke liye pehle length compare karo, phir text.
- **Agar sirf sabse chhoti key wale k numbers chahiye?** C++ me pairs par `partial_sort` ya `nth_element` use karo, ya size k ka heap, lagbhag O(n log k) me.
- **Kya stable sort doosre level ki jagah le sakta hai?** Haan, 2 passes ke saath. Pehle saare numbers value se sort karo. Phir unhe dobara sort karo, sirf digit sum se, stable sort ke saath: C++ me `stable_sort`, ya Python ka `sort`. Doosra pass barabar sums ko pehle pass ke order me rakhta hai, jo value ka order hai. Result pair se sort karne jaisa hi hai. Ye slow hai aur galti karna aasaan hai, to ise sirf tab use karo jab levels alag jagah se aate hon, jaise jab pehla order pehle se diya ho.
- **Agar key base 2 me digit sum ho, yaani 1 bits ki ginti?** Use ek baar C++ me `__builtin_popcountll` se ya Java me `Long.bitCount` se nikalo. Baaki solution nahi badalta.

**Revision card:** har number ke liye ek baar pair (digit sum, value) banao, value 64 bits me, aur pairs sort karo; ties value se number ki tarah jaate hain, kabhi input order se ya text ki tarah nahi.

**Bhaari key har item ke liye ek baar nikalo, use item ke saath rakho, aur library sort ko pairs compare karne do.**
