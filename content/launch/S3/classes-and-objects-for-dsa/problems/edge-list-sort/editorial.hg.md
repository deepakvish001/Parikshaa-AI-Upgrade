## Samasya

**Har route depot `u` ko depot `v` se jodta hai aur uska net cost `w` hai. Saare routes `w` ke hisaab se, phir `u` se, phir `v` se sort karke print karo.**

```
Input:
5
2 3 7
1 4 -5
3 1 7
2 1 7
4 2 0

Output:
1 4 -5
4 2 0
2 1 7
2 3 7
3 1 7
```

Sabse sasta route −5 ka hai, isliye wo pehle aata hai. Cost 0 uske baad. Phir 3 routes ka cost 7 hai, aur cost unhe alag nahi kar sakta. To `u` faisla karta hai: u = 2 wale 2 routes u = 3 wale route se pehle jaate hain. Wo 2 routes `u` par bhi barabar hain, to `v` faisla karta hai, aur 2 1 7 pehle aata hai 2 3 7 se.

## Samasya samjho

Turant code par mat koodo. Sorting ki samasya aasaan lagti hai, isliye log jaldi karte hain. Chalo dheere padhte hain aur pehle sawaal poochhte hain.

> **Note:** Interview me sabse pehle poochho "jab 2 items barabar hon to order kaun tay karta hai?" Sorting ke aadhe bugs ties ke baare me hote hain, aur baaki aadhe compare function ke baare me.

Statement ko tod kar dekho:

- **Ek route 3 numbers hai jo saath chalte hain.** `u`, `v` aur `w` ek hi cheez batate hain. Agar sirf costs sort karein, to pata nahi chalega kaunsa cost kis depot ka hai.
- **Order ke 3 level hain.** Pehle `w`. Sirf `w` barabar ho tab `u`. Sirf `w` aur `u` dono barabar hon tab `v`.
- **Kuch hataya nahi jaata.** Same `u`, `v` aur `w` wale 2 routes dono print hote hain.
- **`w` negative ho sakta hai.** Negative cost ka matlab route paisa kamata hai. Negative numbers positive se pehle aate hain, hamesha ki tarah.

Hal pata nahi, par dhaancha pata hai:

```
read m routes -> put them in order (w, then u, then v) -> print them
```

Graph ki bhasha me depot ek **node** hai aur route ek **edge** hai jiska **weight** hai. Hamari jaisi list ko **edge list** kehte hain. Aage ke chapters asli graph algorithms ka pehla kadam isi tarah edge list sort karke karte hain, to ye chhota skill wapas aayega.

### Input ke sawaal

- Kitne routes? **1 se 10^5 tak.**
- `u` aur `v` kitne bade? **1 se 10^5 tak.** Ye `int` me aaram se aa jaate hain.
- `w` kitna bada? **−2 · 10^9 se 2 · 10^9 tak.** 32-bit `int` 2147483647 tak jaata hai, yani lagbhag 2.1 · 10^9. To `w` `int` me aa jaata hai, par bas mushkil se. Ye yaad rakho.
- Kya `u` aur `v` barabar ho sakte hain? **Haan.** Wo ek depot se round trip hai. Sorting par iska koi asar nahi.
- Kya 2 routes bilkul same ho sakte hain? **Haan.** Dono output me rehte hain.

### Output ke sawaal

- Kya output unique hai? **Haan.** Jo 2 routes kam se kam 1 number me alag hain, unka order fixed hai. Jo routes teeno, yani 3 numbers me barabar hain, unki line same print hoti hai, isliye unka order farak nahi padta.
- Output kitna hai? **`m` lines.** Hum unhe ek string me banate hain aur ek baar print karte hain.

Ab kaam pata hai: 3 fields wale objects ko 3 level wale rule se sort karna. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhoti lists haath se sort karte hain.

**Example 1:** routes `2 3 7`, `1 4 -5`, `3 1 7`, `2 1 7`, `4 2 0` → `1 4 -5`, `4 2 0`, `2 1 7`, `2 3 7`, `3 1 7`.

