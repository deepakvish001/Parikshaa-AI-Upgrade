## Samasya

**Plates ek pile par rakhi jaati hain aur upar se uthaayi jaati hain. Har command ke baad pile par sabse bhaari plate ka weight print karo, ya `EMPTY` agar pile par koi plate nahi.**

```
Input:
9
+ 120
+ 300
+ 250
+ 450
-
-
-
-
-

Output:
120
300
300
450
300
300
120
EMPTY
EMPTY
```

Pile neeche se 120, 300, 250 aur 450 tak badhti hai. Sabse bhaari pehle 120 hai, phir 300, phir bhi 300, phir 450. 450 uthaane par 300 phir sabse bhaari ban jaati hai. 250 uthaane se kuch nahi badalta. 300 uthaane par sirf 120 bachti hai. Aakhri 2 commands pile ko khaali paati hain.

## Samasya samjho

Ye revision problem hai, to statement kisi container ka naam nahi leta. Chalo ise dheere padhte hain aur theek se likhte hain ki program ko kya karna hai.

Statement ko tod kar dekho:

- **Sirf upar wali plate hilti hai.** `+ w` ek plate upar rakhta hai. `-` upar wali plate uthaata hai. Koi beech se plate nahi kheenchta.
- **Khaali pile par `-` kuch nahi karta.** Uske baad wali line `EMPTY` hai.
- **Har command 1 line print karta hai.** To theek `q` lines hain.
- **Jawab poori pile ke baare me hai, upar wali plate ke baare me nahi.** Sabse bhaari plate kahin bhi ho sakti hai: neeche, beech me ya upar.
- **Barabar weights alag plates hain.** 500 gram ki 2 plates 2 plates hain. 1 uthaane par doosri bachti hai.

Hal pata nahi, par dhaancha pata hai:

```
for each command: change the pile -> print the heaviest plate on it, or EMPTY
```

> **Note:** Plates kis order me aati aur jaati hain, ye weights se zyada maayne rakhta hai. "Last in, first out" ek stack hai. Sawaal ye nahi ki "plates kaunsa container rakhega?" (saaf hai, stack), balki ye ki "stack ko kaunsi extra cheez yaad rakhni chahiye taaki sabse bhaari plate hamesha taiyar rahe?"

### Input ke sawaal

- Kitne commands? **1 se 10^5 tak.**
- Plate kitni bhaari? **1 se 10^6 gram tak.** Hum weights sirf compare karte hain, kabhi jodte nahi, to plain `int` safe hai.
- Kya 1st command `-` ho sakta hai? **Haan.** Pile khaali shuru hoti hai, aur tab `-` `EMPTY` print karta hai.

### Output ke sawaal

- Kitni lines? **Theek `q`**, har command ki 1.
- Line par kya hai? Ek weight jo abhi pile par hai, ya shabd `EMPTY`.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se karte hain.

**Example 1:** upar wala sample → `120 300 300 450 300 300 120 EMPTY EMPTY`.

**Kyun ye example?** Sabse bhaari plate dono taraf badalti hai. 300 aur 450 aane par ye badhti hai, aur 450 jaane par wapas girti hai, 300 par, jo 450 aane se pehle sabse bhaari thi. Phir 250 jaati hai aur kuch nahi badalta, kyunki 250 kabhi sabse bhaari nahi thi. Jo program sirf 1 number yaad rakhe, wo nahi jaan sakta ki wapas kahan girna hai.

**Example 2:** `+ 500`, `+ 500`, `-`, `-` → `500 500 500 EMPTY`.

**Kyun ye example?** Sabse bhaari weight ki 2 copies hain. 500 ki 1 plate uthaane par doosri bachti hai, to 3rd line abhi bhi 500 hai. Jo program "1 plate of 500" ki jagah "weight 500" ko delete kare, wo sochta hai ki pile par koi 500 nahi bachi.

**Example 3:** `-`, `+ 1000000`, `+ 1` → `EMPTY 1000000 1000000`.

