## Samasya

**Festival ke `n` tasks ki list banao: jiska start pehle wo pehle; start same ho to chhota task pehle; start aur length dono same hon to dictionary order me naam. Naam print karo.**

```
Input:
5
900 1500 quiz
0 600 tabla
900 1200 rangoli
-300 0 setup
900 1200 dance

Output:
setup
tabla
dance
rangoli
quiz
```

setup −300 par shuru hota hai, opening gong se pehle, to wo pehla hai. tabla 0 par shuru hota hai. Phir 3 tasks 900 par shuru hote hain. dance aur rangoli dono 300 milliseconds chalte hain, aur quiz 600 chalta hai, to in 3 me quiz aakhri hai. dance aur rangoli start aur length dono par barabar hain, to naam faisla karta hai: dance pehle, rangoli baad me.

## Samasya samjho

Sorting ek library call hai. Asli kaam wo **rule** hai jo sort ko batata hai ki 2 tasks me kaun pehle jaayega. To chalo rule ko dheere dheere, hissa hissa padhte hain.

- **Ek task 3 values hai jo saath chalti hain.** Start, end aur naam. Inhe ek object me rakhna zaroori hai, warna pata nahi chalega kis naam ke kaun se times the.
- **Rule ke 3 level hain.** Pehle start. Sirf start barabar ho tab length. Sirf dono barabar hon tab naam.
- **Length input me nahi hai.** Humein start aur end milte hain. Length `end - start` hai, aur ise hume khud nikalna hai.
- **Saare 3 levels "chhota pehle" chalte hain.** Pehle wala start, chhota task aur dictionary me pehle aane wala naam, sab pehle jaate hain.
- **Har naam alag hai.** To rule hamesha faisla karta hai, aur list ka theek ek sahi order hai.

Hal ka dhaancha:

```
read n tasks -> keep each task as 1 object -> sort with a 3-level rule -> print the names
```

> **Note:** Koi bhi comparator likhne se pehle har level aur uski disha bol kar batao: "start ascending, length ascending, name ascending". Phir code me har ek check karo. Zyada tar sorting bugs me 1 level gayab hota hai, galat jagah hota hai, ya galat disha me chalta hai.

### Input ke sawaal

- Kitne tasks? **1 se 2 · 10^4 tak.**
- Times kitne bade? **−2 · 10^9 se 2 · 10^9 tak.** Ye opening gong se milliseconds hain. Gong se pehle ke setup kaam ke times negative hote hain.
- Kya start kabhi end ke baad aata hai? **Nahi.** Start ≤ end. Task ki length 0 ho sakti hai: wo usi pal shuru aur khatam hota hai, jaise ek akeli announcement.
- Kya times `int` me aate hain? **Haan.** Sabse bada `int` 2,147,483,647 hai, aur 2 · 10^9 usse chhota hai. Par 2 times ka **difference** hamesha fit nahi hota. −2 · 10^9 se 2 · 10^9 tak wale task ki length 4 · 10^9 hai. Ye yaad rakho; yahi is samasya ka jaal hai.
- Naam kaise dikhte hain? **1 se 8 lowercase letters, sab alag.**

### Output ke sawaal

- Kitni lines? **`n`**, har line me 1 naam, schedule ke order me.
- Kya order unique hai? **Haan**, kyunki saare naam alag hain.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote schedules haath se order karte hain.

**Example 1:** `900 1500 quiz`, `0 600 tabla`, `900 1200 rangoli`, `-300 0 setup`, `900 1200 dance` → `setup tabla dance rangoli quiz`.

**Kyun ye example?** Isme saare 3 levels kaam aate hain. Starts −300, 0 aur 900 zyada tar order tay karte hain. 900 par shuru hone wale group me length tay karti hai ki quiz aakhri hai. dance aur rangoli start aur length par barabar hain, to naam faisla karta hai. Input me rangoli dance se pehle hai, to input ka order jawab nahi hai.

**Example 2:** `100 900 drama`, `50 1000 band`, `100 200 mime` → `band mime drama`.