**Kyun ye example?** Isme rule ke teeno, yani 3 level kaam aate hain. Costs −5 aur 0 ka faisla `w` karta hai. Cost-7 wale routes me u = 3 doosre level par u = 2 se haar jaata hai. u = 2 wale 2 routes ko teesra level chahiye.

**Example 2:** routes `5 6 2000000000`, `7 8 -2000000000`, `5 6 -1` → `7 8 -2000000000`, `5 6 -1`, `5 6 2000000000`.

**Kyun ye example?** Costs allowed range ke bilkul sire par hain. Aankh se order saaf hai. Par neeche dekhenge ki compare function likhne ka ek mashhoor tareeka ise galat kar deta hai.

**Example 3:** routes `3 3 10`, `1 2 10`, `1 2 10`, `1 1 10` → `1 1 10`, `1 2 10`, `1 2 10`, `3 3 10`.

**Kyun ye example?** Har cost same hai, to pehla level kabhi faisla nahi karta. Isme 2 bilkul same routes bhi hain. Jo hal duplicates hata deta hai, ya sirf `w` se sort karta hai, wo yahan fail hota hai.

Har baar haath se humne kya kiya? Humne 2 routes dekhe aur ek sawaal poocha: **in 2 me pehle kaun aata hai?** Jawab ke liye `w` compare kiya. Costs alag the to kaam khatam. Warna `u` compare kiya, aur phir `v`. Dictionary bhi shabdon ko aise hi lagati hai: pehla akshar compare karo, aur doosra akshar tabhi dekho jab pehle akshar match karein. Is order ko **lexicographic order** kehte hain.

Observations:

- Sort ko humse sirf ek cheez chahiye: ek rule jo bataye ki route `a` route `b` se pehle aata hai ya nahi.
- Rule 3 fields ko fixed order me dekhta hai aur pehle alag field par ruk jaata hai.
- Ek route ke 3 numbers saath chalne chahiye. To unhe saath rehna chahiye, ek object me.

Aakhri point hi is chapter ka sabak hai. Tum 3 arrays rakh sakte ho, `U[]`, `V[]` aur `W[]`, aur unhe "saath" sort kar sakte ho. Par library sort 3 arrays ek saath sort nahi kar sakta. Aakhir me tum positions ka array sort karoge aur 3 jagah se cheezein uthaoge. Ek chhote type, `Edge`, ke saath har route ek value hai. `Edge` ka array sort karne par har `u` apne `v` aur `w` ke saath free me rehta hai.

### Brute force

Seedha tareeka wahi hai jo patton ke saath karte ho. List me sabse chhota route dhoondho, likh lo, hata do, aur dohraao:

```
while routes are left:
    best = the first route left
    for each route r left:
        if r comes before best:      # compare w, then u, then v
            best = r
    print best and remove it
```

Ye **selection sort** hai. Ye saaf taur par sahi hai: har baar wahi route print karta hai jo agla aana chahiye. Sawaal speed ka hai.

Pehla round lagbhag `m` routes compare karta hai, agla lagbhag m − 1, aur aise hi. Kul milakar lagbhag m · (m − 1) / 2 comparisons. m = 10^5 par ye lagbhag 5 · 10^9 comparisons hain. Lagbhag 10^8 se 10^9 simple steps per second par ye C++ me kai seconds aur Python me minutes hain. Time limit 1 second hai.

> **Note:** Jo bhi sort har pair compare karta hai, jaise selection sort, bubble sort ya insertion sort, wo O(m^2) hai. m lagbhag 10^4 tak ye chal sakta hai. 10^5 par nahi. Library sort O(m log m) hai, aur yahan wahi lena hai.

Brute force phir bhi kaam ka hai. Ye chhota hai, aur chhoti lists par us par bharosa kar sakte hain. Hum isse fast hal ko jaanchte hain.

### Optimal

Har language ki library me ek fast sort hai. C++ ka `std::sort` aur Java ka `Arrays.sort` lagbhag m · log2(m) comparisons karte hain. m = 10^5 par log2(m) lagbhag 17 hai, to 5 · 10^9 ki jagah lagbhag 1.7 · 10^6 comparisons.

Library ko 2 `int` values compare karna pehle se aata hai. 2 routes compare karna nahi aata. To hum type banate hain aur use apna rule sikhate hain.

