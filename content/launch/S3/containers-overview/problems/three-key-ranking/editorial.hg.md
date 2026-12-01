## Samasya

**`n` teams ko rank karo: zyada puzzles solve wali pehle, phir kam penalty wali pehle, phir dictionary order me naam. Board ke upar se naam print karo.**

```
Input:
5
4 210 meera
6 300 diya
4 180 kabir
6 300 arjun
2 50 rohan

Output:
arjun
diya
kabir
meera
rohan
```

2 teams ne 6 puzzles solve kiye, diya aur arjun, aur dono ki penalty 300 hai. Pehle 2 rules unhe alag nahi kar sakte, to naam faisla karta hai, aur arjun pehle aata hai. Phir kabir aur meera me se har ek ne 4 solve kiye; kabir ki penalty kam hai, 180 banaam 210, to kabir upar hai. rohan ne sirf 2 solve kiye aur aakhri hai.

## Samasya samjho

Turant code par mat koodo. Sorting ek library call hai, to poori samasya **rule** hai: 2 teams me kaun upar jaati hai. Chalo rule dheere padhte hain.

Statement ko tod kar dekho:

- **Ek team 3 values hai jo saath chalti hain.** Solved, penalty aur naam. Agar unhe alag alag sort karein, to pata nahi chalega kis naam ka kya score tha.
- **Rule ke 3 level hain.** Pehle solved. Sirf solved barabar ho tab penalty. Sirf dono barabar hon tab naam.
- **3 levels ek hi taraf nahi chalte.** Solved me **bada** number jeetta hai. Penalty me **chhota** number jeetta hai. Naam me jo dictionary order me **pehle** aaye wo jeetta hai.
- **Har naam alag hai.** To rule hamesha faisla karta hai, aur board ka theek ek order hai.

Hal pata nahi, par dhaancha pata hai:

```
read n teams -> make each team 1 value that knows the rule -> sort -> print the names
```

> **Note:** Interview me har key ki disha bol kar batao: "solved descending, penalty ascending, name ascending". Zyada tar ranking bugs me 1 key galat taraf jaati hai, aur bolne se tum har ek check kar lete ho.

### Input ke sawaal

- Kitni teams? **1 se 5 · 10^4 tak.**
- Solved kitna bada? **0 se 12 tak.** Team kuch bhi solve na kare, ye ho sakta hai.
- Penalty kitni badi? **0 se 10^5 tak.** Ye `int` me aati hai, aur hum ise sirf compare karte hain, to kuch overflow nahi hota.
- Naam kaise dikhte hain? **1 se 8 lowercase letters, sab alag.** Capitals nahi, digits nahi, spaces nahi. Isse dictionary order simple rehta hai, jaisa hum dekhenge.

### Output ke sawaal

- Kitni lines? **`n`**, har line me 1 naam.
- Kya order unique hai? **Haan**, kyunki 2 teams kam se kam apne naam me alag hoti hain.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote boards haath se rank karte hain.

**Example 1:** `4 210 meera`, `6 300 diya`, `4 180 kabir`, `6 300 arjun`, `2 50 rohan` → `arjun diya kabir meera rohan`.

**Kyun ye example?** Isme 3 levels kaam aate hain. Solved values 6, 4 aur 2 teams ko groups me baant deti hain. 4 wale group ke andar penalty faisla karti hai. 6 wale group ke andar solved aur penalty dono barabar hain, to naam faisla karta hai. Aur input me diya arjun se pehle aati hai, to input ka order jawab nahi hai.

**Example 2:** `3 20 tara`, `5 900 om`, `3 15 zain` → `om zain tara`.

**Kyun ye example?** om ki penalty bahut zyada hai par wo phir bhi pehla hai, kyunki solved pehle check hota hai. Phir tara aur zain solved par barabar hain, aur zain ki penalty chhoti hai, to zain pehle jaata hai, bhale hi naam se tara pehle aati hai. Ye example har us rule ko todta hai jo levels galat order me ya galat disha me use kare.

