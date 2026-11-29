## Samasya

**`n` register lines di hain, har ek me date `DD-MM-YYYY` aur ek code; lines ko sabse purani date se sabse nayi tak print karo; same date wali lines input order me rehti hain.**

```
Input:
5
12-03-2021 rk
05-11-2019 ab
12-03-2021 dl
28-02-2020 mz
01-01-2021 pq

Output:
05-11-2019 ab
28-02-2020 mz
01-01-2021 pq
12-03-2021 rk
12-03-2021 dl
```

Pehle year faisla karta hai: 2019, phir 2020, phir 2021 ki 3 files. 2021 ke andar January March se pehle aata hai. rk aur dl dono 12-03-2021 ko khuli, to wo apna register order rakhti hain: rk, phir dl.

## Samasya samjho

Turant code par mat koodo. Dates text jaisi dikhti hain, aur text sort karna 1 library call hai. Par India me hum date jis tarah **likhte** hain, samay us tarah nahi **chalta**. Chalo statement dheere padhte hain.

Statement ko tod kar dekho:

- **Date day pehle likhi jaati hai.** `12-03-2021` ka matlab 12 March 2021: day, phir month, phir year.
- **Samay year pehle chalta hai.** 2020 ka koi bhi din 2021 ke kisi bhi din se purana hai, day aur month kuch bhi hon. Sirf 1 year ke andar month maayne rakhta hai, aur sirf 1 month ke andar day.
- **Barabar dates input order rakhti hain.** Agar 2 files ki date same hai, to register me jo upar hai wo pehle jaati hai. Code faisla **nahi** karta.
- **Lines bina badle print hoti hain.** Hum sirf unka order badalte hain, text kabhi nahi.

Hal pata nahi, par dhaancha pata hai:

```
read the lines -> turn each date into something that sorts like time -> sort, keeping ties in order -> print the lines
```

> **Note:** "Barabar items apna input order rakhein" ko **stable** sort kehte hain. Jab bhi statement kahe "2 items tie hon to input ka order rakho", wo stability maang raha hai. Ye shabd likh lo; isse badalta hai ki kaunsa library call use kar sakte ho.

### Input ke sawaal

- Kitni files? **1 se 3 · 10^4 tak.**
- Kaunsi dates? **01-01-1900 se 31-12-2100 tak ki asli calendar dates.** Day me hamesha 2 digits, month me 2, year me 4. To day hamesha characters 0 aur 1 par hai, month 3 aur 4 par, aur year 6 se 9 par.
- Kya codes repeat ho sakte hain? **Haan.** 2 lines bilkul same bhi ho sakti hain.

### Output ke sawaal

- Kitni lines? **`n`**, input wali hi lines.
- Kya order unique hai? **Haan.** Alag dates samay se lagti hain; barabar dates input me apni jagah se.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote registers haath se order me lagate hain.

**Example 1:** `12-03-2021 rk`, `05-11-2019 ab`, `12-03-2021 dl`, `28-02-2020 mz`, `01-01-2021 pq` → `ab mz pq rk dl`.

**Kyun ye example?** Isme 3 alag years hain, 2021 ke andar 2 alag months, aur 1 tie: rk aur dl same din. Tie me code ka order (dl pehle rk) input order (rk pehle dl) ka ulta hai. To jo program ties code se tode, ya ties ko order me na rakhe, wo galat line pehle print karta hai.

**Example 2:** `01-12-2024 x`, `31-01-2025 y`, `15-06-2024 z` → `z x y`.

**Kyun ye example?** Text ki tarah padho to 3 dates 01, 31 aur 15 se shuru hoti hain, to text order x, z, y deta. Par samay me pehle June 2024 aata hai, phir December 2024, phir January 2025. Day **sabse kam** zaroori hissa hai, aur text use pehle dekhta hai.