**Type.** Ek route 3 `int` fields hai. C++ me hum `struct` likhte hain, kyunki fields seedha public data hain. Java me `record` theek baithta hai: ye ek chhoti class hai jiske fields kabhi nahi badalte, aur Java hamare liye constructor aur getters `u()`, `v()`, `w()` khud likh deta hai.

**C++ me rule: `operator<`.** `std::sort` 2 objects ko `<` se compare karta hai. To hum `Edge` ko apna `operator<` dete hain:

```cpp
struct Edge {
    int u, v, w;
    bool operator<(const Edge& o) const {
        if (w != o.w) return w < o.w;   // first by cost
        if (u != o.u) return u < o.u;   // then by u
        return v < o.v;                 // then by v
    }
};
```

Ise ek vaakya ki tarah padho. "Costs alag hain to sasta route pehle. Warna `u` alag hain to chhota `u` pehle. Warna chhota `v` pehle." Jab teeno, yani 3 barabar hon, to ye `v < o.v` return karta hai, jo false hai. Ye sahi hai: barabar route doosre se pehle nahi aata.

Rule **strict** hona chahiye: 2 barabar routes ke liye `a < b` aur `b < a` dono false hone chahiye. Isme kabhi `<=` mat likho. `<=` ke saath barabar route khud se "pehle" aa jaayega, aur `std::sort` ko array ke end ke paar padhne ya crash hone ki chhoot mil jaati hai.

**Java me rule: `compareTo`.** Objects par `Arrays.sort` `a.compareTo(b)` bulata hai. Ise negative number return karna hai agar `a` pehle aaye, 0 agar dono barabar hon, aur positive number agar `b` pehle aaye:

```java
record Edge(int u, int v, int w) implements Comparable<Edge> {
    public int compareTo(Edge o) {
        if (w != o.w) return Integer.compare(w, o.w);
        if (u != o.u) return Integer.compare(u, o.u);
        return Integer.compare(v, o.v);
    }
}
```

`Integer.compare(x, y)` −1, 0 ya 1 return karta hai. Ye sirf compare karta hai; kabhi minus nahi karta.

Chalo Example 1 par rule jaanchte hain. `2 3 7` ko `2 1 7` se compare karo. Dono costs 7 hain, to aage badho. Dono `u` 2 hain, to aage badho. Phir 1 < 3, to `2 1 7` pehle aata hai. Ye haath wale sort se match karta hai.

Ab lalchane wala galat mod. Bahut log `compareTo` aise likhna seekhte hain, kyunki ye chhota hai:

```java
public int compareTo(Edge o) {
    if (w != o.w) return w - o.w;   // looks clever
    if (u != o.u) return u - o.u;
    return v - o.v;
}
```

Idea ye hai ki `w` chhota ho to w − o.w negative hai aur bada ho to positive. Kaagaz par ye sach hai. **Lekin ye galat jawab deta hai!** Example 2 dekho. w = 2000000000 wale route ko w = −2000000000 wale route se compare karo. Asli farak 2000000000 − (−2000000000) = 4000000000 hai. Ye `int` me nahi aata, jiski seema 2147483647 hai. Java error dekar nahi rukta. Wo ghoom jaata hai: 4000000000 − 2^32 = 4000000000 − 4294967296 = −294967296. Result negative hai, to sort sochta hai ki 2 · 10^9 wala route **sasta** hai, aur use pehle print karta hai.

Ye jaal tabhi khulta hai jab farak 2147483647 ke paar jaaye. 2000000000 ka cost −147483647 ke against theek 2147483647 deta hai, jo abhi bhi aata hai. −147483648 ke against farak 2147483648 hai, seema se ek zyada, aur wo ghoomkar −2147483648 ban jaata hai. Chhote tests ye bug kabhi nahi dikhate. Isiliye hamare tests me range ke dono siron wale costs hain.

Jab aise kai galat jawab ek bade sort me milte hain, to Java `IllegalArgumentException: Comparison method violates its general contract!` dekar ruk bhi sakta hai. Uske sort ne dekha ki `a < b`, `b < c` aur `c < a` teeno true aaye, jo asli order me namumkin hai.

