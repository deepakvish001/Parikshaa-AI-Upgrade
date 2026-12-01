## Samasya

**Ek machine `w`-digit number `x` ko `x · x` ke beech ke `w` digits me badalti hai (square `2w` digits me likh kar). Har start number ke liye wo pehla step `s` print karo jis par machine pehle dikhaya hua number dikhati hai, aur us loop ki lambai `L` jisme wo tab phans jaati hai.**

```
Input:
4 1
1713

Output:
6 4
```

1713 se machine steps 0 se 5 par 1713, 9343, 2916, 5030, 3009, 540 dikhati hai, aur step 6 par phir 2916. 2916 pehli baar step 2 par dikha tha, to jawab `s = 6` aur `L = 6 - 2 = 4` hai.

## Samasya samjho

Yahan 2 alag kaam hain: machine ka 1 step sahi banana, aur pehla repeat pakadna. Chalo ek ek karke lete hain.

**Machine ka 1 step.** `w = 4` ke saath `x = 3009` lo:

- square hai `3009 · 3009 = 9054081`, sirf 7 digits;
- `2w = 8` digits me likha jaaye to ye `09054081` hai;
- pehle 2 aur aakhri 2 digits hatao: `0540`, jo number 540 hai.

Yahi rule `w = 8` aur `x = 12345678` ke saath: square `152415765279684` hai, 15 digits, 16 me likha `0152415765279684`. Har sire se 4 digits hataane par `41576527` bachta hai. `w = 2` aur `x = 7` ke saath: `49` `0049` likha jaata hai, aur beech ke 2 digits `04` hain, yaani number 4.

Aage ke zeros maayne rakhte hain. Unke bina `9054081` ke "beech ke 4 digits" round karne ke tareeke ke hisaab se `0540` ya `5408` jaise kuch hote, aur machine kahin aur chali jaati.

**Machine ka raasta.** Har number agla number tay karta hai. To jis pal koi number laut-ta hai, machine pehli baar ke baad jo kuch kiya tha sab dohrayegi. Raasta letter ρ (rho) jaisa dikhta hai: ek **tail** jo ek baar chali jaati hai, phir ek **loop** jo hamesha chalta hai.

Sample 1 ek table me:

| step | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| number | 1713 | 9343 | 2916 | 5030 | 3009 | 540 | 2916 |

Tail `1713, 9343` hai (2 numbers), loop `2916, 5030, 3009, 540` hai (4 numbers). Pehla repeat step `s = 6` par hai, aur ye step `r = 2` ka number dohrata hai. To:

- `s` = pehla step jiska number pehle dikh chuka tha = tail ki lambai + loop ki lambai = `2 + 4 = 6`;
- `r` = wo step jahan loop shuru hota hai = tail ki lambai = `2`;
- `L` = `s - r` = loop ki lambai = `4`.

> **Note:** Kisi bhi process me jahan agli state sirf abhi ki state par tiki hai, "pehla repeat" aur "loop" ek hi ghatna hain jo 2 taraf se dikhti hai. Har state ko pehli baar **kab** dekha ye record karo, aur pehla repeat 1 subtraction me tail aur loop dono bata deta hai.

Hal ka dhaancha, hal jaane se pehle:

```
read w and q -> for each start: walk the machine, remembering the step of every number seen -> at the first number already remembered at step r, print "s s-r"
```

### Input ke sawaal

- `w` kya hai? **2, 4, 6 ya 8,** hamesha even, to `2w`-digit square ke "beech ke `w` digits" saaf tay hain: har sire se `w / 2` digits hatao.
- Kitne starts? **1 se 100 tak.**
- Start kitna bada? **0 se `10^w - 1` tak.** Isme `w` se kam digits ho sakte hain, jaise `w = 4` ke liye 540; ise aise maana jaata hai jaise aage zeros hon.
- Kya 2 starts same ho sakte hain? **Haan.** Har ek ka jawab alag diya jaata hai.

### Output ke sawaal

- Kitni lines? **Har start ki 1, `q` lines,** har ek me `s` aur `L`.
- Kya `s` 1 ho sakta hai? **Haan,** us number ke liye jo khud par hi jaata hai, jaise `w = 4` ke saath 0 ya 3792. Tab `L = 1` bhi.
- `s` kitna bada ho sakta hai? Zyada se zyada `10^w`, kyunki sirf `10^w` alag numbers hain. Asal me ye bahut chhota hai: `w = 8` ke saath hume mila sabse lamba raasta 16828 steps ka hai.
- Kaunsa type chahiye? Numbers khud `10^8` se neeche hain, par square `x · x` lagbhag `10^16` tak jaata hai. **Square ko 64 bits chahiye:** C++ me `long long`, Java me `long`. `int` me ye 46340 se upar ke kisi bhi `x` ke liye wrap ho jaata hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples haath se karte hain.

