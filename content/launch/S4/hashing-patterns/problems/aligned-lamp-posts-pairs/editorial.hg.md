## Samasya

**`n` lamps ki jagahein `(x[i], y[i])` di hain, jahan kai lamps ek hi pole par latak sakte hain. Lamps ke wo pairs `i < j` gino jo `x` share karte hain ya `y` share karte hain, par bilkul same jagah par nahi hain.**

```
Input:
5
1 1
1 4
3 1
1 1
3 4

Output:
6
```

Lamps 1 aur 4 dono `(1, 1)` wale pole par latke hain. Wo `x` bhi share karte hain aur `y` bhi, par wo same pole par hain, to wo pair nahi hain. Line share karne wala har doosra pair ginta hai: lamps 1-2 aur 2-4 `x = 1` share karte hain, lamps 1-3 aur 3-4 `y = 1` share karte hain, lamps 3-5 `x = 3` share karte hain, aur lamps 2-5 `y = 4` share karte hain. Ye 6 pairs hain.

## Samasya samjho

Turant code par mat koodo. Kahani me lamps aur poles hain, lines aur jagahein hain, aur inhe mila dena aasaan hai. To pehle shabd pakke karte hain.

**Lamp** input ki 1 entry hai, 1 line `x y`. **Pole**, ya **jagah**, ek point `(x, y)` hai. Kai lamps 1 jagah share kar sakte hain. Hum **lamps ke pairs** ginte hain, poles ke pairs nahi. To agar 3 lamps 1 pole par latke hain aur 4th lamp usi sadak par aage ek pole par hai, to wo 4th lamp 3 pairs banata hai, pehle pole ke har lamp ke saath 1. Theek yahi doosra sample hai.

2 lamps 1 **sadak line** par hain jab unka `x` barabar ho (same north-south sadak) ya unka `y` barabar ho (same east-west sadak). Tab 1 seedha cable unhe jod sakta hai.

Chhoot: **bilkul same jagah** wale 2 lamps `x` aur `y` dono share karte hain. Unhe cable nahi chahiye, aur wo nahi ginte. Bas yahi ek chhoot hai.

Ek baat jo bahut kaam aayegi: **alag jagah wale 2 lamps zyada se zyada 1 line share kar sakte hain.** Agar wo `x` aur `y` dono share karte, to wo same jagah par hote. To alag jagah wale lamps ke liye "`x` share karta hai" aur "`y` share karta hai" kabhi ek saath nahi hote, aur aisa har pair ek baar gina jaata hai, chahe wo kisi bhi line par ho.

Wo details jo output tay karti hain:

- **Pairs ka order nahi hota.** Lamps 1 aur 2 1 pair hain, 2 nahi. `i < j` yahi kehta hai.
- **Har lamp apne aap me ginta hai.** 1 pole par 2 lamps 2 lamps hain, har ek line par kahin aur ke lamps ke saath alag pair banata hai.
- **Coordinates negative ho sakte hain,** `-10^9` tak.
- **Jawab 0 ho sakta hai,** jaise jab saare lamps 1 pole par hon, ya koi 2 lamps line share na karein.

Hal ka dhaancha, hal jaanne se pehle:

```
for each lamp j, in order:
    add the earlier lamps on its x line and on its y line
    take out the earlier lamps on its very spot (they were added twice, and must count 0 times)
    remember lamp j
print the total
```

> **Note:** Jab ek pair 2 conditions poori kar sakta hai ("`x` share karta hai", "`y` share karta hai"), to pehle poocho: kya wo dono ek saath poori kar sakta hai, aur uska matlab kya hai? Yahan "dono" ka matlab "same jagah" hai, jo theek wahi case hai jise hume nikaalna hai. Overlap pehle dhoondhna batata hai ki kya ghatana hai, aur kitni baar.

### Input ke baare me sawaal