**Example 3:** `29-02-2024 leap`, `29-02-2000 old`, `01-03-2000 next`, `28-02-2100 far` → `old next leap far`.

**Kyun ye example?** 29-02-2000 01-03-2000 se 1 din pehle hai, bhale hi 29 1 se bahut bada hai. Ye leap days bhi dikhata hai: 2000 aur 2024 me 29 February hai, 2100 me nahi. Hamare code ko ye check nahi karna, kyunki input hamesha asli date hai, par tests aisi dates use karte hain.

Har baar haath se humne kya kiya? Humne pehle **year** dekha. Sirf years barabar hon to **month**. Sirf dono barabar hon to **day**. Aur agar 3 barabar hon, to register ka order rakha. Ye dictionary ka order hai, jisme "letters" hain year, month, day: **(year, month, day) par lexicographic order**.

Observations:

- Samay ka order (year, month, day) hai, isi order me compare kiya hua.
- `DD-MM-YYYY` ka text order (day, month, year) hai, kyunki characters baayen se daayen compare hote hain aur har hisse ki width fixed hai.
- To sorting ke liye text galat order me hai. Hume use tod kar hisse year pehle jodne honge.

### Brute force

Seedha tareeka wahi hai jaise haath se files shelf par lagaoge: files ek ek karke lo, aur har nayi file ko baayen us har file ke paar khiskao jo **strictly nayi** hai. Same date wali file ke paar kabhi mat khiskao.

```
shelf = empty
for each file f in input order:
    k = end of shelf
    while k > 0 and date of shelf[k - 1] is after date of f:
        k = k - 1
    insert f at position k
```

Ye **insertion sort** hai. Dates ko (year, month, day) ki tarah compare karna saaf taur par sahi hai, aur kyunki hum barabar dates par ruk jaate hain, same din ki files apna input order rakhti hain. Isme n · (n − 1) / 2 tak, n = 3 · 10^4 par lagbhag 4.5 · 10^8 steps lagte hain. Bade tests ke liye bahut dheema, par chhote tests ke liye achha check.

Pehla lalchaane wala shortcut hai lines ko saade text ki tarah sort karna, kyunki "dates pehle se sort hone laayak dikhti hain". **Lekin ye galat jawab deta hai!** Text 1st character compare karta hai, phir 2nd, aur aise hi. `DD-MM-YYYY` me 1st characters day hain. To Example 2 nikalta hai `01-12-2024 x`, `15-06-2024 z`, `31-01-2025 y`: December June se pehle. Aur usi line me ek doosra bug chhupa hai: poori line sort karna ties ko code se todta hai. Example 1 me text order `12-03-2021 dl` ko `12-03-2021 rk` se pehle rakhta hai, par register kehta hai rk pehle.

Doosra lalchaane wala shortcut hai date parse karna, par number padhne ke order me banana: day · 10^6 + month · 10^4 + year. Ye asli number hai, aur sort asli sort hai, par **key ka order** abhi bhi day pehle hai. Kisi bhi month ki 1st wali har file kisi bhi 2nd wali har file se pehle aa jaati hai. Ye Example 2 aur Example 3 me text order ki tarah hi fail hota hai. Parse karna tabhi kaam aata hai jab year ko sabse zyada wazan mile.

Chalo ise Example 3 par fail hote dekhte hain. Day pehle wali keys hain leap ke liye 29022024, old ke liye 29022000, next ke liye 1032000 aur far ke liye 28022100. Sorted ye hai next, far, old, leap. To 01-03-2000 pehle aata hai, aur year 2100 2nd jagah par pahunch jaata hai. Numbers sahi hain; wazan galat hain.

### Optimal

To hum har date ke liye 1 number banate hain jisme year sabse upar ho:

key = year · 10^4 + month · 100 + day.

12-03-2021 ke liye ye 2021 · 10^4 + 3 · 100 + 12 = 20210312 hai. Likh kar dekho to key bas YYYYMMDD ke roop me date hai.

