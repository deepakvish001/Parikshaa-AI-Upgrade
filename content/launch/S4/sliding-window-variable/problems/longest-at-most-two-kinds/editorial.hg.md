## Samasya

**Ek line me `n` trees ke fruit types `t[1..n]` diye hain (codes 10^9 tak). Lagaatar trees ka sabse lamba block dhoondho jisme zyada se zyada 2 alag types hon.**

```
Input:
10
12 12 40 12 40 77 77 40 77 77

Output:
6
```

Trees 5 se 10 par sirf types 40 aur 77 hain, to wo 2 tokriyon me fit hote hain: 6 fruits. Trees 1 se 5 types 12 aur 40 use karte hain, sirf 5 fruits. 7 trees ke har block me saare 3 types hain, to 6 sabse zyada hai.

## Samasya samjho

Turant code par mat koodo. Kahani me cycle aur tokriyaan hain; chalo ise kisi aisi cheez me badlein jise hum compute kar sakein.

Meena har us tree se 1 fruit todti hai jiske paas se wo guzarti hai, aur wo bina chhode aage chalti hai. To ek ride **lagaatar trees ka block** hai, tree `l` se tree `r` tak, aur wo `r - l + 1` fruits deti hai. Har tokri me 1 type aata hai, to block me **zyada se zyada 2 alag types** ho sakte hain. Ek type kai baar aa sakta hai; sirf **alag** types ki ginti maayne rakhti hai.

To kaam hai: **zyada se zyada 2 alag values wala sabse lamba block dhoondho.**

Ye phir se ek "longest valid window" hai, `budget-longest-stretch` aur `longest-ones-after-k-flips` jaisa. Naya ye hai ki window ko kya rakhna hai. Sum 1 number hai, aur zero count bhi 1 number hai. "Window me kitne alag types hain" ko sirf `+` aur `-` se update nahi kar sakte: jab type 40 ka tree jaata hai, types ki ginti tabhi girti hai jab wo window ka **aakhri** 40 tha. To window ko **har type ki ginti** chahiye.

Wo details jo output tay karti hain:

- **Type codes 10^9 tak jaate hain.** Unhe ginne ke liye hum 10^9 size ka array nahi bana sakte. Hume hash map chahiye, ya ek chhoti haath se bani list, kyunki window me kabhi ek saath 3 se zyada types nahi hote.
- **Jawab kam se kam 1 hai.** Ek akele tree me 1 type hai.
- **Jawab `n` ho sakta hai,** jab poori row me zyada se zyada 2 types hon.
- **Wo pehle ruk sakti hai,** to zyada se zyada 2 types wala har block ginta hai, sirf wo nahi jo teesre type se theek pehle khatam ho.

Hal ka dhaancha, hal jaanne se pehle:

```
read t -> look at blocks of trees -> keep the longest one with at most 2 different types -> print its length
```

> **Note:** "Zyada se zyada 2 alag values" poori window ki property hai, koi akela number nahi jise tum jod aur ghata sako. Poochho: "Mujhe kya jaanna hai taaki pata chale ki koi type window se kab gayab hota hai?" Jawab, har type ki ginti, hi window ki state hai.

### Input ke baare me sawaal

- Kitne trees? **1 se 2 · 10^5 tak.**
- Type code kitna bada? **1 se 10^9 tak.** Wo `int` me fit hota hai, par array index nahi ban sakta.
- Poori row me kitne alag types? **`n` tak.** Par window ko khud kabhi ek baar me 3 se zyada nahi chahiye.
- Kya 64 bits chahiye? **Nahi.** Har length zyada se zyada `n` hai.

### Output ke baare me sawaal

- Kya jawab 1 ho sakta hai? **Sirf jab `n = 1`.** 2 ya zyada trees ke saath, koi bhi 2 padosi zyada se zyada 2 types use karte hain, to jawab kam se kam 2 hai.
- Kya jawab `n` ho sakta hai? **Haan,** jab row me zyada se zyada 2 types hon.
- Kya kai output sahi ho sakte hain? **Nahi.** Hum ek length print karte hain.

Ab hume kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se karte hain.

**Example 1:** types `12 12 40 12 40 77 77 40 77 77` → `6`.

**Kyun ye example?** Teesra type, 77, aane se pehle type 12 3 baar aata hai. Jab 77 aata hai, window ko har 12 khona padta hai, aur aakhri 12 tree 4 par hai, to ek saath 4 trees jaate hain. Jo window bina erase kiye "dekhe gaye types" ginti hai, wo yahan galat hoti hai.

**Example 2:** types `1000000000 4 1000000000 4 4 1000000000` → `6`.

**Kyun ye example?** Sirf 2 types, to poori row jawab hai. Code 10^9 dikhata hai ki types array indexes nahi ban sakte.

**Example 3:** types `1 2 3 4 5` → `2`.

