## Samasya

**Types ke saath `n` batches aur ek aaram ka gap `c` diya hai. Tandoor har minute 1 batch bake karta hai, aur same type ke 2 batches kam se kam `c + 1` minute door hone chahiye (khaali minute allowed). Sab kuch bake karne ke liye kam se kam minute print karo.**

```
Input:
7 2
5 5 5 9 9 3 9

Output:
8
```

Types 5 aur 9 me se har ek ke 3 batches hain, type 3 ka 1. Kram `5, 9, 3, 5, 9, idle, 5, 9` me 8 minute lagte hain: har 5 apne pichhle se 3 minute baad hai (beech me 2 doosre minute), aur har 9 bhi. 7 minute me ye nahi ho sakta.

## Samasya samjho

Ye timed checkpoint ki problem hai, aur statement shaadi ki rasoi ki kahaani hai. Kisi technique ka naam nahi. Pehle niyam ekdum pakke karte hain, kyunki niyam me off-by-one jawab me off-by-one hai.

- Tandoor **har minute 1 batch** bake karta hai. Koi minute **khaali** bhi ho sakta hai.
- Agar type `x` ka batch minute `m` me bake hua, to type `x` ka agla batch sabse jaldi minute `m + c + 1` me bake ho sakta hai. To same type ke 2 batches kam se kam `c + 1` minute door hain, beech me kam se kam `c` doosre minute.
- Alag types ek doosre ko kabhi nahi rokte.
- Kram hum khud chunte hain. Humein sabse chhota `T` chahiye jisse sab minutes `1..T` me bake ho jaaye.

Ye raha Sample 1 ek timeline ki tarah, `c = 2` ke saath:

| minute | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| batch | 5 | 9 | 3 | 5 | 9 | idle | 5 | 9 |

5 minutes 1, 4, 7 me hain: 3 ke gap = `c + 1`. 9 minutes 2, 5, 8 me hain: wo bhi 3 ke gap. Minute 6 khaali hai, kyunki bache batches sirf ek 5 (minute 7 se allowed) aur ek 9 (minute 8 se allowed) hain.

> **Note:** "Beech me kam se kam `c` minute" ka matlab hai agla batch `m + c + 1` par, `m + c` par nahi. Kisi formula par bharosa karne se pehle 1 chhota case haath se likho (`c = 1`, 1 type ke 2 batches: minutes 1 aur 3, jawab 3).

Solution ki shakal, use jaanne se pehle:

```
read n, c and the types -> count the batches of each type -> combine the counts into 1 number -> print it
```

### Questions about the input

- Kitne batches? **1 se `2 · 10^5` tak.**
- Gap kitna bada? **0 se `10^9` tak.** `c = 0` ke saath koi intezaar hi nahi.
- Type kya hai? **1 se `10^9` tak ka ek number.** Ye bas ek label hai: maayne ye rakhta hai ki kaunse batches same type ke hain. Labels `10^9` tak jaate hain, isliye hum unhe type se indexed array me nahi, ek **hash map** me ginte hain.
- Kya input me batches ka kram maayne rakhta hai? **Nahi.** Hum unhe kisi bhi kram me bake kar sakte hain.

### Questions about the output

- Kya print hota hai? **1 integer, kam se kam minute.**
- Kitna chhota? **Kam se kam `n`**, kyunki tandoor har minute 1 batch bake karta hai.
- Kitna bada? 1 type ke saare `2 · 10^5` batches aur `c = 10^9` ke saath batches minutes `1, 1 + (10^9 + 1), ...` par hain, aur aakhri `(2 · 10^5 - 1) · (10^9 + 1) + 1` par, lagbhag `2 · 10^14`. **Isko 64 bits chahiye:** C++ me `long long`, Java me `long`. Sample 3 hi `3000000004` deta hai, jo `int` me nahi aata.

## Hal tak pahuncho

Ye chapter hashing, sorting, binary search aur greedy ka revision hai. Clues padhte hain.

- **"batch `i` type `t[i]` ka hai"**, **"ek number jo dish ka naam batata hai"**, `10^9` tak → labels maayne nahi rakhte, sirf ye ki har label kitni baar aata hai. Ye **hash map me frequency ginti** hai.
- **"same type ... kam se kam `c` doosre minute"** → sabse zyada batches wala type bottleneck hai: baaki ke saath kuch bhi karo, uske batches phailaane hi padenge.
- **"kam se kam minute"**, khaali minute allowed → ek **greedy** sawaal. Greedy jawab ke liye humein 2 cheezein chahiye: ek **lower bound** jise koi schedule nahi hara sakta, aur ek **schedule** jo us tak pahunche.
- **"jawab `2 · 10^14` tak ja sakta hai"** → 64-bit, aur minute-by-minute simulation nahi.