- Kitne lamps? **1 se 2 · 10^5 tak.**
- Coordinates kitne bade? **-10^9 se 10^9 tak.** Wo bahut bade hain aur negative ho sakte hain, to hum unhe array index ki tarah use nahi kar sakte. Hume hash maps chahiye.
- Kya 2 lamps ki jagah same ho sakti hai? **Haan, kai ki.** Jaal yahin hai.
- Kya input kisi tarah sorted hai? **Nahi.** Lamps kisi bhi order me aate hain.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? **Lagbhag `n · (n - 1) / 2` tak,** jab har lamp har doosre ke saath line share kare: jaise saare lamps 1 north-south line par alag jagahon par. `n = 2 · 10^5` ke liye ye lagbhag **2 · 10^10** hai, `2^31 - 1 ≈ 2.1 · 10^9` se bahut upar. To total 64-bit hona chahiye: C++ me `long long`, Java me `long`.
- Kya jawab 0 ho sakta hai? **Haan.** Hum 0 print karte hain.
- Kya theek 1 sahi output hai? **Haan,** ek single ginti.

Chhote sawaal, par har ek code ko shape deta hai: coordinates ki wajah se hash maps, size ki wajah se 64-bit total, aur share hui jagahon ki wajah se dhyaan se ghatana.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** upar wale 5 lamps → `6`.

**Kyun ye example?** Isme 2 lamps wala ek pole hai, `(1, 1)`, aur har doosra lamp unme se kam se kam 1 ke saath line share karta hai. Isme `x` lines par pairs bhi hain aur `y` lines par bhi, to dono tarah ki ginti test hoti hai. Aur ye itna chhota hai ki har pair haath se list ho jaaye.

**Example 2:**

```
4
2 2
2 2
2 2
2 5
```

→ `3`.

**Kyun ye example?** 3 lamps 1 pole par latke hain. Unke aapas ke 3 pairs `x` aur `y` dono share karte hain, aur unme se koi nahi ginta. 4th lamp same `x` line par hai, alag jagah par, to wo pole ke 3 lamps me se har ek ke saath pair banata hai: 3 pairs. Jo hal chhoot bhool jaata hai wo same-pole wale 3 pairs ko ek baar `x` ke liye aur ek baar `y` ke liye ginta hai, aur 9 print karta hai.

**Example 3:**

```
3
-1000000000 7
1000000000 7
-1000000000 -7
```

→ `2`.

**Kyun ye example?** Coordinates jitne bade allowed hain utne hain, positive aur negative. Lamps 1 aur 2 `y = 7` share karte hain jabki unke `x` values `2 · 10^9` door hain, aur lamps 1 aur 3 `x = -10^9` share karte hain. Ye check karta hai ki keys negative aur bade numbers sambhalti hain, aur `y = 7` aur `y = -7` alag lines hain.

Chalo Example 1 par index 0 se shuru karte hain aur slow tareeke se pairs list karte hain. Lamps hain `L1 (1, 1)`, `L2 (1, 4)`, `L3 (3, 1)`, `L4 (1, 1)`, `L5 (3, 4)`.

- `L1` ke saath `L2`: same `x = 1`, alag jagah. **Ginta hai.**
- `L1` ke saath `L3`: same `y = 1`. **Ginta hai.**
- `L1` ke saath `L4`: same `x` aur same `y`, to same jagah. Nahi ginta.
- `L1` ke saath `L5`: `x` 1 vs 3, `y` 1 vs 4. Kuch share nahi.
- `L2` ke saath `L3`: kuch share nahi.
- `L2` ke saath `L4`: same `x = 1`. **Ginta hai.**
- `L2` ke saath `L5`: same `y = 4`. **Ginta hai.**
- `L3` ke saath `L4`: same `y = 1`. **Ginta hai.**
- `L3` ke saath `L5`: same `x = 3`. **Ginta hai.**
- `L4` ke saath `L5`: kuch share nahi.

10 me se 6 pairs. Yahi brute force hai: har pair dekho.

Ab wahi pairs line ke hisaab se group karke dekhte hain, kyunki tez idea wahin chhupa hai.

- **`x = 1` line** par lamps `L1, L2, L4` hain. Inme se koi bhi 2 `x` share karte hain: ye `3 · 2 / 2 = 3` pairs hain: 1-2, 1-4, 2-4.
- **`x = 3` line** par `L3, L5` hain: 1 pair.
- **`y = 1` line** par `L1, L3, L4` hain: 3 pairs: 1-3, 1-4, 3-4.
- **`y = 4` line** par `L2, L5` hain: 1 pair.

