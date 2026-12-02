## Samasya

**`n` lines ka mistake log diya hai, har line me ek din, ek problem id aur 5 me se 1 category. Log me aane wali har category ko uski ginti ke saath print karo, sabse zyada wali pehle aur tie fixed order `misread`, `edge-case`, `overflow`, `algorithm`, `typo` me. Phir sabse recent mistake ki category print karo: sabse bade din wali line, aur agar kai lines ka wahi din hai to baad wali line.**

```
Input:
6
3 P101 misread
5 P102 overflow
4 P103 misread
9 P104 algorithm
7 P105 overflow
8 P106 edge-case

Output:
misread 2
overflow 2
edge-case 1
algorithm 1
algorithm
```

`misread` aur `overflow` dono ki 2 lines hain, aur fixed order me `misread` pehle aata hai. `edge-case` aur `algorithm` me se har ek ki 1 line hai, aur `edge-case` pehle aata hai. `typo` ki koi line nahi, to wo print nahi hota. Sabse bada din 9 hai, line 4 par, to output ki aakhri line `algorithm` hai, halaanki log ki aakhri line din 8 ki hai.

Ye mistake diary ki wahi mahine wali jaanch hai jo ye chapter suggest karta hai. Ginti batati hai ki tum kis tarah ki mistake sabse zyada karte ho, aur wahi tumhe aage practice karni chahiye. Sabse recent mistake batati hai ki kya abhi bhi taaza hai.

## Samasya samjho

Turant code par mat koodo. Task ke 2 hisse hain, aur har ek ka apna chhota niyam hai jisme galti aasaan hai. Chalo inhe alag karte hain.

**Hissa 1: table.**

- **Theek 5 categories hain,** statement me ek fixed order me di gayi. Har line me unme se 1 hai.
- **Har wo category print karo jo kam se kam 1 baar aati hai,** uski lines ki ginti ke saath.
- **Sabse badi ginti pehle aati hai.**
- **Barabar ginti fixed order se lagti hai,** alphabet se nahi, aur is se bhi nahi ki log me kaun pehle aaya. Ye sabse zaroori niyam hai, kyunki ginti chhoti ho to tie aam hain.
- **Ginti 0 wali category print nahi hoti.**

**Hissa 2: sabse recent mistake.**

- **Sabse recent ka matlab sabse bada din,** aakhri line nahi. Statement chetaata hai ki members purani mistakes baad me jodte hain, to lines din ke order me nahi hain.
- **Agar kai lines ka din sabse bada hai, to sabse baad me likhi line jeet ti hai.** Ek din ki 2 mistakes me se jo log me baad me likhi gayi, wo baad me hui.

Problem id input me hai, par koi bhi hissa use use nahi karta. Asli data me ye normal hai: log line me ek sawaal ki zaroorat se zyada fields hote hain. Hume use phir bhi padhna hai, taaki fields aapas me na milein.

Hal ka dhaancha, hal jaanne se pehle:

```
read n lines -> count each category, track the largest day -> order the 5 categories -> print the non-zero ones, then the latest category
```

> **Note:** Jab statement tie ke liye fixed order de, to wo order apne code me ek array ki tarah copy karo, theek usi order me, aur comparisons ke liye array index use karo. Tab koi bhi, contest me raat 2 baje tum khud bhi, use alphabetical order se mila nahi sakta.

### Input ke baare me sawaal

- Kitni lines? **1 se 2 · 10^4 tak.** Hamesha kam se kam 1 hai.
- Din kitna bada? **1 se 10^9 tak.** Ye `int` me aata hai.
- Kya din sorted hain? **Nahi.** Hissa 2 isi baat par hai.
- Kya 2 lines ka din same ho sakta hai? **Haan.** Tab baad wali line zyada recent hai.
- Kya same problem id 2 baar aa sakti hai? **Haan.** Har line 1 mistake hai, aur ek baar gini jaati hai, same problem ke liye bhi.
- Kya category word kuch aur ho sakta hai? **Nahi.** Wo hamesha 5 words me se 1 hai, chhote letters me.

### Output ke baare me sawaal

- Kitni lines? **2 se 6 ke beech:** 1 se 5 table lines, aur aakhri line.
- Kya table khaali ho sakti hai? **Nahi.** Log me kam se kam 1 line ka matlab hai kam se kam 1 category ki ginti 1 ya zyada hai.
- Kya kai output sahi ho sakte hain? **Nahi.** 2 tie niyam sab tay karte hain.

