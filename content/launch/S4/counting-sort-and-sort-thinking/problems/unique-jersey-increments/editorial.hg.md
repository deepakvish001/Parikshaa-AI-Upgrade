## Samasya

**`n` students ne jo kamre maange unke numbers `a[1..n]` diye hain, ek move 1 student ko 1 kamra aage push karta hai. Kam se kam kitne moves chahiye taaki saare students alag kamron me pahunchein, wo print karo.**

```
Input:
6
3 1 3 2 5 1

Output:
6
```

Sort karne par maangein `1 1 2 3 3 5` hain. Students kamron `1 2 3 4 5 6` me pahunchte hain. Push hain `0 + 1 + 1 + 1 + 2 + 1 = 6`: doosra 1 kamre 2 me jaata hai, jo 2 ko 3 me dhakelta hai, jo pehle 3 ko 4 me dhakelta hai, aur aise hi corridor me aage.

## Samasya samjho

Turant code par mat koodo. Statement chhota hai, par moves ek doosre par asar daalte hain: 1 push aur pushes ki chain shuru kar sakta hai. To chalo ise dheere dheere kholte hain.

- **Ek move hai "1 student ko +1".** Kabhi "-1" nahi, kabhi chhalaang nahi. Jis student ne kamra `r` maanga wo kisi kamre `b ≥ r` me pahunchta hai, aur iski keemat theek `b - r` push hai. Pushes ka order maayne nahi rakhta, sirf ye ki har student kahan pahunchta hai.
- **Lakshya hai "sab alag".** Ant me koi 2 students ek kamra share nahi karte. Jin kamron ko koi use nahi karta wo theek hain.
- **Hume kam se kam kul push chahiye.** Kam se kam hilaaye gaye students nahi: +1 steps ki kul ginti.

Pehla point jawab ko dekhne ka ek kaam ka tareeka deta hai:

```
pushes = (sum of the final rooms) - (sum of the requested rooms)
```

Doosra jod input se tay hai. **To asli kaam ye hai: alag final kamre chuno, har ek apne student ki maang jitna ya usse bada, aur unka jod jitna ho sake utna chhota.**

**Ek tasveer jo madad karti hai.** Corridor ko darwazon ki ek line ki tarah banao aur har maange gaye darwaze par ek nishaan lagao, har student ka 1 nishaan. 2 nishaan wale darwaze par 1 student zyada hai. Us zyada student ko daayein chalna hoga jab tak khaali darwaza na mile. Agar agle darwaze par pehle se uska apna nishaan hai, to chalne wala use le leta hai aur us nishaan ka maalik zyada wala ban jaata hai, ya, wahi baat, chalne wala aage badhta rehta hai. Dono tarah, nishaanon ka dher daayein taraf aise failta hai jaise ek naali me daala paani jo sirf 1 taraf behta hai: wo jo bhi khaali darwaza milta hai use bharta hai, har darwaze par 1 student, aur jab koi bacha na ho to ruk jaata hai. Push wo kul doori hai jo paani behta hai.