Ye `3 + 1 + 3 + 1 = 8` pairs hain. Par sahi jawab 6 hai. Kaunse 2 extra hain? Pair 1-4 do baar aata hai: ek baar `x = 1` group me aur ek baar `y = 1` group me. Aur use bilkul nahi aana chahiye, kyunki `L1` aur `L4` same pole par hain. To use **do baar** nikaalna hai: `8 - 2 · 1 = 6`.

Observations:

- **`x` share karne wale pairs groups me aate hain.** Agar `c` lamps ka `x` same hai, to wo `c · (c - 1) / 2` pairs dete hain. `y` ke liye bhi waise hi.
- **Alag jagah wala pair theek 1 group me hai:** ek `x` group ya ek `y` group, dono kabhi nahi.
- **Same jagah wala pair theek 2 groups me hai:** apne `x` group me aur apne `y` group me. Aur use 0 baar ginna hai.
- **To:** jawab = (`x` share karne wale pairs) + (`y` share karne wale pairs) - 2 · (same jagah wale pairs). Same jagah wale pairs bhi groups me aate hain: 1 pole par `c` lamps aise `c · (c - 1) / 2` pairs dete hain.

Ye **inclusion-exclusion** hai. `A` ko `x` share karne wale pairs ka set kaho, aur `B` ko `y` share karne walon ka. Unka overlap `A ∩ B` same jagah wale pairs ka set hai. Hume `A` ya `B` wale pairs chahiye, par dono wale nahi. `|A| + |B|` jodna overlap ke har pair ko 2 baar ginta hai. Aam formula `|A| + |B| - |A ∩ B|` use 1 baar ginta, jo "A ya B" ke liye sahi hai. Yahan hume wo 0 baar chahiye, to overlap do baar ghataate hain: `|A| + |B| - 2 · |A ∩ B|`.

### Brute force

Seedha tareeka har pair check karta hai:

```
pairs = 0
for i = 1 to n:
    for j = i + 1 to n:
        if (x[i] == x[j] or y[i] == y[j]) and not (x[i] == x[j] and y[i] == y[j]):
            pairs = pairs + 1
print pairs
```

Condition bilkul statement jaisi padhti hai: 1 line par, aur same jagah nahi. Andar ka loop `i + 1` se shuru hota hai, to har bina order wala pair ek baar dekha jaata hai.

Ye saaf taur par sahi hai. Ye kitna slow hai? Ye `n · (n - 1) / 2` pairs check karta hai. `n = 2 · 10^5` ke liye ye lagbhag **2 · 10^10** checks hain. Har check sasta hai, kuch comparisons, par 10^9 simple steps per second par bhi ye 20 seconds hain, aur limit 1 second hai. Jab humne `n = 2 · 10^5` wale test par C++ version chalaya, to use lagbhag ek minute laga. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

> **Note:** "Kisi property wale pairs gino" O(n^2) hai agar tum pairs dekhte ho. Bahar nikalne ka raasta lagbhag hamesha ye hai ki items ko usse **group** karo jo property compare karti hai (yahan `x`, `y`, aur jagah), aur har group ke andar pairs ko formula se ya "pehle gino phir jodo" se gino.

### Optimal

Observation ko code me badalne ke 2 barabar acche tareeke hain. Dono **counts ke 3 hash maps** use karte hain:

- `cx[x]`: kitne lamps ka ye `x` hai;
- `cy[y]`: kitne lamps ka ye `y` hai;
- `cxy[(x, y)]`: is exact jagah par kitne lamps hain.

**Tareeka 1: groups gino, phir formula lagao.** Saare lamps se 3 maps bharo. Phir

```
pairs = sum over x of C(cx[x], 2) + sum over y of C(cy[y], 2) - 2 · sum over spots of C(cxy[spot], 2)
```

jahan `C(c, 2) = c · (c - 1) / 2`.