**Kyun ye example?** band sabse lamba task hai, 950 milliseconds, par wo sabse pehle shuru hota hai, 50 par, to list me pehla hai. Start length se pehle check hota hai. Phir mime aur drama dono 100 par shuru hote hain, aur mime chhota hai, 100 banaam 800. Jo bhi rule start se pehle length dekhe, wo ise galat karta hai.

**Example 3:** `2000000000 2000000000 close`, `-2000000000 2000000000 guard` → `guard close`.

**Kyun ye example?** Isme 2 extreme times hain. guard −2 · 10^9 par shuru hota hai aur close 2 · 10^9 par, to guard saaf taur par pehla hai. 2 starts ka difference 4 · 10^9 hai, aur guard ki length bhi 4 · 10^9 hai. Dono me se koi `int` me fit nahi hota. Ye example us code ko pakadta hai jo 32 bits me times subtract karta hai.

Har baar humne kya kiya? Humne 2 tasks liye aur poocha: **kaun pehle jaayega?** Starts compare karo; alag hain to chhota pehle, aur kaam khatam. Warna lengths compare karo. Warna naam compare karo. Jo rule level by level compare kare aur pehle farak par ruk jaaye, use **lexicographic order** kehte hain, jaise dictionary shabdon ko letter by letter lagati hai.

Ek chhota observation ek subtraction bacha leta hai. Jab 2 tasks ka **start same** ho, to chhota wahi hai jo **pehle khatam** hota hai. Agar dono s par shuru hon, to lengths e1 − s aur e2 − s hain, aur e1 − s < e2 − s theek tab hai jab e1 < e2. To "start, phir length, phir naam" wala rule tasks ko bilkul "start, phir end, phir naam" ki tarah lagata hai. Dono sahi hain. Hum length wala version likhenge, kyunki statement yahi kehta hai, aur length safe tareeke se nikalenge.

Observations:

- Sort ko humse sirf ek cheez chahiye: ek rule jo bataye ki task `a` task `b` se pehle jaata hai ya nahi.
- Saare 3 levels "chhota pehle" chalte hain, to kisi level ko ulatna nahi padta.
- Values 32 bits me aati hain, par unke differences nahi. Har subtraction 64 bits me karo, ya usse bacho.

### Brute force

Seedha tareeka waisa hai jaise tum whiteboard haath se bharte. Saare tasks dekho, jo pehle jaana chahiye wo dhoondho, uska naam likho, use kaat do, aur dohraao.

```
while tasks are left:
    best = the first task left
    for each task t left:
        if t goes before best:    # start, then length, then name
            best = t
    print best's name and remove it
```

Ye **selection sort** hai. Ye saaf taur par sahi hai: har baar wo task print karta hai jo agla aana chahiye.

Isme lagbhag n · (n − 1) / 2 comparisons lagte hain. n = 2 · 10^4 ke liye ye lagbhag 2 · 10^8 comparisons hain. Python me isme minute lagte hain, to ye bahut slow hai. Phir bhi kaam ka hai: chhote tests par hum fast solution check karne ke liye is par bharosa karte hain.

### Optimal

Library sort lagbhag n · log2(n) comparisons karta hai. n = 2 · 10^4 ke liye log2(n) lagbhag 15 hai, to 2 · 10^8 ki jagah lagbhag 3 · 10^5 comparisons. Hume bas use apna rule dena hai.

**C++: lambda ke saath `sort`.** Har task ko hum ek chhote `struct Event { int start, end; string name; }` me rakhte hain. Phir `sort` ke teesre argument me ek lambda dete hain. Lambda ek chhota function hai jo wahi likha jaata hai jahan use hota hai. `sort` use 2 tasks ke saath bulata hai aur poochta hai: kya `a` `b` se **strictly** pehle jaata hai?

```cpp
sort(ev.begin(), ev.end(), [](const Event& a, const Event& b) {
    if (a.start != b.start) return a.start < b.start;
    long long la = (long long)a.end - a.start, lb = (long long)b.end - b.start;
    if (la != lb) return la < lb;
    return a.name < b.name;
});
```

