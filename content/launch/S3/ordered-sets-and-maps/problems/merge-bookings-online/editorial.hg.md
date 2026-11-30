## Samasya

**Poore seconds ki bookings `l r` 1 ek karke aati hain. Jo bookings ek second share karti hain ya touch karti hain (ek `r` par khatam, agli `r + 1` par shuru) wo 1 busy block banati hain. Har booking ke baad blocks ki ginti aur booked seconds ki kul ginti print karo.**

```
Input:
5
1 3
10 12
5 8
4 4
9 9

Output:
1 3
2 6
3 10
2 11
1 12
```

Pehli 3 bookings khaali seconds 4 aur 9 chhodti hain, isliye ye 3 + 3 + 4 = 10 seconds wale 3 alag blocks hain. Phir booking `4 4` second 4 bhar deti hai. Wo left par `1 3` ko aur right par `5 8` ko touch karti hai, isliye saare 3 1 block ban jaate hain, 1 se 8 tak. Aakhir me `9 9` aakhri gap bhar deti hai, aur sab kuch 12 seconds ka 1 block hai. Dhyaan do ki 1 chhoti booking ek saath 2 ya zyada blocks jod sakti hai.

## Samasya samjho

Turant code par mat koodo. Pehle pakka kar lete hain ki kya gina ja raha hai.

Statement ko tod kar dekho:

- **Booking poore seconds ki ek range hai**, `l` se `r` tak, dono ends shaamil. Booking `4 4` theek 1 second rakhti hai. Booking `1 3` 3 seconds rakhti hai: 1, 2 aur 3.
- **Busy block booked seconds ka sabse lamba run hai jiske andar koi khaali second nahi.** 2 bookings same block me aati hain jab wo ek second share karein, ya jab wo bilkul saath baithein.
- **"Bilkul saath" ka matlab exact hai.** `1 3` aur `4 6` touch karti hain, kyunki second 3 ke baad second 4 aata hai aur beech me kuch khaali nahi. `1 3` aur `5 6` touch nahi karti, kyunki second 4 khaali hai. Symbols me: `f` par khatam hone wala block aur `l` par shuru hone wali booking tab judte hain jab `l ≤ f + 1`.
- **Total alag seconds ginta hai.** Agar 2 bookings dono second 7 rakhti hain, to second 7 ek baar gina jaata hai.
- **Hum har booking ke baad jawab dete hain**, sirf end me nahi. Yahan "online" ka yahi matlab hai: hum saari bookings dekh kar unhe ek baar sort karne ka intezaar nahi kar sakte.

To har booking ke baad hume poori diary ki shakal pata honi chahiye: kitne blocks, aur wo kul kitne seconds cover karte hain.

Hal pata nahi, par dhaancha pata hai:

```
keep the blocks sorted by start -> for each booking, find the blocks it joins -> remove them, add 1 merged block -> update the count and the total -> print
```

> **Note:** Hum **blocks** rakhte hain, kabhi raw bookings nahi. Blocks ki ek bahut kaam ki property hai: unme se koi 2 overlap nahi karte aur koi 2 touch nahi karte. Tez tareeke ka har step is property ko use karta hai, isliye ise yaad rakho.

### Input ke sawaal

- Kitni bookings? **1 se 4 · 10^4 tak.** Agar har booking apna alag block rahe, to ek saath 4 · 10^4 blocks ho sakte hain. Tab har booking ke liye har block dekhna lagbhag 8 · 10^8 steps hai. Hume har booking ke liye O(log n) ke kareeb chahiye.
- Seconds kitne bade? **−2 · 10^9 se 2 · 10^9 tak.** Har second 32-bit `int` me aata hai, jo −2147483648 se 2147483647 tak rakhta hai. `l − 1` aur `r + 1` bhi aate hain: −2000000001 aur 2000000001.
- Total kitna bada ho sakta hai? −2 · 10^9 se 2 · 10^9 tak ka akela block 4 · 10^9 + 1 = 4000000001 seconds rakhta hai. Ye 2147483647 se bahut upar hai. **Total ko 64 bits chahiye**: C++ me `long long`, Java me `long`. 1 block ki length `r − l + 1` ko bhi.