**Kyun ye example?** Ye khaali pile par `-` se shuru hota hai, jo crash nahi hona chahiye aur `EMPTY` print karna chahiye. Isme sabse bada weight, 10^6, bhi hai, aur sabse bhaari plate ke upar ek halki plate.

Hamare haathon ne kya kiya? Jab 450 pile se gayi, humne poori pile phir se nahi dekhi. Humne bas yaad rakha ki 450 aane se pehle sabse bhaari 300 thi. Asal me pile ki har height ke liye hume us height par sabse bhaari plate "pata" thi. Pile me upar jaate hue sabse bhaari 120 hai, phir 300, phir 300, phir 450. Plates uthaana bas us list me wapas neeche chalna hai.

Observations:

- Pile ki sabse bhaari plate sirf us par rakhi plates par tiki hai, aur us par rakhi plates hamesha "pehli kuch push hui aur abhi tak pop na hui plates" hain.
- To jab pile kisi purani height par wapas aati hai, jawab bhi us height ke purane jawab par wapas aata hai.
- Agar har plate yaad rakhe ki "neeche se mujh tak sabse bhaari", to poori pile ka jawab wahi hai jo upar wali plate yaad rakhti hai.

### Kaunsa auzaar aur kyun

Chalo candidates ko hamare zaroori operations se compare karte hain: upar push, upar se pop, aur sabse bhaari padhna, sab 10^5 baar tak.

| Tool | push | pop | heaviest |
|---|---|---|---|
| stack, scan for the heaviest | O(1) | O(1) | O(n) scan |
| stack + 1 variable | O(1) | O(1), but the variable goes stale | O(1), often wrong |
| stack + `multiset` (or `TreeMap` of counts) | O(log n) | O(log n) | O(1) or O(log n) |
| max-heap with lazy delete | O(log n) | O(log n) amortised | O(log n) amortised |
| stack of (weight, heaviest so far) | O(1) | O(1) | O(1) |

- **Scan karna** sahi hai aur dheema hai: pile par 10^5 plates ke saath, 10^5 scans lagbhag 5 · 10^9 steps hain.
- **1 variable** tez hai par galat. Push par ye badh sakta hai, par pop par use pata hi nahi ki agli sabse bhaari kaunsi hai.
- **Stack ke saath `multiset`** kaam karta hai. Push weight insert karta hai; pop upar wale weight ki 1 copy erase karta hai; sabse bada element jawab hai. Iski keemat har command par O(log n) hai, aur isme ek mashhoor jaal hai, jo hum neeche dekhenge.
- **Max-heap** apna sabse bada jaanta hai, par "jo plate upar thi" use beech se delete nahi kar sakta. Lazy deletion chahiye hogi: yaad rakho kaunse weights pop hue aur heap ke top par pahunchne par unhe skip karo. Kaam karta hai, par ye sabse ulajhi hui choice hai.
- **Pairs ka stack** sabse saada aur sabse tez hai. Har entry hai (weight, neeche se is plate tak sabse bhaari). Push purane top se naya pair O(1) me banata hai. Pop pair hata deta hai, aur neeche wale pair me pehle se sahi jawab hai.

"Maximum" sunte hi bahut log pehle heap sochte hain. Yahan ye galat reflex hai. Pile sirf upar badalti hai, to stack ko pehle se sab pata hai jo hume chahiye, agar har entry 1 extra number saath rakhe.

> **Note:** Jab koi container sirf 1 end par badalta hai (stack, ya 2 stacks se bani queue), to har entry ke saath ek summary rakh sakte ho: "neeche se yahan tak" ka maximum, minimum ya sum. Poore container ki summary tab top wali summary hai, aur pop purani summary muft me wapas le aata hai.

### Brute force

Pehle kuch aisa jo pakka sahi ho. Plates ek list me rakho. Har command ke baad har plate dekho aur sabse badi lo.