**Tareeka 2: pehle gino phir jodo, 1 pass me.** Ye lesson wala pattern hai. Jab lamp `j` aata hai, uska `x` share karne wala har **pichhla** lamp uske saath pair banata hai. Aise `cx[x]` hain, jab tak humne lamp `j` store nahi kiya. Isi tarah `cy[y]` pichhle lamps uska `y` share karte hain. Aur `cxy[(x, y)]` pichhle lamps uske hi pole par hain: wo dono counts ke andar hain aur unhe 0 baar ginna hai, to hum unhe do baar ghataate hain. Phir lamp `j` store karte hain.

```
pairs = 0
for each lamp j with spot (x, y), in input order:
    onx  = cx[x]           (0 if absent)
    ony  = cy[y]           (0 if absent)
    same = cxy[(x, y)]     (0 if absent)
    pairs = pairs + onx + ony - 2 · same
    cx[x] = onx + 1, cy[y] = ony + 1, cxy[(x, y)] = same + 1
print pairs
```

"Pehle gino phir jodo" har pair ko theek ek baar kyun ginta hai? Har pair `i < j` sirf tab dikhta hai jab baad wala lamp `j` aata hai, kyunki us pal lamp `i` pehle se maps me hai aur lamp `j` nahi. Wo lamp `i` ki taraf se kabhi nahi dikhta, kyunki jab lamp `i` aaya tha, lamp `j` store nahi hua tha. Aur lamp `j` kabhi khud se pair nahi banata, kyunki wo lookup ke **baad** store hota hai. "Pehle dhoondho, phir store karo" ke order ki poori wajah yahi hai.

Chalo Example 1 ko Tareeka 2 se chalate hain.

```
lamp  spot    onx  ony  same  added            pairs
1     (1, 1)  0    0    0     0 + 0 - 0 = 0    0
2     (1, 4)  1    0    0     1 + 0 - 0 = 1    1
3     (3, 1)  0    1    0     0 + 1 - 0 = 1    2
4     (1, 1)  2    2    1     2 + 2 - 2 = 2    4
5     (3, 4)  1    1    0     1 + 1 - 0 = 2    6
```

Lamp 4 ko dekho. Usse pehle `x = 1` line par lamps 1 aur 2 hain, aur `y = 1` line par lamps 1 aur 3. To `onx = 2`, `ony = 2`. Par lamp 1 same pole par hai, aur wo dono counts me hai. Asli naye pairs 2-4 aur 3-4 hain, jo `2 + 2 - 2 · 1 = 2` hai. Total 6 hai.

Ab Example 2 Tareeka 1 se, formula ko kaam karte dekhne ke liye. Maps hain

```
cx  = {2: 4}
cy  = {2: 3, 5: 1}
cxy = {(2, 2): 3, (2, 5): 1}
```

- `x` share karne wale: `C(4, 2) = 6`.
- `y` share karne wale: `C(3, 2) + C(1, 2) = 3 + 0 = 3`.
- Same jagah: `C(3, 2) + C(1, 2) = 3 + 0 = 3`.

Jawab `6 + 3 - 2 · 3 = 3` hai. Sahi.

Dono tareeke average me O(n) hain, aur dono theek hain. Tareeka 2 ke 2 chhote faayde hain: use na `C(c, 2)` formula chahiye na maps par doosra loop, aur ye wahi "pehle gino phir jodo" hai jo tum is chapter ki kai pair problems me use karoge. Hamare reference programs Tareeka 2 use karte hain. C program maps ki jagah sorting ke saath Tareeka 1 use karta hai, jaise hum dekhenge.

**Ye sahi kyun hai?** Lamps ka har pair 3 cases me se theek 1 me aata hai. Agar wo alag jagah par hain aur 1 line share karte hain, to pair ek baar gina jaata hai, `onx` me ya `ony` me jab baad wala lamp aata hai, aur kabhi ghataaya nahi jaata. Agar wo same jagah par hain, to pair ek baar `onx` me aur ek baar `ony` me gina jaata hai, aur `same` ke through do baar ghataaya jaata hai: net 0. Agar wo kuch share nahi karte, to kabhi nahi gina jaata. To total theek un pairs ki ginti hai jo 1 line par alag jagahon par hain.

Ab lalchaane wale galat mod.