**Example 3:** `2 100 ab`, `2 100 b`, `2 100 abc`, `2 100 a` → `a ab abc b`.

**Kyun ye example?** Yahan sirf naam faisla karte hain. Ye dictionary order ke 2 hisse dikhata hai. Letter by letter compare karo; pehla alag letter faisla karta hai, to `abc` `b` se pehle aata hai. Aur jab ek naam doosre ki shuruaat ho, to chhota pehle aata hai, to `a` phir `ab` phir `abc`.

Har baar haath se humne kya kiya? Humne 2 teams li aur poocha: **kaun upar hai?** Solved compare karo: alag hai to bada upar, kaam khatam. Warna penalty compare karo: chhoti wali upar. Warna naam compare karo. Bilkul waise jaise dictionary shabdon ko lagati hai, bas yahan "shabd" 3 hisson ke hain. Ise **lexicographic order** kehte hain.

Observations:

- Sort ko humse sirf ek cheez chahiye: ek rule jo bataye ki team `a` team `b` se pehle jaati hai ya nahi.
- Rule 3 values ko fixed order me dekhta hai aur pehli alag value par ruk jaata hai.
- 2 levels "chhota pehle" chalte hain aur 1 "bada pehle". Agar 3 ko "chhota pehle" bana dein, to language ka tuples wala built-in order poora kaam kar deta hai.

### Brute force

Seedha tareeka wahi hai jaise haath se board bharoge. Saari teams dekho, sabse achhi dhoondho, uska naam likho, use kaat do, aur dohraao.

```
while teams are left:
    best = the first team left
    for each team t left:
        if t ranks higher than best:    # solved, then penalty, then name
            best = t
    print best's name and remove it
```

Ye **selection sort** hai. Ye saaf taur par sahi hai: har baar wahi team print karta hai jo board par agli honi chahiye.

Isme lagbhag n · (n − 1) / 2 comparisons lagte hain. n = 5 · 10^4 par ye lagbhag 1.25 · 10^9 comparisons hain, har ek me 3 tak values, jinme 1 string hai. Python me ye minutes leta hai. Phir bhi ye kaam ka hai: chhote tests par is par bharosa karke tez hal jaanchte hain.

### Optimal

Library sort lagbhag n · log2(n) comparisons karta hai. n = 5 · 10^4 par log2(n) lagbhag 16 hai, to 1.25 · 10^9 ki jagah lagbhag 8 · 10^5 comparisons. Hume bas apna rule batana hai.

**Trick: solved ulat do.** Tuple, ya pair, field by field compare karta hai, hamesha chhote se bade. Ye penalty (chhota pehle) aur naam (dictionary me pehle wala pehle) par fit hai. Solved par fit nahi, jahan bada pehle jaata hai. To uski jagah **−solved** rakho. Agar team A ne 6 aur team B ne 4 solve kiye, to keys −6 aur −4 hain, aur −6 < −4. Zyada puzzles wali team ki key ab **chhoti** hai, to chhote se bade sort me wo pehle aati hai. Ek minus sign "bada pehle" ko "chhota pehle" bana deta hai, aur ab 3 levels ek hi taraf chalte hain.

To har team key **(−solved, penalty, name)** ban jaati hai, aur hum keys sort karte hain.

**C++: `tuple`.** Alag types ki kuch values ke liye chapter ka container `tuple` hai. `tuple<int, int, string>` 3 hisse rakhta hai. Uska `operator<` pehle se field 1, phir field 2, phir field 3 compare karta hai. To:

```cpp
vector<tuple<int, int, string>> rows;
rows.emplace_back(-solved, penalty, name);
sort(rows.begin(), rows.end());
```

aur hum har tuple ka 3rd field print karte hain. `emplace_back` tuple ko seedha vector ke andar banata hai. Tuple wapas padhna C++17 ke structured bindings se sabse aasaan hai: `for (const auto& [neg, penalty, name] : rows)`.

