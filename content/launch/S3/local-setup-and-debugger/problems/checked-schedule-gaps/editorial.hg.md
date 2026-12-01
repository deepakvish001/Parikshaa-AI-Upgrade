## Samasya

**Kisi bhi order me `n` alag ping times diye hain; unhe sort karo aur 2 padosi pings ke beech ka sabse bada gap print karo, us gap wali pehli pair ke 2 times ke saath.**

```
Input:
6
70 -5 40 -30 75 25

Output:
30 -5 25
```

Time order me pings -30, -5, 25, 40, 70 aur 75 hain. Padosiyon ke beech ke gaps 25, 30, 15, 30 aur 5 hain. Sabse bada gap 30 hai, aur ye 2 baar aata hai: -5 se 25 tak, aur 40 se 70 tak. Time me in pairs me se pehli -5 aur 25 hai.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Log time order me nahi hai.** Pings 2 radio links se aaye, isliye input ke order ka koi matlab nahi.
- **Khamoshi time me ek ke baad ek aane wale 2 pings ke beech hoti hai.** Unke beech koi aur ping nahi ho sakta. To hum timeline par padosiyon ki tulna karte hain, input ke padosiyon ki nahi.
- **Times negative ho sakte hain.** Switch-on se pehle ke test run ka ping negative time wala hai. Gap phir bhi "baad wala time minus pehle wala time" hai, hamesha positive.
- **Saare times alag hain.** Statement iska vaada karta hai. To har gap kam se kam 1 hai.
- **Tie time me pehli pair ko jaata hai.** Agar 2 khamoshiyan barabar lambi hon, to hum pehle wali print karte hain.

Hal pata nahi, par dhaancha pata hai:

```
read the times -> sort -> look at each pair of neighbours -> keep the first largest gap -> print
```

> **Note:** "Saare times alag hain" input ke baare me ek vaada hai. Ek dhyaan rakhne wala program aise vaade ko `assert` se check kar sakta hai jab tum use apni machine par test karte ho. Agar check kabhi fail ho, to tumhe pata chalta hai ki tumhari apni test file tooti hai, ya tumne statement galat padha, judge ke "wrong answer" kehne se bahut pehle.

### Input ke sawaal

- Kitne pings? **2 se 10^5 tak.** 10^5 numbers sort karna kuch milliseconds leta hai.
- Ek time kitna bada? **-2 · 10^9 se 2 · 10^9 tak.** Har time `int` me aata hai, jiski limit 2147483647 hai.
- Ek gap kitna bada? Yahi jaal hai. Sabse bada gap 2 · 10^9 - (-2 · 10^9) = 4 · 10^9 hai, `int` ki limit ka lagbhag dugna. To gap ko C++ me `long long` aur Java me `long` chahiye, bhale har time `int` me aata ho.

### Output ke sawaal

- Kya print hota hai? **1 line, 3 numbers**: gap, pehli pair ka pehla time aur baad wala time.
- Kya print hue times negative ho sakte hain? **Haan.** Sirf gap hamesha positive hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** `70 -5 40 -30 75 25` → `30 -5 25`.

**Kyun ye example?** Input shuffled hai, isliye input ke padosiyon ki tulna bekaar hai: 70 aur -5 time me padosi nahi. Isme negative times hain. Aur sabse bada gap 2 baar aata hai, to "pehli pair" wala niyam jawab tay karta hai.

**Example 2:** `-2000000000 2000000000 1500000000` → `3500000000 -2000000000 1500000000`.

**Kyun ye example?** Har time `int` me aata hai, par -2000000000 se 1500000000 tak ka gap 3500000000 hai, jo nahi aata. Jo program `int` me ghataata hai use yahan negative number milta hai aur wo galat gap chunta hai.

**Example 3:** `10 1 7 4` → `3 1 4`.

**Kyun ye example?** Sort ke baad times 1, 4, 7, 10 hain, aur saare 3 gaps barabar hain. Har pair "sabse badi" hai, to sirf tie wala niyam jawab chunta hai: pehli pair, 1 aur 4.

