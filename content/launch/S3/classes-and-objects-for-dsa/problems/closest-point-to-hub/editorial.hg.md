## Samasya

**Pune me ek courier hub city grid par (hx, hy) par khada hai. n delivery points hain. Rider sirf sadkon par chal sakta hai, isliye hub se (x, y) ki doori |x − hx| + |y − hy| hai. Points ko sabse paas se sabse door tak print karo; doori barabar ho to chhota x pehle, aur x bhi barabar ho to chhota y pehle.**

```
Input:
0 0 5
3 4
-2 1
0 -3
5 0
1 1

Output:
1 1
-2 1
0 -3
5 0
3 4
```

Dooriyan 7, 3, 3, 5 aur 2 hain. To (1, 1) 2 ke saath pehle aata hai. Phir (−2, 1) aur (0, −3), dono ki doori 3; −2 0 se chhota hai, to (−2, 1) pehle. Phir (5, 0) 5 ke saath, aur aakhir me (3, 4) 7 ke saath.

## Samasya samjho

Seedhe code par mat koodo. Pehle dheere padho aur sawaal poochho.

> **Note:** Interview me sorting problem asal me ek rule ka sawaal hai: "point a point b se pehle kab aata hai?" Koi bhi code likhne se pehle wo rule poora, zor se bolo.

Statement ko tod kar dekho:

- **Ek hub hai aur n points.** Hub khud points me se ek nahi hai; wo sirf wo jagah hai jahan se hum naapte hain.
- **Doori sadak wali doori hai**, jise Manhattan distance bhi kehte hain: ek sadak par |x − hx| kadam chalo aur doosri par |y − hy| kadam. Ye seedhi line wali doori nahi hai.
- **Order ke 3 level hain.** Pehle doori se. Dooriyan barabar hon to x se. x bhi barabar ho to y se. Saare 3 chhote se bade ki taraf.
- **Hum points khud print karte hain,** dooriyan nahi.

Hal pata nahi, par dhaancha pata hai:

```
hub, list of points -> the same points, in the order of the rule
```

### Input ke sawaal

- Kitne points? **1 se 4 · 10^4.**
- Coordinates kitne bade? **−10^9 se 10^9 tak**, hub ke bhi aur har point ke bhi. Ye negative ho sakte hain.
- Kya 2 points ek jaise ho sakte hain? **Haan.** Tab dono print hote hain, ek ke baad ek.
- Kya koi point theek hub par ho sakta hai? **Haan.** Uski doori 0 hai, to wo pehle aata hai.

### Output ke sawaal

- Ek doori kitni badi ho sakti hai? Hub (−10^9, −10^9) par aur ek point (10^9, 10^9) par ho sakta hai. Tab doori 2 · 10^9 + 2 · 10^9 = **4 · 10^9** hai. Ye 32-bit seema 2147483647 se upar hai. Ek hissa, x − hx, bhi 2 · 10^9 ho sakta hai, jo `int` ke liye pehle hi bahut bada hai.
- Kya order hamesha unique hai? Neeche hum ise prove karenge. Chhota jawab hai **haan**: 2 alag points kabhi tie me nahi khatam hote, aur 2 barabar points kisi bhi order me ek hi text print karte hain.

Ab input, output aur 2 khatre pata hain: doori ka size aur tie ka rule. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote inputs haath se karte hain.

**Example 1:** hub (0, 0), points (3, 4), (−2, 1), (0, −3), (5, 0), (1, 1) → (1, 1), (−2, 1), (0, −3), (5, 0), (3, 4).

**Kyun ye example?** Isme har tarah ki dooriyan hain aur ek tie, doori 3 par. Tie wale points ka x alag hai, to rule ka doosra level faisla karta hai.

**Example 2:** hub (10, 10), points (12, 10), (10, 12), (10, 8), (8, 10) → (8, 10), (10, 8), (10, 12), (12, 10).