**Kyun ye example?** Har tree naya hai. Window kabhi 3 trees nahi rakh sakti, to jawab 2 hai. Ye wo case check karta hai jahan window lagbhag har kadam par sikudti hai.

Example 1 par index 0 se shuru karte hain aur tree 1 se shuru hone wale blocks aazmaate hain:

- Trees 1 se 2: `12 12`, 1 type.
- Trees 1 se 5: `12 12 40 12 40`, 2 types. Theek, length 5.
- Trees 1 se 6: 77 judta hai, 3 types. Bahut zyada.

Kya trees 1 se 7 theek ho sakte hain? Nahi: unme ab bhi 12, 40 aur 77 hain. **Jab ek block me 3 types ho jaate hain, to usi start wale har lambe block me bhi hote hain.** Aur ek valid block ke andar ka block valid hai, kyunki wo sirf types kho sakta hai. Pehle jaisa hi monotone vyavhaar, to window template lagta hai.

Observations:

- **Tree jodne se types ki ginti kabhi kam nahi hoti; hataane se kabhi nahi badhti.**
- **Types ki ginti sirf tab girti hai jab kisi type ka aakhri tree jaata hai.**
- **Har type ki ginti hume theek wahi pal batati hai:** ginti 1 se 0 hoti hai.
- **Window me zyada se zyada 3 types hote hain**, aur wo bhi bas ek pal ke liye, to map chhota rehta hai.

### Brute force

Seedha tareeka har shuruaati tree aazmata hai aur dekhe gaye types yaad rakhte hue right chalta hai.

```
best = 0
for l = 1 to n:
    a = t[l], b = none
    for r = l to n:
        if t[r] is not a and not b:
            if b is none: b = t[r]
            else: stop this walk
        best = max(best, r - l + 1)
print best
```

Ye sahi hai: har walk `l` se zyada se zyada 2 types wala sabse lamba block dhoondhti hai, aur teesre type wale pehle tree par rukti hai, jiske baad har block me bhi 3 types hain.

Ye kitna slow hai? Agar 3 types jaldi-jaldi badalte hain, to har walk 2 ya 3 trees ke baad rukti hai. Par agar row me sirf 2 types hain, to koi walk kabhi nahi rukti: har start ant tak chalta hai. Ye lagbhag `n^2 / 2` hai, **`n = 2 · 10^5` ke liye 2 · 10^10 kadam**, 1 second se kahin zyada. Hamare tests me sirf 2 types wali rows hain, aur beech me lambe 2-type block wali rows, to slow version sach me fail hota hai.

> **Note:** Dhyaan do ki is brute force ko map bhi nahi chahiye; 2 variables kaafi hain. Slow hissa data structure nahi, balki har tree se phir shuru karna hai.

### Optimal

Hum ek window `l..r` aur ek map `cnt` rakhte hain: window ke har type ke liye, us type ke kitne trees usme hain. Window me types ki ginti bas **map ka size** hai, jab tak hum sirf kam se kam 1 ginti wale types rakhte hain.

- **Grow:** `r` ko right khiskao aur `cnt[t[r]]++` karo. Agar type naya hai, to map me nayi key aati hai.
- **Shrink:** jab tak map me 2 se zyada keys hain, `cnt[t[l]]` kam karo. Agar wo 0 ho jaaye, to wo key **erase** karo. Phir `l++`.
- **Record:** ab map me zyada se zyada 2 keys hain, to `r - l + 1` ko best se compare karo.

Erase wahi line hai jo `size()` ko "window me types" ka matlab deti hai. Iske bina, 0 ginti wala type map me baitha rehta hai, aur `size()` use ginta hai.

Example 1 chalte hain. Text me trees 1-based hain, aur `cnt` `type:count` ki tarah dikhaya gaya hai.

- Trees 1 se 5 judte hain: `12:3, 40:2`. 2 types. Best 5 tak badhta hai.
- Tree 6 (77) judta hai: `12:3, 40:2, 77:1`, 3 types.
  - Tree 1 (12) jaata hai: `12:2`. Ab bhi 3 types.
  - Tree 2 (12) jaata hai: `12:1`. Ab bhi 3.
  - Tree 3 (40) jaata hai: `40:1`. Ab bhi 3.
  - Tree 4 (12) jaata hai: `12:0`, **12 erase karo**. Ab `40:1, 77:1`, 2 types. Window trees 5 se 6.
- Trees 7 se 10 judte hain: types 77, 40, 77, 77. Map `40, 77` hi rehta hai. Window trees 5 se 10, **length 6, best 6.**

Hum 6 print karte hain. Dhyaan do ki tree 3 (ek 40) ko jaana pada, jabki 40 window me rehta hai: window ek block hai, to tree 4 ke 12 se chhutkaara paane ke liye uske pehle ke har tree ko jaana hoga. 40 ki ginti bas 2 se 1 hoti hai.