Pehla hai share hui jagahon ko poori tarah bhool jaana. Tum dekhte ho ki "`x` share ya `y` share" 2 groups hain, har lamp ke liye `cx[x] + cy[y]` jodte ho, aur Example 1 par 8 milta hai. **Par ye galat jawab deta hai!** Pair 1-4, 1 pole par, dono groups me hai, aur use kisi me nahi hona chahiye. Example 2 par ye version 3 ki jagah 9 print karta hai, kyunki same-pole ke 3 pairs me se har ek do baar ginta hai. Seekh: jab 2 overlap wale counts jodo, to overlap dhoondho aur tay karo ki use kitni baar ginna hai.

Doosra galat mod kitaab wala formula hai. Kai log `|A ∪ B| = |A| + |B| - |A ∩ B|` jaante hain, aur `same` ek baar ghataate hain. Ye same-pole pair ko 1 baar ginta hai: sahi hota agar problem "`x` share ya `y` share" hoti, par yahan same-pole pairs ko 0 baar ginna hai. Example 2 par ye version `6 + 3 - 3 = 6` print karta hai. Seekh: formula yaad se mat lagao; gino ki overlap kitni baar shaamil hua (2) aur tumhe wo kitni baar chahiye (0), aur fark ghatao.

Teesra galat mod total ka type hai. Chhote tests par har jawab chhota hai. Par socho `2 · 10^5` lamps jinke saare coordinates 0 se 9 ke beech hain. Har `x` line par lagbhag `2 · 10^4` lamps hain, jo lagbhag `2 · 10^8` pairs dete hain, aur aisi 10 lines hain, saath me 10 `y` lines: kul lagbhag `4 · 10^9` pairs. `int` `2^31 - 1 ≈ 2.1 · 10^9` par rukta hai aur negative number par ghoom jaata hai. Java me wo wrap chupchaap aur well defined hai: bas galat jawab milta hai. C++ me signed overflow undefined behaviour hai. Total ke liye `long long` / `long` use karo, aur jodne se pehle cast karo, jaise `(long long)onx + ony`.

Chautha galat mod kharab jagah ki key hai. Python me tuple `(x, y)` perfect key hai. C++ aur Java me tum jagah ki key ke liye `x + y` ya `x * y` use karne ka lalach kar sakte ho. Par tab `(1, 2)` aur `(2, 1)` ko same key milti hai, aur `(0, 5)` aur `(5, 0)` ko bhi. Jagah ki key **exact** honi chahiye. 2 acche chunaav:

- pair type (`map` ke saath `pair<long long, long long>`, ya `unordered_map` ke liye custom hash), ya `"x,y"` jaisi string;
- 1 number: dono coordinates ko non-negative banane ke liye khiskaao aur jodo, `(x + 10^9) · (2 · 10^9 + 1) + (y + 10^9)`. Dono khiske hue values 0 aur `2 · 10^9` ke beech hain, to ye base `2 · 10^9 + 1` me 2 digit ka number hai, har jagah ke liye unique, aur ye lagbhag `4.1 · 10^18` se neeche rehta hai, signed 64-bit integer ke andar.

**C++: 3 `unordered_map` aur har jagah ke liye 1 number.**

```cpp
unordered_map<long long, int> cx, cy, cxy;
cx.reserve(2 * n); cy.reserve(2 * n); cxy.reserve(2 * n);
const long long OFF = 1000000000LL, SPAN = 2000000001LL;
long long pairs = 0;
for (int j = 0; j < n; j++) {
    long long x, y;
    cin >> x >> y;
    long long spot = (x + OFF) * SPAN + (y + OFF);
    int &onx = cx[x], &ony = cy[y];
    int same = 0;
    auto it = cxy.find(spot);
    if (it != cxy.end()) same = it->second;
    pairs += (long long)onx + ony - 2LL * same;
    onx++;
    ony++;
    cxy[spot] = same + 1;
}
cout << pairs << "\n";
```

`int &onx = cx[x]` nayi key ho to use count 0 ke saath banata hai, aur hume reference deta hai, to `onx++` bina doosre lookup ke seedha map update karta hai. Counts khud `int` me fit hote hain (zyada se zyada `2 · 10^5`); sirf total ko 64 bits chahiye.