**Kyun ye example?** Saare 4 points doori 2 par hain. Wo hub ke chaaron taraf ek chhote diamond par baithe hain, aur input unhe sahi order ke theek ulte me deta hai. Unme se do ka x ek hi hai (10), to rule ka teesra level bhi lagta hai: (10, 8) pehle, (10, 12) baad me. Jo sort sirf doori dekhta hai wo input order rakhta hai aur galat jawab print karta hai.

**Example 3:** hub (−10^9, −10^9), points (10^9, 10^9), (−10^9, 10^9), (10^9, −10^9) → (−10^9, 10^9), (10^9, −10^9), (10^9, 10^9).

**Kyun ye example?** Isme sabse bade numbers hain. Dooriyan 4 · 10^9, 2 · 10^9 aur 2 · 10^9 hain. 32 bit me 4 · 10^9 wrap hokar ek chhota number ban jaata hai, to sabse door wala point galti se pehle print hota.

**Example 4:** hub (2, 2), points (2, 2), (2, 2), (3, 3) → (2, 2), (2, 2), (3, 3).

**Kyun ye example?** Do points barabar hain aur dono hub par baithe hain. Dono ki doori 0 hai, dono print hone chahiye, aur unka order matter nahi karta kyunki lines ek jaisi hain.

Observations:

- Har point ko 3 values chahiye: x, y aur uski doori d. Ye saath rehti hain, to ye apne khud ke chhote type `Point` ki sahi jagah hai.
- Rule (d, x, y) ko **level by level** compare karta hai, jaise dictionary me shabd: pehla akshar dekho, aur tie par hi agla dekho.
- Har point ka d ek baar nikaalo. Sort ke dauraan wo nahi badalta.

### Brute force

Sabse seedha sahi tareeka hai baar-baar best point chunna. Wo point dhoondho jo rule ke hisaab se pehle aata hai, use print karo, hatao, aur baaki ke saath dohraao. Ise selection sort kehte hain.

```
left = all points
while left is not empty:
    best = left[0]
    for each p in left:
        if p comes before best: best = p
    print best
    remove best from left
```

Ye saaf taur par sahi hai: har baar hum bache hue sabse chhote point ko print karte hain. Par chalo kadam gino. Pehla round n points dekhta hai, agla n − 1, aur aise hi. Kul milakar lagbhag n · n / 2 comparisons. n = 4 · 10^4 ke liye ye 8 · 10^8 comparisons hain. Python me ek comparison ek nanosecond se kahin zyada leta hai, to ye minuton tak chalega, jabki limit 3 second hai. C++ me bhi ye limit ke itna paas hai ki bharosa nahi kar sakte.

> **Note:** Brute force phir bhi kaam ka hai. Ye chhota hai aur saaf taur par sahi hai, to hum ise chhote tests par tez hal ko jaanchne ke liye use karte hain.

### Optimal

Achhe algorithm se n cheezein sort karne me lagbhag n · log₂ n comparisons lagte hain. n = 4 · 10^4 ke liye ye lagbhag 4 · 10^4 · 16 ≈ 6.4 · 10^5 hai. Ye brute force se 1000 guna se bhi kam kaam hai. Har language me aisa sort pehle se hai: C++ me `sort`, Java me `Arrays.sort`, Python me `list.sort`. Hamara kaam sirf sort ko batana hai ki **ek point doosre se pehle kab aata hai**. Theek yahin hamara apna type madad karta hai.

**Kadam 1: type.** Ek `Point` x, y aur d rakhta hai. Hum d tab nikaalte hain jab point banta hai, constructor me, taaki sort ko use dobara na nikaalna pade.

**Kadam 2: rule.** Hum rule ek baar likhte hain, type ke andar.

C++ me hum `Point` ko ek `operator<` dete hain. Ye ek sawaal ka jawab deta hai: "kya ye point `o` se strictly pehle aata hai?"

```
bool operator<(const Point& o) const {
    if (d != o.d) return d < o.d;
    if (x != o.x) return x < o.x;
    return y < o.y;
}
```

Phir `sort(pts.begin(), pts.end())` bina kisi extra argument ke ise use karta hai. Yahi rule likhne ka chhota tareeka hai `return tie(d, x, y) < tie(o.d, o.x, o.y);`, jo 3 values ko tumhare liye level by level compare karta hai.