**Example 1:** Sample 1, `w = 4`, start 1713 → `6 4`.

**Kyun ye example?** Isme loop se pehle 2 steps ki tail hai, to `s` aur `L` alag hain. Ye 540 se bhi guzarta hai, jiske square `291600` ko aage 2 zeros chahiye, aur 3009 se, jiske square ko 1.

**Example 2:** `w = 4`, start 3792 → `1 1`.

**Kyun ye example?** `3792 · 3792 = 14379264`, aur beech ke 4 digits phir 3792 hain. Machine turant phans jaati hai: sabse chhota sambhav jawab. Ye check karta hai ki pehli chaal se pehle step 0 yaad rakha gaya.

**Example 3:** `w = 4`, start 2100 → `4 4`.

**Kyun ye example?** 2100 4100, 8100, 6100 par aur wapas 2100 par jaata hai. Start pehle se apne loop par hai, to koi tail nahi: `r = 0` aur `s = L = 4`. Jo program sirf "start ke lautne" ka intezaar karta hai wo yahan chal jaata hai, aur theek isiliye wo khatarnaak hai.

**Example 4:** `w = 2`, start 42 → `15 1`.

**Kyun ye example?** Isme lambi tail hai, 14 numbers, aur phir ye 0 me gir jaata hai, jo khud par jaata hai. Jo program 42 ke lautne ka intezaar karta hai wo hamesha chalta rehta hai, kyunki 42 kabhi nahi laut-ta.

Chalo Example 1 ko step 0 se chalaate hain, har square 8 digits me likh kar.

- Step 0: start, **1713**.
- `1713 · 1713 = 2934369` → `02934369` → beech `9343`. Step 1: **9343**.
- `9343 · 9343 = 87291649` → beech `2916`. Step 2: **2916**.
- `2916 · 2916 = 8503056` → `08503056` → beech `5030`. Step 3: **5030**.
- `5030 · 5030 = 25300900` → beech `3009`. Step 4: **3009**.
- `3009 · 3009 = 9054081` → `09054081` → beech `0540`. Step 5: **540**.
- `540 · 540 = 291600` → `00291600` → beech `2916`. Step 6: **2916**, jo humne step 2 par dekha tha.

Jawab: `s = 6`, `L = 6 - 2 = 4`.

Observations:

- **Machine ki na koi yaaddasht hai na koi randomness.** Agla number sirf abhi ke number par tika hai, to dohraya number matlab dohraya bhavishya.
- **Pehla repeat loop ka number hi hona chahiye.** Tail ke numbers kabhi do baar nahi dikhte; do baar dikhne wala pehla number wahi hai jahan tail loop se milti hai, step `r` par.
- **`L` ke liye hume `r` chahiye, sirf "pehle dekha" nahi.** Set batata hai "kya maine ise dekha?", par `L` ko chahiye "kab dekha?". To hum har number ke saath ek step rakhte hain: ek map.
- **Beech ke digits arithmetic hain, text nahi.** Aakhri `w / 2` digits hataana `10^(w / 2)` se integer division hai. Jo bacha uske aakhri `w` rakhna `% 10^w` hai. Aage ke zeros apne aap sambhal jaate hain: chhote square ka quotient bas chhota hota hai.

Formula ko `w = 4` ke saath `540` par check karo: `291600 / 100 = 2916`, aur `2916 % 10000 = 2916`. Sahi. `1713` par: `2934369 / 100 = 29343`, aur `29343 % 10000 = 9343`. Sahi.

**Pehle ek galat raasta.** Machine loop karti hai, to pehla seedha idea hai "ise tab tak chalao jab tak start number laut na aaye, aur steps gino". Example 3 par ye chalta hai: 2100 4 steps baad laut-ta hai. Example 1 par ye kabhi nahi rukta: 1713 tail par hai, aur machine use kabhi dobara nahi dikhati. **Lekin ye kabhi khatam nahi hota!** Program time limit tak chalta rehta hai. **Seekh: loop ka start se guzarna zaroori nahi. *Kisi bhi* number ke lautne ka intezaar karo, sirf start ka nahi.**