Keys compare karna dates ko samay ke order me kyun compare karta hai? Hissa month · 100 + day zyada se zyada 12 · 100 + 31 = 1231 hai, jo 10^4 se kam hai. To agar 2 years me 1 ka bhi farak ho, to keys kam se kam 10^4 − 1231 se usi disha me alag hoti hain, aur month aur day use palat nahi sakte. Isi tarah day zyada se zyada 31 hai, 100 se kam, to 1 year ke andar month hamesha day se jeetta hai. Aur agar year, month aur day teeno barabar hon, to keys barabar hain. Sabse badi key 21001231 hai, `int` ke bahut andar.

**Ek baar parse karo, comparator me nahi.** Sort comparator ko lagbhag n · log2(n) baar bulata hai, n = 3 · 10^4 par lagbhag 4.5 · 10^5 baar. Agar comparator har call par 2 date strings parse kare, to ye lagbhag 9 · 10^5 parses hain, aur Java me har `substring` naya object banata hai. Sort se pehle har date ek baar parse karna sirf n parses leta hai. Tab comparator 2 `int`s compare karta hai. Is pattern ka naam hai: **decorate, sort, undecorate**. Key jodo, usse sort karo, phir asli data use karo.

**C++: lambda ke saath `stable_sort`.** Hum keys `key[i]` me aur asli lines `line[i]` me rakhte hain, aur ek index array sort karte hain:

```cpp
vector<int> order(n);
iota(order.begin(), order.end(), 0);
stable_sort(order.begin(), order.end(), [&](int i, int j) { return key[i] < key[j]; });
```

Lambda `key` ko reference se capture karta hai, `[&]`, to kuch copy nahi hota. Ye kehta hai "file i file j se pehle jaati hai jab uski key chhoti ho". Ye rule strict hai: barabar keys ke liye dono dishayen false hain. To `stable_sort` barabar date wali files ko barabar maanta hai, aur uska waada hai ki barabar items apna shuruaati order rakhte hain. `order` 0, 1, 2, … se shuru hota hai, jo input order hai. To ties input order me nikalti hain, bilkul jaisa register chahta hai.

Saada `sort` kyun nahi? `std::sort` tez hai par **stable nahi**. Usi lambda ke saath wo dl ko rk se pehle rakh sakta hai. `sort` use karna ho to rule me position shaamil karni hogi: `return key[i] != key[j] ? key[i] < key[j] : i < j;`. Tab koi 2 files kabhi barabar nahi, aur stability maayne nahi rakhti. Dono tareeke sahi hain; `stable_sort` irada zyada seedhe kehta hai. Ye extra memory ke saath merge sort use karta hai, aur phir bhi O(n log n) me chalta hai.

> **Note:** Chhote inputs par `std::sort` aksar stable dikhta hai, kyunki lagbhag 16 ya kam items ke liye wo insertion sort se khatam hota hai, jo ties ko order me rakhta hai. Tab bug sirf bade tests par dikhta hai. Kisi sort ke stable hone ka saboot chhote test se kabhi mat maano.

**Java: objects par `Arrays.sort` stable hai.** Positions ek `Integer[]` me jaati hain, aur comparator keys padhta hai:

```java
Arrays.sort(order, (i, j) -> Integer.compare(key[i], key[j]));
```

Java ki documentation waada karti hai ki **objects** ke array par `Arrays.sort` stable hai; ye TimSort naam ka merge sort use karta hai. To barabar keys bina kisi extra rule ke input order rakhti hain. `Integer.compare` negative number lautata hai jab `key[i]` chhoti ho, to purani files pehle jaati hain. Subtraction `key[i] - key[j]` bhi yahan fit ho jaata, kyunki keys 2.2 · 10^7 se neeche hain, par `Integer.compare` safe aadat hai. Dhyan do: `int[]` par `Arrays.sort` stable **nahi** hai, par khaali numbers ke liye ye maayne nahi rakh sakta; 2 barabar `int`s ko alag pehchaan hi nahi sakte.