1 team ke liye kaunsa C++ container sabse sahi hai? 3 choices hain, aur run time par sabki keemat ek si hai. `pair` sirf 2 values rakhta hai; tum ise `pair<int, pair<int, string>>` jaisa nest kar sakte ho, par `x.second.first` padhne me galti aasaan hai. `tuple` kitni bhi values rakhta hai aur unhe free me order se compare karta hai, par uske fields ke naam nahi: tum unhe `get<0>(t)` ya structured binding se padhte ho. `struct` ke field names saaf hain, par uska `operator<` khud likhna padta hai. Sirf sort ke liye chhoti key ho, to `tuple` natural choice hai.

Agar tumhe fields wala naam diya `struct Team` pasand hai, to uska rule usi tuple logic se chhote tareeke se likhne ka raasta hai: `std::tie`. Ye usi pal references ka tuple banata hai:

```cpp
bool operator<(const Team& o) const {
    return tie(o.solved, penalty, name) < tie(solved, o.penalty, o.name);
}
```

Pehle field ko dhyan se dekho: `o.solved` left me hai aur `solved` right me. 1 field ke liye 2 sides badalna us field ko ulat deta hai, bilkul minus sign ki tarah.

**Java: `compareTo` wala `record`.** Java me general tuple nahi hai. Chapter ka auzaar `record` hai: ek chhoti class jiske fields kabhi nahi badalte, jiska constructor aur getters Java khud likhta hai. Hum use `Comparable` banate hain aur rule 3 kadam me likhte hain:

```java
record Team(int solved, int penalty, String name) implements Comparable<Team> {
    public int compareTo(Team o) {
        if (solved != o.solved) return Integer.compare(o.solved, solved);   // big first
        if (penalty != o.penalty) return Integer.compare(penalty, o.penalty);
        return name.compareTo(o.name);
    }
}
```

Jab `this` pehle jaaye tab `compareTo` ko negative number lautana chahiye. `Integer.compare(o.solved, solved)` me 2 sides badli hui hain, jo solved ko ulat deta hai, bilkul C++ ke `tie` ki tarah. Phir `Arrays.sort(teams)` yahi rule use karta hai. Java yahi rule ek chain ke roop me bhi bana sakta hai, `Comparator.comparingInt(Team::solved).reversed().thenComparingInt(...)`. Aise comparators agla chapter sikhata hai; yahan 3 kadam wala `compareTo` saaf hai aur kaafi hai.

**Python aur JavaScript.** Python tuples C++ tuples ki tarah compare hote hain, to key `(-solved, penalty, name)` aur `rows.sort()` hi poora hal hai. JavaScript ka sort ek function leta hai jo negative, 0 ya positive number lautata hai. `b.solved - a.solved` zyada solved pehle rakhta hai; `a.penalty - b.penalty` kam penalty pehle. Naamon ke liye reference `<` aur `>` se −1, 1 ya 0 lautata hai.

**Minus sign surakshit kyun hai?** Solved zyada se zyada 12 hai, to −solved kabhi −12 se chhota nahi. Aam taur par negate karna har value ke liye surakshit hai sivaay sabse chhote `int`, −2147483648, ke, jiska negative fit nahi hota. Jab values itni chhoti ho sakti hain, minus ki jagah 2 sides badlo, jaise `tie` aur `Integer.compare` karte hain.

**Naamon ka dictionary order.** `std::string` ka `<`, Java ka `compareTo` aur Python ka `<` teeno letter codes ko left se right compare karte hain. Pehla alag letter faisla karta hai; agar ek naam pehle khatam ho jaaye, to chhota pehle aata hai. Kyunki naam sirf lowercase letters hain, 3 languages sahmat hain. Capitals mile hon to `"Zoya" < "anu"` true hoga, kyunki har capital letter ka code har lowercase letter se chhota hai. Asli systems pehle dono naam lowercase karte hain.