Kuch examples haath se karte hain.

**Example 1:** Sample 1, `c = 2`, types `5 5 5 9 9 3 9` → `8`.

**Kyun ye example?** 2 types sabse zyada batches (har ek ke 3) me barabar hain. Ye barabari ant me ek extra minute leti hai: aakhri 5 aur aakhri 9 ek minute share nahi kar sakte. Isme beech me ek khaali minute bhi hai.

**Example 2:** Sample 2, `c = 1`, types `1 2 3 1 2 4` → `6`.

**Kyun ye example?** Bahut types hain, to gaps doosre batches se bhar jaate hain aur koi minute khaali nahi. Jawab seedha `n = 6` hai, jo sabse zyada aane wale type ki akeli zaroorat se bada hai.

**Example 3:** Sample 3, `c = 10^9`, types `7 7 7 7` → `3000000004`.

**Kyun ye example?** Sirf 1 type, bahut bada gap. Lagbhag har minute khaali hai, to koi bhi minute-by-minute simulation mar jaata hai, aur `int` overflow hota hai.

**Example 4:** `c = 1`, types `4 4 5` → `3`.

**Kyun ye example?** Ye sabse chhota case hai jahan doosra type gap bharta hai: `4, 5, 4`. 5 ke bina ye `4, idle, 4` hota, wo bhi 3 minute. 5 jodne ki koi keemat nahi.

Chalo Example 1 haath se hal karte hain, minute-by-minute, hamesha sabse zyada bache batches wala allowed type bake karke.

- Minute 1: 5 aur 9 dono ke 3 bache. 5 bake karo. Agla 5 minute 4 par allowed.
- Minute 2: 9 ke 3 bache, allowed. 9 bake karo. Agla 9 minute 5 par.
- Minute 3: sirf 3 allowed hai. 3 bake karo.
- Minute 4: 5 dobara allowed. 5 bake karo (agla 7 par).
- Minute 5: 9 allowed. 9 bake karo (agla 8 par).
- Minute 6: 5 7 tak ruka hai, 9 8 tak. Khaali.
- Minute 7: 5 bake karo. Minute 8: 9 bake karo.

8 minute. Haath wale run se observations:

- **Sabse zyada aane wala type ek taal banata hai.** Uske batches har `c + 1` minute par aate hain. `top` batches ke saath uska pehla aur aakhri kam se kam `(top - 1) · (c + 1)` minute door hain.
- **Uske barabar har type ant me 1 minute jodta hai.** Aakhri 5 aur aakhri 9 alag minutes me hone chahiye, `top - 1` rounds ki taal ke baad.
- **Doosre batches gaps bharte hain.** Type 3 ek gap me baitha aur uski koi keemat nahi lagi.
- **Jab gap minutes se zyada batches hon, kuch khaali nahi rehta.** Tab jawab bas `n` hai.

**Recap.** Schedule aisa dikhta hai: `c + 1` minute ke `top - 1` rounds, phir ek chhota aakhri round jisme har barabar type ka 1 minute. Baaki chhed bharte hain. Agar wo chhedon se zyada hon, to rounds bas lambe ho jaate hain aur jawab `n` hai.

**Pehle ek galat mod.** Taal ko "har round `c` minute" ginne se `(top - 1) · c + ties` aata hai. Example 1 par ye `2 · 2 + 2 = 6` hai, aur `n = 7` ke saath jawab 7 hota. **Par ye galat jawab deta hai!** Jawab 8 hai. Round khud batch plus `c` aaram ke minute hai: `c + 1` minute. **Seekh: jab niyam kahe "beech me kam se kam `c`", to period `c + 1` hai. Ise 2-batch wale case par haath se check karo.**

**Doosra galat mod.** Round ki length sahi hone ke baad "aakhri batch ke liye `+ 1`" se khatam karne ka mann karta hai: `(top - 1) · (c + 1) + 1`. Example 1 par ye `2 · 3 + 1 = 7` deta hai. **Par ye galat jawab deta hai!** 5 aur 9 dono ka teesra batch hai, aur wo minute 7 share nahi kar sakte. **Seekh: jab kai types maximum share karein, to aakhri round me har ek ko apna minute chahiye. Barabari gino.**