### Output ke sawaal

- Kya print karna hai? **Har booking ke 2 integers**: block ginti aur total.
- Kya block ginti 0 ho sakti hai? **Nahi.** Har booking kam se kam 1 second rakhti hai, isliye kam se kam 1 block hai.
- Kya ye unique hai? **Haan**, dono numbers ginti hain.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle chhote cases haath se dekhte hain.

**Example 1:** bookings `1 3`, `10 12`, `5 8`, `4 4`, `9 9` → lines `1 3`, `2 6`, `3 10`, `2 11`, `1 12`.

**Kyun ye example?** Ye touching rule ko 2 baar test karta hai. Booking `4 4` kisi block ke saath koi second share nahi karti, phir bhi 2 blocks jodti hai, kyunki wo dono ko touch karti hai. Jo program sirf shared second par jodta hai wo iske baad 2 nahi, 4 blocks print karega. Ye ye bhi dikhata hai ki ek booking ek hi waqt me apne left wale block aur right wale block dono se jud sakti hai.

**Example 2:** bookings `-2000000000 0`, `1 2000000000`, `-5 5` → lines `1 2000000001`, `1 4000000001`, `1 4000000001`.

**Kyun ye example?** Har second `int` me aata hai, par total nahi. 2nd booking ke baad block 4000000001 seconds cover karta hai. `int` me wo wrap ho kar −294967295 print karta hai. 3rd booking poori tarah block ke andar baithti hai aur use kuch nahi badalna chahiye.

**Example 3:** bookings `10 20`, `30 40`, `15 25`, `5 50` → lines `1 11`, `2 22`, `2 27`, `1 46`.

**Kyun ye example?** Booking `15 25` block `10 20` ke **andar** shuru hoti hai. Jis block se wo judti hai wo usse pehle shuru hota hai. Jo search sirf `l = 15` par ya uske baad shuru hone wale blocks dekhta hai wo `30 40` paata hai, jo bahut door hai, aur `10 20` ko poori tarah chhod deta hai. Phir `5 50` dono blocks aur unke beech ka gap nigal leta hai.

### Brute force

Seedha tareeka: ab tak ki har booking rakho. Har nayi booking ke baad sabko start se sort karo aur left se right sweep karo. Ek current block `[cur_l, cur_r]` rakho. Agli booking `[l, r]` ke liye, agar `l ≤ cur_r + 1`, to wo judti hai: `cur_r = max(cur_r, r)` set karo. Warna current block poora ho gaya. Use gino, total me `cur_r − cur_l + 1` jodo, aur naya block shuru karo.

```
seen = []
for each booking (l, r):
    seen.append((l, r))
    blocks = 0, total = 0, cur = none
    for (a, b) in sorted(seen):
        if cur exists and a <= cur_r + 1: cur_r = max(cur_r, b)
        else:
            if cur exists: blocks += 1, total += cur_r - cur_l + 1
            cur = (a, b)
    blocks += 1, total += cur_r - cur_l + 1
    print blocks, total
```

Ye sahi kyun hai? Start se sort karne ke baad ek booking sirf usi block se jud sakti hai jo abhi ban raha hai. Har pehle ka block `cur_l` se pehle khatam hua, aur kyunki starts sirf badhte hain, nayi booking current block ke peeche tak nahi pahunch sakti. Test `a ≤ cur_r + 1` theek join rule hai: second share karo ya touch karo.

Ye kitna tez hai? Booking `i` ke baad hum `i` bookings sort karte hain. Kul kaam lagbhag `n² log n / 2` hai, `n = 4 · 10^4` ke liye mote taur par 10^10 basic steps. Bahut dheema, par chhote tests ke liye ek perfect checker.