Chalo rule ko Example 2 par jaanchte hain. Keys hain (−3, 20, tara), (−5, 900, om) aur (−3, 15, zain). Chhote se bade sort: (−5, 900, om) pehle, kyunki −5 sabse chhota pehla field hai. Phir (−3, 15, zain) aur (−3, 20, tara): pehle fields barabar, aur 15 < 20. To board hai om, zain, tara. Sahi.

Ab lalchaane wale galat mod. Pehla hai bina minus sign ke (solved, penalty, name) se sort karna, kyunki "rule kehta hai solved, phir penalty, phir naam". **Lekin ye galat jawab deta hai!** Sort chhote se bade jaata hai, to **sabse kam** puzzles wali team upar aa jaati hai. Example 1 aata hai rohan, kabir, meera, arjun, diya: pehle level par board ulta, jabki baaki 2 levels abhi bhi sahi taraf chalte hain. Ye board ko ulta padhna bhi nahi hai, jo is bug ko pakadna uljhan bhara banata hai.

Doosra galat mod hai zyada ulat dena. Jisne abhi minus trick seekhi wo (−solved, −penalty, name) likhta hai. Ab barabar solved wali teams me **zyada** penalty wali pehle jaati hai. Example 2 me ye om, tara, zain print karta hai. Har key ki apni disha chahiye; sirf unhe ulto jo "bada pehle" chalti hain.

Teesra galat mod hai 2 levels ke baad ruk jaana. Java me jo `compareTo` solved aur penalty check karke 0 lautata hai wo poora lagta hai. Par arjun aur diya, dono 6 aur 300, ke liye wo "barabar" kehta hai. Objects par `Arrays.sort` **stable** hai: barabar items apna input order rakhte hain. To diya, jo input me pehle aayi, pehle hi rehti hai, aur board galat hai. C++ me `sort` stable bhi nahi, to aise ties ka order kuch bhi ho sakta hai. Gayab level wala rule galat rule hai.

> **Note:** "Stable" ka matlab hai barabar items apna input order rakhte hain. Statement jo ties tay karta hai unke liye kabhi stability par bharosa mat karo. Rule ka har level key ya compare function me daalo.

## Code likho

Rule saaf ho to code chhota hai. Pehle sanity checks:

- Kya solved ulta hai (−solved, ya 2 sides badli hui), aur **sirf** solved?
- Kya levels ka order **solved, phir penalty, phir naam** hai?
- Kya rule kabhi 2 alag teams ke liye "barabar" lautata hai? Nahi lautana chahiye: naam aakhri level hai.
- C++ me kya key theek isi order me `tuple<int, int, string>` hai?
- Java me kya `compareTo` `Integer.compare` aur `String.compareTo` use karta hai, kabhi minus nahi?
- Kya input tez padha ja raha hai, aur output ek string me banakar ek baar print ho raha hai?

[[code-tabs]]

C++ aur Java code milte hain: 3 values padho, 1 key ya 1 record banao, sort karo, naam print karo. C++ me har tuple apni `string` vector ke andar rakhta hai, to sort ke dauraan swap string ka chhota handle khiskata hai, uske letters ek ek karke nahi. Java me array `Team` records ke references rakhta hai, aur sort sirf references khiskata hai. C me reference ek `struct` use karta hai jisme `char name[9]` hai (8 letters plus aakhri `'\0'`), aur ek `qsort` compare function jo 3 levels check karta hai, aakhir me `strcmp` se.

> **Note:** C++ me `sort` ko **strict** rule chahiye: 2 barabar items ke liye `a < b` aur `b < a` dono false hone chahiye. Tuple ka `<` aur `tie(...) < tie(...)` strict hain. `<=` wala haath se likha rule strict nahi, aur wo `sort` ko crash kara sakta hai.

## Jaancho aur seekho

Chalo code ko 4 teams par chalate hain: `3 50 ravi`, `5 90 anu`, `3 50 dev` aur `5 70 zoya`. Hum har key ko rakhte hue, sort, aur board dekhte hain.

[[visual:ranking-dry-run]]