Chhote sawaal, par har jawab code ki ek line hai: zero check, tie comparison aur din par `>=`.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch cases haath se nikaalte hain.

**Example 1:** upar wala 6 line ka log → `misread 2`, `overflow 2`, `edge-case 1`, `algorithm 1`, phir `algorithm`.

**Kyun ye example?** Isme alag gintiyon par 2 ties hain, to fixed order 2 baar use hota hai. Isme 0 lines wali category hai. Aur iska sabse bada din aakhri line par nahi. 3 me se kisi bhi niyam me galat idea yahan dikh jaata hai.

**Example 2:** 3 lines, `20 overflow`, `20 typo`, `15 overflow` → `overflow 2`, `typo 1`, phir `typo`.

**Kyun ye example?** Sabse bada din, 20, 2 lines par hai. Unme se baad wali, line 2, sabse recent hai, to jawab `typo` hai. Jo program `>=` ki jagah `>` se sabse bade din ki pehli line rakhta hai, wo `overflow` print karta hai.

**Example 3:** 1 line, `1000000000 Z misread` → `misread 1`, phir `misread`.

**Kyun ye example?** Sabse chhota log. Ye check karta hai ki 1 line ka log bhi 2 lines print kare, aur ye sabse bada din aur 1 letter ki problem id use karta hai.

Chalo Example 1 par index 0 se shuru karte hain aur 5 counters aur sabse recent line rakhte hain:

- Line 1: din 3, `misread`. Counters: misread 1. Sabse recent: din 3, misread.
- Line 2: din 5, `overflow`. overflow 1. Din 5 bada hai, to sabse recent: din 5, overflow.
- Line 3: din 4, `misread`. misread 2. Din 4, 5 se chhota hai, koi badlaav nahi.
- Line 4: din 9, `algorithm`. algorithm 1. Din 9 bada hai: sabse recent algorithm hai.
- Line 5: din 7, `overflow`. overflow 2. Koi badlaav nahi.
- Line 6: din 8, `edge-case`. edge-case 1. Din 8, 9 se chhota hai, koi badlaav nahi.

Fixed order me counters `2 1 2 1 0` hain. Ab order: sabse badi ginti 2 hai, misread (position 0) aur overflow (position 2) ke paas. Position 0 pehle. Phir ginti 1: edge-case (position 1) aur algorithm (position 3). Phir typo, 0 ke saath, chhoot jaata hai. Aakhri line `algorithm` hai.

Observations:

- **Table ko bas 5 counters ki memory chahiye.** Log rakhne ki kabhi zaroorat nahi.
- **Order 5 items ka 2 keys se sort hai:** ginti, sabse badi pehle, phir position, sabse chhoti pehle.
- **Sabse recent line dino par ek running maximum hai,** tie ke niyam ke saath.
- **Dono hisse log par usi ek pass me ho sakte hain.**

### Brute force

Seedha tareeka poora log rakhta hai aur har sawaal alag se poochhta hai.

```
read all n lines into a list
for each category c in the fixed order:
    count[c] = number of lines whose category is c      // 1 full scan per category
repeat 5 times:
    pick the not-yet-printed category with the largest count
    (on a tie, the one that comes first in the fixed order)
    if its count > 0: print it with its count
find the line with the largest (day, line number)       // 1 more scan
print its category
```

Ye hamara `brute.py` hai. Ye saaf taur par sahi hai, kyunki har niyam alag se likha hai: har category ka scan sahi ginti deta hai, sabse badi bachi ginti 5 baar chunna table ka order deta hai (strict "bada" tie par pehli category rakhta hai), aur sabse bada pair `(day, line number)` theek "sabse bada din, phir baad wali line" hai.

Ye kitna slow hai? Gintiyon ke liye `n` lines ke 5 scans, order ke liye 25 chhote steps, aur 1 aur scan: lagbhag `6n` steps, sabse bade log ke liye `1.2 · 10^5`. **Ye kaafi tez hai.** Yahan brute force bahut slow nahi; bas zaroorat se lamba hai, aur poora log memory me rakhta hai. Contest me jis O(n) brute force par tumhe bharosa hai, wo ek theek submission hai. Neeche wala saaf version wo hai jo tum interview me likhoge, aur ye wo 2 auzaar dikhata hai jin par problem hai: category se indexed counter array, aur ek running maximum.