**Java: wahi `HashMap` aur `getOrDefault` ke saath.**

```java
HashMap<Integer, Integer> cx = new HashMap<>(), cy = new HashMap<>();
HashMap<Long, Integer> cxy = new HashMap<>();
final long OFF = 1000000000L, SPAN = 2000000001L;
long pairs = 0;
for (int j = 0; j < n; j++) {
    int x = in.nextInt(), y = in.nextInt();
    long spot = (x + OFF) * SPAN + (y + OFF);
    int onx = cx.getOrDefault(x, 0), ony = cy.getOrDefault(y, 0);
    int same = cxy.getOrDefault(spot, 0);
    pairs += (long) onx + ony - 2L * same;
    cx.put(x, onx + 1);
    cy.put(y, ony + 1);
    cxy.put(spot, same + 1);
}
System.out.println(pairs);
```

`x + OFF` `long` me compute hota hai kyunki `OFF` `long` hai, to wahan koi `int` overflow nahi. Java ka `HashMap` har key aur value ko box karta hai, jo use C++ se slow banata hai, par `3 · 2 · 10^5` operations phir bhi 2 second ki limit se kaafi neeche lete hain.

## Code likho

Agar ginti ka idea saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya 3 maps hain: har `x` ke liye, har `y` ke liye, aur har exact jagah ke liye?
- Kya jagah ki key exact hai, taaki `(1, 2)` aur `(2, 1)` alag hon, aur negative coordinates chalein?
- Har lamp ke liye, kya 3 counts lamp store hone se **pehle** padhe jaate hain?
- Kya same jagah ka count **2** baar ghataaya jaata hai?
- Kya total 64-bit hai, aur kya jod 64 bits me hota hai?
- Kya koi pair na hone par 0 print hota hai?

[[code-tabs]]

Python program jagah ki key ke liye tuple `(x, y)` use karta hai. C++ aur Java programs single-number key use karte hain. JavaScript program coordinate strings ko keys ki tarah use karta hai, aur jagah ke liye `"x,y"`; uska total 2 · 10^10 se neeche rehta hai, jo JavaScript number me exact hai (2^53 tak exact). C program ke paas hash map nahi hai, to wo Tareeka 1 use karta hai: wo lamps ko `x` se, `y` se aur `(x, y)` se sort karta hai, aur `c` length ka barabar keys ka har run `c · (c - 1) / 2` jodta hai; ye O(n log n) hai. Java input `In` reader se padhta hai, kyunki `Scanner` se 4 · 10^5 numbers slow honge.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur har lamp ko apne naye pairs jodte dekhte hain.

[[visual:lamp-lines-dry-run]]

Lamps 1, 2 aur 3 0, 1 aur 1 jodte hain. Lamp 4 apni `x` line par 2 lamps aur `y` line par 2 dekhta hai, par unme se 1 uske apne pole par hai, to wo `2 + 2 - 2 = 2` jodta hai. Lamp 5 2 jodta hai. Total 6 hai.

**Time complexity:** average me O(n). Har lamp constant hash map operations karta hai (3 lookups aur 3 updates). `n = 2 · 10^5` ke liye ye lagbhag 1.2 · 10^6 map operations hain, brute force ke lagbhag 2 · 10^10 pair checks ke saamne. C ka sorting wala version O(n log n) hai.

**Space complexity:** O(n): har map me zyada se zyada `n` keys hain.

Dilchasp observations:

- **Usse group karo jo condition compare karti hai.** "`x` share" `x` se group karta hai, "`y` share" `y` se, aur chhoot "same jagah" `(x, y)` se. 3 groupings, 3 maps.
- **Inclusion-exclusion counts ki ginti hai.** Dhoondho ki overlap kitni baar shaamil hua (yahan 2) aur tumhe wo kitni baar chahiye (yahan 0). Fark wahi hai jo ghataate ho.
- **Pehle gino phir jodo `i < j` muft me deta hai.** Store karne se pehle dhoondho, aur har pair apne baad wale member se ek baar gina jaata hai.
- **Chhote inputs bade jawab chhupaate hain.** Sabse bade tests ke coordinates single digit hain, phir bhi jawab `2^31 - 1` paar karta hai.
- **Pair key exact honi chahiye.** Tuples, pair types, separator wali strings, ya dhyaan se khiskaaya 2 hisson wala number, sab chalte hain; sum ya product nahi.