Ek smart brute force shuru se sort nahi karta. Wo blocks ki ek list rakhta hai aur har booking ke liye har block par chalta hai. Jo block `[s, f]` booking se judta hai wo usme merge ho kar hat jaata hai. Baaki blocks rakhe jaate hain. Ye har booking ka O(blocks ki ginti) hai. Par jab bookings kabhi nahi judtin, tab `n` tak blocks hote hain, aur walk ka kharcha `1 + 2 + ... + n ≈ n² / 2 = 8 · 10^8` visits hai. Python me ye hamare test par 12 seconds se zyada chala. Hume un blocks ko dekhne se bachna hai jo jud hi nahi sakte.

### Optimal

**Step 1: join dikhta kaisa hai?** Ek block `[s, f]` aur booking `[l, r]` tab judte hain jab wo ek second share karein ya touch karein. Wo **alag** sirf tab hain jab block booking shuru hone se kam se kam 2 seconds pehle khatam ho, ya booking khatam hone ke kam se kam 2 seconds baad shuru ho. To wo theek tab judte hain jab

```
s <= r + 1   and   f >= l - 1
```

Example 1 par jaancho. Block `[1, 3]` aur booking `[4, 4]`: `1 ≤ 5` aur `3 ≥ 3`. Wo judte hain. Block `[1, 3]` aur booking `[5, 8]`: `1 ≤ 9`, par `3 ≥ 4` galat hai. Wo alag rehte hain, kyunki second 4 khaali hai.

**Step 2: judne wale blocks 1 run banate hain.** Blocks ko start se sort karo. Kyunki koi 2 blocks overlap ya touch nahi karte, har block agle ke shuru hone se pehle khatam hota hai, kam se kam 2 seconds pehle. To ends bhi sorted hain: `s1 ≤ f1 < s2 ≤ f2 < s3 ≤ ...`.

Ab 2 conditions dekho. "`f ≥ l − 1`" pehle kuch blocks ke liye galat hai aur phir baaki sabke liye sahi, kyunki ends badhte hain. "`s ≤ r + 1`" pehle kuch blocks ke liye sahi hai aur phir baaki sabke liye galat, kyunki starts badhte hain. Dono sirf beech ke lagataar blocks ke 1 run par sahi hain. Booking se judne wale blocks sorted order me bina chhed ka ek run hain.

To plan ye hai: run ka pehla block dhoondho, phir aage chalo jab tak koi block `r + 1` ke baad shuru na ho.

**Step 3: run kahan shuru hota hai?** Zyaadatar galat solutions yahin galti karte hain, isliye dheere chalte hain. Hum blocks ko start se end ke ek sorted map me rakhte hain: C++ me `map<long long, long long>`, Java me `TreeMap<Long, Long>`.

`upper_bound(l)` wo pehla block deta hai jiska start `l` se **bada** hai. Usse pehle ka har block `l` par ya usse pehle shuru hota hai. Kya aisa block jud sakta hai? Haan, agar uska end `l − 1` ya usse aage tak pahunche. Example 3 me block `[10, 20]` `l = 15` se pehle shuru hota hai par 20 par khatam hota hai, isliye wo `[15, 25]` se judta hai.

Pehle ke kitne blocks jud sakte hain? **Zyada se zyada 1: aakhri wala, `upper_bound(l)` se theek pehle.** Use `[s, f]` kaho. Usse pehle ka koi bhi block `s − 1` se pehle khatam hota hai, to wo `l − 1` se bhi pehle khatam hota hai, kyunki `s ≤ l`. Wo booking tak nahi pahunch sakta.

To run ka pehla block ye hai:

- `upper_bound(l)` se theek pehle wala block, agar wo hai aur uska end kam se kam `l − 1` hai;
- warna khud `upper_bound(l)` (jo map ka end bhi ho sakta hai, matlab koi block nahi judta).

C++ me:

```cpp
auto it = blocks.upper_bound(l);
if (it != blocks.begin() && prev(it)->second >= l - 1)
    --it;
```

`prev(it)` se pehle hume `it != blocks.begin()` check karna hi hai. `begin()` ka `prev` lena undefined behaviour hai. Khaali map me `begin()` aur `end()` same hain, aur wahi check hume tab bhi safe rakhta hai.