### Brute force

Seedha tareeka rasoi ko simulate karta hai: minute-by-minute, sabse zyada bache batches wala allowed type bake karo, ya khaali raho.

```
left[type] = count of each type, ready[type] = 1
minute = 0, done = 0
while done < n:
    minute += 1
    best = the type with ready[type] <= minute and the most batches left
    if there is none: continue          (an idle minute)
    left[best] -= 1, ready[best] = minute + c + 1, done += 1
print minute
```

Kya ye greedy sahi hai? Haan (humne ise hazaaron chhote inputs par saare schedules ki exhaustive search se check kiya, aur neeche ka optimal hissa wo jawab saabit karta hai jahan ye pahunchta hai). Sabse zyada bache batches wala type lena bottleneck type ko jitna jaldi ho sake chalaata rehta hai.

**"Sabse zyada bache batches" kyun, "koi bhi allowed type" kyun nahi?** Ek aasaan simulation koi bhi allowed type bake karta hai. `c = 1` aur types `1 1 1 2 2` lo. Agar ye 2 se shuru kare, to `2, 1, 2, 1, idle, 1` ja sakta hai: 6 minute, kyunki teen 1 ant ke liye chhod diye gaye aur unke beech aaram chahiye. Sabse zyada aane wale type se shuru karne par `1, 2, 1, 2, 1`: 5 minute, aur formula bhi maanta hai, `(3 - 1) · 2 + 1 = 5`. Bottleneck type ko jaldi shuru hona chahiye aur allowed hote hue kabhi intezaar nahi karna chahiye. Counts ko ignore karne wala greedy sirf slow nahi, galat hai.

Ye kitna slow hai? Ye har minute ek baar loop karta hai, aur jawab lagbhag `2 · 10^14` minute ho sakta hai, lagbhag sab khaali. Khaali minute chhod kar bhi har step har type scan karta hai. Hamara C++ version, jo har minute saare types scan karta hai, bade tests par 1 second ki limit ke saamne 10 seconds se zyada chalta hai, aur akele Sample 3 ke liye `3 · 10^9` baar loop karta. Jo version khaali minutes par kood jaata hai wo chhote tests ke liye achha checker hai; wahi hamara brute force hai.

Barbaadi kahan hai? Simulation minute-by-minute wo cheezein tay karta hai jo sirf counts par nirbhar hain. Jawab 3 numbers se tay hai: `n`, sabse badi ginti `top`, aur kitne types ke paas wo hai.

### Optimal

**Step 1: gino.** Har type ko hash map me daalo aur uske batches gino. `top` ko sabse badi ginti aur `ties` ko un types ki ginti maano jinki ginti `top` hai.

**Step 2: formula.**

```
answer = max(n, (top - 1) * (c + 1) + ties)
```

Sample 1: `top = 3`, `ties = 2`, `c = 2`: `(3 - 1) · 3 + 2 = 8`, aur `max(7, 8) = 8`.
Sample 2: `top = 2`, `ties = 2`, `c = 1`: `1 · 2 + 2 = 4`, aur `max(6, 4) = 6`.
Sample 3: `top = 4`, `ties = 1`, `c = 10^9`: `3 · 1000000001 + 1 = 3000000004`.
Example 4: `top = 2`, `ties = 1`, `c = 1`: `1 · 2 + 1 = 3`, aur `max(3, 3) = 3`.

**Koi schedule isse behtar kyun nahi kar sakta? (lower bound)** 2 kaaran, aur jawab ko dono maanne padenge.

1. Tandoor har minute 1 batch bake karta hai, to `n` batches ko kam se kam `n` minute chahiye.
2. `top` batches wale `ties` types lo. Har ek ka ek pehla batch hai, aur ye pehle batches **alag** minutes me hain, sab kam se kam 1. To unme se sabse der wala pehla batch minute `ties` ya baad me hai. Us type ke pehle ke baad abhi `top - 1` batches bache hain, har ek pichhle se kam se kam `c + 1` minute baad. Uska aakhri batch minute `ties + (top - 1) · (c + 1)` ya baad me hai.

To har schedule ko kam se kam `max(n, (top - 1) · (c + 1) + ties)` minute chahiye.

**Hum hamesha wahan tak kyun pahunch sakte hain? (construction)** `top - 1` **rounds** socho, har ek `c + 1` minute chauda, uske baad `ties` minute ka aakhri round. Inhe ek table ki rows ki tarah likho, har round ki 1 row, to columns round ke andar ki positions hain.