**Ek doosra galat raasta.** Koi ise set se theek karta hai: set me pehle se maujood pehle number par ruko, steps ki ginti `s` print karo, aur loop ki lambai ki tarah phir se `s` print karo. Example 1 par ye `6 6` print karta hai. **Lekin ye galat jawab hai!** Loop 2916, 5030, 3009, 540 hai, sirf 4 numbers; baaki 2 steps tail the. **Seekh: repeat tak ke steps = tail + loop. Inhe alag karne ke liye jaanna hoga ki dohraya number pehli baar kab dikha.**

**Ek teesra galat raasta.** Square ko text maano: `str(x * x)`, phir beech ke `w` characters kaato. `x = 540` par string `"291600"` hai, 6 characters, aur uske "beech ke 4" `"9160"` hain. **Lekin ye galat jawab hai!** Rule square ko `2w = 8` digits me likhta hai, `"00291600"`, jiska beech `"2916"` hai. **Seekh: jab rule digit positions ki baat kare, to ya pehle poori chaudai tak pad karo, ya division aur remainder use karo, jo zeros kabhi nahi khote.**

### Brute force

Ab tak dikhaye numbers ek list me order se rakho. Har step ke baad list search karo.

```
for each start x:
    shown = empty list
    while x is not in shown:
        append x to shown
        x = x * x / 10^(w/2) % 10^w
    r = position of x in shown
    print len(shown), len(shown) - r
```

Ye saaf sahi hai: list me theek steps `0..s-1` ke numbers hain, loop unme pehle se maujood pehle number par rukta hai, aur uski position `r` hai.

Ye kitna dheema hai? Lambai `i` ki list search karna `i` comparisons tak leta hai, to `s` steps wala start lagbhag `s^2 / 2` leta hai. `w = 8` ke saath raasta lagbhag 16000 steps lamba ho sakta hai: 1 start ke liye lagbhag `1.3 · 10^8` comparisons. Hamare sabse bade tests me aise 100 starts hain, lagbhag `10^10` comparisons, aur C++ version 1 second ki limit ke saamne 5 second se zyada chalta hai. `w = 2` ya `w = 4` par raaste chhote hain (`w = 4` ke liye zyada se zyada lagbhag 111 steps), aur brute force theek hai.

Barbaadi kahan hai? Har search un numbers par chalti hai jinke baare me hum pehle se jaante hain ki wo ek doosre se alag hain. Hume bas chahiye "kya ye number collection me hai, aur kis step par?", jiska jawab hash map O(1) me deta hai.

### Optimal

**Har number ka pehla step ek hash map me yaad rakho.**

```
for each start x:
    first = empty map          # number -> step at which it was first shown
    step = 0
    while x is not a key of first:
        first[x] = step
        x = x * x / 10^(w/2) % 10^w
        step += 1
    print step, step - first[x]
```

Jab loop khatam hota hai, `x` step `step` par dikhaya gaya number hai, aur `first[x]` wo pehle ka step `r` hai jisne use dikhaya. To `s = step` aur `L = step - first[x]`.

Chalo Example 1 ko map ke saath chalaate hain:

| step | dikhaya number | `first` me pehle se? | step ke baad `first` |
|---|---|---|---|
| 0 | 1713 | nahi | {1713: 0} |
| 1 | 9343 | nahi | + {9343: 1} |
| 2 | 2916 | nahi | + {2916: 2} |
| 3 | 5030 | nahi | + {5030: 3} |
| 4 | 3009 | nahi | + {3009: 4} |
| 5 | 540 | nahi | + {540: 5} |
| 6 | 2916 | **haan, step 2 par** | ruko: `6 4` print karo |

Aur Example 3, start 2100: `first` ko step 0 par 2100, 1 par 4100, 2 par 8100, 3 par 6100 milta hai, aur step 4 par machine 2100 dikhati hai, jo step 0 par pehle se hai. `4 4` print karo: `r = 0`, koi tail nahi.

Example 2, start 3792: `first` ko step 0 par 3792 milta hai; agla number 3792 hai, jo map me step 0 par pehle se hai. `1 1` print karo.

Example 4, `w = 2` ke saath start 42, jahan step `x * x / 10 % 100` hai: raasta 42, 76, 77, 92, 46, 11, 12, 14, 19, 36, 29, 84, 5, 2, 0 hai, aur phir se 0. 0 pehli baar step 14 par dikha aur step 15 par laut-ta hai. `15 1` print karo. Dekho kaise `5 · 5 = 25` `25 / 10 % 100 = 2` banta hai: square `0025` ka beech `02` hai.

