## Samasya

**Painters gali ke metres `[l, r)` ko `c` rupaye prati metre me paint karne ka offer dete hain. `[0, L)` ka har metre us sabse saste painter ko jaata hai jo use dhakta ho. Kul kharch print karo, ya `-1` agar kisi metre ka koi offer nahi.**

```text
Input        Output
2            31
10 4         -1
0 6 5
2 8 3
5 10 4
7 9 1
4 2
0 2 5
3 4 1
```

Pehli gali me sabse sasta painter raaste me badalta hai: `[0, 2)` ke liye 5 rupaye, `[2, 7)` ke liye 3, `[7, 9)` ke liye 1 aur `[9, 10)` ke liye 4. Ye `10 + 15 + 2 + 4 = 31` hai. Doosri gali me metre 2 ka koi offer nahi, to gali poori nahi ho sakti: `-1`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan poochho: "kya poori gali paint honi chahiye?" (haan, warna `-1`), "kya ek metre painters me baanta ja sakta hai?" (zaroorat nahi: metre ek painter ko jaata hai, sabse saste ko) aur "bill kitna bada ho sakta hai?" (`10^10`, to 64-bit). Aakhri jawab tumhe us galat jawab se bachaata hai jo sirf sabse bade tests par dikhta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Gali **`[0, L)`** hai: metres `0` se `L - 1`.
- Offer `l r c` metres **`[l, r)`** ko **`c` rupaye prati metre** par dhakta hai.
- Offers **overlap** kar sakte hain. Kai offers se dhaka metre **sabse saste** ko jaata hai.
- Jawab saare metres par us metre ki sabse sasti keemat ka **jod** hai.
- Agar **koi bhi** metre kisi offer se nahi dhaka, to **`-1`** print karo.

Chalo jawab ko formula me likhte hain, kyunki ye batata hai ki kya nikaalna hai:

```text
total = sum over metres m in [0, L) of  min { c : l <= m < r }
```

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```python
def cheapest_paint(length, offers):
    # offers: a list of (l, r, c), in any order
    # return: the sum over metres of the cheapest covering c, or -1 if a metre has no offer
    ...
```

Andar ka hissa abhi nahi pata. Par ye pata hai ki ye ek gali leta hai aur ek number lautata hai.

### Input ke baare me sawaal

- Kya gali me ek hi offer ho sakta hai? **Haan**, `n ≥ 1`.
- Kya offers gali ke andar rehte hain? **Haan**, `0 ≤ l < r ≤ L`.
- Kya offers sorted hain? **Nahi.**
- Kya do offers barabar ho sakte hain, ya same keemat ke? **Haan.**
- Numbers kitne bade hain? `L` **`10^6` tak**, `c` **`10^4` tak**.
- Kitne offers? **Saari galiyon me milakar `3 · 10^4` tak.**

### Overlap karne wale offers ke baare me sawaal

- Agar do offers ek metre dhakte hain, kya us metre par dono use kar sakte hain? **Zaroorat nahi**: metre ek painter ko jaata hai, aur sasta wala kabhi bura nahi.
- Kya painter ko apni poori range paint karni padti hai? **Nahi.** Offer ek keemat hai, kaam nahi; painter ko uske kuch metres mil sakte hain, ya ek bhi nahi.
- Kya farak padta hai ki bagal wala metre kisne paint kiya? **Nahi.** Har metre akela tay hota hai, isi se upar wala formula ek seedha jod hai.

### Output ke baare me sawaal

- Kya jawab `-1` ho sakta hai? **Haan**, agar koi metre nahi dhaka.
- Jawab kitna bada ho sakta hai? **`10^6 · 10^4 = 10^10` tak**. Ye `2147483647`, sabse bade 32-bit `int`, se upar hai, to total `long long` ya `long` hona chahiye.
- Kya jawab 0 ho sakta hai? **Nahi**: har keemat kam se kam 1 hai aur gali me kam se kam 1 metre hai.