> **Note:** Fixed-size integers wali kisi bhi language me minus karke kabhi compare mat karo. Java me `Integer.compare` ya `Long.compare` lo. C++ me `<` lo. Minus se bachne me kuch kharch nahi hota, par minus poori samasya kharch kar sakta hai.

Doosra galat mod hai sirf costs compare karna aur ties bhool jaana. Tab Example 1 ke cost-7 routes us order me niklenge jisme sort unhe chhod de. Java ka object sort aur Python ka sort **stable** hain: barabar items apna input order rakhte hain. To wo `2 3 7`, `3 1 7`, `2 1 7` print karenge, yani input order, jo galat hai. C++ ka `std::sort` stable bhi nahi, to ties ka order kuch bhi ho sakta hai. Jis rule me level gayab hain wo galat rule hai.

**Python ka kya?** Python tuples ko waise hi compare karta hai jaise hamara `operator<`: pehla element, phir doosra, phir teesra. To tuple `(w, u, v)` pehle se sahi order wala type hai. Python reference har route ko `(w, u, v)` ke roop me rakhta hai aur `sort()` bulata hai. Dhyaan do ki tuple me `w` pehle hona chahiye, kyunki wahi rule ka pehla level hai. Python integers kabhi overflow nahi hote, isliye wahan minus wala jaal hai hi nahi.

**Value ya reference?** Ye 2 main languages me alag hai, aur bade objects ke liye maayne rakhta hai.

- C++ me `vector<Edge>` har route ke 3 numbers vector ke andar hi rakhta hai, ek route ke baad doosra. Jab `sort` 2 routes swap karta hai, to unke 12 bytes copy karta hai. Hamara `operator<` `const Edge& o` leta hai, ek reference, to comparison kuch copy nahi karta. `&` ke bina har comparison poora `Edge` copy karta.
- Java me `Edge[]` **references** rakhta hai. Har `new Edge(...)` heap par alag object hai, aur array me uski taraf ek teer hai. Jab `Arrays.sort` 2 entries swap karta hai, to 2 teer swap hote hain; objects apni jagah rehte hain. Record immutable hai, to sort ke dauraan koi galti se route badal nahi sakta.

**Type badle bina doosra order.** Kabhi kabhi usi data ka doosra order chahiye. Tab compare function do aur type ko chhod do. C++ me: `sort(e.begin(), e.end(), [](const Edge& a, const Edge& b) { return a.u < b.u; });`. Java me: `Arrays.sort(e, Comparator.comparingInt(Edge::u));`. `operator<` ya `compareTo` wala rule **natural order** hai; comparator koi bhi doosra order hai jo tumhe chahiye.

## Code likho

Rule saaf ho to code chhota hai. Pehle sanity checks:

- Kya rule **w, phir u, phir v** compare karta hai, aur pehle alag field par rukta hai?
- Kya C++ me rule **strict** hai (`<`, kabhi `<=` nahi)?
- Kya Java ka `compareTo` `Integer.compare` leta hai, **minus nahi**?
- Python me kya tuple **(w, u, v)** order me hai, bhale output order `u v w` ho?
- Kya input fast padha ja raha hai? 10^5 lines ho sakti hain. C++ reference poora input 1 `fread` se padhta hai aur numbers haath se parse karta hai. Java reference bytes padhta hai, aur `Scanner` se bachta hai, jo dheema hai.
- Kya output ek string me banakar ek baar print hota hai?

[[code-tabs]]

C++ aur Java code line by line match karte hain: 3 numbers padho, 1 object banao, sort karo, print karo. C wahi idea `struct` aur `qsort` compare function se rakhta hai jo −1, 0 ya 1 return karta hai aur kabhi minus nahi karta. JavaScript me compare function `a.w - b.w` return karta hai. Wahan ye minus safe hai, kyunki JavaScript ka `Number` ek `double` hai jo whole numbers ko 2^53 tak exact rakhta hai, aur 4 · 10^9 usse bahut neeche hai. Yahi line Java me bug hai, jahan `int` 2147483647 par ruk jaata hai.

> **Note:** Cost `int` me aata hai, par 2 costs ka farak nahi. "Kya har value aati hai?" aur "kya har result aata hai?" 2 alag sawaal hain. Dono poochho.