**2 starts, 1 loop.** `w = 4` ke saath start 1226: machine 1226, 5030, 3009, 540, 2916 dikhati hai, aur phir se 5030. To `s = 5`, `r = 1` aur `L = 4`. Ye Example 1 wala hi loop hai, ek alag number par ghusa hua: 1713 se machine 2916 par loop se judti hai, 1226 se 5030 par. Loop ki lambai wahi hai, par `s` aur `r` start ke hain. Isiliye har start ke liye map khaali shuru hona chahiye: 1713 ke liye rakhe step numbers ka 1226 ke liye koi matlab nahi.

**Loops kitne chhote ho sakte hain?** `w = 2` ke liye har loop ki lambai 1 ya 2 hai: fixed points jaise 0, 10, 50 aur 60, aur jodi 24, 57 (`24 · 24 = 576`, likha `0576`, beech `57`; `57 · 57 = 3249`, beech `24`). `w = 4` ke liye 3792 jaise fixed points aur 2100, 4100, 8100, 6100 jaise 4 ke loops hain. `w = 6` aur `w = 8` ke liye 20, 100 aur usse bade loops aate hain, aur tails lambi ho jaati hain. Hamare tests har tarah ko cover karte hain.

**C++.**

```cpp
long long half = 1;
for (int d = 0; d < w / 2; d++) half *= 10;
long long size = half * half;               // 10^w
// for each start x:
unordered_map<long long, int> first;        // number -> step at which it was first shown
int step = 0;
while (!first.count(x)) {
    first[x] = step;
    x = x * x / half % size;                // x * x < 10^16 fits in long long
    step++;
}
int loop = step - first[x];                 // print step and loop
```

Hum `10^(w/2)` ko `pow` ki jagah multiplications ke chhote loop se nikaalte hain, kyunki `pow` floating point numbers ke saath kaam karta hai, aur uska nateeja asli power se baal barabar neeche ho kar galat integer ban sakta hai.

**Java.**

```java
long half = 1;
for (int d = 0; d < w / 2; d++) half *= 10;
long size = half * half;                    // 10^w
// for each start x:
HashMap<Long, Integer> first = new HashMap<>();   // number -> step at which it was first shown
int step = 0;
while (!first.containsKey(x)) {
    first.put(x, step);
    x = x * x / half % size;                // x * x < 10^16 fits in long
    step++;
}
int loop = step - first.get(x);             // print step and loop
```

Yahan `x` ek `long` hai, `nextLong()` se padha hua. Agar ye `int` hota, to `x * x` 32 bits me nikalta aur `w = 6` aur `w = 8` ke liye wrap ho jaata, aur koi chetaavni nahi milti.

**Ye sahi kyun hai?** `while` loop ke upar map me theek steps `0` se `step - 1` ke numbers hain, har ek apne pehle step ke saath, aur koi do baar nahi (hum pehle repeat par rukte hain). Loop pehle us `step` par rukta hai jiska number map me pehle se hai, jo `s` ki definition hai. Map pehle ka step `r` deta hai, aur wo sirf 1 hai kyunki koi number do baar store nahi hua. Step `r` se machine steps `r..s-1` hamesha dohrati hai, to loop ki lambai `s - r` hai.

**Kya set kaafi hoga?** Set `s` dhoondhta hai, par `r` nahi. Aap phir machine ko start se dobara chala sakte ho jab tak dohraya number na mile, steps ginte hue: isse ek aur O(s) me `r` milta hai. Ye chalta hai, par map ise 1 pass me karta hai. Ye lesson ka "first-seen map" pattern hai: set batata hai *kya*, map batata hai *kab*.

**Floyd ke tortoise aur hare ka kya?** Machine ki 2 copies chalao, ek baar me 1 step aur 2 steps, jab tak wo mil na jaayein; phir 2 aur walks `r` aur `L` dhoondhte hain. Ye O(s) ki jagah O(1) memory use karta hai. Ye achha follow-up hai, par sahi karna mushkil hai, aur jab `s` zyada se zyada kuch das hazaar ho, to map ki memory koi dikkat nahi.

**Complexity boxes.** List search har start par O(s^2) hai. Sorting madad nahi kar sakti, kyunki hume time ke order me pehle repeat par rukna hai. Map har step ko O(1) banata hai, to ek start O(s) leta hai, aur poora input O(q · s), zyada se zyada lagbhag `1.7 · 10^6` map operations. Simulate karte hue hum har start par O(s) se behtar nahi kar sakte, kyunki kam se kam `s` steps chalne hi hain.