Java me jis type ka natural order hota hai wo `implements Comparable<Point>` karta hai aur `compareTo` likhta hai. Ye negative number lautaata hai agar ye point pehle aaye, 0 agar dono barabar hon, aur positive number agar `o` pehle aaye:

```
public int compareTo(Point o) {
    if (d != o.d) return Long.compare(d, o.d);
    if (x != o.x) return Long.compare(x, o.x);
    return Long.compare(y, o.y);
}
```

Phir `Arrays.sort(pts)` ise use karta hai. Agar ek class ko kai alag orders chahiye, to uski jagah alag `Comparator` likho, jaise `Comparator.comparingLong(Point::d).thenComparingLong(Point::x).thenComparingLong(Point::y)`, aur use sort ko do. Yahan ek natural order kaafi hai, to `Comparable` theek baithta hai.

Python me ek shortcut hai. Tuples pehle se level by level compare hote hain, to hum har point ko tuple (d, x, y) ki tarah rakhte hain aur `sort()` bulate hain. Tuple hi rule **hai**.

**Jawab unique kyun hai?** Maan lo 2 points ka d bhi same hai aur x bhi. Tab dono ke liye |y − hy| same hai, to ya to y values barabar hain, ya wo hy ke aas-paas ek doosre ka aaina hain. Agar barabar hain, to 2 points ek hi point hain aur ek hi line print karte hain. Agar aaina hain, to wo alag hain, aur teesra level chhota y chunta hai. To koi bhi 2 alag points kabhi tie me nahi hote, aur sorted order poori tarah tay hai.

Ab pehla lalchane wala galat raasta. Statement kehta hai "doori se sort karo", to sirf d compare karna lalchata hai. **Lekin ye galat jawab deta hai!** Example 2 dekho. Saare 4 points ka d = 2 hai, to comparison kehta hai sab barabar hain. Objects ke liye Java ka `Arrays.sort` stable hai: barabar items apna input order rakhte hain. To ye (12, 10), (10, 12), (10, 8), (8, 10) print karta hai, sahi jawab ka theek ulta. C++ `sort` stable nahi hai, to wo tie wale points kisi bhi order me print kar sakta hai, jo aur bura hai: bug ek test paas kar sakta hai aur agla fail.

> **Note:** Ties ke liye kabhi input order par bharosa mat karo. Rule ka har level comparison me likho, taaki nateeja is par na tike ki sort andar kaise kaam karta hai.

Doosra galat raasta size ka hai. x, y aur d ko `int` me rakhna lalchata hai, kyunki har coordinate usme aata hai. Par x − hx 2 · 10^9 ho sakta hai, aur d 4 · 10^9. Example 3 me doori 4 · 10^9 32 bit me wrap hokar ek chhota negative number ban jaati hai, to sabse door wala point pehle print hota hai. Ilaaj wahi hai jo is chapter ke pichhle sawaalon me tha: fields 64-bit banao, C++ me `long long` aur Java me `long`. C++ me `long long` ke liye `llabs` lo, `abs` nahi.

Teesra galat raasta comparison ke andar hi chhupa hai. Bahut log Java comparator `return (int) (a.d - b.d);` likhte hain, "difference sign bata deta hai". **Lekin ye bhi galat jawab deta hai!** 2 dooriyon ka difference 4 · 10^9 tak ho sakta hai. `int` me cast upar ke bits phenk deta hai. Jaise, hub (−10^9, 0) par ho to point (10^9, −10^9) ka d = 3 · 10^9 hai aur point (−10^9, 0) ka d = 0. Difference 3 · 10^9 `int` me −1294967296 ban jaata hai, to comparison kehta hai door wala point pehle aata hai. `Long.compare(a, b)` bina ghataaye compare karta hai, to wo kabhi overflow nahi ho sakta. C me `qsort` ke compare function ke liye bhi yahi rule: `<` aur `>` se compare karo, ghataakar kabhi nahi.

