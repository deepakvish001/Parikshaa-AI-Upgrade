## Samasya

**`n` readings di hain, har ek koi bhi 32-bit signed integer. Sabse badi absolute value wali reading ki position (tie par sabse pehli), khud reading, aur uski absolute value print karo.**

```
Input:
4
2147483647 -2147483648 5 -2147483647

Output:
2 -2147483648 2147483648
```

-2147483648 0 se 2147483648 door hai. Ye 2147483647 se 1 zyada hai, jo sabse bada positive 32-bit value hai. To reading 2 sabse tez spike hai, aur uski absolute value, 2147483648, ek aisa number hai jo 32-bit `int` rakh nahi sakta.

## Samasya samjho

Seedha code par mat koodo. Running maximum wo pehla loop hai jo har koi seekhta hai. Ye problem us 1 value ke baare me hai jahan aam loop toot jaata hai. Chalo statement dheere se padhte hain aur har fact nikaalte hain.

Statement ko hisson me todo:

- **Readings 32-bit signed integers hain.** -2147483648 se 2147483647 tak koi bhi value aa sakti hai, aur statement kehta hai ki sabse negative wali sach me aati hai.
- **"Sabse tez" ka matlab "0 se sabse door".** To hum absolute values compare karte hain: -40 aur 40 barabar tez hain.
- **Tie sabse pehli reading ko jaata hai.** Agar 2 readings 0 se barabar door hain, to chhoti position wali jeetti hai.
- **Output me 3 numbers hain.** Position, 1 se ginti, reading jaisi likhi thi, aur uski absolute value.
- **Absolute value 2147483648 ho sakti hai.** Constraints saaf kehte hain: ye 32-bit signed integer me nahi aati.

Solution ka shape, use jaanne se pehle hi:

```
read n and the readings -> 1 pass keeping the best (position, reading, absolute value) -> print the 3 numbers
```

> **Note:** Ye chapter language traps ke baare me hai. Yahan loop utna hi saada hai jitna loop ho sakta hai. Lubhaane wale galat solutions loop par fail nahi hote. Wo 1 akeli value, -2147483648, par fail hote hain, jahan C++ ya Java me `int` ki absolute value lena safe nahi hai.

### Input ke baare me sawaal

- Kitni readings? **8 · 10^4 tak.** Koi bhi O(n) pass turant hai. Input padhna hi zyaada time leta hai.
- Readings kitni badi hain? **Poori 32-bit range.** Har reading `int` me aati hai. Uski absolute value har reading ke liye `int` me aati hai, sirf 1 ko chhodkar: -2147483648.
- Wo 1 value special kyun hai? 32-bit signed `int` 2^32 values rakhta hai: 2^31 negative, 0, aur 2^31 - 1 positive. Positive se 1 negative value zyada hai. To -2147483648 ka `int` ke andar koi positive saathi nahi.

### Range tedhi kyun hai

`int` value ko 32 bits me two's complement naam ki scheme se store karta hai. Top bit ka weight +2^31 ki jagah -2^31 hai, aur baaki 31 bits ke apne aam positive weights hain. To sabse chhoti value akela top bit hai: -2^31 = -2147483648. Sabse badi top ko chhodkar har bit hai: 2^31 - 1 = 2147483647. Kisi value ko negate karne ke liye machine har bit flip karti hai aur 1 jodti hai. -2147483648 par try karo: flip karne se 2147483647 milta hai, aur 1 jodne par wapas -2147483648 par wrap ho jaata hai. Value khud apna negation hai. Neeche ke har galat jawab ke peeche poori kahaani yahi hai.

### Output ke baare me sawaal

- Tie par kaunsi position? **Sabse chhoti.** Sample 1 me position 2 wala -40 position 4 wale 40 ko harata hai.
- Absolute value kis type me print karte hain? **64-bit type me.** C++ me `long long`, Java me `long`.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se solve karte hain, aur dekhte hain ki hamare haath kya karte hain.

**Example 1:** `12 -40 7 40 -3 25` → `2 -40 40`.