**`lower_bound` kyun nahi, `upper_bound` kyun?** Ek aise block ke baare me socho jo theek `l` par shuru hota hai. `lower_bound(l)` us par utarta, `upper_bound(l)` uske baad utarta hai. `upper_bound` ke saath `l` par shuru hone wala block "theek pehle wala" block hai, aur step back use pakad leta hai (uska end kam se kam `l` hai, to kam se kam `l − 1`). `lower_bound` ke saath tumhe alag step-back test chahiye hota. Dono ko sahi banaya ja sakta hai. Hum `upper_bound` use karte hain kyunki tab "`l` par ya usse pehle shuru hone wala aakhri block" hamesha `prev(it)` hai, jo Java ke `floorEntry(l)` wala hi idea hai.

**Step 4: aage chalo aur mitao.** `it` se, jab tak block zyada se zyada `r + 1` par shuru hota hai, wo judta hai. Hum booking ko badha kar use cover karte hain, uske seconds total se nikaalte hain, aur use map se erase karte hain:

```cpp
while (it != blocks.end() && it->first <= r + 1) {
    l = min(l, it->first);
    r = max(r, it->second);
    total -= it->second - it->first + 1;
    it = blocks.erase(it);
}
blocks.emplace_hint(it, l, r);
total += r - l + 1;
```

`it = blocks.erase(it)` ko dekho. C++ me `erase(it)` us node ko khatam kar deta hai jis par `it` point karta hai. Uske baad `it` **invalidated** hai: use use karna, `++it` se bhi, undefined behaviour hai. Program chalta hua lag sakta hai, kachra print kar sakta hai, ya crash ho sakta hai. C++11 se `map::erase` mitaye gaye element ke baad wale element ka iterator lautata hai, isliye `it = blocks.erase(it)` 1 safe step me mitata bhi hai aur aage bhi badhta hai. `set` ya `map` par chalte hue erase karne ka yahi standard tareeka hai.

Loop ke andar `r` kyun update karte hain? Run ka aakhri block booking ke aage nikal sakta hai. Example 3 me `[15, 25]` `[10, 20]` se judta hai, aur merged block `[10, 25]` hai. Agar koi block `r` ke baad khatam hota, to merged block ko bhi wahin khatam hona chahiye. Kya badhta hua `r` loop se aur blocks dikhwata hai? Wo sirf aisa block jod sakta tha jo zyada se zyada `new r + 1` par shuru ho, par `new r` run ke ek block ka end hai, aur agla block usse kam se kam 2 seconds baad shuru hota hai. To run dono tarah usi jagah rukta hai. Tum kaise bhi socho, loop sahi hai.

`l = min(l, it->first)` kyun? Sirf run ka pehla block `l` se pehle shuru ho sakta hai: wahi jis par hum peeche gaye. Har baar minimum lena special case se aasaan hai.

Loop ke baad `it` run ke baad wale pehle block (ya end) par point karta hai. Merged block theek usse pehle jaata hai, isliye `emplace_hint(it, l, r)` use amortised O(1) me daalta hai. `blocks[l] = r` bhi chalta hai, O(log n) me.

**Step 5: total, hamesha up to date.** Hum total kabhi shuru se nahi ginte. Har mitaya gaya block apni length nikaalta hai, aur merged block apni length daalta hai. Kyunki blocks kabhi overlap nahi karte, total bas unki lengths ka jod hai. Block ginti seedha `blocks.size()` hai.

Chalo ise Example 1 par chalaate hain. Map khaali shuru hota hai aur total 0 hai.