Length wali line dekho. 2 `int` values ke saath `a.end - a.start` ek `int` ki tarah calculate hota hai, aur guard ke liye ye 4 · 10^9 hota, jo overflow karta hai. C++ me signed overflow undefined behaviour hai, to program kuch bhi print kar sakta hai. Cast `(long long)a.end` subtraction ko 64 bits me karwata hai. Left side par ek cast kaafi hai, kyunki tab doosri side bhi convert ho jaati hai.

**Ye strict weak ordering kyun hai?** `sort` bharosa karta hai ki uska comparator 3 rules maanta hai. Pehla, koi task khud se pehle nahi jaata: `a` aur `a` ke liye har level barabar hai, aur aakhri line `a.name < a.name` return karti hai, jo false hai. Doosra, agar `a` `b` se pehle aur `b` `c` se pehle, to `a` `c` se pehle. Ye sach hai kyunki hum keys ki ek fixed list (start, length, name) order me compare karte hain, aur har key numbers ya strings par asli `<` se compare hoti hai. Aisi lists ko level by level compare karna transitive hai, bilkul dictionary order ki tarah. Teesra, "koi bhi doosre se pehle nahi" bhi chain hona chahiye: yahan ye sirf tab hota hai jab saari 3 keys barabar hon, yaani wahi task. Har level `<` use karta hai, kabhi `<=` nahi, aur aage sirf tab badhta hai jab 2 values barabar hon. Safe comparator ka poora nuskha yahi hai.

> **Note:** C++ comparator ko "strictly pehle" ka jawab dena hai. Agar kahin bhi `<=` likha, to task "khud se pehle" chala jaata hai, aur `sort` array ke end ke baad padh sakta hai ya bura loop kar sakta hai. Har level par `<` use karo aur agle level par kab jaana hai ye `!=` se tay karo.

**Java: comparator jo compare kare, subtract nahi.** Java me rule ek `Comparator` hai, ek lambda jo negative number return karta hai agar `a` pehle jaaye, positive number agar `b` pehle jaaye, aur 0 agar dono barabar hon.

```java
Arrays.sort(ev, (a, b) -> {
    if (a.start() != b.start()) return Integer.compare(a.start(), b.start());
    if (a.length() != b.length()) return Long.compare(a.length(), b.length());
    return a.name().compareTo(b.name());
});
```

Yahan `Event` ek `record` hai, aur uska method `length()` `(long) end - start` return karta hai, ek `long`. `Integer.compare(x, y)` compare karke −1, 0 ya 1 return karta hai, to ye kabhi overflow nahi kar sakta. Rule ek consistent total order hai, unhi kaarnon se jo C++ me the: har level ek asli comparison hai, aur hum aage sirf tie par badhte hain. Java ise chain ki tarah bhi bana sakta hai: `Comparator.comparingInt(Event::start).thenComparingLong(Event::length).thenComparing(Event::name)`. Dono roop theek hain.

Ab Java ka mashhoor shortcut: `return a.start - b.start;`. Ye chhota dikhta hai, aur chhote numbers par chalta hai. **Lekin ye galat jawab deta hai!** Example 3 lo. close banaam guard ke liye ye 2,000,000,000 − (−2,000,000,000) = 4,000,000,000 calculate karta hai. Ye 2,147,483,647 se bada hai, to `int` ghoom kar wrap ho jaata hai: result 4,000,000,000 − 4,294,967,296 = −294,967,296 hai. Negative number ka matlab "close pehle", jo galat hai. Output `close guard` ban jaata hai. Isse bhi bura, subtraction khud order ko tod sakta hai. 3 tasks lo jo −2 · 10^9, 0 aur 2 · 10^9 par shuru hote hain; inhe A, B aur C kaho. A banaam B −2 · 10^9 deta hai, jo fit hota hai, to A pehle. B banaam C bhi −2 · 10^9 deta hai, to B pehle. Par A banaam C −4 · 10^9 deta hai, jo wrap hokar +294,967,296 ban jaata hai, to C A se pehle. Ab rule kehta hai A B se pehle, B C se pehle, aur C A se pehle. Ye ek gol chakkar hai, order nahi. Koi list ise maan nahi sakti, to sort ke paas dhoondhne ke liye koi sahi jawab hi nahi. Java ka sort galat list de sakta hai, ya "Comparison method violates its general contract!" ke saath ruk bhi sakta hai.