- Barabar types ko har row ke pehle `ties` columns me rakho, aakhri row samet. Tab har ek row-se-row theek `c + 1` minute door hai.
- Baaki cells ko **column-by-column**, upar se neeche, doosre batches se bharo, zyada batches wale types pehle. `top - 1` batches wala type poora column bharta hai, to uske batches phir `c + 1` door hain. Kam batches wala type 1 column ke neeche se agle ke upar tak lipat sakta hai; tab uski copies alag rows me kam se kam `2 · (c + 1) - 1` door hain, phir bhi `c` se zyada.
- Agar doosre batches table nahi bharte, to khaali cells khaali minute hain, aur kul `(top - 1) · (c + 1) + ties` hai.
- Agar wo table se zyada hon, to columns jodo: har row chaudi karo. Rows `c + 1` se lambi ho jaati hain, to same-column batches aur door hain, aur koi minute khaali nahi, to kul `n` hai.

Dono tarah schedule `max(n, (top - 1) · (c + 1) + ties)` minute leta hai, jo lower bound se milta hai. Is table me Sample 1, `c = 2`, 3 ki rows:

| round | col 1 | col 2 | col 3 |
|---|---|---|---|
| 1 | 5 | 9 | 3 |
| 2 | 5 | 9 | idle |
| last | 5 | 9 | |

Row-by-row padho, to ye theek haath wala schedule `5, 9, 3, 5, 9, idle, 5, 9` hai.

**Sample 2 par construction.** `c = 1`, types `1 2 3 1 2 4`: `top = 2`, `ties = 2` (types 1 aur 2). Table me `c + 1 = 2` minute ka `top - 1 = 1` round aur 2 minute ka aakhri round hai, 4 cells. Par 6 batches hain, to doosre batches (3 aur 4) fit nahi hote: hum har row 3 columns ki karte hain, phir bhi 4 bacha hai, to rows `1 2 3` aur `1 2 4` ban jaati hain. Row-by-row padho: `1, 2, 3, 1, 2, 4`. Dono 1 3 minute door hain aur dono 2 bhi, zaroori 2 se zyada, aur koi minute khaali nahi. 6 minute, theek `n`.

**3 barabar types par lower bound.** `c = 2` aur types `1 1 2 2 3 3` lo. 3 types ke `top = 2` batches hain. Unke pehle batches 3 alag minutes me hain, to unme aakhri minute 3 ya baad me hai, aur uska doosra batch usse kam se kam `c + 1 = 3` minute baad: minute 6 ya baad. Formula kehta hai `(2 - 1) · 3 + 3 = 6`, aur `1, 2, 3, 1, 2, 3` bina khaali minute ke wahan pahunchta hai. Yahan bound ke 2 hisse barabar hain: `n = 6` bhi.

**C++.**

```cpp
unordered_map<long long, long long> freq;
for (int i = 0; i < n; i++) {
    long long t;
    cin >> t;
    freq[t]++;
}
long long top = 0, ties = 0;
for (auto& [t, f] : freq) {
    if (f > top) {
        top = f;
        ties = 1;
    } else if (f == top) {
        ties++;
    }
}
long long frame = (top - 1) * (c + 1) + ties;
long long ans = max((long long)n, frame);
```

`c` `long long` ki tarah padha gaya hai, to `(top - 1) * (c + 1)` 64 bits me nikalta hai. Agar `c` aur `top` `int` hote, to guna `long long` variable tak pahunchne se pehle hi overflow ho jaata. `max((long long)n, frame)` ko cast chahiye kyunki `std::max` same type ke 2 arguments chahta hai.

**Java.**

```java
HashMap<Long, Integer> freq = new HashMap<>();
for (int i = 0; i < n; i++) {
    long t = in.nextLong();
    freq.merge(t, 1, Integer::sum);
}
long top = 0, ties = 0;
for (int f : freq.values()) {
    if (f > top) {
        top = f;
        ties = 1;
    } else if (f == top) {
        ties++;
    }
}
long frame = (top - 1) * (c + 1) + ties;
long ans = Math.max(n, frame);
```

`top` aur `c` `long` hain, to guna `long` guna hai. `Math.max(n, frame)` `int n` ko khud `long` me badha deta hai.