### Optimal

1 pass kaafi hai. Har line ke liye:

1. Fixed order me uski category ki position `c` dhoondho, aur `cnt[c]` me 1 jodo.
2. Agar uska din ab tak ke best din se **kam se kam barabar** hai, to wo sabse recent mistake ban jaati hai.

`>=` kyun? Lines us order me aati hain jisme likhi gayi. Jab baad wali line ka din best wale ke barabar ho, to wo baad me likhi gayi, to zyada recent hai, aur use best ko badalna chahiye. `>` ke saath us din ki pehli line reh jaati. Example 2 theek yahi case hai.

Pass ke baad 5 positions `0, 1, 2, 3, 4` ko ginti se sort karo, sabse badi pehle, aur barabar ginti par position se, sabse chhoti pehle. Phir 0 se zyada ginti wali print karo, aur aakhir me latest category.

Chalo Example 1 par sort check karte hain. Position ke hisaab se gintiyan `cnt = [2, 1, 2, 1, 0]` hain. Positions ko `(-cnt, position)` se sort karne par keys `(-2, 0)`, `(-1, 1)`, `(-2, 2)`, `(-1, 3)`, `(0, 4)` milti hain, aur order me: `(-2, 0)`, `(-2, 2)`, `(-1, 1)`, `(-1, 3)`, `(0, 4)`. Ye misread, overflow, edge-case, algorithm, typo hai. typo ki ginti 0 hai aur wo chhoot jaata hai. Sahi.

**Ye sahi kyun hai?** Har line apni category ke counter me theek 1 jodti hai, to har counter aakhir me us category ki lines ki ginti hai. Sort key badi ginti ko pehle rakhti hai aur, barabar ginti par, chhoti position ko, jo fixed order me pehle wali category hai. Hissa 2 ke liye, har line ke baad pair (best day, latest) ab tak padhi lines me sabse recent line rakhta hai: nayi line use theek tab badalti hai jab uska din bada ho, ya barabar (tab wo baad wali hai). Induction se ye aakhri line ke baad bhi sach hai.

Ab lalchaane wale galat raaste. Har ek asli galti hai, aur har ek usi log ki kisi category me fit hoti hai jise hum gin rahe hain.

Pehla galat raasta hai word se keyed dictionary me ginna aur phir entries ko `(-count, name)` se sort karna. "Ginti se sort, phir naam se" ke liye ye Python ki aam aadat hai, aur kai logs par sahi hai. **Lekin ye galat jawab deta hai!** Example 1 par ye `algorithm 1` ko `edge-case 1` se pehle print karta hai, kyunki alphabet me "a", "e" se pehle aata hai. Statement ne fixed order maanga tha, jisme `edge-case` doosra hai aur `algorithm` chautha. Seekh: "naam se tie" ek aadat hai, niyam nahi. Padho ki statement kaunsa tie order chahta hai. Mistake log me ye ek **misread** hai.

Doosra galat raasta hai saari 5 categories print karna, kyunki 5 counters wahin pade hain. Example 1 par ye ek 5th line `typo 0` print karta hai jo nahi honi chahiye. Zero cases classic **edge case** hain: code har aane wali category ke liye sahi hai aur na aane wali ke liye galat.

Teesra galat raasta hai sabse recent mistake aakhri line se lena, kyunki "recent" sunne me "aakhri" jaisa lagta hai. Example 1 par wo din 8 ki `edge-case` hai, par din 9 baad me hai. Statement ne bataya tha ki purani mistakes baad me jodi jaati hain. Ye phir ek **misread** hai: code wahi karta hai jo programmer ne socha ki statement ne kaha.

> **Note:** `>=` ki jagah `>` jaisa bug kis category me jaata hai? Yahan ye **edge case** hai: jab sabse bada din unique ho tab code sahi hai, aur sirf tie par galat. Bug ko sahi category me file karna is aadat ka hissa hai; categories batati hain ki apni pre-submit list me kaunsa check jodna hai.