> **Note:** Overflow bugs sabse chupke bugs hain. Java `int` `2147483647` par crash nahi hota; wo ghoom kar negative number ban jaata hai aur tumhara program use bina jhijhak print kar deta hai. Jab products ka jod bada ho sakta ho, to seema likho (`10^6 · 10^4`) aur loop likhne se pehle type chuno.

Ab hume input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

```text
L = 5, offers: 0 5 7                 ->  35
```

**Kyun ye example?** Jawab wala sabse aasan case: ek painter sab dhakta hai, to kharch `5 · 7` hai.

```text
L = 6, offers: 0 3 1 | 3 6 7 | 0 6 5   ->  3 + 15 = 18
```

**Kyun ye example?** Sasta painter `0 3 1` metre 3 par rukta hai, theek wahan jahan `3 6 7` shuru hota hai. Metres 3, 4 aur 5 ke liye sasta offer **khatam** hai, to wahan sabse achhi keemat 5 hai, 1 nahi. Ye hand-over ka jaal hai: `r` par khatam hone wala offer metre `r` ko nahi dhakta.

```text
L = 4, offers: 0 2 5 | 3 4 1            ->  -1
```

**Kyun ye example?** Metre 2 ka koi offer nahi. Baaki sab dhaka hone ke baad bhi jawab `-1` hai.

Haath se chalane ke liye hum pehla sample lenge: usme sabse sasta painter chaar baar badalta hai, ek offer tab shuru hota hai jab doosra chal raha hai, aur kuch offers khatam hote hain jab baaki chalte rehte hain.

Kuch observations:

- Do padosi "event points" (koi `l` ya `r`) ke beech, metre ko dhakne wale offers ka set nahi badalta, to sabse sasti keemat bhi nahi badalti.
- To gali zyada se zyada `2n + 1` **tukdon** me bant jaati hai, har ek ki ek keemat.
- Jawab tukdon par `price · length` ka jod hai.

### Brute force

Chalo index 0 se shuru karke sabse seedha kaam karte hain: har metre ke liye har offer dekho aur jo use dhakta ho unme sabse sasta lo.

Pehli gali, metre 0: offer `0 6 5` use dhakta hai; `2 8 3` nahi (2 > 0); `5 10 4` nahi; `7 9 1` nahi. Sabse sasta 5. Metre 1: wahi, 5. Metre 2: `0 6 5` aur `2 8 3`: sabse sasta 3. Aur aise hi metre 9 tak.

```python
total = 0
for m in range(L):
    costs = [c for (l, r, c) in offers if l <= m < r]
    if not costs: return -1
    total += min(costs)
```

Ye sahi hai, par ye `L · n` checks karta hai: `10^6 · 3 · 10^4 = 3 · 10^10` tak. Koi ummeed nahi, ek second ki time limit ke baare me sochne se pehle hi.

Ek samajhdaar brute force tukde use karta hai. Gali ko `0`, `L`, aur har `l` aur `r` par kaato. Har tukde me har offer ek baar dekho:

```text
piece     offers covering it            cheapest   cost
[0, 2)    0 6 5                         5          10
[2, 5)    0 6 5, 2 8 3                  3          9
[5, 6)    0 6 5, 2 8 3, 5 10 4          3          3
[6, 7)    2 8 3, 5 10 4                 3          3
[7, 8)    2 8 3, 5 10 4, 7 9 1          1          1
[8, 9)    5 10 4, 7 9 1                 1          1
[9, 10)   5 10 4                        4          4
```

Total `10 + 9 + 3 + 3 + 1 + 1 + 4 = 31`. Sahi. Ye chhote tests ke liye hamara checker hai. Par ye phir bhi har tukde ke liye har offer dekhta hai: lagbhag `6 · 10^4` tukde guna `3 · 10^4` offers, `1.8 · 10^9` checks. Hamare anti tests me `3 · 10^4` offers wali galiyan theek ise rokne ke liye hain.