- `1 3`: map khaali hai, to na step back na walk. `[1, 3]` daalo. Total 3. `1 3` print karo.
- `10 12`: `upper_bound(10)` end hai. Pehle wala block `[1, 3]` hai. Kya `3 ≥ 9`? Nahi. Walk nahi. `[10, 12]` daalo. Total 6. `2 6` print karo.
- `5 8`: `upper_bound(5)` `[10, 12]` hai. Pehle wala block `[1, 3]`: kya `3 ≥ 4`? Nahi, second 4 khaali hai. Walk: kya `[10, 12]` zyada se zyada 9 par shuru hota hai? Nahi. `[5, 8]` daalo. Total 10. `3 10` print karo.
- `4 4`: `upper_bound(4)` `[5, 8]` hai. Pehle wala block `[1, 3]`: kya `3 ≥ 3`? Haan. Peeche jao. Walk: `[1, 3]` zyada se zyada 5 par shuru hota hai: mitao, total 7, `l = 1`. `[5, 8]` zyada se zyada 5 par shuru hota hai: mitao, total 3, `r = 8`. `[10, 12]` 10 par shuru hota hai, 9 se zyada: ruko. `[1, 8]` daalo. Total 3 + 8 = 11. `2 11` print karo.
- `9 9`: `upper_bound(9)` `[10, 12]` hai. Pehle wala block `[1, 8]`: kya `8 ≥ 8`? Haan. Peeche jao. Walk: `[1, 8]` (total 3) aur `[10, 12]` (total 0) mitao. `[1, 12]` daalo. Total 12. `1 12` print karo.

Saari 5 lines match karti hain.

**Ye sahi kyun hai?** Hum ek invariant rakhte hain: har booking ke baad map me ab tak ki bookings ke theek wahi busy blocks hain, sorted, koi 2 overlap ya touch nahi karte, aur `total` unki lengths ka jod hai.

- Shuru me map khaali hai aur total 0 hai. Sahi.
- Nayi booking ke liye naye busy blocks ye hain: purane blocks jo usse nahi judte, bina badle, aur 1 block jo booking aur usse judne wale har block se bana hai. Steps 2 aur 3 dikhate hain ki judne wale blocks theek wahi run hain jo hum mitaate hain. Merged block run aur booking ke sabse chhote start se sabse bade end tak cover karta hai, andar bina gap ke, kyunki har tukda booking se judta hai. Wo map me bache kisi block se nahi judta, kyunki wo merged range ke saath bhi join test me fail hue (run dono tarah wahin rukta hai). To invariant phir sahi hai.

**Ye kitna tez hai?** Har booking 1 `upper_bound`, zyada se zyada 1 step back, 1 insert aur kuch erases karti hai. Sirf erases bade ho sakte hain: 1 booking hazaaron blocks nigal sakti hai. Par har booking **theek 1 block banati hai**, aur ek block sirf ek baar mit sakta hai. To saari `n` bookings me kul milakar zyada se zyada `n` erases hain. Ye **amortised** analysis hai: 1 booking mehngi ho sakti hai, par mehngi wali ka kharcha un sasti bookings ne chuka diya jinhone blocks banaye. Poora run O(n log n) hai, har map operation O(log n).

> **Note:** "Har element ek baar daala jaata hai aur zyada se zyada ek baar mitaya jaata hai" yaad rakhne layak pattern hai. Jab bhi loop ke andar ka loop sirf cheezein hatata hai, removals ko har outer step par nahi, poore run par gino.

**Types.** Seconds `int` me aate hain, par hum unhe phir bhi `long long` (Java `long`) me padhte hain, taaki `r − l + 1` aur lengths ka har jod bina casts ke 64 bits me ho. Total 4000000001 ho sakta hai.

**Java: `floorEntry`, `tailMap` aur `Iterator.remove()`.**

```java
long from = l;
Map.Entry<Long, Long> before = blocks.floorEntry(l);
if (before != null && before.getValue() >= l - 1)
    from = before.getKey();
Iterator<Map.Entry<Long, Long>> it = blocks.tailMap(from, true).entrySet().iterator();
while (it.hasNext()) {
    Map.Entry<Long, Long> e = it.next();
    long s = e.getKey(), f = e.getValue();
    if (s > r + 1) break;
    l = Math.min(l, s);
    r = Math.max(r, f);
    total -= f - s + 1;
    it.remove();
}
blocks.put(l, r);
```

`floorEntry(l)` wo block hai jiska start zyada se zyada `l` aur sabse bada hai: C++ ke `prev(upper_bound(l))` wala hi block. Jab aisa koi na ho to wo `null` lautata hai, isliye `getValue()` call karne se pehle use check karo. `tailMap(from, true)` un blocks ka live view hai jo `from` par ya baad me shuru hote hain. Uske iterator se hataana khud `blocks` se hataata hai.