> **Note:** Interview me pehle poochho "kya number sirf upar ja sakta hai, ya neeche bhi?". Dono dishaon ke moves ke saath best jawab poori tarah badal jaata hai (ye median jaisa problem ban jaata hai). Yahan sirf upar hai, aur wo ek shabd tareeka tay karta hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and a[1..n] -> sort? -> walk once with 1 running number -> print 1 number
```

### Input ke sawaal

- Kitne students? **1 se 2 · 10^5 tak.**
- Maang kitni badi? **1 se 10^9 tak.**
- Kya maangein repeat ho sakti hain? **Haan,** poora problem yahi hai. Saare `n` same ho sakte hain.
- Kya maangein sorted hain? **Nahi.** Koi bhi order.
- Kya student kamra 10^9 ke aage ja sakta hai? **Haan.** Corridor kaafi lamba hai, to final kamra lagbhag `10^9 + 2 · 10^5` tak ho sakta hai.

### Output ke sawaal

- Kya print karna hai? **1 number, kam se kam push.**
- Agar saari maangein pehle se alag hon? **0 print karo.**
- Ye kitna bada ho sakta hai? Sabse bura case hai saare `n` students ka same kamra maangna. Wo `r, r + 1, ..., r + n - 1` me pahunchte hain, keemat `0 + 1 + ... + (n - 1) = n(n - 1) / 2`. `n = 2 · 10^5` ke liye ye `19999900000` hai, lagbhag `2 · 10^10`. **Iske liye 64 bits chahiye:** C++ me `long long`, Java me `long`. Final kamra abhi bhi `int` me aata hai, par total nahi.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch haath se hal karte hain.

**Example 1:** Sample 1, `3 1 3 2 5 1` → `6`.

**Kyun ye example?** Isme barabar maangon ke 2 jode hain, aur ek push jo kisi aur ke maange kamre par girta hai (doosra 1 kamre 2 par girta hai). Ye chain dikhata hai: 1 takraav kai students ko dhakelta hai.

**Example 2:** `10 4 7 1` → `0`.

**Kyun ye example?** Kuch nahi takraata. Hal ko kisi ko sirf isliye push nahi karna chahiye ki input sorted nahi hai.

**Example 3:** `1 1 10 10 10` → `4`.

**Kyun ye example?** Isme 2 alag clusters hain jinke beech khaali kamre hain. 1s ki chain kamre 2 par ruk jaati hai aur 10s tak nahi pahunchti. Jo hal push ko zyada door le jaata hai wo zyada print karega.

**Example 4:** `1000000000` ki 5 maangein → `10`.

**Kyun ye example?** Saari maangein barabar, chhote roop me sabse bura case: `0 + 1 + 2 + 3 + 4`. Ye students ko kamra `10^9` ke aage bhi bhejta hai, jo allowed hai.

Chalo index 0 se shuru karte hain aur Example 1 haath se karte hain. Kis student ko kaunsa kamra milna chahiye? Koi neeche nahi ja sakta, to sabse chhoti maang wale student ke paas ek tarah se sabse kam vikalp hain: uski maang se neeche ka har kamra uske kisi kaam ka nahi. Chalo maangein sort karte hain aur sabse chhoti maang se upar ki taraf kamre dete hain.

Sorted: `1 1 2 3 3 5`. Hum 1 number rakhte hain, `need`, sabse chhota kamra jo agla student le sakta hai. Shuru me har kamra khaali hai, to `need = 0` (koi bhi kamra theek hai).

- `a[0] = 1`: kamra 1 allowed hai (`1 ≥ 0`). Kamra 1, 0 push. Ab `need = 2`.
- `a[1] = 1`: kamra 1 le liya gaya hai; pehla allowed kamra 2 hai. Kamra 2, `2 - 1 = 1` push. `need = 3`.
- `a[2] = 2`: kamra 2 le liya gaya hai; kamra 3. `3 - 2 = 1` push. `need = 4`.
- `a[3] = 3`: kamra 4. `1` push. `need = 5`.
- `a[4] = 3`: kamra 5. `2` push. `need = 6`.
- `a[5] = 5`: kamra 6. `1` push. `need = 7`.

Total: `0 + 1 + 1 + 1 + 2 + 1 = 6`. Aur Example 3, sorted `1 1 10 10 10`:

- `1` → kamra 1, 0. `need = 2`.
- `1` → kamra 2, 1. `need = 3`.
- `10` → `10 ≥ 3`, to kamra 10, 0. `need = 11`.
- `10` → kamra 11, 1. `need = 12`.
- `10` → kamra 12, 2. `need = 13`.

Total 4. 3 se 9 tak ke gap ne pehli chain ko sokh liya: teesre student ko farak nahi pada ki `need` 3 tha, kyunki uski apni maang upar thi.

Observations:

- **Har student ko `max(a[i], need)` milta hai: apni maang aur `need` me se bada.** Ya to uska apna kamra abhi khaali hai, ya wo upar ke pehle allowed kamre me jaata hai.
- **`need` abhi diye gaye kamre se 1 zyada hai, maang se 1 zyada nahi.** Example 1 me jis student ne 2 maanga use kamra 3 mila, to agle student ki tulna 4 se hoti hai, 3 se nahi.
- **Sort ke baad kisi student ko kabhi doosre ke upar se koodna nahi padta.** Final kamre maangon ke hi order me nikalte hain.
- **Push `sum(final) - sum(requests)` ki tarah judte hain.** To push kam karna wahi hai jo final kamron ka jod kam karna.

**Pehle ek galat raasta.** "Takraav sirf barabar maangon me hota hai, to har group ko akele theek karo." Kamra `v` maangne wale `c` students `v, v + 1, ..., v + c - 1` me jaate hain, keemat `0 + 1 + ... + (c - 1)`. Example 1 par groups `1 1` (1 push) aur `3 3` (1 push) hain, total 2. **Lekin ye galat jawab hai!** Jawab 6 hai. 1 se 2 par push hua student ab us student se takraata hai jisne 2 maanga tha, jo pehle kisi se nahi takraata tha. **Seekh: ek push naya takraav bana sakta hai. Har student ka asar agle tak le jaana hoga, matlab sorted order me ek running value ke saath chalna.**

**Doosra galat raasta.** Koi sort karta hai, list par chalta hai, par har student ke baad `need = a[i] + 1` set karta hai, "is maang se 1 zyada". `1 1 1` par pehle student ko 1 milta hai aur `need = 2`, doosre ko 2 milta hai aur `need = 1 + 1 = 2` phir se, to teesre ko bhi 2 milta hai. Program 2 print karta hai, aur 2 students kamra 2 share karte hain. **Lekin ye galat jawab hai!** Jawab 3 hai. **Seekh: running value ko pehle diye ja chuke kamron ko batana chahiye, isliye wo `target` se banti hai, jo kamra student ko sach me mila.**

**Teesra galat raasta.** Sab sahi hai, par `moves` ek `int` hai. `2 · 10^5` barabar maangon par asli total `19999900000` hai, aur `int` ghoom kar galat, kabhi kabhi negative, number ban jaata hai. **Seekh: jab total `n^2` ki tarah badh sakta ho, type chunne se pehle `n^2 / 2` ko `2^31 − 1` se milao.**

**Recap.** Ab tak hamare paas 3 tathya hain. (1) Sorting se hum kamre maangon ke hi order me de sakte hain. (2) Har student `max(a[i], need)` leta hai. (3) `need` abhi diya gaya kamra plus 1 hai. Ye milkar pehle se poora algorithm hain; baaki bas ye check karna hai ki ye best hai, aur tez hai.

### Brute force

Seedha tareeka warden ke peeche chalta hai: students ko kisi bhi order me lo, aur har ek ko 1 kamra ek baar aage chalao jab tak kamra khaali na ho.

```
taken = empty set
moves = 0
for each request r (in input order):
    while r is in taken:
        r = r + 1
        moves = moves + 1
    add r to taken