Kaunse tez dabbe ka nishana le sakte hain?

- `O(n log n)`: offers ko start se **sort** karo, aur chalte offers ko ek **heap** me rakho, taaki sabse sasta hamesha upar ho.
- `O(L α(L))`: offers ko **keemat** se sort karo aur har ek ke bina paint metres paint karo, paint ho chuke metres ko "agla bina paint metre" structure se chhodte hue. Ise baad me dekhenge.

Upar ki table har tukde ka mukhya sawaal dikhati hai: "jo offers shuru ho chuke aur abhi khatam nahi hue, unme sabse sasta kaun?" Ye **badalte set par minimum** hai, theek min-heap ka kaam.

### Optimal

Offers ko `l` se sort karo. Gali par ek position `x` ke saath chalo, 0 se shuru. Jo offers **shuru** ho chuke (`l <= x`) unke `(c, r)` ka ek min-heap rakho.

Har kadam par:

1. Har wo offer daalo jiska `l <= x` hai aur jo abhi heap me nahi.
2. Heap ke upar ke **khatam** ho chuke offers phenko: jab tak top ka `r <= x` hai, use nikaalo. (`r == x` wala offer metre `x` ko nahi dhakta.)
3. Agar heap khaali hai, to metre `x` ko koi nahi dhakta: `-1` lautao.
4. Top `(c, r)` metre `x` ko dhakne wala sabse sasta offer hai. Ye tab tak sabse sasta rehta hai jab tak ye `r` par khatam na ho, ya koi **naya** offer shuru na ho (wo sasta ho sakta hai). To kadam `nxt = min(r, next start, L)` par khatam hota hai.
5. `c · (nxt - x)` jodo aur `x = nxt` karo.

Sirf **top par** kyun phenkte hain? Jo offers khatam ho chuke par heap me neeche baithe hain wo koi nuksaan nahi karte: wo sabse saste nahi, to hum unhe kabhi use nahi karte. Jab unme se koi baad me upar aata hai, kadam 2 use hata deta hai. Ise **lazy deletion** kehte hain, aur ye hume heap me purane offers dhoondhne se bachaata hai.

Chalo pehli gali par index 0 se haath se chalaate hain. `l` se sort karke: `0 6 5 | 2 8 3 | 5 10 4 | 7 9 1`.

```text
x   pushed          popped (r <= x)     top (c, r)   next start   nxt   cost added   total
0   (5, 6)          -                   (5, 6)       2            2     5 · 2 = 10   10
2   (3, 8)          -                   (3, 8)       5            5     3 · 3 = 9    19
5   (4, 10)         -                   (3, 8)       7            7     3 · 2 = 6    25
7   (1, 9)          -                   (1, 9)       none         9     1 · 2 = 2    27
9   -               (1, 9), (3, 8)      (4, 10)      none         10    4 · 1 = 4    31
```

Jawab 31 hai. Aakhri row dekho: `x = 9` par top `(1, 9)` khatam ho chuka (`9 <= 9`), to wo jaata hai; agla top `(3, 8)` aur pehle khatam hua tha aur wo bhi jaata hai. Offer `(5, 6)` abhi bhi heap me kahin hai, khatam, par top par nahi, to hum use kabhi nahi chhoote. Naya top `(4, 10)` aakhri metre paint karta hai.

Doosri gali, sort karke: `0 2 5 | 3 4 1`.

```text
x   pushed          popped (r <= x)     top (c, r)   next start   nxt   cost added   total
0   (5, 2)          -                   (5, 2)       3            2     5 · 2 = 10   10
2   -               (5, 2)              empty        -            -     -            -1
```

`x = 2` par akela shuru hua offer khatam ho chuka aur agla 3 par shuru hota hai. Metre 2 nahi dhaka: `-1`.