`blocks.remove(s)` kyun nahi, `it.remove()` kyun? Jab iterator `TreeMap` par chal raha ho, us iterator ke alawa kisi aur tarah map badalna agle `it.next()` par `ConcurrentModificationException` phenkta hai. `it.remove()` `it = erase(it)` ka Java roop hai.

Keys aur values `Long` objects hain. `before.getValue() >= l - 1` compare karne se pehle `Long` ko `long` me unbox karta hai, jo hume chahiye. 2 `Long` objects ke beech `==` se saavdhaan raho: wo values nahi, references compare karta hai. Hum yahan aisa kabhi nahi karte.

**Python aur JavaScript: 2 sorted lists.** Dono languages ki standard library me sorted map nahi hai. Hum `starts` aur `ends` ko same order me 2 lists ki tarah rakhte hain. `bisect_right(starts, l)` `upper_bound` hai. Run slice `i..j` hai, jo `del starts[i:j]` se hataya jaata hai aur 1 insert se badla jaata hai. List me insert karne se uske baad ke elements khisakte hain, isliye worst case me 1 booking O(n) leti hai. `n = 4 · 10^4` ke saath wo khiskaana ek tez memory copy hai, aur hamara sabse bada test aadhe second se kam me chalta hai. Python ints kabhi overflow nahi hote. JavaScript me har value 4 · 10^9 + 2 se neeche rehti hai, 2^53 se bahut neeche, isliye saada `Number` exact hai.

**C: Fenwick tree.** C me bhi sorted map nahi hai. Har block kisi booking ke `l` par shuru hota hai, isliye C reference pehle saari bookings padhta hai, alag `l` values sort karta hai, aur ek Fenwick tree rakhta hai jo mark karta hai ki unme se kaun abhi block shuru karta hai. "Sorted order me `t`-th start" tab ek O(log n) search hai, jo `l` se pehle wala block aur aage ki walk dono deta hai.

### Lalchaane wale galat mod

**Galat mod 1: walk `upper_bound(l)` se shuru karo aur kabhi peeche mat jao.** Ye natural lagta hai: "jo blocks maayne rakhte hain wo meri booking par ya uske baad shuru hote hain".

**Lekin ye galat jawab deta hai!** Example 3 me `[15, 25]` tab aati hai jab map me `[10, 20]` aur `[30, 40]` hain. `upper_bound(15)` `[30, 40]` hai, jo 26 ke baad shuru hota hai, isliye walk kuch nahi jodti aur `[15, 25]` 3rd block ki tarah andar jaati hai. Program `2 27` ki jagah `3 33` print karta hai. Seconds 15 se 20 do baar gine jaate hain. Example 1 me yahi bug `4 4` aane par `[1, 3]` ko akela chhod deta hai aur `2 11` ki jagah `3 11` print karta hai.

**Galat mod 2: sirf shared second par jodo.** Tests ko `f ≥ l` aur `s ≤ r` likhna aam overlap check jaisa lagta hai. "Kya 2 ranges ek second share karti hain" ke liye ye sahi check hai, par is samasya ke liye nahi. Poore seconds me `[1, 3]` aur `[4, 4]` ke beech koi khaali second nahi bachta. Example 1 par ye bug `4 11` aur `5 12` print karta hai: totals sahi hain, par block ginti galat. Total sahi reh jaata hai kyunki touch karne wale blocks koi second share nahi karte.

**Galat mod 3: `int` total.** Saare inputs `int` me aate hain, isliye `int total` theek lagta hai. Example 2 par 2nd line ko 4000000001 chahiye. Java me `int` chupchaap wrap ho kar −294967295 print karta hai. C++ me signed overflow undefined behaviour hai, aur practice me wahi galat number milta hai. 1 block bhi overflow kar sakta hai: `[−2 · 10^9, 147483647]` ke liye `r − l + 1` theek 2^31 = 2147483648 hai, `int` ki capacity se 1 zyada.