> **Note:** C++ `operator<` strict hona chahiye: 2 barabar points par wo false lautaaye. `<=` likhna un rules ko todta hai jin par `sort` tika hai, aur ye crash bhi kar sakta hai. Java me `compareTo` barabar points par 0 lautaaye aur dono taraf se mel khaaye: agar a b se pehle hai, to b a ke baad hai.

**Value ya reference: sort kya hilata hai?** Yahan C++ aur Java sach me alag hain.

- C++ me `vector<Point>` points ko khud rakhta hai, memory me ek ke baad ek. Jab `sort` 2 points swap karta hai, to har taraf 24 bytes copy karta hai: 3 `long long` fields. Ye sasta hai, aur data paas-paas rehta hai, jo computer ke liye tez hai.
- Java me `Point[]` **references** rakhta hai. Har `Point` object memory me kahin aur rehta hai. Jab `Arrays.sort` 2 entries swap karta hai, to 2 references swap karta hai aur objects ko chhoota nahi. Kyunki `Point` ek `record` hai, uske fields kabhi badal nahi sakte, to kai references ka ek hi object ki taraf hona safe hai.

C++ ki ek aur baat. Output loop me reference `for (const Point& p : pts)` likhta hai. `&` ke bina loop ka har chakkar ek point copy karta. Phir bhi sahi hota, bas thoda dheema. `const&` ke saath hum har point ko wahin padhte hain jahan wo hai.

**d ek hi baar kyun nikaalein?** Hum doori har baar `operator<` ke andar bhi nikaal sakte the. Sahi hota, par sort comparison ko lagbhag n · log₂ n baar bulata hai, to wahi dooriyan baar-baar nikalti. d ko field me rakhne ka matlab hai har doori theek ek baar nikalti hai, kul n baar.

## Code likho

Agar rule aur types saaf hain, to code chhota hai. Pehle sanity checks:

- Kya x, y aur d teeno **64-bit** hain? Kya C++ me `llabs` use hua?
- Kya comparison **saare 3 level** use karta hai, d phir x phir y, sab chhote se bade?
- Kya C++ `operator<` strict hai (`<`, kabhi `<=` nahi)? Kya Java `Long.compare` use karta hai, kabhi ghataana nahi?
- Kya d **ek baar** nikalta hai, jab point banta hai?
- Kya input tez padha jaata hai aur output ek baar print hota hai? Dono taraf 4 · 10^4 lines tak ho sakti hain.

[[code-tabs]]

C++ aur Java ka code line by line ek hi plan hai: padho, har line ka ek `Point` banao, sort karo, print karo. C++ `operator<` ko `struct` ke andar define karta hai, aur `sort` use dhoondh leta hai. Java ka `record Point` constructor aur getters `x()`, `y()`, `d()` khud likh deta hai, aur `implements Comparable<Point>` karta hai. Input ke liye Java reference bytes haath se padhta hai. `StreamTokenizer` bhi yahan chal jaata, kyunki har number `double` me exact aata hai, par haath wala reader kisi bhi `long` ke liye exact hai aur `Scanner` se bachata hai, jo dheema hai. Python tuples sort karta hai. JavaScript `sort` ko ek comparator deta hai; uska `a.d - b.d` safe hai kyunki JavaScript numbers 2^53 tak exact hain, jo 4 · 10^9 se bahut upar hai. C `qsort` use karta hai, aise compare function ke saath jo `<` aur `>` use karta hai.

> **Note:** Dekho main loop me kya nahi hai: na doori ka formula, na tie ka rule. Dono type me rehte hain. Rule badle, to tum ek method badlo.

## Jaancho aur seekho

Chalo code ko hub (1, 1) aur 5 points par chalate hain. Dekho har point ko uski doori milti hai, phir sort, phir output.

[[visual:hub-dry-run]]

Point (1, 1) hub par hai, to use d = 0 milta hai aur wo pehle aata hai. Points (1, −1) aur (−1, 1) dono ka d = 2 hai; chhota x, −1, pehle jaata hai. Points (4, 1) aur (2, 3) dono ka d = 3 hai; chhota x, 2, pehle jaata hai. Input order ka bilkul koi asar nahi hua.