Humne haath se kya kiya? Humne pehle **times ko badhte order me likha**. Phir **line par baayein se daayein chale** aur har kadam naapa. Humne ab tak ka sabse bada kadam rakha, aur jab baad ka kadam sirf barabar tha, to humne apna faisla nahi badla.

Observations:

- Jis khamoshi ke andar koi ping nahi, wo hamesha sorted list ke 2 padosiyon ke beech hoti hai. Agar 2 pings padosi nahi, to unke beech koi ping hai, to wo 1 khamoshi nahi balki 2 ya zyada hain.
- To sort ke baad theek `n - 1` candidate gaps hain.
- "Pehli rakho" ka matlab: best tabhi badlo jab gap **sach me** bada ho.

### Brute force

Pehle bina sort ke kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Har time `x` ke liye time me agla ping wo sabse chhota time hai jo `x` se bada hai.

```
best = none
for x in all times, in increasing order:
    y = the smallest time bigger than x     (scan all n times)
    if there is no such y: skip
    if best is none or y - x > best.gap:
        best = (y - x, x, y)
print best
```

Ye definition ko seedha follow karta hai: `y` ke chunaav se pair `(x, y)` ke beech koi ping nahi. `x` ko badhte order me try karna aur sirf "bada" hone par badalna pehli pair ko rakhta hai. Par `n` times me se har ek ke liye ye saare `n` times scan karta hai, to ye O(n^2) hai: 10^5 pings ke liye 10^10 steps. Hum ise chhote tests ke checker ki tarah rakhte hain.

> **Note:** "`x` se bada sabse chhota time" theek wahi time hai jo sorted list me `x` ke turant baad aata hai. Brute force use baar-baar dhoondhta hai. Ek baar sort karna har aisi pair ko saath-saath rakh deta hai.

### Optimal

Ye raha plan.

```
sort t
best = 0, a = 0, b = 0
for i = 1 to n - 1:
    assert t[i] != t[i - 1]        # the promise: all times different
    g = t[i] - t[i - 1]            # a 64-bit subtraction
    if g > best: best = g, a = t[i - 1], b = t[i]
print best, a, b
```

Ye sahi kyun hai? Sort ke baad `t[i - 1]` aur `t[i]` time me padosi hain, aur har khamoshi in `n - 1` pairs me se ek hai, jaisa humne dekha. Loop unhe sabse pehle se sabse baad tak dekhta hai. `best` 0 se shuru hota hai, aur har gap kam se kam 1 hai kyunki times alag hain, to pehla gap use hamesha badal deta hai. Uske baad `best` tabhi badalta hai jab gap sach me bada ho. To jab 2 pairs sabse bada gap share karti hain, pehle wali pehle aati hai, `best` set karti hai, aur baad wali, sirf barabar hone se, use nahi badalti.

Sort ke baad "pehli pair" ka matlab kya hai? Statement kehta hai "time me sabse pehle wali". Sort ke baad list me zyada baayein wali pair ke dono times zyada daayein wali pair se chhote hain, to "time me pehle" aur "loop me pehle" ek hi baat hai. Isiliye tie wala niyam loop me itni aasaani se baith jaata hai. Agar statement log ke order me pehli pair maangta, to sort wo order kho deta, aur hume (time, log me position) ki pairs sort karni padti aur tie par positions ki tulna karni padti.

Ab lalchaane wala galat mod. Input pehle se hi times ki list hai, aur "padosi" sunne me "list me saath-saath" jaisa lagta hai. To koi sort chhod deta hai aur har time ki tulna log me usse pehle wale se karta hai. Example 1 par input ki pairs (70, -5), (-5, 40), (40, -30), (-30, 75) aur (75, 25) hain. Unki doori 75, 45, 70, 105 aur 50 hai. Program `105 -30 75` print karta hai. **Lekin ye galat jawab deta hai!** -30 aur 75 ke beech 4 aur pings hain, to wo khamoshi hai hi nahi. Log ka order wo order hai jisme radios ne pings pahunchaaye, time ka order nahi.