Keys hain (−3, 50, ravi), (−5, 90, anu), (−3, 50, dev) aur (−5, 70, zoya). Sort ke baad −5 wali 2 keys pehle aati hain, aur 70 < 90 zoya ko anu ke upar rakhta hai. −3 wali 2 keys penalty 50 par bhi barabar hain, to naam faisla karte hain: dev ravi se pehle. Board hai zoya, anu, dev, ravi.

**Time complexity:** sort ke liye O(n log n) comparisons, n = 5 · 10^4 par lagbhag 8 · 10^5. Har comparison 2 numbers aur zyada se zyada 8 letters dekhta hai, to O(1) hai. Padhna aur print karna O(n) hai.

**Space complexity:** keys aur output ke liye O(n).

Dilchasp observations:

- **Ek minus sign dishayen milata hai.** Solved ulatne ke baad 3 levels "chhota pehle" chalte hain, aur built-in tuple order bilkul hamara rule hai.
- **Key hi poori samasya hai.** Har galat hal sahi sort karta hai; bas galat key se sort karta hai.
- **Containers rule saath le chalte hain.** `tuple` (C++) ya `compareTo` wala `record` (Java) 3 values saath rakhta hai aur unhe compare karna jaanta hai.

Humne kaise test kiya:

- Brute force, rule likhe hue saade selection sort, ne har chhota test jaancha.
- Jin tests me zyada solved ke saath zyada penalty aati hai wo solved na ulatne wali galti pakadte hain.
- Jin tests me penalty ka order naamon ke order ka ulta hai wo penalty ulatne wali galti pakadte hain.
- Jin tests me har team solved aur penalty par barabar hai, naam ulte order me, wo gayab naam level pakadte hain, aur ek doosre ke prefix wale naam dictionary order jaanchte hain.

Aam galtiyan:

- Solved ulte bina (solved, penalty, name) se sort karna.
- Solved ke saath penalty bhi ulat dena.
- Naam chhod dena aur ummeed karna ki input order ties tay kar dega.
- `compareTo` me `o.solved - solved` jaise minus lautana; yahan values chhoti hain, par ye aadat doosri samasyaon me todti hai.
- C++ compare function me `<=` use karna.

Is chapter ki related problems: `sort-pairs-by-second` (ek pair jo pehle apne second field se sort hota hai) aur `best-pair-score` (pairs aur ek rule se sabse achha chunna).

Interview follow-ups:

- **Agar 2 teams ka naam same ho sakta ho aur poori tie par input order rakhna ho to?** Input index ko 4th key banao: (−solved, penalty, name, index). Tab rule kabhi "barabar" nahi kehta, aur tum sort ke stable hone par nirbhar nahi.
- **Agar rank number chahiye, barabar teams ek rank share karein to?** Sort ke baad board par chalo. Team ko naya rank tabhi milta hai jab uska (solved, penalty) upar wali team se alag ho.
- **Agar teams ka score live badle aur har badlaav ke baad board update ho to?** Har baar dobara sort har badlaav par O(n log n) hai. Ordered set (keys ka `std::set`, ya Java me `TreeSet`) purani key hatane aur nayi daalne ko O(log n) me karne deta hai.
- **Agar board sirf top 10 teams dikhaye to?** Saari `n` teams sort karna zaroorat se zyada hai. C++ me `partial_sort` sabse achhi 10 ko lagbhag O(n log 10) time me aage order me rakh deta hai, aur baaki unsorted rehti hain.
- **Agar naamon me capitals ho sakte hain to?** Naamon ki lowercase copies compare karo, taaki `anu` aur `Anu` saath sort hon.

**Revision card:** key (−solved, penalty, name) ek `tuple` (C++) me ya 3 kadam wale `compareTo` ke saath `record` (Java) me, library sort, O(n log n); sirf solved ulto, aur naam kabhi mat chhodo.

**Rule ko aisi key ke roop me likho jiska har level "chhota pehle" chale, aur baaki library sort par chhod do.**