> **Note:** Java me comparator se kabhi `x - y` return mat karo, jab tak tumne prove na kiya ho ki difference fit hota hai. `Integer.compare`, `Long.compare`, ya `Comparator.comparing...` chain use karo. C++ me comparator `bool` return karta hai, to subtraction ka jaal wahan length jaisi calculate ki hui keys me dikhta hai.

**Python aur JavaScript.** Python tuples ko level by level sort karta hai, aur uske integers kabhi overflow nahi hote. Key `(start, end - start, name)` aur `rows.sort()` hi poora solution hai. JavaScript me har time aur har length 2^53 se bahut neeche hai, to plain numbers unhe theek theek rakhte hain, aur wahan `a.start - b.start` safe hai. Naam `<` aur `>` se compare hote hain.

Chalo rule ko Example 2 par check karte hain. Keys (100, 800, drama), (50, 950, band) aur (100, 100, mime) hain. Sabse chhota start 50 hai, to band pehla. drama aur mime start 100 par barabar hain, aur 100 < 800, to mime agla. List band, mime, drama hai. Sahi.

Ab baaki lalchane wale galat mod.

Pehla hai levels ko galat order me rakhna: key (length, start, name). "Chhote tasks pehle" sochna natural lagta hai. Example 2 me ye mime (100), drama (800), band (950) deta hai. band, jo sabse pehle shuru hota hai, aakhir me pahunch jaata hai. Statement kehta hai ki start pehle faisla karta hai, to start pehla level hona chahiye.

Doosra hai 2 levels ke baad ruk jaana. Jo comparator start aur length check karke "barabar" bol de, wo poora dikhta hai. Par dance aur rangoli dono par barabar hain. C++ me `stable_sort` aur Java me objects par `Arrays.sort` barabar items ko unke input order me rakhte hain, to rangoli dance se pehle reh jaata hai, aur list galat hai. Plain `std::sort` to stable bhi nahi hai, to aise ties kisi bhi order me aa sakte hain.

> **Note:** "Stable" ka matlab hai barabar items apna input order rakhte hain. Stable sort tab kaam ka hai jab input order hi tie ka rule ho. Yahan statement apna tie rule deta hai, naam, to naam comparator ke andar hona chahiye.

## Code likho

Rule saaf ho to code chhota hai. Pehle sanity checks:

- Kya levels **start, phir length, phir naam** ke order me hain?
- Kya har level "chhota pehle" chalta hai?
- Kya length 64 bits me calculate hoti hai: C++ me `long long`, Java me `long`?
- C++ me kya lambda har level par `<` use karta hai aur kabhi `<=` nahi?
- Java me kya comparator `Integer.compare` aur `Long.compare` use karta hai, kabhi subtraction nahi?
- Kya input fast padha jaata hai, aur output ek string me banakar ek baar print hota hai?

[[code-tabs]]

C++ aur Java solutions ka dhaancha same hai: 3 values padho, 1 object rakho, 3 level wale rule se sort karo, naam print karo. C++ reader minus sign haath se sambhalta hai. Java me `Integer.parseInt` negative numbers seedhe padh leta hai. C solution start aur length ko ek `struct` ke andar `long long` me rakhta hai aur `qsort` ko ek compare function deta hai jo har level par −1, 0 ya 1 return karta hai, naamon ke liye `strcmp` ke saath.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur dekhte hain har task kaise rakha jaata hai, sort, aur aakhri list.

[[visual:schedule-dry-run]]