**Time complexity (samay):** sort ke liye O(n log n), aur padhne, dooriyan nikaalne aur print karne ke liye O(n). n = 4 · 10^4 ke liye ye ek million comparisons se kaafi kam hai. Brute force O(n²) tha, lagbhag 8 · 10^8 comparisons.

**Space complexity:** points aur output ke liye O(n).

Dilchasp observations:

- **Sort ko sirf ek sawaal ka jawab chahiye:** kya a b se pehle aata hai? Jab hamara type iska jawab deta hai, to library ka har sort hamare liye kaam karta hai.
- **Tie ka rule order ka hissa hai.** Use chhodne se jawab "thoda galat" nahi hota; wo input order aur sort ke andar ki baaton par tik jaata hai.
- **Comparison bhi overflow ho sakta hai.** Sirf doori nahi; comparator ke andar ka ghataana usi bug ki doosri, chupchaap jagah hai.
- **C++ values hilata hai, Java references.** Dono sahi sort karte hain; bas neeche alag kaam karte hain.

Humne ise kaise jaancha:

- Brute force ne har chhota test jaancha, ties, barabar points aur hub par baithe points ke saath.
- ±10^9 ke corners wale tests `int` dooriyon ko pakadte hain. Ek test jiski 2 dooriyon me 2^31 se zyada ka farak hai, ghataane wale comparator ko pakadta hai.
- Jo tests tie wale points ko sahi order ke ulte me dete hain, wo chhoote hue tie rule ko pakadte hain, stable sort ke liye bhi aur unstable ke liye bhi.
- 4 · 10^4 points wale bade tests O(n²) tareeke ko pakadte hain.

Aam galtiyan:

- Sirf d se sort karna.
- x, y ya d ko `int` me rakhna, ya `long long` par `abs` lagana.
- Java comparator me `return (int) (a.d - b.d)`.
- C++ `operator<` ke andar `<=`.
- Sadak wali doori ki jagah seedhi line wali doori lena.

Is chapter ke related sawaal: `edge-list-sort` (apne type ko kai fields se sort karna) aur `duplicate-point-pairs` (barabar points dhoondhne ke liye point type).

Interview follow-ups:

- **Agar sirf k sabse paas ke points chahiye, aur k n se bahut chhota ho?** Sab kuch sort karna phir bhi sahi hai, par kam kaam ho sakta hai. Usi comparison ke saath size k ka max-heap rakho: har point daalo, aur jab heap k se bada ho jaaye, to uska sabse bada nikaal do. Ye O(n log k) hai. C++ me usi `operator<` ke saath `partial_sort` ya `nth_element` bhi chalta hai.
- **Agar doori seedhi line wali ho?** Uski jagah **squared** doori (x − hx)² + (y − hy)² compare karo. Ye wahi order deti hai, na square root chahiye na floating point, aur exact rehti hai. Par ye (2 · 10^9)² · 2 = 8 · 10^18 tak ja sakti hai, jo 64-bit seema 9.2 · 10^18 ke paas hai. Phir bhi aati hai, bas mushkil se.
- **Agar sabse door wale points pehle aayein, tie phir bhi chhote x se?** Sirf pehla level palto: `o.d` ko `d` se compare karo, aur x aur y wale level waise hi rakho. Isiliye rule ko level by level likhna zaroori hai.
- **Agar kai hubs hon, aur har point apna sabse paas wala hub use kare?** Constructor me d ko saare hubs me sabse chhoti doori ki tarah nikaalo. Comparison bilkul nahi badalta.

**Revision card:** Point(x, y, d) 64-bit fields ke saath aur d = |x − hx| + |y − hy| ek baar nikala hua; order (d, x, y) se, sab badhte hue; C++ strict `operator<`, Java `Comparable` `Long.compare` ke saath; d 4 · 10^9 tak jaata hai.

**Apne type ko ek rule sikhao, "kaun pehle aata hai", aur library ka har sort use tumhare liye use karega.**