Key ko 1 number me pack karna zaroori nahi. Python me tuple (year, month, day), ya C++ me `tuple<int, int, int>`, bilkul isi order me field by field compare hota hai. Packed `int` bas chhota aur compare karne me tez hai, aur debugging ke waqt print karna aasaan: 20210312 khud date jaisa padha jaata hai.

**Python, JavaScript aur C.** Python ka `sort` hamesha stable hai, to rows (key, date, code) ke saath `rows.sort(key=lambda r: r[0])` hi poora hal hai. Modern JavaScript ka `sort` bhi stable hai, par reference position bhi compare karta hai, `a.key - b.key || a.i - b.i`, taaki wo uspar nirbhar na rahe. C ka `qsort` stability ka koi waada nahi deta, to reference har struct me position rakhta hai aur key ke baad use compare karta hai.

Chalo plan ko Example 2 par check karte hain. Keys hain x ke liye 20241201, y ke liye 20250131 aur z ke liye 20240615. Sorted: 20240615, 20241201, 20250131, to lines hain z, x, y. Sahi.

## Code likho

Key saaf ho to code chhota hai. Pehle sanity checks:

- Kya key **year pehle** bani hai: year · 10^4 + month · 100 + day?
- Kya characters sahi jagah se liye gaye: day 0 par, month 3 par, year 6 par?
- Kya har date **ek baar**, sort se pehle, parse hoti hai?
- Kya sort stable hai (`stable_sort`, Java objects, Python), ya rule me position shaamil hai?
- Kya hum asli line print karte hain, dobara bani hui nahi?
- Kya output 1 string me banakar ek baar print hota hai?

[[code-tabs]]

C++ aur Java code me same 3 hisse hain: har line ko key me parse karo aur line rakh lo, ties ko order me rakhte hue positions ko key se sort karo, lines print karo. C++ reader poora input 1 `fread` se leta hai aur use words me todta hai; ek chhota helper date ke kuch characters ko number me badalta hai, jaise year ke liye `digits(date, 6, 4)`. Java har line `BufferedReader` se padhta hai aur substrings par `Integer.parseInt` use karta hai, har file ke liye ek baar. Aage ka zero koi dikkat nahi: `Integer.parseInt("03")` 3 hai, aur C++ helper bas 0 se shuru karke digit by digit jodta hai. C key, position aur text ek `struct` me rakhta hai, aur uska `qsort` compare function key check karta hai, phir position.

> **Note:** Agar dates `YYYY-MM-DD` (ISO 8601 format) me likhi hoti, to saada text order pehle se samay ka order hota, kyunki year pehle aata aur har hisse ki width fixed hai. Isiliye computers, file names aur databases wahi format pasand karte hain. `DD-MM-YYYY` ke saath key tumhe khud banani padti hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain. Hum har date ko key bante, stable sort, aur shelf bharte hue dekhte hain.

[[visual:dates-dry-run]]

Keys hain rk ke liye 20210312, ab ke liye 20191105, dl ke liye 20210312, mz ke liye 20200228 aur pq ke liye 20210101. Sorted: 20191105, 20200228, 20210101, aur phir 20210312 wali 2 files. Wo tie hain, to stable sort rk (line 1) ko dl (line 3) se pehle rakhta hai. Shelf hai ab, mz, pq, rk, dl.

**Time complexity:** saari dates parse karne me O(n), sort ke liye O(n log n), n = 3 · 10^4 par lagbhag 4.5 · 10^5 comparisons, har ek 2 `int`s compare karta hai. Print karna O(n) hai.

**Space complexity:** keys, lines, positions aur output ke liye O(n); `stable_sort` merge ke liye O(n) extra memory le sakta hai.

Dilchasp observations:

- **Text order samay ka order nahi** jab sabse zaroori hissa aakhir me likha ho. Aisi key banao jo sabse zaroori hisse ko upar rakhe.
- **Gaps wali key kai fields ko 1 number me pack kar sakti hai.** Har field ko usse neeche ki har cheez se bade number se guna karo: 10^4 1231 se zyada hai, aur 100 31 se zyada hai.
- **Ties ko faisla chahiye.** Ya to stable sort, ya rule ke andar position. Ise kismat par chhodna chhote tests par chalta hai aur bade par fail hota hai.

Humne kaise test kiya:

- Brute force, ek insertion sort jo file ko barabar date ke paar kabhi nahi khiskata, ne har chhota test jaancha.
- Jin dates me day ka order samay ke order ka ulta hai wo text sorting aur day pehle wali key pakadti hain.
- Kuch hi dino par bahut saari files, random order ke codes ke saath, unstable sort aur code se ties todne wala sort pakadti hain.
- Leap days, century ke siron aur 2 extreme dates key ko kinaron par check karti hain.

Aam galtiyan:

- Date strings ko text ki tarah sort karna.
- Key padhne ke order me, day pehle, banana.
- Bina position ke `std::sort` use karna, aur use samples pass karte dekhna.
- Comparator ke andar date baar baar parse karna.
- Dobara bani date print karna jisne aage ka zero kho diya, jaise `05-11-2019` ki jagah `5-11-2019`.

Is chapter ki related problems: `stable-roll-call` (barabar keys ka input order rakhna) aur `event-schedule-sort` (events ko time key se sort karna).

Interview follow-ups:

- **Agar files sabse nayi pehle lagani hon, par same din ki files phir bhi register order rakhein to?** Sirf rule badlo: `stable_sort` ke saath `return key[i] > key[j];`. Purani pehle sort karke result ulta **mat** karo, kyunki ulta karne se har tie bhi ulat jaati hai.
- **Agar same din ki files register order ki jagah code se lagni hon to?** Tab tie statement tay karta hai, input nahi. Code ko rule me 2nd level ki tarah daalo: keys compare karo, aur barabar hon to codes compare karo. Sort ko ab stable hone ki zaroorat nahi, kyunki rule poori tarah barabar lines ko chhod kar har jodi ka faisla karta hai.
- **Agar har line me time bhi ho, `HH:MM`?** Key badhao: key · 10^4 + hours · 100 + minutes. Ab ye lagbhag 2.1 · 10^11 tak hai, to C++ me `long long` aur Java me `long` chahiye.
- **Agar month shabd me likha ho, jaise `12-Mar-2021`?** 3 letters ko ek chhoti table se 1 se 12 me badlo, phir wahi key banao.
- **Agar dates galat ho sakti hon, jaise 31-04-2023?** Parse karte waqt har date check karo: month 1 se 12 ho, aur day us month ki lambai tak, February 29 sirf leap years me (4 se divisible, siwaay un years ke jo 100 se divisible hain par 400 se nahi).
- **Agar 2 dates ke beech dinon ki ginti chahiye to?** Key YYYYMMDD dates ko order me lagati hai par uske farak din nahi hain. Har date ko ek fixed shuruaat se din ki ginti me badlo (usse pehle ke years aur months ke din jodo), phir minus karo.

**Revision card:** ek baar parse karke key = YYYY · 10^4 + MM · 100 + DD; C++ me positions ko `[&](int i, int j) { return key[i] < key[j]; }` se `stable_sort` karo, Java me `Integer[]` par `Arrays.sort` (objects ke liye stable); O(n log n); text kabhi sort mat karo, day kabhi pehle mat rakho, ties ke saath `std::sort` par kabhi bharosa mat karo.

**Data jo matlab rakhta hai usse sort karo, jaise likha hai usse nahi: key aise banao ki sabse zaroori hissa sabse upar ho.**