**Ye sahi kyun hai?** Har `r` ke liye, `while` left se trees sirf tab tak hatata hai jab tak window me 3 types hain. Jab wo rukta hai, window `r` par khatam hone wala sabse lamba block hai jisme zyada se zyada 2 types hain (left par 1 aur tree ek type waapas laata, 3 bana deta). Aur `l` ko kabhi peeche nahi jaana padta, kyunki jo start `r` ke liye 3 types deta tha, wo `r + 1` ke liye bhi kam se kam 3 types deta hai.

**Ye kitna kaam hai?** Har tree ek baar judta hai aur zyada se zyada ek baar jaata hai, to zyada se zyada `2n` map updates hain. Map me zyada se zyada 3 keys hain, to har update O(1) hai. Kul **O(n)** hai.

Ab lalchaane wale galat mod.

Pehla hai erase bhool jaana. Ek learner `cnt[t[l]]--` likhta hai aur aage badh jaata hai. Example 1 par jab 77 aata hai, 12 ki ginti 0 ho jaati hai par wo key bani rehti hai. Map me ab bhi 3 keys hain, to `while` chalta rehta hai: tree 5, tree 6, phir `r` ke paar, aur array ke ant ke paar. Java me ye `ArrayIndexOutOfBoundsException` hai; C++ me wo aisi memory padhta hai jo uski nahi. Jab crash na bhi ho, jawab galat hai. **Seekh: map ka size keys ginta hai, positive counts nahi.** Jab ginti 0 ho, key erase karo (C++ `erase`, Java `remove`), ya positive ginti wale types khud gino.

Doosra galat mod limit me off-by-one hai: `while (size > 3)`, jaise 2 tokriyon me se har ek me "ek aur" ki jagah ho. **Par ye galat jawab deta hai!** Ye 3 types wali windows accept karta hai: Example 1 par poori row me theek 3 types hain, to ye 10 print karta hai. Tooti window ki condition "2 se zyada types" hai, `size() > 2`, kyunki 2 tokriyon ki ginti hai.

Teesra galat mod type se array index karna hai, `int cnt[1000000001]` ke saath `cnt[t[r]]`. Wo 4 GB memory hai. 10^9 tak ke codes ke saath hash map use karo, ya pehle sort karke codes ko compress karo.

**C++: 0 par erase ke saath `unordered_map`.**

```cpp
unordered_map<int, int> cnt;
int best = 0, l = 0;
for (int r = 0; r < n; r++) {
    cnt[t[r]]++;
    while (cnt.size() > 2) {
        int x = t[l];
        if (--cnt[x] == 0) cnt.erase(x);
        l++;
    }
    if (r - l + 1 > best) best = r - l + 1;
}
cout << best << "\n";
```

`--cnt[x] == 0` pehle ginti kam karta hai, phir nayi value compare karta hai. Yahan `x` hamesha map me hai, kyunki tree `l` window ke andar hai, to `cnt[x]` galti se nayi key nahi banata.

**Java: `merge` aur `remove` ke saath `HashMap`.**

```java
HashMap<Integer, Integer> cnt = new HashMap<>();
int best = 0, l = 0;
for (int r = 0; r < n; r++) {
    cnt.merge(t[r], 1, Integer::sum);
    while (cnt.size() > 2) {
        int x = t[l];
        if (cnt.merge(x, -1, Integer::sum) == 0) cnt.remove(x);
        l++;
    }
    if (r - l + 1 > best) best = r - l + 1;
}
System.out.println(best);
```

`cnt.merge(x, -1, Integer::sum)` ginti me -1 jodta hai aur nayi value `Integer` ki tarah lautata hai; use `== 0` se compare karne par wo `int` me unbox hoti hai, to comparison value se hota hai. Phir `remove(x)` key erase karta hai.

Bina map ka ek tareeka bhi hai, **two-last-types trick**: aakhri 2 dekhe gaye types yaad rakho, current block ki length, aur block ke ant me same type wale kitne trees hain (ye "tail run"). Jab teesra type aata hai, naya block wo tail run plus naya tree hai. Ye kuch variables ke saath O(n) hai, aur yahan ka C reference bhi kuch isi bhavna se kaam karta hai (wo chhote arrays me zyada se zyada 3 `(type, count)` pairs rakhta hai). Map wala version "zyada se zyada `k` types" tak badhana aasaan hai, jo agla problem hai, `longest-k-distinct-letters`.

## Code likho

Agar Example 1 ka walk saaf hai, to code chhota hai. Pehle sanity checks:

- Kya window ki state har type ki ginti hai, hash map (ya chhoti list) me, code se index hone wala array nahi?
- Kya type ki ginti 0 hone par use erase kiya jaata hai?
- Kya shrink ki condition `size() > 2` hai?
- Kya `while` ka har pass theek 1 tree hatata hai aur `l` ko 1 se khiskaata hai?
- Kya `r - l + 1` `while` ke baad record hota hai?