Category ki position kaise dhoondhein? 3 aasaan tareeke hain: word ko 5 naamon me se har ek se compare karo (zyada se zyada 5 steps ka loop), word se position ka ek chhota map use karo, ya Python me `CATS.index(cat)`. 5 naamon ke saath sab har line par O(1) hain.

**C++: naamon ka fixed array, 5 counters, aur 5 positions ka sort.**

```cpp
const string CATS[5] = {"misread", "edge-case", "overflow", "algorithm", "typo"};
int cnt[5] = {0, 0, 0, 0, 0};
int bestDay = 0;
string latest;
for (int k = 0; k < n; k++) {
    int day;
    string id, cat;
    cin >> day >> id >> cat;
    int c = 0;
    while (CATS[c] != cat) c++;
    if (day >= bestDay) { bestDay = day; latest = cat; }
    cnt[c]++;
}
int order[5] = {0, 1, 2, 3, 4};
sort(order, order + 5, [&](int a, int b) {
    if (cnt[a] != cnt[b]) return cnt[a] > cnt[b];
    return a < b;
});
for (int c : order)
    if (cnt[c] > 0) cout << CATS[c] << " " << cnt[c] << "\n";
cout << latest << "\n";
```

Comparator "a, b se pehle" tabhi kehta hai jab `a` ki ginti badi ho, ya ginti same ho aur position chhoti. Ye kabhi "a, b se pehle" aur "b, a se pehle" dono nahi kehta, jo `sort` ko chahiye.

**Java: wahi `Integer[]` aur comparator ke saath.**

```java
String[] CATS = {"misread", "edge-case", "overflow", "algorithm", "typo"};
int[] cnt = new int[5];
int bestDay = 0;
String latest = "";
for (int k = 0; k < n; k++) {
    int day = in.nextInt();
    String id = in.next();
    String cat = in.next();
    int c = 0;
    while (!CATS[c].equals(cat)) c++;
    if (day >= bestDay) { bestDay = day; latest = cat; }
    cnt[c]++;
}
Integer[] order = {0, 1, 2, 3, 4};
Arrays.sort(order, (a, b) -> cnt[a] != cnt[b] ? Integer.compare(cnt[b], cnt[a]) : Integer.compare(a, b));
StringBuilder out = new StringBuilder();
for (int c : order) if (cnt[c] > 0) out.append(CATS[c]).append(' ').append(cnt[c]).append('\n');
out.append(latest).append('\n');
System.out.print(out);
```

Java me strings ko `equals` se compare karo, kabhi `==` se nahi: `==` poochhta hai ki kya 2 references same object ki taraf hain, aur input se padha word ek naya object hai. Comparator wale `Arrays.sort` ko `Integer[]` chahiye, `int[]` nahi, isliye `order` boxed hai. Sirf 5 items ke saath iski koi keemat nahi.

Ek chhota trick bhi hai: positions ko fixed order me rakh kar shuru karo aur sirf ginti se ek **stable** sort use karo (C++ me `stable_sort`, Java me objects par `Arrays.sort`, Python me `sorted`). Stable sort barabar items ko unke purane order me rakhta hai, jo pehle se fixed order hai. Dono tareeke theek hain; saaf doosri key niyam ko bol kar kehti hai.

## Code likho

Code chhota hai, to sanity checks 3 niyamon ke baare me hain:

- Kya naamon ka array theek statement ke order me hai?
- Kya har line theek 1 counter me 1 jodti hai?
- Kya din `>=` se compare hota hai, taaki baad wali line tie jeete?
- Kya sort key (ginti ghatti hui, position badhti hui) hai?
- Kya ginti 0 wali categories chhoot jaati hain?
- Kya aakhri line tab bhi print hoti hai jab table me sirf 1 line ho?
- Kya tum problem id padhte ho, chahe use use na karo, taaki fields sahi jagah rahein?

[[code-tabs]]

Saare 5 programs log par 5 counters aur ek running sabse recent line ke saath 1 pass karte hain. Python, C++, Java aur JavaScript 5 positions ko 2-key comparison se sort karte hain; C strict `>` ke saath sabse bada bacha counter 5 baar chunta hai, jo tie par pehli position rakhta hai. Java `In` reader ke `in.next()` se words padhta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki counters kaise badhte hain aur table order me kaise nikalti hai.

[[visual:category-tally-dry-run]]