**Kyun ye example?** Isme -40 aur 40 ke beech tie hai, aur pehla wala negative hai. Jo program tie par best badalta hai, ya sign bhool jaata hai, wo `4 40 40` print karta hai.

**Example 2:** `2147483647 -2147483648 5 -2147483647` → `2 -2147483648 2147483648`.

**Kyun ye example?** Isme `int` ke kinaaron ki 4 values hain. Jeetne wali wo 1 value hai jiski absolute value `int` me nahi aati, aur uske baad chhoti readings hain jinhe ek toota program use hataane deta hai.

**Example 3:** `-9 4 9 -9 0` → `1 -9 9`.

**Kyun ye example?** 3 readings 9 par tie hain, unme se 2 to same value -9 hain. Sirf position unhe alag karti hai, aur pehli wali jeetni chahiye.

Hamare haathon ne kya kiya? Hum left se right chale. Har reading ke liye humne dimaag me sign hataaya aur size ko ab tak ke best se compare kiya. Best sirf tab badla jab naya size strictly bada tha.

Observations:

- Humein sirf ab tak ka best yaad rakhna hai: uski position, uski reading aur uski absolute value.
- "Strictly bada" hi tie rule hai. Barabar size best ko nahi badalna chahiye.
- Dimaag me -2147483648 ki absolute value bas 2147483648 hai. 32-bit `int` me nahi.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hamein pakka bharosa ho, seedha definition se.

```
for each position i:
    i is the answer if
        no reading j is further from 0 than reading i, and
        no earlier reading j (j < i) is exactly as far from 0
    print the first such i
```

Ye har reading ke liye har doosri reading ke saath definition check karta hai. Python me hum distances ko exact squares, `x * x`, ki tarah compare kar sakte hain, bina kisi overflow ke. Par ye O(n^2) hai, 8 · 10^4 readings ke liye lagbhag 6.4 · 10^9 comparisons, bahut dheema. Ise hum chhote tests ke checker ki tarah rakhte hain.

### Optimal

Running best ke saath 1 pass:

```
best_abs = -1, best = 0, best_i = 0
for i = 1 .. n:
    a = |reading i|            (computed so that 2147483648 is possible)
    if a > best_abs:           strictly bigger
        best_i = i, best = reading i, best_abs = a
print best_i, best, best_abs
```

Ye sahi kyun hai? `best_abs` -1 se shuru hota hai, har absolute value se neeche, isliye reading 1 hamesha pehla best banti hai. Uske baad best sirf strictly badi absolute value par jaata hai. To loop ke baad `best_abs` sabse badi absolute value hai, aur `best_i` pehli position hai jo wahan pahunchi: same absolute value wali baad ki reading `a > best_abs` me fail hoti hai aur kuch nahi badalti. Ye theek sabse pehli sabse tez reading hai. Har step O(1) hai.

Poori mushkil line `a = |reading i|` me hai. Yahan har language kaatti hai.

Kya hum -2147483648 ko ek `if` ke saath special case bana sakte hain? Bana sakte hain, aur wo kaam karega. Par special cases agli baar bhoolna aasaan hai, aur yahi trap doosre roopon me aata hai: `-x`, `x * -1`, `0 - x`. Behtar hai wo 1 rule seekhna jo in sabko hata deta hai: result overflow ho sake usse pehle arithmetic kaafi chaude type me karo.

**Java trap: `int` par `Math.abs`.** Ye raha lubhaane wala galat mod. Ek Java programmer jaanta hai ki absolute value 2147483648 ho sakti hai, isliye wo `a` ko `long` banaata hai:

```
long a = Math.abs(x);
```

Dekhne me safe lagta hai. **Lekin ye galat jawab deta hai!** Sample 2 par program `1 2147483647 2147483647` print karta hai. Ye kabhi -2147483648 nahi chunta.