## Jaancho aur seekho

Chalo code ko 4 routes par chalate hain: `3 1 5`, `1 2 -4`, `2 9 5` aur `2 4 5`. Hum har route ka rakha jaana, sort, aur routes ka order me nikalna dekhte hain.

[[visual:route-dry-run]]

Routes keys (5, 3, 1), (−4, 1, 2), (5, 2, 9) aur (5, 2, 4) ke roop me padhe jaate hain. Sort ke baad cost −4 pehle aata hai. Cost 5 wale 3 routes pehle level par barabar hain. Doosre level par u = 2 wale 2 routes u = 3 ko harate hain. Teesre level par v = 4 v = 9 ko harata hai. To output `1 2 -4`, `2 4 5`, `2 9 5`, `3 1 5` hai.

**Time complexity:** sort ke liye O(m log m), m = 10^5 par lagbhag 1.7 · 10^6 comparisons, plus padhne aur print karne ke liye O(m). Har comparison 3 se zyada fields nahi dekhta, isliye wo O(1) hai.

**Space complexity:** routes aur output ke liye O(m).

Dilchasp observations:

- **Humne kabhi sort nahi likha.** Humne ek type aur ek rule likha. Baaki library ne kiya, haath se likhe sort se tez.
- **Rule hi poori samasya hai.** Yahan har galat hal sahi tarah sort karta hai; bas galat rule se.
- **Ties rule ka hissa hain.** Jo samasya kehti hai "phir u se, phir v se", wo tumhare `operator<` ke level bata rahi hai.

Humne kaise test kiya:

- Brute force, yani seedha selection sort, ne har chhota test jaancha, kai barabar costs aur barabar depots ke saath.
- −2 · 10^9 aur 2 · 10^9 ke paas wale costs `compareTo` ka minus pakadte hain. Ek test bilkul seema par hai: 2147483647 ka farak 2147483648 ke against.
- Sirf kuch alag costs wale tests gayab tie-break pakadte hain. 38000 routes wale bade tests koi bhi O(m^2) sort pakadte hain.

Aam galtiyan:

- `compareTo` se `w - o.w` return karna.
- Sirf `w`, ya sirf `w` aur `u` compare karna.
- `operator<` ke andar `<=` likhna.
- 3 arrays ek ek karke sort karna, jo routes ko tod deta hai.
- Python tuple me `u` pehle rakhna kyunki output `u` se shuru hota hai.

Is chapter ki related samasyayein: `clock-time-sort` (ek chhota type jo 3 fields se bane 1 number se compare hota hai) aur `fraction-ladder` (ek type jiske compare rule me 64-bit arithmetic ka dhyaan chahiye).

Interview follow-ups:

- **Agar sabse mehenga route pehle chahiye?** Sirf pehla level palto: C++ me `if (w != o.w) return w > o.w;`, ya Java me `Integer.compare(o.w, w)`. Tie levels waise hi rehte hain.
- **Agar 2 routes tab same maane jaayein jab wo same 2 depots jodein, kisi bhi taraf se?** Har route ko `u ≤ v` ke saath rakho, zaroorat ho to swap karke, phir sort karo. Ab barabar routes ek doosre ke bagal me hain, aur ek pass unhe dhoondh leta hai.
- **Agar C++ me 10^7 routes hon?** Sort phir bhi theek hai, lagbhag 2.3 · 10^8 comparisons. Tab input padhna dheema hissa ban jaata hai, isiliye reference pehle se `fread` se padhta hai.
- **Graph algorithm ko ye list kyun chahiye?** Saare depots ko jodne wala sabse sasta network banane ka ek classic tareeka edges ko saste se mehenge tak dekhta hai. Uski code ki pehli line bilkul yahi sort hai.

**Revision card:** ek `Edge` type, ek rule (w, phir u, phir v), library sort O(m log m) me; `<` ya `Integer.compare` se compare karo, minus karke kabhi nahi.

**Sort ko ek type aur ek rule do, baaki wo khud karta hai. Rule bilkul sahi rakho, ties aur overflow samet, aur samasya hal ho gayi.**