5 keys (900, 600, quiz), (0, 600, tabla), (900, 300, rangoli), (−300, 300, setup) aur (900, 300, dance) hain. Sort ke baad setup aur tabla start ki wajah se pehle aate hain. 900 wale 3 tasks length se lagte hain: dance aur rangoli (300) quiz (600) se pehle. dance aur rangoli length par bhi barabar hain, to naam dance ko pehle rakhta hai.

**Time complexity:** sort ke liye O(n log n) comparisons, n = 2 · 10^4 ke liye lagbhag 3 · 10^5. Har comparison 2 numbers, 2 lengths aur zyada se zyada 8 letters dekhta hai, to wo O(1) hai. Padhna aur print karna O(n) hai.

**Space complexity:** tasks aur output ke liye O(n).

Dilchasp observations:

- **Rule hi poori samasya hai.** Yahan har galat solution sahi sort karta hai; bas galat rule se sort karta hai.
- **Same start par length aur end ek hi test hain.** To (start, end, name) bhi utni hi sahi key hai, aur usme koi subtraction nahi chahiye.
- **Jo values fit hoti hain wo bhi overflow kar sakti hain.** 2 · 10^9 `int` me aata hai, par aisi 2 values ka gap nahi.

Humne kaise test kiya:

- Brute force, ek seedha selection sort jisme rule likha hua hai, ne har chhota test check kiya.
- Jin tests me lamba task jaldi shuru hota hai aur chhota task der se, wo length ko pehle rakhne wale rule ko pakadte hain.
- Jin tests me bahut saare tasks start aur length par barabar hain, ulte naam order me diye gaye, wo gayab naam level ko pakadte hain.
- Jin tests me starts −2 · 10^9 ke paas aur 2 · 10^9 ke paas hain, wo subtract karne wale comparator ko pakadte hain.

Aam galtiyan:

- Length se pehle sort karna kyunki "chhote tasks pehle" sahi lagta hai.
- Naam chhod dena aur ummeed karna ki input order ties sambhal lega.
- Java comparator me `a.start - b.start` return karna.
- `end - start` ko `int` me calculate karna.
- C++ comparator me `<=` use karna.

Is chapter ke related problems: `interval-end-order` (intervals jo apne end ke hisaab se lagte hain) aur `stable-roll-call` (jab input order khud tie ka rule ho).

Interview follow-ups:

- **Agar 2 tasks ka naam same ho sakta hai, aur poore ties me input order rakhna hai?** Input index ko 4th level bana do: (start, length, name, index). Tab rule 2 alag tasks ke liye kabhi "barabar" nahi kehta, aur tum sort ke stable hone par nirbhar nahi rehte.
- **Agar screen same start ke liye sabse lamba task pehle dikhaye?** Sirf us level ko ulto: C++ me `lb < la` compare karo, ya Java me `Long.compare(b.length(), a.length())`. Python me key me `-(end - start)` use karo.
- **Agar naye tasks ek ek karke aate hain, aur list sorted rehni chahiye?** Har baar dobara sort karne me O(n log n) lagta hai. Tasks ko usi comparator ke saath `std::set` me rakho, ya Java me `TreeSet` me, aur har insert O(log n) ka hai.
- **Agar naam ke saath start aur end bhi print karna ho?** Rule me kuch nahi badalta. 3 values object me rakho aur wahin se print karo. Ye ek aur wajah hai ki task ko 1 object rakho aur 3 columns ko kabhi alag alag sort mat karo.
- **Agar times koi bhi 64-bit value ho sakte hain?** Tab `long long` subtraction bhi overflow kar sakta hai. Uski jagah (start, end, name) compare karo, jisme koi subtraction nahi chahiye.

**Revision card:** (start, end − start, name) se sort karo, har level par `<`; length 64 bits me nikalo; Java me `Integer.compare` aur `Long.compare` se compare karo, kabhi subtract karke nahi.

**Comparator ko compare karna chahiye, subtract nahi: har level bolo, uski disha rakho, aur baaki kaam library sort ko karne do.**