Doosra galat mod type ka hai. Har time `int` me aata hai, to `vector<int>` aur `int g = t[i] - t[i - 1]` theek lagte hain. Example 2 par sorted times -2000000000, 1500000000 aur 2000000000 hain. Pehla gap 3500000000 hona chahiye. `int` me ye 2^32 = 4294967296 se ghoom jaata hai aur 3500000000 - 4294967296 = -794967296 ban jaata hai. Ye ab tak ke best se kam hai, to ignore ho jaata hai. Doosra gap, 500000000, fit hota hai, aur jawab ban jaata hai: `500000000 1500000000 2000000000`. Kuch crash nahi hota. C++ me signed overflow undefined behaviour hai, to compiler wrap ka vaada bhi nahi karta. Sirf type `long long` ise sahi banata hai. Ye bhi dhyaan do ki theek 2^31 = 2147483648 ka gap, `int` limit se 1 zyada, pehle hi ise tod deta hai; hamare edge tests me ye case hai.

Teesra galat mod 1 character ka hai: `if (g >= best)`. Ye maasoom lagta hai, aur zyaadatar inputs par sabse bada gap akela hota hai, to ye paas ho jaata hai. Example 1 par 40 se 70 tak ka gap 30 best ke barabar hai, `>=` true hai, aur ye pehli pair ko badal deta hai. Program `30 40 70` print karta hai. "Pehli pair" ko `>` chahiye.

**C++.** Reference times ko `vector<long long>` me padhta hai, `sort` se sort karta hai, aur `best`, `a` aur `b` ko `long long` rakhta hai. `assert` `<cassert>` se aata hai (`bits/stdc++.h` ka hissa). Ye tab tak chalu hai jab tak program `-DNDEBUG` ke saath compile na ho. Judge `g++ -O2` se compile karta hai aur `-DNDEBUG` nahi lagata, to check wahan bhi chalta hai, aur har pair par sirf 1 tulna ki keemat leta hai.

**Java.** `long[]` aur `Arrays.sort`. Java me bhi `assert` hai, par ye **default me band** hai. Ye tabhi chalta hai jab program `java -ea Main` se shuru ho. Judge Java ko `-ea` ke bina shuru karta hai, to Java me `assert` wali line tumhari apni machine ka check hai aur judge par kuch nahi karti. Agar aisa check chahiye jo judge par bhi chale, to saaf `if (...) throw new IllegalStateException(...)` likho. Hamara reference `assert` use karta hai, kyunki vaada statement ka hissa hai aur judge par uski keemat dene ki koi wajah nahi.

**Python.** `sorted` aur saade integers, jo kabhi overflow nahi hote. Python ka `assert` default me chalta hai; ye tabhi chhootta hai jab Python `-O` se shuru ho. Fail hua `assert` program ko `AssertionError` aur comma ke baad wale message ke saath rok deta hai.

**JavaScript.** Gap zyada se zyada 4 · 10^9 hai, 2^53 se bahut neeche, to saade numbers exact hain. Reference times ko ek `Float64Array` me rakhta hai, jiska `sort()` numbers ki tulna karta hai. Saade array ka `sort()` bina compare function ke unhe text ki tarah sort karta, to `10` `4` se pehle aata: saade array ke liye hamesha `(x, y) => x - y` do.

**C.** `qsort` ek compare function ke saath jo `(a > b) - (a < b)` return karta hai. Chhota `return a - b;` khud ek jaal hai: 2 · 10^9 tak ki values ke saath difference `int` return value me overflow hokar galat sign de sakta hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya koi bhi gap naapne se pehle times sort hue?
- Kya gap `long long` (C++) ya `long` (Java) me nikalta hai?
- Kya best sirf `>` par badalta hai, taaki tie me pehli pair rahe?
- Kya print hue times me pehle wala pehle aur baad wala baad me hai?
- Kya negative times sahi padhe aur print hote hain?