```python
def cheapest_paint(length, offers):
    offers.sort()
    heap = []
    i = x = total = 0
    while x < length:
        while i < len(offers) and offers[i][0] <= x:
            heapq.heappush(heap, (offers[i][2], offers[i][1]))
            i += 1
        while heap and heap[0][1] <= x:
            heapq.heappop(heap)
        if not heap:
            return -1
        c, r = heap[0]
        nxt = min(r, offers[i][0] if i < len(offers) else length, length)
        total += c * (nxt - x)
        x = nxt
    return total
```

> **Note:** Kadam 4 ko **agle start** par bhi rukna chahiye. Agar wo sirf `r` par rukta, to pehli gali me `x = 2` se kadam 3 ki keemat par 8 tak chalta, aur 7 par shuru hone wala 1 rupaye ka painter kabhi use nahi hota. Ek kadam tabhi tak chal sakta hai jab tak "sabse sasta" wale sawaal me kuch badal na sake.

Heap kyun, sirf "ab tak sabse sasta" ka ek variable kyun nahi? Kyunki sabse sasta offer **khatam** ho sakta hai, aur tab hume doosra sabse sasta chahiye, aur uske baad shayad teesra. Ek variable unhe bhool jaata hai. Sorted list unhe yaad rakhti, par list ke beech me daalna `O(n)` leta hai. Heap sabse chhota `O(1)` me deta hai aur daalna ya nikaalna `O(log n)` me, jo theek wahi mel hai jo is sweep ko chahiye. C++ me `multiset` ya Java me `TreeMap` bhi chalega, lazy deletion ki jagah asli deletion ke saath; heap bas sabse halka auzaar hai.

**Barabar keematon** ka kya? Agar do chalte offers ki keemat same hai, to farak nahi padta ki top par kaun hai: prati metre kharch same hai. Heap `(c, r)` pairs milaata hai, to barabar keematon me jo pehle khatam hota hai wo upar hai. Isse bas ek kadam thoda pehle khatam hota hai, aur agla kadam usi keemat se chalta hai. Total nahi badalta.

Kadmon ki ginti chhoti kyun hai? Har kadam ek `r` par, agle start par, ya `L` par khatam hota hai. Har start ek kadam ko sirf ek baar khatam kar sakta hai (uske baad `i` aage nikal chuka). Har offer ka `r` kadam tabhi khatam karta hai jab wo offer top par ho, aur kadam ke baad `x = r`, to offer turant nikal jaata hai. To zyada se zyada `2n + 1` kadam hain. Har daalna aur nikaalna `O(log n)` hai, aur har offer ek baar daala aur zyada se zyada ek baar nikaala jaata hai. Kul `O(n log n)`, plus sort.

Jawab sahi kyun hai? Ek kadam ke andar, `x` se `nxt` tak, shuru hue offers ka set nahi badalta (`nxt` se pehle koi naya start nahi), aur top offer kadam ka har metre dhakta hai (wo `r ≥ nxt` par khatam hota hai). Har doosre shuru hue offer ki keemat, jo in metres ko dhakta hai, top ki keemat se kam nahi, kyunki heap keemat se ordered hai, aur andar ke khatam ho chuke offers kuch nahi dhakte. To top ki keemat kadam ke har metre ki theek sabse sasti keemat hai.

Chalo hand-over wala example bhi chalaate hain, `L = 6` aur `0 3 1 | 3 6 7 | 0 6 5`. `l` se sort karke ye `0 3 1 | 0 6 5 | 3 6 7` hai. `x = 0` par hum `(1, 3)` aur `(5, 6)` daalte hain; top `(1, 3)` `min(3, next start 3, 6) = 3` tak paint karta hai: kharch 3. `x = 3` par hum `(7, 6)` daalte hain; top `(1, 3)` ka `3 <= 3` hai, to wo nikalta hai; naya top `(5, 6)` 6 tak paint karta hai: kharch 15. Total 18. Test `r <= x` hi 1 rupaye wale painter ko theek sahi metre par hataata hai.