```
plates = empty list
for each command:
    "+ w": append w        "-": remove the last plate, if any
    print max(plates) if plates is not empty, else EMPTY
```

Ye saaf saaf sahi hai, aur hamara `brute` chhote tests isi se check karta hai. Par `max` poori pile par chalta hai. 10^5 pushes ke saath pile 10^5 plates tak badhti hai, aur scans milkar lagbhag 5 · 10^9 steps ho jaate hain.

C++ me scan aur bhi bura hai. `std::stack` me top ke alawa kuch dekhne ka koi tareeka nahi. Use scan karne ke liye log poora stack copy karte hain aur copy ko pop karte hain. Ye har command ke baad ek O(n) copy hai, memory allocation ke saath. Hamara `wrong-scan-copy` theek yahi karta hai aur apni limit se bahut aage chalta hai.

### Optimal

Stack ki har entry ek pair hai: plate ka weight, aur pile ke neeche se is plate tak ka sabse bhaari weight.

```
stack = empty
for each command:
    "+ w": best = w if stack is empty, else max(w, top.best); push (w, best)
    "-":   pop, if the stack is not empty
    print top.best if the stack is not empty, else EMPTY
```

Ye sahi kyun hai? Hum har command ke baad 1 niyam sach rakhte hain: "har entry ke liye, `best` neeche se us entry tak ki plates me sabse bhaari hai". Push niyam ko banaye rakhta hai: nayi entry tak ki plates purani plates plus `w` hain, to unme sabse bhaari `max(w, old top's best)` hai, ya khaali pile par sirf `w`. Pop bhi niyam ko banaye rakhta hai, kyunki wo upar wali entry hataata hai aur baakiyon ko nahi chhoota, aur unme se har ek ka niyam sirf uske neeche ki plates ki baat karta hai. Niyam sach ho to poori pile ki sabse bhaari plate top entry ka `best` hai.

Har command O(1) hai: 1 comparison, 1 push ya 1 pop, aur top ka 1 read.

Chalo plan ko Example 1 par check karte hain. 4 pushes neeche se upar pairs (120, 120), (300, 300), (250, 300) aur (450, 450) store karte hain. 3rd pair dekho: plate 250 ki hai, par us tak sabse bhaari abhi bhi 300 hai, aur pair yahi kehta hai. 1st `-` (450, 450) hataata hai, aur naya top (250, 300) hai, to line turant 300 hai, bina kisi search ke. 2nd `-` (250, 300) hataata hai, aur top (300, 300) bhi 300 kehta hai. 3rd `-` (120, 120) chhodta hai, aur line 120 hai. Har line seedha top pair se padhi jaati hai.

Jawab ke liye weights khud zaroori bhi nahi; sirf `best` values chahiye. Hum dono rakhte hain taaki story ke kareeb rahein, aur kyunki koi follow-up upar wali plate bhi pooch sakta hai.

Ab lalchaane wala galat mod. "Mujhe sirf sabse bhaari chahiye, to 1 variable `best` kaafi hai. Push par `best = max(best, w)`." Ise Example 1 par chalao. 4 pushes ke baad `best` 450 hai. Phir `-` 450 utha leta hai. Variable abhi bhi 450 kehta hai. **Lekin ye galat jawab deta hai!** Sahi line 300 hai. 1 variable wapas nahi ja sakta, kyunki wo bhool chuka hai ki 450 aane se pehle sabse bhaari kya thi. Ise sirf pile khaali hone par reset karna, jaise hamara `wrong-global-max` karta hai, beech me kuch theek nahi karta.

`multiset` wale plan ka apna jaal hai, aur wo seedha chapter ki jaal list se aata hai. Pop par natural line hai `ms.erase(top)`. `multiset` par `erase(value)` us value ki **har** copy hata deta hai. Example 2 me multiset me 500 aur 500 hain. 1st `-` `erase(500)` bulata hai, aur dono copies gayab, jabki 500 ki 1 plate abhi bhi pile par hai. Program tab sochta hai ki uske multiset me koi plate nahi. 1 copy hataane ke liye likho `ms.erase(ms.find(top))`: `find` 1 copy ka iterator deta hai, aur iterator erase karne se sirf wahi element hatta hai.