[[code-tabs]]

Saare 5 programs window ko 1 tree badhaate hain aur jab tak usme 3 types hain use sikodte hain. C++ `unordered_map` use karta hai, Java `HashMap`, Python `dict`, JavaScript `Map`, aur C, jisme hash map nahi hai, 2 chhote arrays me zyada se zyada 3 `(type, count)` pairs rakhta hai aur aakhri pair ko uski jagah khiskaakar ek pair hatata hai. Lengths `int` me fit hoti hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur type count ko window chalaate dekhte hain.

[[visual:baskets-window-dry-run]]

Window types 12 aur 40 ke saath 5 trees tak badhti hai. Type 77 se 3 types bante hain, aur aakhri 12 jaane se pehle 4 trees jaate hain. Phir window 40s aur 77s par 6 trees tak badhti hai.

**Time complexity:** O(n). Har tree ek baar judta hai aur zyada se zyada ek baar jaata hai, aur zyada se zyada 3 keys wale map par har kadam O(1) hai: sabse bade input ke liye lagbhag 4 · 10^5 kadam, jabki 2-type row par brute force ke 2 · 10^10.

**Space complexity:** row ke liye O(n); map me zyada se zyada 3 keys hain, to window khud O(1) hai.

Dilchasp observations:

- **"Kitni alag values" ko har value ki ginti chahiye.** Types ki ginti sirf tab girti hai jab koi ginti 1 se 0 hoti hai.
- **Map ka size types ki ginti tabhi hai jab zero counts erase kiye jaayein.**
- **Bade codes arrays ko bahar kar dete hain.** Hash map, sort-and-compress step, ya ek chhoti list hi raaste hain.
- **Template nahi badla.** Grow, toota ho tab tak shrink, baad me record; bas window ki state zyada bhari hai.

Humne ise kaise test kiya:

- Brute force ne, har block ke liye set banakar, har chhota test check kiya.
- Jin tests me ek type ko poori tarah jaana padta hai (left par kai copies), wo chhoota hua erase pakadte hain.
- Jin tests me poori row me theek 3 types hain, wo `size() > 3` pakadte hain.
- 10^9 ke paas wale codes ke tests check karte hain ki code type ko index ki tarah use nahi karta.
- Jin tests me 3 types badalte rehte hain wo jawab 2 check karte hain, aur 1 ya 2 types wale tests jawab `n`.
- `n = 2 · 10^5` aur sirf 2 types (ya ek lamba 2-type block) wale tests brute force se lagbhag 2 · 10^10 kadam karwaate hain.

Aam galtiyan:

- Ginti kam karna par 0 par key erase na karna.
- `size() > 2` ki jagah `size() > 3`, ya `>= 2`, use karna.
- 10^9 tak ke type code se array index karna.
- C++ me window me na hone wale type ke liye `cnt[t[l]]` padhna, jo use insert kar deta hai.
- Har start se chalna, jo O(n^2) hai.

Is chapter ke related problems: `longest-k-distinct-letters` (letters ke liye "zyada se zyada `k` types" wali wahi window, jahan `int[26]` ginti kaafi hai), `budget-longest-stretch` (sum ke saath wahi template), aur `exact-k-distinct-subarrays` (theek `k` types wale blocks ginta hai, `atMost(k) - atMost(k - 1)` se).

Interview follow-ups:

- **Agar Meena ke paas `k` tokriyaan hon to?** 2 ko `k` se badlo. Tab map me `k + 1` keys tak hoti hain, phir bhi kul O(n).
- **Agar ye bhi print karna ho ki best ride kahan shuru hoti hai to?** Jab best behtar ho, `l + 1` save karo.
- **Zyada se zyada 2 types wali kitni rides (blocks) hain?** Har `r` ke liye 64-bit counter me `r - l + 1` jodo; total lagbhag 2 · 10^10 tak ja sakta hai.
- **Aur theek 2 types wali kitni?** "Zyada se zyada 2" minus "zyada se zyada 1" gino, lesson wali `atMost(k) - atMost(k - 1)` trick.
- **Agar trees ek gol ghere me khade hon to?** Row ko khud se jodo aur window ki length `n` par rok do.

**Revision card:** `cnt[t[r]]++`; jab tak `cnt.size() > 2`: `cnt[t[l]]--`, 0 par erase, `l++`; `best = max(best, r - l + 1)`. 10^9 tak ke codes ke liye hash map. O(n).

**Jab window ko alag values ginni hon, to use har value ki ginti do aur jis pal kisi value ki ginti 0 ho, use erase karo: tab map ka size sach hai, aur aam grow-and-shrink loop baaki kaam kar deta hai.**