[[code-tabs]]

C++ code ek `vector<long long>` sort karta hai, phir `n - 1` padosi pairs par ek baar chalta hai, ek `assert` ke saath ki har pair alag hai. Java code `long[]` aur `Arrays.sort` ke saath yahi karta hai, aur uska `assert` sirf `java -ea` ke neeche kaam karta hai. Python version `sorted` ke saath wahi plan hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalate hain aur gaps dekhte hain.

[[visual:gaps-dry-run]]

Sort ke baad times -30, -5, 25, 40, 70, 75 hain. Pehla gap, -30 se -5 tak, 25 hai, 0 se bada, to best 25 ban jaata hai. Agla gap, -5 se 25 tak, 30 hai, bada, to best pair -5 aur 25 ke saath 30 ban jaata hai. Phir 15 chhota hai. Phir 40 se 70 tak ka gap phir 30 hai: barabar, bada nahi, to kuch nahi badalta. Yahi wo pal hai jahan `>=` galat ho jaata. Aakhri gap, 5, chhota hai. Program `30 -5 25` print karta hai.

### Tools ise kaise pakadte hain

3 galat programs aur `assert` 4 alag tools ko kaam karte dikhate hain. Samples ko `in1.txt`, `in2.txt` aur `in3.txt` me save karo.

Pehle, overflow. `int` wale program ke liye `-Wall -Wextra` kuch print nahi karte: 2 `int` values ka subtraction legal C++ hai. Par sanitizer ise run time par hote dekhta hai:

```
g++ -std=c++17 -g -Wall -Wextra -fsanitize=address,undefined main.cpp -o main
./main < in2.txt
```

```
main.cpp:17:31: runtime error: signed integer overflow: 1500000000 - -2000000000 cannot be represented in type 'int'
```

Line 17 `int g = t[i] - t[i - 1];` hai. Message 2 numbers bhi print karta hai. Sample 1 par, jahan har gap chhota hai, wahi build koi error print nahi karta. Isiliye samples me bahut bade times wala case hai, aur isiliye tumhe apne tests me bhi ek jodna chahiye.

Doosra, `assert`. Jaan-boojhkar ek toota input banao, ek hi second par 2 pings ke saath, `4` aur `9 5 -3 5`, aur use `dup.txt` me save karo. `-g` ke saath bana C++ reference turant ruk jaata hai:

```
main: main.cpp:17: int main(): Assertion `t[i] != t[i - 1]' failed.
```

`-DNDEBUG` ke saath bana wahi program kuch nahi kehta aur `8 -3 5` print karta hai. Java me farak usi `Main.class` ko shuru karne ke 2 tareekon ka hai. `java Main < dup.txt` `8 -3 5` print karta hai. `java -ea Main < dup.txt` print karta hai:

```
Exception in thread "main" java.lang.AssertionError: 2 pings at the same second: 5
	at Main.main(Main.java:15)