Ab har language ko dekhte hain.

**C++: `stack<pair<int, int>>`.** `push({w, best})` ek pair jodta hai, `top()` use padhta hai, `pop()` use hataata hai aur `void` lautata hai, aur `empty()` batata hai ki kuch bacha hai ya nahi. Khaali stack par `top()` aur `pop()` undefined behaviour hain, to dono `empty()` se guard kiye gaye hain. Padhna `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` ke baad `cin` se hota hai, aur saari lines 1 `string` me jaati hain. `cin >> cmd` se padha gaya `char` spaces aur newlines khud skip karta hai, to `+` aur `-` saaf padhe jaate hain.

**Java: 2 `int` arrays aur ek height.** Reference `plates[h]` aur `best[h]` 1 shared height `h` ke saath rakhta hai. Pop bas `h--` hai. Isse har weight ko `Integer` me box karna bachta hai. Doosri choices bhi chalti hain. `push`, `peek` aur `pop` ke saath `ArrayDeque<int[]>` saaf hai, par yaad rakho ki `ArrayDeque` `null` nahi leta, to usme kabhi missing value push mat karo. Purani `Stack<Integer>` class bhi chalti hai. Wo synchronized aur dheemi hai, par 10^5 commands ke saath yahan phir bhi kaafi tez hai. Input `DataInputStream` par ek chhote haath se likhe reader se padha jaata hai, aur output 1 `StringBuilder` me jaata hai.

**Python: 2 lists.** List ke end par `append` aur `pop` O(1) hain. `best[-1]` jawab hai. `pop()` se pehle hamesha `if plates:` check karo, kyunki khaali list par `pop()` `IndexError` deta hai.

**JavaScript aur C.** JavaScript arrays me end par `push` aur `pop` O(1) hain, to 2 arrays kaam kar dete hain. C me stack type nahi hai, to reference 2 arrays aur ek height use karta hai, bilkul Java version ki tarah.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya har push neeche se nayi plate tak ka sabse bhaari store karta hai, sirf naya weight nahi?
- Kya khaali pile par push naye weight ko hi sabse bhaari store karta hai?
- Kya khaali pile par `-` kuch nahi karta aur `EMPTY` print karta hai?
- Kya top sirf tab padha jaata hai jab pile khaali na ho?
- Kya barabar weights alag plates maane jaate hain?
- Kya saara output 1 buffer me jud kar ek baar print hota hai?

[[code-tabs]]

C++ aur Java code plan ko line by line follow karte hain. Push top entry se `best` nikaalta hai aur use weight ke saath store karta hai. Pop top entry hataata hai agar ho. Phir program top entry ka `best` print karta hai, ya `EMPTY`. C++ `stack<pair<int, int>>` aur 1 output `string` use karta hai. Java shared height ke saath 2 `int` arrays aur ek `StringBuilder` use karta hai. Python version same lambai ki 2 lists rakhta hai.

## Jaancho aur seekho

Chalo Python code ko ek chhote input par chalaate hain: `+ 6`, `+ 9`, `+ 9`, phir 4 baar `-`. 2 lists aur har print hui line dekho.

[[visual:plate-dry-run]]

`+ 6` ke baad lists [6] aur [6] hain, aur line 6 hai. `+ 9` ke baad wo [6, 9] aur [6, 9] hain, aur line 9 hai. 2nd `+ 9` best 9 ke saath ek aur 9 jodta hai. 1st `-` 9 ki 1 plate hataata hai, aur doosri 9 abhi bhi pile par hai, to line 9 hai. 2nd `-` use hataata hai, aur neeche ka best 6 hai. 3rd `-` pile khaali karta hai, aur aakhri `-` use khaali paata hai. Output hai 6, 9, 9, 9, 6, EMPTY, EMPTY.