Kyun? Java pehle right side evaluate karta hai. `x` ek `int` hai, isliye Java `Math.abs` ka `int` version bulaata hai. Wo version negative `x` ke liye `-x` return karta hai, `int` me nikaala hua. -2147483648 ke liye `-x` overflow hota hai: sahi jawab 2147483648 top se 1 aage hai, aur Java neeche ki taraf wrap hokar -2147483648 par aata hai. Java documentation khud ye kehta hai: `Math.abs(Integer.MIN_VALUE)` `Integer.MIN_VALUE` hai, ek negative number. Uske baad hi toota hua value `long` me widen hota hai. To `a` -2147483648 hai, har doosri absolute value se chhota, aur sabse tez reading sabse kamzor dikhti hai. Hamari machine par:

```
Math.abs(Integer.MIN_VALUE)       -> -2147483648
-Integer.MIN_VALUE                -> -2147483648
(long) Math.abs(Integer.MIN_VALUE) -> -2147483648
Math.abs((long) Integer.MIN_VALUE) -> 2147483648
```

Fix order hai: pehle widen karo, phir absolute value lo. `Math.abs((long) x)` `long` version bulaata hai, jahan 2147483648 aaraam se aata hai. Ek aur option `Math.absExact(x)` hai (Java 15 aur baad me). Ye bhi sahi value nahi deta, par zor se fail hota hai: hamari machine par isne `ArithmeticException: Overflow to represent absolute value of Integer.MIN_VALUE` throw kiya. Zor se fail hona chupchaap galat value se kahin aasaan pakda jaata hai.

> **Note:** Yahi trap saade negation me chhupa hai. `int` `x` ke liye `-x` bhi `int` me nikalta hai, isliye `long a = x < 0 ? -x : x;` me wahi bug hai. `-(long) x` likho, taaki minus `long` par lage.

**C++ trap: `abs(INT_MIN)`.** C++ me `int` par `abs(x)` ek `int` return karta hai. `INT_MIN` ke liye sahi jawab fit nahi hota, aur C++ me signed overflow undefined behaviour hai. Hamari machine par GCC ke saath `abs(INT_MIN)` ne sanyog se -2147483648 diya, Java ki tarah. Par undefined ka matlab hai compiler maan sakta hai ki ye kabhi nahi hota, aur optimised program phir aise behave kar sakta hai jise koi ek value nahi samjhaati. Ye test mat karo ki ye kya karta hai; isse bacho. Safe form hai `llabs((long long)x)`, ya `std::abs((long long)x)`, jo `long long` overload chunta hai.

`fabs(x)` ka kya? Ye pehle `int` ko `double` me badalta hai, aur `double` 2147483648 ko exact rakhta hai, isliye value sahi hai. Par ab result `double` hai, aur use `cout` se print karne par `2.14748e+09` milta hai, jo ek alag wajah se galat jawab hai. Use wapas integer type me badalna galti karne ka 1 aur step jodta hai. Integers ke saath raho: `llabs((long long)x)` exact hai, chhota hai aur saade number ki tarah print hota hai.

**C++ trap: 64-bit value ko wapas `int` me rakhna.** Kuch programmers sahi widen karte hain aur phir bhi haarte hain. Hamare doosre galat version me `a` `llabs((long long)x)` se nikalta hai, jo sahi hai, par ab tak ka best ek `int` hai:

```
int best_abs = -1;
...
if (a > best_abs) { ...; best_abs = a; }
```

-2147483648 ke liye `a` 2147483648 hai, aur use `int best_abs` me rakhne se -2147483648 milta hai. C++20 me ye conversion modulo 2^32 wrap hone ki tarah defined hai; GCC pehle bhi yahi karta tha. To ab best ki absolute value negative hai, aur bilkul agli reading, kam se kam 0 wale kisi bhi `a` ke saath, use hata deti hai. Sample 2 par us program ne `4 -2147483647 2147483647` print kiya: aakhri reading ne jagah le li. Har variable jo 2147483648 rakh sakta hai 64-bit hona chahiye, sirf pehla nahi.

> **Note:** `-Wall -Wextra -Wconversion` ke saath compile karo. Tab GCC warn karta hai jab ek `long long` chupchaap `int` me rakha jaata hai. Ye `int` par `abs(x)` ke baare me warn nahi kar sakta, kyunki wo legal call hai; wo aadat tumhari honi chahiye.