```

To jab tum Java apni machine par test karo, hamesha `-ea` type karo. Python ko kuch extra nahi chahiye aur ye `AssertionError: 2 pings at the same second: 5` print karta hai.

Teesra, tie. Koi tool nahi jaan sakta ki tumhe pehli pair chahiye thi, to debugger madad karta hai. `>=` wale program ko `-g` ke saath compile karo, `gdb ./main` shuru karo, `break 16`, `run < in1.txt`, phir `watch a` aur `delete 1` type karo, taaki gdb sirf `a` badalne par ruke. 3rd stop dikhata hai:

```
Old value = -5
New value = 40
```

Us pal `print g` aur `print best` dono `30` dikhate hain. Ek gap jo sirf best ke barabar hai, abhi-abhi pehli pair ko badal chuka hai. Yahi bug hai, hote hue dikha.

Chautha, chhoota sort sochne se pakda jaata hai, 1 print ki madad se. gdb me padhne ke turant baad `print t` `{70, -5, 40, -30, 75, 25}` dikhata hai. Phir loop 70 ki tulna -5 se karta hai, jo time me padosi nahi. Jo list sorted honi chahiye par nahi hai, use dekhte hi pehchaanna aasaan hai.

> **Note:** `assert` ko input ke vaadon aur un baaton ke liye use karo jin par tumhara code tika hai, jaise "yahan list sorted hai". C++ me ye default me chalu hai aur lagbhag kuch nahi leta. Java me apni machine par `-ea` yaad rakho, aur yaad rakho ki judge ise nahi chalayega.

**Time complexity:** Sort ke liye O(n log n). Padosiyon par chalna O(n) hai.

**Space complexity:** Times ke liye O(n).

Dilchasp observations:

- **Sirf sorted order ke padosi khamoshi ho sakte hain.** Kisi bhi aur pair ke beech ek ping hai.
- **Difference ko apne hisson se 1 bit zyada chahiye.** `-2 · 10^9..2 · 10^9` ke times `int` me aate hain, unka difference nahi.
- **`>` pehli rakhta hai, `>=` aakhri.** Type karne se pehle tay karo ki statement kaunsi chahta hai.
- **`assert` C++ aur Python me chalu hai, Java me `-ea` ke bina band.** Ye testing ka tool hai, judge par galat input sambhalne ka tareeka nahi.

Humne kaise test kiya:

- Brute force, jo scan karke har agla ping dhoondhta hai, ne har chhota test check kiya.
- 2 groups me times, -2 · 10^9 ke paas aur 2 · 10^9 ke paas, sabse bada gap 4 · 10^9 ke kareeb banate hain; theek 2^31 ka gap ek edge test hai.
- Barabar kadmon ke grid par kuch points hata kar bane times kai pairs ko sabse bada gap share karwaate hain.
- Shuffled inputs chhoota sort pakadte hain; sorted aur reversed inputs check karte hain ki sort koi nuksaan nahi karta.
- Ek tang range me 10^5 times padhne aur sort karne ki speed test karte hain.

Aam galtiyan:

- Sorted order ki jagah input ke padosiyon ki tulna.
- `int` gap, ya `int` difference ka `abs`, jo `abs` chalne se pehle hi overflow ho jaata hai.
- `>` ki jagah `>=`.
- Baad wala time pehle print karna.
- Judge par Java ke `assert` par bharosa.

Is chapter ki related problems: `robot-wall-bumps` (index use karne se pehle check karna ki wo sahi hai) aur `overflowing-area-total` (aur values jo `int` me aati hain jabki unke results nahi).

Interview follow-ups:

- **Agar 2 pings ka time ek ho sake to?** Tab 0 ka gap mumkin hai. `assert` hata do, aur plan phir bhi chalta hai: barabar padosi gap 0 dete hain, jo kabhi asli khamoshi ko nahi harata. Agar saare pings ek hi time par hon, to jawab pehli pair ke saath `0` hai.
- **Agar sabse chhoti khamoshi chahiye to?** Wahi sort, wahi chalna, `<` ke saath sabse chhota gap rakho. Ye classic hai: line par sabse paas wali pair sort ke baad hamesha padosiyon ki pair hoti hai.
- **Agar times sort karne ke liye bahut zyada hon, par tumhe pata ho ki wo ek chhoti range me hain to?** Range par ek array me har time mark karo, phir array par chalo aur marks ke beech ki doori naapo: O(n log n) ki jagah O(range).

**Revision card:** time me padosiyon ke beech sabse bade gap ke liye sort karo, phir 64-bit gap ke saath `n - 1` padosi pairs par chalo, aur best sirf `>` par badlo, taaki pehli pair rahe. "Saare alag" jaise vaade `assert` se check karo: C++ (`-DNDEBUG` ke bina) aur Python me chalu, par Java me sirf `java -ea` ke saath, jo judge use nahi karta.

**Pehle sort karo, 64 bits me ghataao, `>` se pehla best rakho, aur test karte waqt `assert` ko vaadon ki pehredaari karne do.**