**Time complexity:** O(q). Har command 1 push ya 1 pop aur top ka 1 read hai, har ek O(1). Padhna aur print karna O(q) hai.

**Space complexity:** worst case me 2 stacks ke liye O(q), jab har command push ho.

Dilchasp baatein:

- **Stack ek running summary saath le ja sakta hai.** "Yahan tak" ka maximum har entry ke saath store hota hai, aur pop bina kaam ke purana maximum wapas le aata hai.
- **"Maximum" ka jawab hamesha heap nahi hota.** Tab hota hai jab elements size ke order me nikalte hain. Yahan wo aane ke order me nikalte hain, to stack behtar fit hai.
- **`multiset::erase(value)` har copy erase karta hai.** 1 hataane ke liye `erase(find(value))` use karo.
- **1 variable sirf badhne wale maximum ka peecha kar sakta hai, ghatne wale ka nahi.** `merged-distinct-list` se compare karo, jahan kuch kabhi nahi nikalta aur 2 variables kaafi hain.

Humne kaise test kiya:

- Brute force ne, jo har command ke baad poori pile scan karta hai, har chhota test check kiya.
- Jin tests me sabse bhaari plate pop hoti hai jabki baaki plates bachi hain, wo 1-variable program pakadte hain.
- Same sabse bhaari weight ki kai plates wale tests `multiset::erase(value)` pakadte hain.
- 10^5 pushes wale tests, ya upar se badalti rehne wali oonchi pile, copy-and-scan program ko uski limit se bahut aage le jaate hain.
- `-` se shuru hone wale, ya push se zyada pop karne wale tests `EMPTY` lines check karte hain.

Aam galtiyan:

- Maximum ke liye 1 variable rakhna aur pop par use restore na karna.
- 1 copy erase karni thi par `multiset` se value erase kar dena.
- Khaali C++ stack par `top()` ya `pop()` bulana, ya khaali Python list par `pop()`.
- `std::stack` ke andar dekhne ke liye use copy karna.
- Java `ArrayDeque` me `null` push karna.
- Jab pile ka sirf top badalta hai tab heap uthaana.

Is chapter ke related problems: `merged-distinct-list` (running maximum aur minimum jab kuch kabhi nahi nikalta) aur `remove-index-or-value` (ek aur container jaal, jahan tumhari likhi call wo hata deti hai jo tumhara matlab nahi tha).

Interview follow-ups:

- **Agar sabse halki plate bhi chahiye to?** Har entry me ek 3rd number store karo: neeche se sabse halki. Ye bilkul waise hi kaam karta hai.
- **Agar plates neeche se uthaayi jaayein (ek queue)?** Queue 2 stacks se ban sakti hai, ek "in" stack aur ek "out" stack, dono apna running maximum saath rakhte hain. Queue ka maximum 2 tops me bada wala hai. Har plate "in" se "out" me zyada se zyada ek baar jaati hai, to ye har command par amortised O(1) hai.
- **Agar koi bhi plate uski position se kheenchi ja sake to?** Tab "neeche se yahan tak" wali summary toot jaati hai, aur `multiset` (`erase(find(x))` ke saath) ya segment tree sahi auzaar hai.

**Revision card:** "har push aur pop ke baad stack ka maximum" ke liye stack me pairs (value, ab tak ka maximum) rakho: C++ `stack<pair<int, int>>`, Java 2 `int` arrays ya `ArrayDeque<int[]>`. Push `max(w, top.best)` store karta hai; pop bas pop karta hai; jawab `top.best` hai, O(1) me. 1 variable pop ke baad wapas nahi ja sakta, scan O(n) hai, aur `multiset` par `erase(x)` nahi, `erase(find(x))` use karo.

**Jab container sirf top par badalta hai, to har entry ko khud tak ka jawab yaad rakhne do.**