**Tie trap.** Aakhri galat version me har type sahi hai par wo `a >= best_abs` likhta hai. Tie par wo baad wali reading par chala jaata hai. Sample 1 par wo `2 -40 40` ki jagah `4 40 40` print karta hai, aur sample 3 par position 4 chunta hai. Rule "tie par sabse pehli" theek "sirf strictly bade par badlo" hai.

**Python aur JavaScript.** Python integers ka koi fixed size nahi, isliye `abs(-2147483648)` bina kisi trap ke 2147483648 hai. JavaScript me numbers doubles hain, jo 2^53 tak ka har integer exact rakhte hain, isliye `Math.abs(-2147483648)` bhi 2147483648 hai. Trap fixed-size integer types ka hai, isiliye C++ aur Java me ye kaatta hai.

**C.** `<stdlib.h>` se `llabs((long long)x)`, aur `%lld` se print karo.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya absolute value se pehle reading widen hoti hai: C++ me `llabs((long long)x)`, Java me `Math.abs((long) x)`?
- Kya best absolute value bhi 64-bit hai, `int` nahi?
- Kya test strictly `a > best_abs` hai, taaki tie pehli reading rakhe?
- Kya `best_abs` har sambhav absolute value se neeche shuru hota hai (-1 kaam karta hai, kyunki har absolute value kam se kam 0 hai)?
- Kya reading apne sign ke saath print hoti hai, aur position 1 se gini jaati hai?

[[code-tabs]]

C++ code har reading ko `int` ki tarah padhta hai, `long long a = llabs((long long)x)` nikaalta hai, aur `best_abs` ko `long long` rakhta hai. Java code `long a = Math.abs((long) x)` nikaalta hai aur `long bestAbs` rakhta hai. Python version saada `abs` use karta hai, aur neeche ka dry run use follow karta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalaate hain aur best ko badalte dekhte hain.

[[visual:spike-dry-run]]

Reading 1 12 hai, absolute value 12. Best -1 tha, isliye 12 best banta hai. Reading 2 -40 hai, absolute value 40, strictly bada: best position 2 par jaata hai. Reading 3 7 hai, chhota. Reading 4 40 hai, absolute value 40: barabar, bada nahi, isliye best -40 par rehta hai. Reading 5 -3 aur reading 6 25 hai, dono chhote. Hum `2 -40 40` print karte hain.

Ab sample 2 ko galat Java version me socho. Reading 1, 2147483647, best banti hai. Reading 2, -2147483648, ko `Math.abs` se `a = -2147483648` milta hai, jo bada nahi, isliye wo skip hoti hai. Readings 3 aur 4 2147483647 se chhoti hain. Program `1 2147483647 2147483647` print karta hai, sach se 1 kam.

### Apni machine par ise kaise pakdo

Ye bug theek 1 value me rehta hai, isliye random tests ise lagbhag kabhi nahi pakadte: ek random 32-bit value 4294967296 me 1 chance se -2147483648 hoti hai. Kinaaron ko jaan-boojh kar test karo. Ek chhoti file rakho jisme `-2147483648`, `-2147483647`, `2147483647` aur `0` alag alag order me hon, aur absolute value lene wala har solution us par chalao. Agar jawab kabhi negative absolute value dikhaaye, ya -2147483648 ko skip kare, to `int` par `Math.abs` ya `abs` dhoondho, ya aisa `int` jo result rakhta hai.

**Time complexity:** O(n). Har reading 1 absolute value aur 1 comparison leti hai.

**Space complexity:** O(1). Sirf ab tak ka best rakha jaata hai; readings store nahi hoti.

Dilchasp observations:

- **`int` range symmetric nahi hai.** Positive values se 1 negative value zyada hai, isliye sabse negative ko negate karne par uske paas jaane ki jagah nahi.
- **Operation ke baad widen karna bahut der hai.** `(long) Math.abs(x)` aur `long a = Math.abs(x)` dono us value ko widen karte hain jo pehle hi toot chuki hai. Cast operation se pehle aana chahiye.
- **Badi value jahan jahan jaati hai, har jagah chaudi honi chahiye.** `a` ko 64 bits me nikaalna madad nahi karta agar `best_abs` `int` hai.
- **Kinaare ki values ko haath se bane tests chahiye.** 4294967296 me 1 buri value sanyog se kabhi nahi dikhti.
- **Languages alag shor ke saath fail hoti hain.** Java chupchaap wrap karta hai, `Math.absExact` throw karta hai, C++ undefined behaviour deta hai, aur Python aur JavaScript bas sahi karte hain. Jaano ki tum kisme likh rahe ho, aur wo kinaare par kya karti hai.

Humne ise kaise test kiya:

- Brute force ne, jo Python me exact squares compare karta hai, har chhota test check kiya.
- Samples me tie wala case aur `int` ki saari 4 edge values hain.
- Kai tests -2147483648 ko shuru me, beech me, end me, aur lagaatar 2 baar rakhte hain.
- -2147483648 pehle aur uske baad chhoti readings wale tests us `int` best ko pakadte hain jo hata diya jaata hai.
- Jahan har reading `v` ya `-v` hai wo tests us tie ko pakadte hain jo baad wali reading par chala jaata hai.
- Poori range ke random tests check karte hain ki aam values ab bhi kaam karti hain.

Aam galtiyan:

- `int` par `Math.abs(x)` ya `abs(x)`, tab bhi jab result `long` me jaata hai.
- Negative `x` ke liye `int` par `-x`.
- Best absolute value ko `int` me rakhna.
- `>` ki jagah `>=`, jo tie ko baad wali reading par le jaata hai.
- Absolute value ko `%d` se ya `int` me print karna.

Is chapter ki related problems: `product-limit-check` (product me overflow, jahan fix bhi operation se pehle widen karna hai) aur `safe-midpoint-search` (`l + r` me overflow, jo type ki jagah formula badalkar bachaaya jaata hai).

Interview follow-ups:

- **Agar tumhe 32-bit integers me hi rehna ho to?** Uski jagah "negative absolute values" compare karo. Kisi bhi `int` `x` ke liye value `x < 0 ? x : -x` `-|x|` hai, aur ye hamesha `int` me aati hai, kyunki har positive value ka ek negative saathi hai. Sabse bada `|x|` sabse chhota `-|x|` hai. Sirf print ke waqt `|x|` dikhaane ke liye 64 bits me badlo.
- **Agar task 0 ke sabse paas wali reading maange to?** Test ko `a < best_abs` me palto aur `best_abs` ko har sambhav value se upar shuru karo, jaise 64-bit variable me 2147483649. Widen karne ka wahi rule lagta hai.
- **Agar readings 64-bit (`long long`, `long`) hon to?** Tab wahi trap upar chala jaata hai: `llabs(LLONG_MIN)` undefined hai aur `Math.abs(Long.MIN_VALUE)` negative hai. Koi aur chauda standard type nahi, isliye "negative absolute value" trick, GCC me `__int128`, ya zor se fail hone ke liye `Math.absExact` use karo.
- **Agar sabse tez aur sabse kamzor reading ka antar print karna ho to?** 2 `int` values ka antar 4294967295 tak ja sakta hai, isliye wo bhi overflow hota hai. Ghataane se pehle dono readings widen karo: C++ me `(long long)hi - lo`, Java me `(long) hi - lo`.

**Revision card:** -2147483648 ki absolute value 2147483648 hai, `INT_MAX` se 1 aage. Java `Math.abs(Integer.MIN_VALUE)` -2147483648 return karta hai, aur C++ `abs(INT_MIN)` undefined hai. Pehle widen karo: `llabs((long long)x)`, `Math.abs((long) x)`, aur use rakhne wala har variable 64-bit rakho. "Tie par sabse pehli" ke liye sirf strictly bade par badlo.

**Pehle cast karo, phir absolute value lo: sabse negative int ka koi positive judwa nahi.**