### Another way: cheapest painter first

Ek doosra sahi tareeka bhi jaanne layak hai, kyunki ye samasya ko doosri taraf se sochta hai. Offers ko **keemat** se sort karo. Sabse saste se sabse mehenge tak chalo, aur har offer ko uski range ke wo saare metres do jo abhi kisi ne nahi liye. Tab metre ka pehla painter hi uska sabse sasta painter hai, to total sahi hai. Aakhir me, agar koi metre bina paint ke bacha, to jawab `-1` hai.

Pehli gali par, keemat se sort karke: `7 9 1 | 2 8 3 | 5 10 4 | 0 6 5`. 1 rupaye wala offer metres 7 aur 8 leta hai (kharch 2). 3 rupaye wala offer metres 2 se 6 leta hai, 7 chhod kar (kharch 15). 4 rupaye wala offer sirf metre 9 leta hai, kyunki 5 se 8 le liye gaye (kharch 4). 5 rupaye wala offer metres 0 aur 1 leta hai (kharch 10). Total 31, sweep jaisa hi, jo achha sanket hai ki dono tareeke sahi hain.

Seedhe-seedhe karne par har offer apni poori range par chalta hai, `O(L)` prati offer. Iska ilaaj ek "agla bina paint metre" array `nxtFree` hai, jahan `nxtFree[m]` `m` par ya uske baad ke pehle free metre ki taraf ishaara karta hai. Metre `m` paint karne ke baad `nxtFree[m] = m + 1` karo, aur pointers ko path compression ke saath follow karo, jaise disjoint-set union me. Tab har metre ek baar paint hota hai aur baad ki chhalaangein lagbhag muft hain: kul `O(L α(L) + n log n)`. Ye pyaari trick hai, par ise `L` size ka array chahiye, aur heap sweep ko nahi.

Ab kuch galat raaste dekhte hain, kyunki har ek wo galti hai jo seekhne wale sach me karte hain.

**Galat raasta 1: sirf `r < x` par nikaalna.** Ye `r <= x` jaisa hi dikhta hai. `0 3 1 | 3 6 7 | 0 6 5` par `x = 3` par sasta offer `(1, 3)` top par reh jaata hai, aur code un metres ke liye 1 rupaya leta hai jinhe wo dhakta nahi. Kadam kaise kaata gaya hai is par nirbhar karta hai ki ye galat keemat leta hai ya bilkul aage nahi badhta. **Seekh: half-open offer `[l, r)` metre `r` par pehle hi khatam ho chuka.**

**Galat raasta 2: total ko `int` me rakhna.** Doosre sample me ek akela offer `0 1000000 9999` `9999000000` ka hai. Java `int` use ghuma kar negative number bana deta hai. `c * (nxt - x)` bhi 64 bits me nikaalna hoga, kyunki har factor `int` me aata hai par product nahi. **Seekh: guna karne se pehle cast karo, baad me nahi.**

**Galat raasta 3: bina dhake metres chhod dena.** Agar heap khaali hai, to kuch seekhne wale agle start par koodkar aage badh jaate hain, "kyunki wahan koi paint nahi kar sakta, to kharch kuch nahi". Par gali paint honi hi chahiye. **Seekh: kahani me padho ki khaali case ka matlab kya hai; yahan uska matlab fail hai, zero nahi.**

**Galat raasta 4: kadam sirf `r` par rokna.** Ye note wali galti hai: beech me shuru hone wala sasta offer tab tak nazarandaaz hota hai jab tak current wala khatam na ho. **Seekh: sabse sasta chunaav kisi bhi event par badal sakta hai, start ho ya end.**