**Ginne ka ek aur tareeka, sorting se.** Types sort karo; barabar types ab runs me khade hain, aur har run ki length ek frequency hai. Runs par 1 pass `top` aur `ties` dhoondh leta hai. Ye O(n log n) hai aur hash map nahi chahiye; hamara C solution aise hi karta hai.

**Complexity boxes.** Simulation O(T · types) hai, jahan `T` `2 · 10^14` ho sakta hai. Hash map ke saath ginti O(n) hai, aur formula O(1). Humein saare `n` types padhne hain, to O(n) sabse achha hai.

## Code likho

Code ek ginti aur ek formula hai. Pehle sanity checks:

- Kya round `c + 1` minute ka hai, `c` ka nahi?
- Kya sabse badi ginti wale **saare** types `ties` me gine gaye?
- Kya result `max(n, ...)` hai, taaki bahut se chhote types sambhal jaayein?
- Kya `top`, `c` aur guna 64-bit hain?
- Kya `c = 0` `n` deta hai? (`(top - 1) · 1 + ties ≤ n` hamesha, kyunki akele barabar types ke `top · ties` batches hain.)
- Kya 1 batch 1 deta hai? (`top = 1`, `ties = 1`: `0 + 1 = 1`.)

**Jab har type alag ho.** Tab `top = 1` aur `ties` types ki ginti hai, jo `n` hai. Frame `0 · (c + 1) + n = n` hai, to jawab `n` hai chahe `c` kuch bhi ho: koi type dohraata nahi, to koi type aaram nahi karta. Formula ko yahan koi khaas case nahi chahiye, par ye code ka achha test hai: jo solution `top` ko 1 aur `ties` ko 0 se shuru kare, aur phir sirf un types ko gine jinki ginti abhi ke `top` se sakhti se badi ho, wo theek isi case me `ties` galat paata hai.

**Input size ke baare me.** Sabse bade tests me `2 · 10^5` types hain, lagbhag 800 KB. C++ `ios::sync_with_stdio(false)` ke saath `cin.tie(nullptr)` use karta hai, aur Java `Scanner` ki jagah chhoti `In` class. Java me `HashMap<Long, Integer>` har key ko box karta hai; `2 · 10^5` batches ke liye ye theek hai.

**Overflow kaisa dikhta hai.** Us test me jisme 1 type ke `2 · 10^5` batches aur `c = 10^9` hai, jawab 199999000200000 hai. Jo Java solution `(top - 1) * (c + 1) + ties` ko `int` me nikalta hai wo iski jagah wrap hui value print karta hai, kabhi negative aur kabhi asli jaisi dikhne wali chhoti value. Kuch crash nahi hota.

**Brute force se test karo.** Ek chhota script jo 3 types par 10 tak batches aur 4 tak `c` wale random inputs banaye, dono programs chalaaye aur pehle antar par ruke, gaayab `max(n, ...)`, gaayab ties aur `c + 1` ki jagah `c` kuch hi koshishon me pakad leta hai. Ye `int` overflow nahi pakdega; uske liye bade `c` wala test chahiye, isliye samples aur hidden tests me aise hain.

[[code-tabs]]

Python, C++ aur Java versions types ko hash map me ginte hain aur formula lagaate hain. C version types sort karta hai aur runs ginta hai. JavaScript guna safe rehne ke liye `BigInt` se nikalta hai: `2 · 10^14` `2^53` se neeche hai, to yahan seedhe numbers bhi exact hote, par limits badhne par bhi `BigInt` chalta rehta hai. Counts khud seedhe numbers hain.

## Jaancho aur seekho

Chalo code Sample 1 par chalaate hain. Hum dekhenge counts badhte hain, phir frame aur jawab.

[[visual:tandoor-dry-run]]

Counts ant me 5: 3, 9: 3, 3: 1 hain. Sabse badi ginti 3 hai aur 2 types ke paas hai, to frame `(3 - 1) · 3 + 2 = 8` hai, aur jawab `max(7, 8) = 8` hai.

**Time complexity:** hash map ke saath ginti ke liye expected O(n) (sorting ke saath O(n log n)), aur formula ke liye O(1). Simulation ko `2 · 10^14` minute tak chahiye hote.

**Space complexity:** map ke liye O(n), har batch ki zyada se zyada 1 entry.