## Code likho

Code par bharosa karne se pehle checks:

- Kya step 0, yaani start khud, pehli chaal se pehle store hua?
- Kya agla number `x * x / 10^(w/2) % 10^w` hai, aur kya `x * x` 64 bits me nikla?
- Kya `10^(w/2)` integers se nikla, `pow` se nahi?
- Kya aap map me pehle se maujood pehle number par rukte ho, koi bhi number, sirf start nahi?
- Kya `L = s - first[x]` hai, `s` nahi?
- Kya har start ke liye map khaali (ya naya) hota hai?

**Input size ke baare me.** Zyada se zyada 8 digits tak ke 100 starts: 1 KB se kam. Yahan input ki speed maayne nahi rakhti; kaam `1.7 · 10^6` tak steps me hai. Output 1 string me banakar ek baar print karna phir bhi achhi aadat hai.

**Time limit ke baare me.** Sabse bura input 100 starts hain jinke saare raaste bahut lambe hain. Har step 1 multiplication, 1 division, 1 remainder, 1 lookup aur 1 insert karta hai, to lagbhag 16800 steps ke 100 starts `2 · 10^6` se kam aise steps lete hain. Ye C++ me kuch milliseconds hai aur Python me bhi second se kaafi kam.

**Map ke size ke baare me.** `w = 8` ke saath ek akela start lagbhag 16800 numbers store kar sakta hai. Har start ke liye naya `unordered_map` ya `HashMap` theek hai. C++ me `first.reserve(1 << 15)` kuch rehashing bacha deta, par time limit ke liye zaroori nahi.

**Pehle step function ko akele check karo.** Is problem ke zyaadatar bugs 1 line me hain, step me. Loop likhne se pehle kuch starts ka agla number print karo aur haath ke hisaab se milaao: `w = 4` ke liye `1713 → 9343`, `540 → 2916` aur `3009 → 540`, `w = 2` ke liye `7 → 4`, aur `w = 8` ke liye `12345678 → 41576527`. Ye 5 checks lamba square, 2 aage ke zeros wala square, aisa nateeja jiske khud aage zero hai, sabse chhoti chaudai aur sabse badi chaudai cover karte hain. Agar saare 5 milte hain, to baaki program ek seedha map loop hai.

**Stress test karo.** `w = 2`, `4` aur `6` ke random starts par list brute force se milaao, jahan raaste chhote hain. Aise starts shaamil karo jo pehle se apne loop par hain (koi tail nahi) aur jo loop se 1 step pehle hain, kyunki wahin `s` aur `L` sabse kam alag hote hain. Phir `w = 8` aur bade starts ke saath 1 test chalao taaki pakka ho ki square overflow nahi hota.

[[code-tabs]]

C++ aur Java programs ek hi steps follow karte hain. C version me built-in map nahi hai, to wo `2^17` slots ki ek fixed open-addressing table rakhta hai. Har start ke liye use saaf karne ki jagah, har slot us start ka number bhi rakhta hai jisne use likha; kisi purane start ka likha slot khaali gina jaata hai. JavaScript version numbers ko seedhe `Number` me rakhta hai, jo `10^8` se neeche ki har value exact rakhte hain, par `x * x` `2^53` paar kar sakta hai, to wo `BigInt` se square karta hai aur wapas badalta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain aur map ko bharte dekhte hain jab tak koi number laut na aaye.

[[visual:middle-square-dry-run]]

Map ko steps 0 se 5 par 1713, 9343, 2916, 5030, 3009 aur 540 milte hain. Step 6 par machine 2916 dikhati hai, jo step 2 par store hua tha, to jawab `6 4` hai.

**Time complexity:** hash map ke saath har start O(s), to kul O(q · s): sabse lambe tarah ke 100 starts ke liye zyada se zyada lagbhag `1.7 · 10^6` map operations, list search ke lagbhag `10^10` comparisons ke saamne.

**Space complexity:** 1 start ke map ke liye O(s); agle start se pehle use phenk diya jaata hai.

Dilchasp observations:

- **Seemit states aur fixed rule wala har process ek loop me khatam hota hai.** Pigeonhole principle (states ki ginti + 1) steps ke andar repeat ka vaada karta hai.
- **Raasta ek ρ hai: tail, phir loop.** Pehli dohrayi state wahi hai jahan dono milte hain.
- **Set batata hai "dekha?", map batata hai "kab dekha?".** Doosra sawaal hi "loop hai" ko "loop ki lambai `L` hai" me badalta hai.
- **Digits ki kaat-chhaant arithmetic se sasti hai.** `/ 10^k` aakhri `k` digits hata deta hai aur `% 10^k` unhe rakhta hai; aage ke zeros apne aap aa jaate hain.
- **Start ka jawab start par tika hai, loop nahi.** Alag starts loops share karte hain par unki apni tails hoti hain, to `s` aur `r` har start ke hain jabki `L` loop ki khaasiyat hai.
- **Middle-square idea ek mashhoor shuruaati random number generator hai.** Hamare tests dikhate hain ki use kyun chhoda gaya: bahut se starts jaldi 0 me ya chhote loops me gir jaate hain.

Humne kaise test kiya:

- List brute force ne har chhota test check kiya.
- 1 se 3 steps ki tail wale starts, aur Sample 1, `s` ko loop ki lambai print karna pakadte hain.
- Sample 1 (540 aur 3009 se guzarta hua) aur bahut se random starts aage zeros ke bina text ki tarah kaate gaye square ko pakadte hain.
- `w = 6` aur `w = 8` aur bade starts wale tests 32 bits me `x * x` pakadte hain.
- Fixed points (0, 3792), 2 ka loop (`w = 2` ke liye 24 aur 57) aur `w = 8` ke liye 100 ke loop par starts bina tail wala case check karte hain.
- Ek hi start 3 baar check karta hai ki har start ke liye map naya hai.
- Lagbhag 14000 se 16800 steps ke raaston wale 100 starts O(s^2) list search ko seconds tak chalaate hain.

Aam galtiyan:

- Start ke lautne ka intezaar karna.
- `s` ko loop ki lambai print karna.
- Square ko `2w` digits tak pad kiye bina string ki tarah kaatna.
- `int` me square karna, ya `10^(w/2)` ko `pow` se nikaalna.
- Pichhle start ka map dobara use karna.
- Hash map ki jagah list search karna.

Is chapter ke related problems: `first-revisit-on-walk` (pehli baar jab walker kisi pehle visit kiye cell par khada ho, wahi "pehla repeat" idea 2D state ke saath), `distinct-cells-on-walk` (alag states gino) aur `longest-consecutive-roll-numbers` (numbers ka set jo batata hai "kya ye wahan hai?").

Interview follow-ups:

- **Agar memory bahut tang ho?** Floyd ka tortoise aur hare use karo: O(1) memory, time phir bhi O(s).
- **Agar same `w` ke saath `10^5` starts hon?** Raaste mil jaate hain: jab ek start aise number par pahunche jiska jawab pata hai, to ruk sakte ho. Har number ke liye uski tail ki lambai aur loop ki lambai rakho, aur har naye raaste par unhe bharo, jisse kul kaam lagbhag kabhi bhi visit hue alag numbers ki ginti ban jaata hai.
- **Agar sirf lambai nahi, loop khud print karna ho?** Dohraye number se machine ko tab tak chalao jab tak wo laut na aaye, chalte chalte print karo: `L` aur steps.
- **Agar rule "digits ke squares ka jod" ho?** Wahi map kisi bhi rule ke liye chalta hai. Wo rule chhote raaste banata hai, kyunki value jaldi kuch sau se neeche gir jaati hai.
- **Agar `w` odd ho sakta?** Tab `2w`-digit square ke "beech ke `w` digits" phir bhi tay hain (1 sire se `w / 2` neeche round karke aur doosre se upar round karke hatao), par tay karna hoga ki kaunsa sira extra digit khota hai. Formula `x * x / 10^(drop at the end) % 10^w` ban jaata hai, aur baaki wahi.
- **Kitne starts 0 me girte hain?** Har number ke liye uska raasta kahan khatam hota hai ye mark karke gino, aur un marks ko starts ke beech dobara use karo.

**Revision card:** agla = `x * x / 10^(w/2) % 10^w` 64 bits me; `first[number] = step`; map me pehle se maujood pehle number par ruko; `s = step`, `L = step - first[x]`; har start O(s); kabhi start ka intezaar nahi, kabhi `s` ko `L` print nahi.

**Jab koi process dohrata hai, to state se us step tak ka map jab use pehli baar dekha, pehle repeat ko ek saath dono jawab bana deta hai: repeat tak kitna samay, aur loop kitna lamba.**