Humne kaise test kiya:

- Brute force, har pair check karne wala, har chhote test par check hua.
- Kam poles par kai lamps wale tests (saare coordinates jagahon ke ek chhote pool se) na ghataane wala version aur ek baar ghataane wala version pakadte hain.
- 1 north-south line par 9 · 10^4 lamps wala test lagbhag 4 · 10^9 ka jawab deta hai, aur 0 se 9 coordinates wale 2 · 10^5 lamps ke tests lagbhag 3.6 · 10^9 dete hain, jo 32-bit total tod deta hai.
- -10^9 aur 10^9 coordinates wale tests, aur `(0, 5)` aur `(5, 0)` jaisi jagahon wale tests, jagah ki key check karte hain.
- `n = 2 · 10^5` wale tests brute force se lagbhag 2 · 10^10 pair checks karwaate hain, time limit se bahut aage.
- Chhote edge cases: 1 lamp, saare lamps 1 pole par (jawab 0), ek diagonal (jawab 0), aur ek square ke 4 kone (jawab 4).

Aam galtiyan:

- `cx[x] + cy[y]` jodna aur same jagah wale lamps bhool jaana.
- Same jagah ka count sirf ek baar ghataana.
- Total ko 32-bit `int` me rakhna.
- Lamp `j` ko uske counts dhoondhne se pehle store karna, taaki wo khud se pair bana le.
- Jagah ki key ke liye `x + y` ya `x * y` use karna.
- Har pair check karna, jo `n = 2 · 10^5` par bahut slow hai.

Is chapter ki related problems: `matching-jersey-pairs` (pehle gino phir jodo se barabar pairs, is idea ka sabse aasaan roop), `matching-domino-pairs` (normalised key ke under barabar pairs) aur `sum-divisible-pairs-count` (complement key se mile pairs).

Interview follow-ups:

- **Agar sawaal "`x` share ya `y` share" hota, same jagah wale pairs ek baar gine jaate?** `same` ko do baar ki jagah ek baar ghatao: seedha `|A| + |B| - |A ∩ B|`.
- **Agar same pole wale lamps ko bhi pair ginna ho, kyunki wo line share karte hain?** Tab koi chhoot nahi hai, aur overlap ek baar ginna chahiye: phir se `|A| + |B| - |A ∩ B|`.
- **3 dimensions ka kya, wo pairs jo `x`, `y`, `z` me se kam se kam 1 share karein?** 7 maps use karo: 3 single coordinates, coordinates ke 3 pairs aur poora triple, aur `+, -, +` signs ke saath inclusion-exclusion. Ginti ka logic wahi hai, bas zyada overlaps ke saath.
- **Agar lamps samay ke saath jude aur hatein, aur har badlaav ke baad ginti batani ho?** Pehle gino phir jodo dono dishaon me chalta hai: hataane par pehle 3 maps ghatao, phir `cx[x] + cy[y] - 2 · cxy[(x, y)]` ghatao. Har badlaav O(1) hai.
- **Ye un pairs jaisa kyun hai jinki seedhi line ki doori unki Manhattan doori ke barabar hai?** `|dx| + |dy| = sqrt(dx^2 + dy^2)` theek tab sach hai jab `dx = 0` ya `dy = 0`. Ye "`x` share ya `y` share" hai, aur problem se problem sirf same jagah wale pairs ka bartaav badalta hai, to statement ka wo hissa do baar padho.

**Revision card:** 3 maps `cx`, `cy`, `cxy`; har lamp ke liye `pairs += cx[x] + cy[y] - 2 · cxy[(x, y)]`, phir use store karo; 64-bit total; O(n); jaal: ghatana nahi, ek baar ghatana, int total, exact nahi wali jagah ki key, O(n^2) pairs.

**Jab pairs ek condition 2 overlap wale tareekon se poori kar sakte hain, to har tareeke se group karo, phir gino ki overlap kitni baar juda aur use kitni baar ginna chahiye: fark hi tumhara ghatana hai.**