6 lines counters ko `2 1 2 1 0` tak bharti hain. Sabse recent mistake lines 1, 2 aur 4 par badalti hai, aur phir din 9 ki algorithm par rukti hai. Sort ginti 2 wali 2 categories ko pehle rakhta hai, misread overflow se pehle, phir edge-case algorithm se pehle, aur typo chhod deta hai.

**Time complexity:** O(n). Har line zyada se zyada 5 string comparisons leti hai, aur 5 items ka sort constant hai. `n = 2 · 10^4` ke liye ye lagbhag `10^5` steps hain.

**Space complexity:** input ke alawa O(1): 5 counters, 1 din aur 1 word.

Dilchasp observations:

- **Labels ka fixed set matlab fixed size ka counter array.** Har label ko ek baar uske index se map karo, aur baaki hisaab hai.
- **Tie order data hai.** Use array me rakho, aur array index hi tie-breaker hai.
- **"Sabse recent" `>=` wala running maximum hai.** Operator tie ka niyam uthata hai, theek waise jaise kai "pehla ya aakhri best" problems me.
- **Yahan brute force theek hai.** Har problem ka brute force slow nahi hota; brute force ki keemat ye hai ki tum us par bharosa karte ho.

Humne ise kaise test kiya:

- Brute force, har category ke 1 scan aur sabse recent line ke alag scan ke saath, ne har chhota test check kiya.
- Jin tests me 2, 3 ya saari 5 categories tie hain, wo alphabetical tie breaking pakadte hain.
- Jin tests me sirf 1, 2 ya 3 categories aati hain, wo print hui zero lines pakadte hain.
- Jin tests me sabse bada din pehli line par, ya beech me hai, wo "aakhri line sabse recent hai" pakadte hain.
- Sirf 1 se 3 tak ke dino wale tests me sabse bade din par bahut ties hain aur wo `>=` ki jagah `>` pakadte hain.
- Sabse bade tests me 10 character ki ids ke saath `2 · 10^4` lines hain.

Aam galtiyan, category ke hisaab se file ki gayi:

- **Misread:** fixed order ki jagah alphabetical order me ties. (Hamara `wrong-alpha-ties.py`.)
- **Edge case:** ginti 0 wali categories print karna. (Hamara `wrong-zero-lines.cpp`.)
- **Misread:** aakhri line ko sabse recent mistake maanna. (Hamara `wrong-last-line.java`.)
- **Edge case:** din par `>=` ki jagah `>`, to sabse bade din wali kai lines me se pehli jeet jaati hai.
- Java me strings ko `==` se compare karna, to koi category kabhi match nahi hoti.

Is chapter ke related problems: `review-days-schedule` (log ki har mistake review ke liye kab waapas aati hai), `practice-window-picks` (practice ke liye agle problems chunna), aur `weakest-category-in-days` (sabse zyada aane wali category, par log ki kai ranges ke liye ek saath).

Interview follow-ups:

- **Agar categories fixed na hon, koi bhi word ho?** Word se ginti ka hash map use karo, phir entries sort karo. Tab tie ka niyam kisi aur tarah dena hoga, jaise log me pehli baar aana ya alphabet.
- **Agar sirf aakhri `k` lines me sabse zyada aane wali category chahiye?** Sliding window ke liye counters rakho: nayi line jodo, jaane wali line hatao.
- **Agar kai sawaal lines ki alag ranges ke baare me poochhein?** Har category ka 1 prefix-count array rakho; har range phir 5 ghataav hai. Ye `weakest-category-in-days` hai.
- **Agar 2 lines ka din same ho sakta hai aur tumhe sabse pehle likhi line ko sabse recent maanna hai?** `>=` ko `>` kar do. Poora tie niyam wahi 1 character hai.
- **Agar log bahut bada ho aur stream ki tarah aaye?** Ye hal pehle se stream par kaam karta hai: ye log kabhi rakhta hi nahi.

**Revision card:** naam fixed order wale array me; `cnt[5]`; 1 pass: `cnt[c]++`, aur `day >= bestDay` latest ko update karta hai; 5 positions ko (ginti ghatti hui, position) se sort karo; 0 se upar ki gintiyan print karo, phir latest. O(n).

**Jab problem tie order tay kare, to use array me rakho aur indexes compare karo; jab wo sabse recent maange, to tareekhein padho, line numbers nahi.**