**Galat raasta 5: sabse sasta painter pehle, par har range ke har metre par chalna.** Upar wale section ka tareeka sahi hai, par "agla bina paint metre" pointers ke bina har offer apni poori range par chalta hai, pehle se paint metres par bhi. `3 · 10^4` lambe offers ke saath ye `3 · 10^10` kadam tak hai. **Seekh: sahi greedy bhi bahut dheema ho sakta hai; andar ke loop ke kadam gino, sirf bahar ke nahi.**

**Galat raasta 6: keematon ka difference array.** Difference array jodta hai; wo minimum nahi le sakta. `diff[l] += c` aur `diff[r] -= c` likhne se har metre par keematon ka **jod** milta hai, sabse sasti nahi. **Seekh: prefix sums "kul kitna" ka jawab dete hain, "sabse chhota kya" ka nahi.**

Chalo jo mila uska recap karte hain:

1. Jawab tukdon par (sabse sasti dhakne wali keemat) · (tukde ki length) ka jod hai.
2. Offers ko start se sort karo; shuru hue offers ko keemat se min-heap me rakho; jab tak top khatam ho chuka (`r <= x`) use nikaalo; khaali heap matlab `-1`.
3. Har kadam `min(r, next start, L)` tak chalta hai, `c · (nxt - x)` 64 bits me jodta hai. `O(n log n)`.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya offers ko `l` se sort karte hain? **Haan.**
- Kya top dekhne se pehle `l <= x` wala har offer daalte hain? **Haan.**
- Kya nikaalne ka test `r <= x` hai? **Haan.**
- Kya heap khaali hone par `-1` lautate hain? **Haan.**
- Kya kadam `r` aur `L` ke saath agle start par bhi rukta hai? **Haan.**
- Kya total 64-bit hai, aur kya `c · (nxt - x)` 64 bits me nikalta hai? **Haan.**
- Kya `x` hamesha badhta hai? **Haan**: `nxt > x`, kyunki top ka `r > x`, agla start `> x` hai (`<= x` wale saare starts daale ja chuke), aur `L > x`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha, aur un kuch lines me jo tay karti hain ki kab daalna hai, kab nikaalna hai aur kahan rukna hai.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte hue dekhte hain. Har frame sweep ka ek kadam hai: sabse sasta chalta offer `x` se agle us pal tak paint karta hai jahan kuch badal sake.

[[visual:paint-dry-run]]

### Time complexity kya hai?

Sort `O(n log n)` hai. Har offer ek baar daala aur zyada se zyada ek baar nikaala jaata hai, har baar `O(log n)`, aur zyada se zyada `2n + 1` kadam hain. To Time complexity har gali ke liye `O(n log n)` hai, kul `O(N log N)`, `N ≤ 3 · 10^4` ke saath. Ye `L` par bilkul nirbhar nahi.

### Space complexity kya hai?

Offers aur heap ke liye `O(n)`.

### Dilchasp observations

- Ye "minimum rooms" wala heap ulta karke hai: wahan heap rooms ginne ke liye end times rakhta hai; yahan sabse sasta chalta offer chunne ke liye keematein. Lazy deletion dono me ek hi idea hai.
- Lazy deletion isliye chalta hai kyunki hum sirf **top** ke baare me poochhte hain. Heap me gehra baitha galat value tab tak nuksaan nahi karta jab tak wo upar na aaye; tab hum use jaanchte hain.
- Jawab tukdon par **minimum** ka jod hai. Sirf jod hota to difference array kaafi tha; minimum ko heap ya multiset jaisa ordered structure chahiye.
- DSU wala hal (pehle sabse sasta, paint metres chhodo) usi jawab tak bilkul alag raasta hai. Do alag tareeke jo milte hain, ek mazboot jaanch hain.
- Heap sweep ko apni speed ke liye `L` ki value kabhi nahi chahiye, sirf rukne ki jagah ke liye. Metres par loop wale tareeke sirf isliye tez hain kyunki `L ≤ 10^6`; sweep `L = 10^18` ke liye bhi waise hi chalta.

### Aam galtiyan