print moves
```

Kya ye sahi bhi hai? Ye sort nahi karta, aur lag sakta hai ki students ka order maayne rakhta hai. Nahi rakhta, aur ye ek achha tathya hai. Order chahe jo ho, har student us pal apni maang ya usse upar ke sabse neeche khaali kamre me pahunchta hai. Dikhaya ja sakta hai ki **ant me liye gaye kamron ka set har order ke liye same hai**. Ek chhota kaaran: kamra `t` theek tab liya jaata hai jab `t` par khatam hone wali kamron ki kisi window me utni ya usse zyada maangein hon jitne usme kamre hain, aur us test me kisi order ka zikr nahi. Kyunki final set same hai, `sum(final) - sum(requests)` same hai, to har order same total deta hai, aur wo sorted greedy ke total ke barabar hai.

Ye kitna dheema hai? Har push inner loop ka 1 step hai. Saari `2 · 10^5` maangein barabar hon to push `0 + 1 + ... + (n - 1) ≈ 2 · 10^10` set lookups hain. `unordered_set` wala C++ version hamare sabse bade tests par 1 second ki limit ke saamne 10 seconds se zyada chalta hai. Chhoti range ki random maangein bhi utni hi buri hain, kyunki lagbhag har kamra takraata hai.

Barbaadi kahan hai? Walk har step me 1 kamra chalta hai, liye gaye kamron ki lambi run ke beech se bhi. Par sort ke baad hum theek jaante hain ki liye gaye kamron ki run kahan khatam hoti hai: `need - 1` par. To hum wahan 1 step me koodh sakte hain.

### Optimal

**Step 1: maangein sort karo.**

**Step 2: `need` rakhte hue ek baar chalo.**

```
sort a
need = 0, moves = 0
for i = 0 .. n - 1:
    target = max(a[i], need)
    moves = moves + (target - a[i])
    need = target + 1