**Galat mod 4: erase karo, phir iterator badhao.** C++ me `blocks.erase(it); ++it;` likhna aise node ka iterator use karta hai jo ab hai hi nahi. Ye undefined behaviour hai. Ye chhote tests pass kar sakta hai aur bade tests par random tarah fail. Hum iska test nahi karte, kyunki undefined behaviour do baar ek jaisa fail nahi hota. Bas hamesha `it = blocks.erase(it)` likho.

**Galat mod 5: har block par chalo.** Upar wala smart brute force. Ye sahi hai, par kabhi na judne wali 4 · 10^4 bookings ke saath ye lagbhag 8 · 10^8 visits karta hai. Kai alag blocks wale hamare tests ise TLE se pakadte hain.

> **Note:** Touching rule `l ≤ f + 1` un poore-number ranges ka hai jinke dono ends shaamil hain. Half-open ranges `[l, r)` ke liye, jaise is chapter ki pehle wali booking clerk samasya, `[1, 3)` aur `[3, 5)` touch karti hain aur rule `l ≤ f` ban jaata hai. Test likhne se pehle hamesha poochho ki tumhare paas kaun si range hai.

## Code likho

Plan saaf hai, isliye code chhota hai. Pehle sanity checks:

- Kya walk `upper_bound(l)` se 1 block pehle shuru hoti hai jab us block ka end kam se kam `l − 1` ho?
- Kya C++ me `prev(it)` se pehle `it != begin()` check hota hai, aur Java me `before != null`?
- Kya loop tab tak chalta hai jab tak block zyada se zyada `r + 1` par shuru ho, taaki touch karne wale blocks judein?
- Kya C++ me har block `it = erase(it)` se, aur Java me `it.remove()` se mitaya jaata hai?
- Kya `r − l + 1` aur total 64-bit hain (`long long`, `long`)?
- Kya fast readers minus sign sambhalte hain?

[[code-tabs]]

C++ aur Java code line by line match karte hain: `l` se pehle wala block dhoondho, agar wo `l − 1` tak pahunche to peeche jao, `r + 1` ya usse pehle shuru hone wala har block mitaate hue aage chalo, merged block daalo, size aur total print karo. Python aur JavaScript yahi 2 sorted lists ke saath karte hain, aur C starts par ek Fenwick tree ke saath.

> **Note:** C++ me `std::map` ke liye `blocks.size()` O(1) hai, aur Java `TreeMap` ke liye `size()` bhi. Hum ise har baar bina fikar print karte hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain. Starts aur ends ki 2 lists dekho, aur dekho ki booking `4 4` kaise `[1, 3]` par peeche jaati hai aur phir 2 blocks nigal leti hai.

[[visual:merge-blocks-dry-run]]

Pehli 3 bookings bina step back ke andar jaati hain, kyunki har ek se pehle wala block bahut jaldi khatam hota hai. `4 4` ke liye pehle wala block `[1, 3]` hai, jo 3 = `l − 1` par khatam hota hai. Walk wahan se shuru hoti hai, `[1, 3]` aur `[5, 8]` nigalti hai, aur `[10, 12]` par rukti hai. `9 9` ke liye `[1, 8]` aur `[10, 12]` ke saath yahi hota hai. Aakhri line `1 12` hai.

**Time complexity:** O(n log n). Har booking 1 search aur 1 insert karti hai, har ek O(log n). Poore run me har block zyada se zyada ek baar mitta hai, isliye saare erases milkar O(n log n) lete hain. `n = 4 · 10^4` ke liye ye 10^6 basic steps se kam hai. Rescanning tareeke ko 8 · 10^8 tak chahiye.

**Space complexity:** map ke liye O(n), jo zyada se zyada `n` blocks rakhta hai.

Dilchasp baatein:

- **History nahi, merged shakal rakho.** Raw bookings kisi bhi tarah overlap kar sakti hain. Blocks kabhi overlap ya touch nahi karte, aur yahi order har search ko ek `upper_bound` bana deta hai.
- **Left ka sirf 1 block maayne rakh sakta hai.** Kyunki blocks kabhi touch nahi karte, `l` se theek pehle wale block se pehle ka sab bahut jaldi khatam hota hai. "Pehle wala padosi check karo" ka ye step is chapter ki nearest-value samasyaon me bhi aata hai.
- **Join test 2 comparisons ka jod hai.** `s ≤ r + 1` aur `f ≥ l − 1`. `+ 1` aur `− 1` hi "overlap" aur "overlap ya touch" ka poora farak hain.
- **Amortised kharcha har step ke worst case ko harata hai.** 1 booking hazaaron blocks mita sakti hai, phir bhi poora run tez hai, kyunki har block zyada se zyada ek baar marta hai.

Humne ise kaise test kiya:

- Brute force ne, jo saari bookings sort karke sweep karta hai, har chhota test check kiya.
- 0 se 40 tak ke seconds wale chhote tests me bahut overlaps, touches aur repeats hain.
- "Touch" tests zyaadatar bookings ko block ke theek baad shuru ya theek pehle khatam karwaate hain, isliye `+ 1` rule lagbhag har line tay karta hai.
- "Back" tests zyaadatar bookings ko maujood block ke andar shuru karte hain, jo chhoota hua step back pakadta hai.
- "Wide" tests me range ke dono siron ke paas lambi bookings hain, isliye total 2^31 − 1 paar karta hai.
- "Disjoint" tests kabhi nahi judte, isliye ek saath 4 · 10^4 tak blocks hote hain. Wo rescanning tareeke ko TLE se pakadte hain.
- "Sweep" tests kai chhote blocks ko kabhi kabhaar aane wali lambi bookings ke saath milaate hain jo ek saath saikdon blocks nigal leti hain.

Aam galtiyan:

- `l` se pehle shuru hone wala block bhool jaana.
- Sirf overlap par jodna, touch par nahi.
- Total ya block length `int` me rakhna.
- C++ me `blocks.erase(it); ++it;` se mitaana.
- Java iterator loop ke andar `blocks.remove(...)` call karna, jo `ConcurrentModificationException` phenkta hai.
- Jab `it` `begin()` ho tab `prev(it)` call karna.

Is chapter ki related samasyayein: `booking-conflict-check` (ranges ka wahi sorted map, par clash ka matlab merge nahi, reject hai) aur `timeline-map-events` (time se keyed sorted map, order me padha gaya).

Interview follow-ups:

- **Agar bookings ke beech koi poochhe "kya second `x` busy hai?"** `upper_bound(x)` lo, 1 block peeche jao, aur check karo ki wo hai aur uska end kam se kam `x` hai. O(log n).
- **Agar bookings cancel bhi ho sakein?** Tab blocks kaafi nahi batate, kyunki ek second 2 bookings ke paas ho sakta hai. Iski jagah har second range ki bookings ki ginti rakho. Ek segment tree jo "kitne seconds ki ginti 0 hai" rakhta hai, dono dishaayein sambhalta hai.
- **Agar har booking ke baad sabse lamba block bhi chahiye?** Map ke saath block lengths ka ek `multiset` rakho. Har nigle gaye length ki 1 copy `erase(find(len))` se mitao, `erase(len)` se nahi, jo har copy hata deta. Merged length daalo aur sabse badi end se padho.
- **Agar ranges half-open `[l, r)` hon?** Join test me `l − 1` aur `r + 1` ko `l` aur `r` se badlo. Tab `[1, 3)` aur `[3, 5)` merge ho kar `[1, 5)` bante hain.
- **Agar saari bookings pehle se pata hon?** Unhe ek baar sort karke sweep karo, jo brute force sirf ek baar chalana hai: bina map ke O(n log n). Map wo keemat hai jo tum online jawab dene ke liye chukaate ho.

**Revision card:** block start se end ka map; `it = upper_bound(l)`, agar `prev(it)->second >= l − 1` to 1 peeche jao; jab tak `it->first <= r + 1`, `l` aur `r` badhao, length ghatao, `it = erase(it)`; merged block daalo; har block ek baar mitta hai, isliye O(n log n); total 64 bits me.

**Bookings nahi, blocks rakho: 1 block peeche jao, it = erase(it) se run nigal lo, aur har block ko zyada se zyada ek baar marne do.**