**Limits par jawab kaisa dikhta hai.** 1 type ke `2 · 10^5` batches aur `c = 10^9` ke saath jawab 199999000200000 hai, tests me sabse bada. `10^5` batches wale 2 types aur same gap ke saath dono types barabar hain, aur jawab `99999 · 1000000001 + 2` hai. 999 types par barabar baante `2 · 10^5` batches aur `c = 5` ke saath har type ke lagbhag 200 batches hain, frame lagbhag `200 · 6 + 999` hai, `n` se bahut neeche, to jawab `n = 200000` hai aur koi minute khaali nahi. Inme se har ek hidden test hai.

Dilchasp observations:

- **Labels bekaar hain.** Sirf counts ka multiset maayne rakhta hai, aur usme bhi sirf `n`, maximum aur kitne us tak pahunchte hain.
- **Greedy jawab ko 2 saboot chahiye.** Ek lower bound jise har schedule maane, aur ek construction jo us tak pahunche. Jab dono same number dein, jawab saabit hai.
- **Bound ke 2 hisse hain.** "Har minute 1" (`n`) aur "bottleneck type" (frame). Koi bhi jeet sakta hai, jaise Samples 1 aur 2 dikhate hain.
- **Construction ek table hai.** `c + 1` minute ki rows, barabar types fix columns me, baaki column-by-column bhare.
- **Bade jawabon ke liye simulation galat tool hai.** Jab zyadatar minute khaali hon, formula kisi bhi step-by-step tareeke ko hara deta hai.

Humne kaise test kiya:

- Koodne wale simulation ne har chhota test check kiya, aur exhaustive search ne chhote inputs par formula check kiya.
- Barabar top types (2, 3, 20 ya zyada) gaayab `ties` pakadte hain.
- Chhoti ginti wale bahut se types gaayab `max(n, ...)` pakadte hain.
- 1 type ke 2 batches ke saath chhota `c` `c + 1` ki jagah `c` pakadta hai.
- 1 type ke bahut batches ke saath `10^9` ke kareeb `c` jawab ko lagbhag `2 · 10^14` tak le jaata hai aur `int` pakadta hai.
- Bahut bade jawab minute-by-minute simulation pakadte hain.

Aam galtiyan:

- Round ko `c` minute ka lena.
- Aakhri round ke liye `ties` ki jagah 1 jodna.
- `max(n, ...)` bhoolna.
- Guna `int` me nikalna.
- Types ko type number se indexed array me ginna, jo `10^9` tak ke labels par fail hota hai.
- Rasoi ko minute-by-minute simulate karne ki koshish.

Is chapter ki related problems: `least-frequent-badge` (count map, sabse badi ki jagah sabse chhoti ginti dhoondhna), `trim-k-outliers` (ek aur jawab jo counts se aata hai, choices try karne se nahi) aur `matching-letter-tiles-pairs` (map me counts, 1 number me jode gaye).

Interview follow-ups:

- **Agar schedule bhi print karna ho to?** Table construction use karo, ya bache batches ke hisaab se types ki priority queue aur aaram kar rahe types ki waiting queue ke saath simulation: khaali stretches chhodne par O(n log types) steps.
- **Agar har type ka apna gap `c[x]` ho to?** Seedha formula ab nahi chalta; "ready time" aur "bache batches" par priority queue wala greedy aam tareeka hai.
- **Agar 2 tandoor hon to?** Har minute 2 batches tak, alag types ke ya allowed ho to same type ke 2 ovens me; bound `max(ceil(n / 2), ...)` ban jaata hai aur frame bhi usi hisaab se badalta hai.
- **Agar batches ko input ka kram rakhna ho to?** Tab koi choice nahi: list par chalo aur jab agla batch abhi aaram kar raha ho intezaar karo, "har type ka aakhri minute" wale map ke saath O(n).
- **Agar gap sirf busy minute gine, khaali nahi?** Tab khaali rehna kabhi madad nahi karta, aur schedule tabhi hai jab counts allow karein; sawaal ban jaata hai "kya batches aise rakhe ja sakte hain ki `c` jagahon ke andar koi 2 barabar types na hon", jo test ke liye wahi frame use karta hai.

**Revision card:** map me har type gino; `top` = sabse badi ginti, `ties` = us ginti wale types; jawab `max(n, (top - 1) · (c + 1) + ties)`; 64-bit; lower bound barabar types ke pehle minutes se, construction rounds ki table se.

**Jab schedule ki length sirf is par nirbhar ho ki har tarah ki kitni cheezein hain, bottleneck tarah dhoondho, usse lower bound saabit karo, aisa schedule banao jo us bound tak pahunche, aur ghadi kabhi simulate mat karo.**