print moves
```

Chalo Example 1 ko table me rakhte hain:

| i | a[i] | pehle need | target | push | moves | baad me need |
|---|---|---|---|---|---|---|
| 0 | 1 | 0 | 1 | 0 | 0 | 2 |
| 1 | 1 | 2 | 2 | 1 | 1 | 3 |
| 2 | 2 | 3 | 3 | 1 | 2 | 4 |
| 3 | 3 | 4 | 4 | 1 | 3 | 5 |
| 4 | 3 | 5 | 5 | 2 | 5 | 6 |
| 5 | 5 | 6 | 6 | 1 | 6 | 7 |

Jawab 6 hai, jaisa haath se aaya.

**C++.**

```cpp
sort(a.begin(), a.end());
long long need = 0, moves = 0;
for (int i = 0; i < n; i++) {
    long long target = max(a[i], need);
    moves += target - a[i];
    need = target + 1;
}
cout << moves << '\n';
```

`a` ek `vector<long long>` hai, to `max(a[i], need)` same type ki 2 values ki tulna karta hai. `vector<int>` aur `long long need` ke saath `max` compile nahi hota, aur galat jagah ka cast overflow ko wapas le aata.

**Java.**

```java
Arrays.sort(a);
long need = 0, moves = 0;
for (int i = 0; i < n; i++) {
    long target = Math.max(a[i], need);
    moves += target - a[i];
    need = target + 1;
}
System.out.println(moves);
```

`a` ek `long[]` hai, `Arrays.sort` se sort hota hai, jo primitives par tez hai. `Integer[]` ko comparator se sort karna bhi chalta par dheema hai kyunki har value box hoti hai.

**Ye sahi kyun hai?** Sorted maangein `a[0] ≤ a[1] ≤ ... ≤ a[n-1]` maano, aur koi bhi valid final allotment dekho. Pehle, hum maan sakte hain ki `i`-vi sabse chhoti maang wale student ko `i`-va sabse chhota final kamra milta hai. Agar 2 students cross karein, chhoti maang wala upar ke kamre me, to unke kamre badal do: dono abhi bhi apni maang ya usse upar hain, kamron ka set nahi badla, aur jod bhi nahi. Udaharan ke liye, maangon 2 aur 5 ke saath, allotment "2 kamre 7 me jaata hai, 5 kamre 5 me rehta hai" ki keemat `5 + 0 = 5` hai. Badalne par, "2 kamre 5 me jaata hai, 5 kamre 7 me jaata hai" ki keemat bhi `3 + 2 = 5` hai, aur dono students abhi bhi apni maang ya usse upar hain. Cross karna kabhi madad nahi karta, aur cross hataana kabhi nuksaan nahi karta. To har valid allotment ko kamron `b[0] < b[1] < ... < b[n-1]` ki tarah likha ja sakta hai jahan `b[i] ≥ a[i]`. Alag aur sorted hone ka matlab hai `b[i] ≥ b[i - 1] + 1`. To har valid allotment me

```
b[0] >= a[0],   b[i] >= max(a[i], b[i - 1] + 1)
```

Greedy har step par theek `target[i] = max(a[i], target[i - 1] + 1)` chunta hai, sabse chhoti value jo ye rules allow karte hain. Induction se, har valid allotment aur har `i` ke liye `target[i] ≤ b[i]`. To greedy ke final kamron ka jod sabse chhota mumkin hai, aur uske push bhi.

**Counting ke saath wahi idea, chhoti values ke liye.** Lesson ka counting sort yahan bhi baithta hai. Agar maangein zyada se zyada, maano, `10^6` hoti, to hum gin sakte the ki har kamre ko kitne students ne maanga, phir kamron par 1 se upar ki taraf ek "carry" ke saath chal sakte the: wo students jo abhi kamre ka intezaar kar rahe hain. Kamre `v` par intezaar karne wale `carry + count[v]` hain; unme se 1 kamra `v` leta hai, aur baaki `v + 1` ki taraf badhte hain, `carry + count[v] - 1` push jodte hue. Ye O(n + range) hai, koi comparison sort nahi.

Chalo ise Example 1 par chalaate hain. Counts hain `count[1] = 2`, `count[2] = 1`, `count[3] = 2`, `count[5] = 1`, aur baaki jagah 0.

- Kamra 1: intezaar `0 + 2 = 2`. 1 kamra 1 leta hai, carry 1, push `+1`.
- Kamra 2: intezaar `1 + 1 = 2`. 1 kamra 2 leta hai, carry 1, push `+1`.
- Kamra 3: intezaar `1 + 2 = 3`. 1 kamra 3 leta hai, carry 2, push `+2`.
- Kamra 4: intezaar `2 + 0 = 2`. 1 kamra 4 leta hai, carry 1, push `+1`.
- Kamra 5: intezaar `1 + 1 = 2`. 1 kamra 5 leta hai, carry 1, push `+1`.
- Kamra 6: intezaar `1 + 0 = 1`. 1 kamra 6 leta hai, carry 0.

Push `1 + 1 + 2 + 1 + 1 = 6` tak judte hain, wahi jawab. Yahan har push us darwaze par gina jaata hai jise wo paar karta hai, us student par nahi jo use karta hai: "kitne students darwaze `v` ke paar chalte hain" theek carry hai. Dono tareeke wahi steps ginte hain. `10^9` tak ki maangon ke saath range array ke liye bahut badi hai, isliye hum sort karte hain.

**Complexity ke dabbe.** Brute force sabse bure case me O(n^2) hai. Har student par O(1) wala ek pass O(n) hota, par pass ko maangein order me chahiye, aur sorting O(n log n) leti hai. `2 · 10^5` ke liye ye theek hai. Chhoti ranges ke liye counting version O(n + range) tak pahunchta hai.

## Code likho

Agar table saaf hai, to code 6 lines ka hai. Pehle sanity checks:

- Kya walk se pehle array sorted hai?
- Kya `need` `target` se bana hai, `a[i]` se nahi?
- Kya `target` `a[i]` aur `need` me se bada hai, taaki pehle ka khaali kamra kabhi barbaad na ho aur liya gaya kamra dobara use na ho?
- Kya `need`, `target` aur `moves` 64-bit hain, aur kya `a` same type ka hai taaki `max` chale?
- Kya saari alag maangon wala input 0 print karta hai?

**Har loop step ki shuruaat me har variable ka matlab.** `need` ab tak diye gaye sabse ooche kamre se 1 zyada hai, ya pehle student se pehle 0; `need` se neeche ka har kamra jo koi abhi bhi chah sakta hai, le liya gaya hai. `moves` students `a[0..i-1]` ke push ki ginti hai, aur kuch nahi. Agar tum apne code ke baare me ye 2 vaakya bol sako, to loop ka andar ka hissa apne aap likh jaata hai: naya student `need` se neeche nahi ja sakta, uske paas `max(a[i], need)` se upar jaane ki koi wajah nahi, aur uske baad diya gaya sabse ooncha kamra `target` hai. Is problem ke bugs lagbhag hamesha in 2 vaakyon me se 1 ko todte hain.

**Input size ke baare me.** Sabse bade tests me `2 · 10^5` numbers hain, 800 KB tak input, isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java chhoti `In` class. Output ek akela number hai.

**Brute force ke saath test karo.** 1 se 5 ki range se 10 tak maangon wala stress loop lagbhag har test me takraav banata hai. Ye "sirf barabar groups" bug aur `need = a[i] + 1` bug kuch hi koshishon me pakad leta hai, kyunki dono `1 1 2` ya `1 1 1` jitne chhote input par fail hote hain. Ye `int` overflow nahi pakad sakta, kyunki chhote tests ke total chhote hote hain; uske liye jaan boojh kar bahut si barabar maangon wala test chahiye, isliye hidden tests me `2 · 10^5` barabar maangon wale kai hain.

[[code-tabs]]

C++ aur Java code line dar line milte hain: padho, sort karo, `need` ke saath chalo, print karo. Python version sorted list par wahi walk hai; Python integers kabhi overflow nahi hote, to use koi khaas type nahi chahiye. C version `qsort` ko aise comparator ke saath use karta hai jo `(x > y) - (x < y)` lautata hai, jo `x - y` ke overflow se bachta hai. JavaScript me total zyada se zyada lagbhag `2 · 10^10` hai, `2^53` se bahut neeche, to saade numbers exact hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum dekhte hain ki har student, sorted order me, ek kamra leta hai aur `need` agle ko deta hai.

[[visual:hostel-rooms-dry-run]]

Students ko kamre 1, 2, 3, 4, 5 aur 6 milte hain, 0, 1, 1, 1, 2 aur 1 push ke saath, aur `need` 2 se 7 tak chadhta hai. Total 6 hai.

**Jodon se ek check.** Final kamre `1 + 2 + 3 + 4 + 5 + 6 = 21` hain aur maangein `3 + 1 + 3 + 2 + 5 + 1 = 15`. Antar `21 - 15 = 6` hai, push ki ginti jitna hi. Ye kisi bhi haath ke run ko check karne ka sasta tareeka hai: agar 2 numbers alag hon, to koi kamra do baar diya gaya ya koi push galat gina gaya.

**Time complexity:** sort ke liye O(n log n) aur walk ke liye O(n), to kul O(n log n). `n = 2 · 10^5` ke liye ye kuch million steps hain, 1 kamra ek baar chalne ke lagbhag `2 · 10^10` ke saamne.

**Space complexity:** array ke liye O(n). Walk khud 3 variables use karta hai.

Dilchasp observations:

- **Sorting ne hume final kamron ka order de diya.** Sort ke baad students ko kabhi cross nahi karna padta, to 1 running value pehle aaye sab kuch bata deti hai.
- **Jawab jodon ka antar hai.** `sum(final) - sum(requests)`; push kam karna matlab final kamre kam karna, aur greedy ye har ek position par karta hai.
- **Running value nateejon ke baare me hai, inputs ke baare me nahi.** `need = target + 1` chain ko aage le jaata hai; `need = a[i] + 1` use tod deta hai.
- **Aane ka order kamron ka final set nahi badalta.** Isiliye dheema brute force kisi bhi order me sahi hai.
- **Gaps chains ko sokh lete hain.** Khaali kamron ka stretch pushes ki run rok deta hai, aur `max(a[i], need)` hi ise pakadta hai.

Humne kaise test kiya:

- Brute force, jo input order me 1 kamra ek baar chalta hai, ne saare chhote tests check kiye.
- `1 1 2` aur har sample barabar groups ko akele theek karne ko pakadte hain.
- `1 1 1`, 5 barabar maangein aur lambi "har kamra do baar" runs `need = a[i] + 1` ko pakadti hain.
- `1 1 10 10 10` aur gaps wale clusters check karte hain ki chain wahin ruke jahan rukni chahiye.
- `2 · 10^5` barabar maangein (jawab `19999900000`) `int` ko pakadti hain.
- Chhoti range ki `2 · 10^5` maangein 1 kamra ek baar chalne ko pakadti hain.
- `10^9` ke paas ki maangein `10^9` ke aage ke kamre check karti hain, to jo hal kamre ko `10^9` par rok deta hai ya kamron ko fixed-size array me rakhta hai wo wahan fail hota hai.

Aam galtiyan:

- Barabar numbers ke har group ko akele theek karna.
- `target + 1` ki jagah `need = a[i] + 1` set karna.
- Sort bhool jaana, phir har number ki tulna sirf input me uske padosi se karna.
- Total ko `int` me rakhna.
- Set ke saath 1 step ek baar chalna, jo sahi hai par O(n^2).

Is chapter ke related problems: `strongest-triangle-frame` (sort, phir padosi faisla karte hain), `dense-rank-scoreboard` (indexes ke saath sort, phir ek running value har element ko uska rank deti hai) aur `laddoo-for-children` (sort, phir ek greedy jo har chhoti cheez ko sabse chhoti fit hone wali cheez deta hai).

Interview follow-ups:

- **Agar har student ka final kamra input order me print karna ho?** Saadi maangon ki jagah `(request, index)` pairs sort karo, waise hi chalo, aur `target` ko `room[index]` par store karo. Barabar maangon me koi bhi order same total deta hai.
- **Agar kamre sirf `M` tak hon?** Wahi greedy chalao aur check karo ki aakhri `target` zyada se zyada `M` hai; agar bada hai to ye namumkin hai, kyunki greedy ke kamre har position par sabse chhote mumkin hain.
- **Agar move 1 se upar ya neeche ja sake?** Tab best final kamre ab "jitna neeche allowed" nahi rehte. Alag targets ke liye classic trick hai `i`-vi sorted value se `i` ghataana aur ek "non-decreasing banao" problem hal karna, jise is greedy se zyada chahiye.
- **Agar sawaal kam se kam hilaaye gaye students ka ho, kam se kam push ka nahi?** Tab jawab hai `n` minus alag maangon ki ginti: har maange gaye kamre par 1 student rukta hai, aur baaki har student sabse badi maang ke aage aise darwaze tak chal sakta hai jo kisi ne nahi maanga. Push alag keemat hai, isiliye statement ko batana chahiye ki wo kaunsi ginta hai.
- **Agar values chhoti hon, jaise zyada se zyada `10^6`?** Carry ke saath counting version use karo: O(n + range), koi comparison sort nahi.
- **Agar har push ki keemat student par depend kare?** Tab ye maayne rakhta hai ki kise push kiya, sirf kitna door nahi, aur ek priority queue jo sabse mehenge intezaar karne wale student ko jagah par rakhe ye kaam karti hai.

**Revision card:** sort karo; `need = 0`; har `a[i]` ke liye: `target = max(a[i], need)`, `moves += target - a[i]`, `need = target + 1`; 64-bit total; O(n log n); kabhi `need = a[i] + 1` nahi.

**Jab moves sirf ek disha me jaate hon, pehle sort karo aur har element ko wo sabse chhoti value lene do jo usse pehle ke elements abhi bhi allow karte hain.**