- Sirf `r < x` par nikaalna: offer us metre par use hota hai jahan wo khatam ho chuka.
- `int` total ya `int` product `c · length`.
- Bina dhake metre ko `-1` lautaane ki jagah muft maanna.
- Agle start par ruke bina `r` tak kadam badhana.
- Sweep se pehle offers ko start se sort karna bhoolna.
- Offer ko `l <= x` ki jagah sirf `l == x` par daalna: agar code me koi badlav `x` ko kisi start ke paar kooda de, to wo offer hamesha ke liye kho jaata hai. `<=` test kuch kharch nahi karta aur code ko surakshit rakhta hai.
- Khaali heap par `0` lautana kyunki variable `total` sanyog se 0 se shuru hua tha.

### Hamare tests kaunse edge cases jaanchte hain

Poori gali par ek akela offer; ek sasta offer jo theek wahan khatam hota hai jahan mehenga shuru hota hai (hand-over); aisi galiyan jinme kahin bhi ek bina dhaka metre hai, shuru me, beech me ya ant me; barabar keemat wale offers; `10^6` metres par `10^4` ke paas ki keematein (total `10^10` ke paas); aur `3 · 10^4` offers wali galiyan, jahan har tukde ke liye har offer jaanchne me lagbhag `1.8 · 10^9` kadam lagte hain.

> **Note:** Sweep-with-heap problems me teen pal haath se test karo: ek offer jo tab shuru hota hai jab doosra sabse sasta hai, ek offer jo theek kisi start par khatam hota hai, aur ek hissa jisme heap me kuch nahi. Ye teen is pattern ke lagbhag har bug ko dhak lete hain.

Hamare anti tests per-tukda scan ko kaise rokte hain? Ek gali me `3 · 10^4` offers hain, to lagbhag `6 · 10^4` tukde. Scan har tukde ke liye saare offers dekhta hai: lagbhag `1.8 · 10^9` checks, aur `wrong-slow-scan.py` ka time khatam ho jaata hai. Heap sweep usi gali par lagbhag `6 · 10^4` heap operations karta hai.

> **Note:** Ye pattern behtar yaad rahega agar tum iske teen hisson ke naam zor se bolo: **start se sort**, **chalte offers ka heap**, **khatam hua ho to top nikaalo**. Agli sweep-with-heap samasya par ye naam bolna retrieval practice ka chhota kaam hai, aur pattern ko tumhara bana deta hai.

### Interview follow-ups

- "Print karo kaunsa painter kaunsa hissa paint karta hai." Har kadam par `(x, nxt, painter id)` rakho aur same painter wale padosi hisse jodo.
- "Har painter zyada se zyada `k` metre paint kar sakta hai." Ab sabse sasta chunaav is par nirbhar hai ki har painter ke paas kitna bacha; ye flow ya zyada saavdhaan greedy ki samasya ban jaati hai.
- "Offers ek-ek karke aate hain, aur har ek ke baad jawab dena hai." Metres par "set to min" updates wala segment tree rakho, ya agar saare offers pata hon to keemat ke order me DSU tareeka use karo.
- "Poori gali nahi, kam se kam `M` metre paint karne ka sabse sasta tareeka dhoondho." Tukdon ko keemat se sort karo aur pehle saste metres lo.
- Is chapter ke related problems: `mithai-oven-turned-away` (end times ka heap tay karta hai kaun busy hai), `tv-room-k-viewers-minutes` (aisa sweep jo sabse sasta chunne ki jagah ginta hai) aur `teachers-common-free-gaps` (wo tukde jahan koi maujood nahi).

**Reflection nayi seekh ko purane idea se jodta hai: sweep gali ko har start aur end par kaat-ta hai, bilkul jaise brute force ne kiya; heap sirf "is tukde me har offer dekho" ko "top dekho" se badalta hai, aur lazy deletion us top ko imaandaar rakhta hai.**
