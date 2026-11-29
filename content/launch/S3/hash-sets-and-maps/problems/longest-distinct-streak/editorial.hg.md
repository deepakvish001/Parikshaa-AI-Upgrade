## Samasya

**Ek log me `n` song ids us order me hain jisme wo baje. Lagataar gaano ka sabse lamba hissa dhoondho jisme koi id do baar nahi aati. Uski length aur start position (1 se) print karo, aur tie par sabse pehla start print karo.**

```
Input:
8
4 7 2 7 9 4 1 2

Output:
5 3
```

Pehla hissa `4 7 2` tab khatam hota hai jab doosra 7 position 4 par aata hai. Jo hissa naye 7 ko rakhe, wo position 2 wale purane 7 ko nahi rakh sakta, isliye use position 3 ya uske baad shuru hona hoga. Position 3 se gaane `2 7 9 4 1` sab alag hain: 5 gaane. Position 6 ka 4 position 1 wale 4 ka repeat hai, par wo purana 4 ab hisse me nahi hai, to usse farak nahi padta. Aakhri gaana, 2, position 3 wale 2 ko repeat karta hai, aur position 4 se hissa `7 9 4 1 2` me bhi 5 gaane hain. Dono ki length 5 hai, aur pehla wala position 3 se shuru hota hai. To hum `5 3` print karte hain.

## Samasya samjho

Turant code par mat koodo. Pehle pakka kar lete hain ki poochha kya gaya hai.

Statement ko tod kar dekho:

- **Hissa lagataar hota hai.** Hum gaane skip nahi kar sakte. Hissa log ka ek block `a[l..r]` hai, kisi position `l` se kisi position `r` tak.
- **Hisse ke andar koi id do baar nahi aati.** Poore log me ek id kai baar aa sakti hai. Farak sirf isse padta hai ki uski 2 copies ek hi block me aati hain ya nahi.
- **Hume aisa sabse lamba hissa chahiye.** Uski length `r - l + 1` hai.
- **Tie par sabse pehla start.** Agar 2 blocks ki length sabse lambi ho, to hum chhote `l` wala print karte hain.
- **Output me positions 1 se gini jaati hain.** Code me hum 0 se ginenge aur print karte waqt 1 jodenge.

To output 2 numbers hai, aur tie ka rule unhe unique banata hai.

Hal pata nahi, par dhaancha pata hai:

```
read n ids -> scan the log once, keeping the current block with no repeat -> remember the longest block -> print length and start
```

> **Note:** Yahan hissa ek **subarray** hai: lagataar positions. Ek **subsequence** positions skip kar sakta hai. Subsequences ke liye jawab bas alag ids ki ginti hota, jo bahut aasaan samasya hai. Hamesha check karo ki statement in 2 me se kiski baat kar raha hai.

### Input ke sawaal

- Kitne gaane? **1 se 10^5 tak.** Ek O(n^2) tareeka worst case me lagbhag 5 · 10^9 steps karta hai. Ye bahut dheema hai. Hume O(n) ke kareeb kuch chahiye.
- Ids kitni badi? **1 se 10^9 tak.** Hum 10^9 size ka array nahi bana sakte jo dekhi hui ids mark kare. C++ me `int` ke roop me usme 4 GB lagte. Yahi to hash map ka kaam hai: wo sirf wahi ids rakhta hai jo sach me aati hain, zyada se zyada 10^5.
- Kya ids repeat ho sakti hain? **Haan**, poori baat yahi hai. Kya saari ids barabar ho sakti hain? **Haan**, aur tab jawab `1 1` hai.
- Kya saari ids alag ho sakti hain? **Haan**, aur tab jawab poora log hai: `n 1`.

### Output ke sawaal

- Kya print karna hai? Sabse lambe block ki **length aur start**.
- Kya jawab hamesha hai? **Haan.** 1 gaane ke block me kabhi repeat nahi hota.
- Kya ye unique hai? **Haan**, kyunki tie ka rule sabse pehla start chunta hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo chhote cases haath se dekhte hain aur samajhte hain ki kya hota hai.

**Example 1:** `4 7 2 7 9 4 1 2` → `5 3`.

**Kyun ye example?** Isme 2 alag tarah ke repeats hain. Doosra 7 ek aise gaane ko repeat karta hai jo current block ke **andar** hai, isliye block ko apna left hissa khona padta hai. Doosra 4 ek aise gaane ko repeat karta hai jo **pehle hi bahar** hai, isliye kuch nahi badalna chahiye. Jo solution in 2 cases ko ek jaisa treat kare, wo yahan galat jawab deta hai. Isme ek tie bhi hai: length 5 ke 2 blocks, to tie ka rule bhi test hota hai.

**Example 2:** `5 3 3 8 5 1` → `4 3`.

**Kyun ye example?** Dono 3 ek doosre ke bagal me hain. Jo block dono ko rakhe wo toota hua hai, isliye block ko theek doosre 3 par dobara shuru hona padta hai. Phir doosra 5 aata hai. Uski purani copy position 1 par hai, jo ab block se kaafi peeche hai. Agar hum left end ko "purane 5 ke theek baad" le jaayein, to wo position 3 se position 2 par **peeche** chala jaayega, aur block me phir dono 3 aa jaayenge.

**Example 3:** `6 6 6 6` → `1 1`.

**Kyun ye example?** Har repeat theek pichhle gaane ka hai. Sabse lambe block ki length 1 hai. Jawab 0 nahi hona chahiye, aur start pehla gaana hona chahiye, aakhri nahi.

Hum kya notice karte hain?

- Agar block `a[l..r]` me koi repeat nahi, to uske andar ke har chhote block me bhi repeat nahi. Gaane hataane se repeat paida nahi hota.
- Agar block me repeat hai, to uske around har bade block me bhi repeat hai. Gaane jodne se repeat hatta nahi.
- To ek fixed right end `r` ke liye ek sabse chhota left end `L(r)` hai jo chalta hai. `L(r)` se `r` tak har `l` chalta hai, aur `L(r)` se neeche har `l` fail hota hai. `r` par khatam hone wala best block `a[L(r)..r]` hai.
- Jab `r` 1 badhta hai, `L(r)` sirf ruk sakta hai ya badh sakta hai. Kabhi peeche nahi jaata. Kyun? Agar `a[l..r+1]` me repeat nahi, to `a[l..r]` me bhi nahi, isliye `L(r) ≤ L(r+1)`.

Aakhri point fast solution ki chaabi hai. Par pehle ek dheema solution banate hain jis par poora bharosa ho.

### Brute force

Har start `i` try karo. `i` se right ki taraf chalo aur har id ko ek set me daalo. Jab agli id pehle se set me ho, ruk jao. Block `a[i..j-1]` `i` se shuru hone wala sabse lamba block hai.

```
best = 0, start = 0
for i in 0 .. n-1:
    seen = empty set
    j = i
    while j < n and a[j] not in seen:
        add a[j] to seen
        j += 1
    if j - i > best:
        best = j - i, start = i
print best, start + 1
```

Ye sahi kyun hai? Har possible block kisi `i` se shuru hota hai. Us `i` ke liye sabse lamba valid block pehle repeat tak chal kar milta hai, pehle observation ki wajah se: ek baar repeat aa gaya, to usi start se lambe blocks me bhi wo hai. Saare `i` par maximum lene se sabse lamba block milta hai. Test `j - i > best` strict `>` use karta hai, aur `i` chhote se bade jaata hai, isliye tie par sabse pehla start bana rehta hai.

Ye kitna fast hai? Jab saari ids alag hon, `i` se walk log ke end tak jaata hai, `n - i` steps. Total `n + (n - 1) + ... + 1 = n(n + 1) / 2` hai. `n = 10^5` ke liye ye lagbhag 5 · 10^9 set operations hain. C++ me bhi isme kai seconds lagte hain. Ye tareeka hum chhote tests ke checker ke roop me rakhte hain.

### Optimal

Humne dekha ki best left end `L(r)` sirf aage badhta hai. To hum **2 pointers** rakhte hain: `left` aur `right`. Current block `a[left..right]` hai, aur usme kabhi repeat nahi hota. Hum `right` ko ek baar me 1 step badhate hain. Jab naya gaana repeat banaata, hum `left` ko bas utna aage le jaate hain jitna purani copy hataane ke liye chahiye.

`left` ko kitna chalna chahiye? Naya gaana `x = a[right]` hai. Agar `x` block ke andar hai, to block ko wo purani copy aur usse pehle ka sab khona padega. To `left` `x` ki purani copy ke theek baad chala jaata hai. Kaunsi purani copy? Block ke andar sirf 1 ho sakti hai, kyunki `x` ke aane se pehle block me koi repeat nahi tha. Wo `x` ki **aakhri** baji position hai.

To hume "`x` aakhri baar kahan baja tha?" ka fast jawab chahiye. Ye id se uski aakhri position tak ka ek **map** hai:

```
last = empty map           # id -> the last index where it was played
left = 0, best = 0, start = 0
for right in 0 .. n-1:
    x = a[right]
    p = last[x] if x is in last, else -1
    if p >= left:          # the old copy is inside the block
        left = p + 1
    last[x] = right
    if right - left + 1 > best:
        best = right - left + 1, start = left
print best, start + 1
```

Chalo ise Example 2, `5 3 3 8 5 1` par chalate hain, indices 0 se:

- `right = 0`, `x = 5`: dekha nahi gaya, `p = -1`. `last[5] = 0` save karo. Block `[0..0]`, length 1. Naya best: index 0 par 1.
- `right = 1`, `x = 3`: dekha nahi gaya. `last[3] = 1` save karo. Block `[0..1]`, length 2. Naya best: index 0 par 2.
- `right = 2`, `x = 3`: `p = 1`, aur `1 >= left = 0`. Purana 3 andar hai, to `left = 2`. `last[3] = 2` save karo. Block `[2..2]`, length 1.
- `right = 3`, `x = 8`: dekha nahi gaya. Block `[2..3]`, length 2. 2 se behtar nahi.
- `right = 4`, `x = 5`: `p = 0`, par `0 < left = 2`. Purana 5 block ke peeche hai, to `left` 2 par rehta hai. `last[5] = 4` save karo. Block `[2..4]`, length 3. Naya best: index 2 par 3.
- `right = 5`, `x = 1`: dekha nahi gaya. Block `[2..5]`, length 4. Naya best: index 2 par 4.

Hum `4 3` print karte hain. Sahi.

**Ye sahi kyun hai?** Hum ek baat saabit karte hain, ek **invariant**: `right` ke step ke baad `left` `L(right)` ke barabar hai, yaani wo sabse chhota left end jiske liye `a[left..right]` me repeat nahi.

- `right = 0` par `left = 0` aur block me 1 gaana hai. `L(0) = 0`. Sach.
- Maan lo ye `right - 1` ke liye sach hai, yaani `a[left..right-1]` me repeat nahi aur `left = L(right - 1)`. Ab `x = a[right]` aata hai.
  - Agar `x` `a[left..right-1]` me nahi hai, to block `a[left..right]` me ab bhi repeat nahi. Kya chhota left end chal sakta hai? Nahi: `L(right) ≥ L(right - 1) = left`. To `L(right) = left`, aur code `left` rakhta hai. Code is case ko `p < left` ki tarah dekhta hai: ya to `x` kabhi dekha hi nahi gaya (`p = -1`) ya uski aakhri copy `left` se pehle hai.
  - Agar `x` `a[left..right-1]` me hai, to wahan theek ek baar hai, apni aakhri position `p` par, `p ≥ left` ke saath. Har block `a[l..right]` jisme `l ≤ p`, dono copies rakhta hai, to wo fail hota hai. Block `a[p+1..right]` me repeat nahi: wo `a[left..right-1]` ka hissa plus `x` hai, aur doosra `x` sirf `p` par tha. To `L(right) = p + 1`, aur code `left = p + 1` set karta hai.

Chalo invariant ko Example 1, `4 7 2 7 9 4 1 2` par bhi un 2 palon par check karte hain jo maayne rakhte hain. Index 3 par gaana 7 hai, aakhri baar index 1 par dikha. Block `[0..2]` hai, to 1 andar hai, aur `left` 2 ban jaata hai. Block `[2..3]` `2 7` hai. Index 5 par gaana 4 hai, aakhri baar index 0 par dikha. Block `[2..4]` hai, to 0 bahar hai, aur `left` 2 par rehta hai. Block `[2..5]` `2 7 9 4` hai, aur index 6 par ye `2 7 9 4 1` ban jaata hai, 5 gaane: naya best, index 2 par. Index 7 par gaana 2 hai, aakhri baar index 2 par dikha, jo andar hai. To `left` 3 ban jaata hai, aur block `[3..7]` = `7 9 4 1 2` me bhi 5 gaane hain. Ye strictly lamba nahi, to best index 2 par rehta hai, jo position 3 hai. Hum `5 3` print karte hain, jaisa expected tha.

To har `right` par code `right` par khatam hone wale best block ko dekhta hai. Jawab in sab me se `right` par best hai, aur `best` yahi rakhta hai. Tie par strict `>` pehle mila block rakhta hai. Pehle mile blocks pehle khatam hote hain. Kya same length ka block jo baad me khatam ho, pehle shuru ho sakta hai? Nahi: same length aur baad ka end matlab baad ka start. To pehla mila block hi sabse pehle start wala hai. Tie ka rule nibhta hai.

> **Note:** Check `p >= left` hi poori trick hai. Map **har** bajne wali id yaad rakhta hai, unhe bhi jo bahut pehle block se nikal gayi. Hum unhe map se kabhi delete nahi karte. Uski jagah hum unki position ko `left` se compare karte hain ye jaanne ke liye ki wo abhi bhi ginti me hain ya nahi.

**Ye kitna fast hai?** `right` `n` baar chalta hai. Har step me hum map me 1 lookup aur 1 store karte hain, aur `left` sirf aage koodta hai, to koi inner loop hai hi nahi. Ye `2n` map operations hain. Hash map har ek ko **average** O(1) me karta hai, isliye poora scan average O(n) hai, sabse bade test ke liye lagbhag 2 · 10^5 map operations.

"Average" kyun? Hash map har key ko uske hash se ek bucket me daalta hai. Agar bahut saari keys ek hi bucket me gir jaayein, to 1 lookup zyada time le sakta hai. Normal inputs ke liye ye lagbhag kabhi nahi hota. Kisi khaas hash function ko todne ke liye jaan-boojh kar banaye inputs hote hain, aur ek baad ka chapter unhe dikhata hai aur ye bhi ki custom hash unse kaise bachata hai. Hamare tests normal hain.

**C++: `unordered_map` aur `find` se padhna.**

```cpp
unordered_map<int, int> last;   // id -> last index
last.reserve(2 * n);
auto it = last.find(x);
if (it != last.end() && it->second >= left) left = it->second + 1;
last[x] = right;
```

Hum `find` se padhte hain, `last[x]` se nahi. C++ me missing key par `last[x]` use value 0 ke saath **insert** kar deta hai. Yahan ye ek chupa bug hai: naya gaana "aakhri baar index 0 par dikha" jaisa lagega, aur agar `left` 0 hai, to check `0 >= 0` sach hoga aur block bina wajah chhota ho jaayega. `find` se missing key par hume `last.end()` milta hai aur kuch insert nahi hota. `last[x] = right` se likhna theek hai, kyunki us line ke baad hum chahte hain ki key ho. `reserve(2 * n)` saari keys ke liye ek saath jagah bana deta hai, taaki badhte waqt map baar baar rehash na kare.

**Java: `HashMap` aur `getOrDefault`.**

```java
HashMap<Integer, Integer> last = new HashMap<>(2 * n);
int p = last.getOrDefault(x, -1);   // -1: never played before
if (p >= left) left = p + 1;
last.put(x, right);
```

`getOrDefault(x, -1)` value padhta hai, ya agar `x` nahi hai to -1 deta hai. Ye kabhi insert nahi karta. Dhyaan do ki Java ka `get` missing key par `null` lautata hai, aur tab `int p = last.get(x);` `NullPointerException` phenkega jab Java `null` ko unbox karega. `getOrDefault` isse bachata hai.

Java `int` values nahi, `Integer` objects rakhta hai, isliye har entry **boxing** ke liye kuch memory aur time leti hai. 10^5 entries ke liye ye kuch megabytes aur 100 ms se kaafi kam hai, jo theek hai. Hum map ko ek shuruaati size bhi dete hain taaki wo baar baar resize na ho.

**Python: ek `dict`.** `last.get(x, -1)` wahi karta hai jo `getOrDefault`. Python ka `dict` ek hash map hai, aur missing key par `last[x]` se padhna `KeyError` deta, isliye `get` surakshit reader hai.

**JavaScript: ek `Map`.** Ids zyada se zyada 10^9 hain, 2^53 se bahut neeche, isliye `Number` unhe exactly rakhta hai aur number keys wala `Map` chalta hai. Numbers ke liye plain object `{}` ko map ki tarah mat use karo: uski keys strings ban jaati hain, jo chalta hai par dheema hai aur galti karna aasaan hai.

**C: koi hash map nahi.** C reference pairs (id, position) ko ek baar sort karta hai aur har id ko alag ids ke beech uska rank deta hai: barabar ids ko same rank milta hai. Ranks 0 se `n - 1` tak hain, to `last` size `n` ka ek plain array ban jaata hai. Scan wahi hai. Cost sort ke liye O(n log n) hai, phir bhi fast.

### Lalchaane wale galat mod

**Galat mod 1: har baar `last[x] + 1` par koodo.** Idea "repeat par purani copy ke baad shuru karo" poora lagta hai, isliye `left` wala check bhoolna aasaan hai:

```cpp
auto it = last.find(x);
if (it != last.end()) left = it->second + 1;   // no check against left
```

**Lekin ye galat jawab deta hai!** Example 2 phir se dekho. `right = 4` par gaana 5 hai, aur uski purani copy index 0 par hai. Block `[2..4]` hai, to wo purana 5 pehle hi bahar hai. Galat code `left = 0 + 1 = 1` set karta hai. Ab block `[1..4]` = `3 3 8 5` hai, jisme dono 3 hain. Phir `right = 5` par block `[1..5]` me 5 gaane hain, aur program `5 2` print karta hai. Sahi jawab `4 3` hai. Example 1 par yahi bug `6 2` print karta hai: jab doosra 4 aata hai, `left` 2 se 1 par peeche jaata hai aur block dono 7 le leta hai.

Fix ya to check `p >= left` hai, ya uske barabar `left = max(left, p + 1)`. Dono ek hi baat kehte hain: `left` kabhi peeche nahi jaata.

**Galat mod 2: repeat par shuru se dobara.** Ek aur idea: jab repeat aaye, poora set phenk do, `left` ko purani copy ke theek baad le jao, aur `right` ko `left` se dobara chalao, gaane naye set me waapas daalte hue.

Ye sahi jawab deta hai, kyunki ye sahi block dobara banaata hai. Par ye unhi gaano par baar baar chalta hai. Ek log lo jo `k` alag gaano me ghoomta hai: `s1 s2 ... sk s1 s2 ... sk ...`. Pehle `k` ke baad har gaana ek repeat hai jiski purani copy `k` jagah peeche hai. Har baar code lagbhag `k` gaane dobara scan karta hai. `n = 10^5` aur `k = 25000` ke liye ye lagbhag 75000 repeats guna 25000 gaane hain, 2 · 10^9 set operations ke kareeb. Ye bahut dheema hai. 2-pointer tareeka kabhi dobara scan nahi karta: `left` koodta hai, aur map ko har position pehle se pata hai.

**Galat mod 3: set khaali karo aur sirf naya gaana rakho.** Galat mod 2 ka ek fast dikhne wala version bilkul dobara scan nahi karta: repeat par wo set khaali kar deta hai aur block `right` se shuru karta hai. Ye jaldi hai, par ye wo gaane phenk deta hai jo rehne chahiye. `1 2 3 1 4 5` me doosre 1 par ye `1` se dobara shuru karta hai, aur jo best block milta hai wo 3 gaane ka hai. Asli jawab `2 3 1 4 5` hai, position 2 se 5 gaane. Block ko sirf purani copy tak ka hissa khona chahiye, sab kuch nahi.

**Galat mod 4: id se index hone wala array.** Kai problems me "seen" value se index hone wala ek `bool` array hota hai. Yahan ids 10^9 tak jaati hain, to array ko 10^9 cells chahiye. Ye 256 MB me nahi aata. Hash map, ya C me rank wali trick, sirf wahi ids rakhte hain jo aati hain.

> **Note:** "Last seen" map wala sliding window ek pattern hai jo tumhe baar baar milega. Window ka left end ek rule maanta hai: wo kabhi peeche nahi jaata. Jab bhi tum `left = something` likho, khud se poochho ki kya `something` current `left` se chhota ho sakta hai.

## Code likho

Plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya map har id ka **aakhri** index rakhta hai, har gaane par update hota hua?
- Kya map bina insert kiye padha jaata hai (C++ me `find` ya `count`, Java me `getOrDefault`, Python me `get`)?
- Kya `left` sirf tab chalta hai jab purani copy block ke andar ho (`p >= left`)?
- Kya jawab sirf strictly lambe block par badalta hai, taaki sabse pehla start bana rahe?
- Kya start 1 se print hota hai, 0 se nahi?
- Kya input fast padha jaata hai? 10^5 numbers chhote hain, par fast reading achhi aadat hai.

[[code-tabs]]

C++ aur Java code line by line milte hain: ids padho, `right` par 1 loop, ek lookup, check, store, aur best update. C++ ek chhote `fread` parser se padhta hai aur ids ko `int` me rakhta hai, kyunki 10^9 fit hota hai. Java ek `DataInputStream` se bytes padhta hai aur ek `HashMap<Integer, Integer>` rakhta hai. Python ek `dict` use karta hai. JavaScript ek `Map` use karta hai. C upar bataayi rank wali trick use karta hai.

> **Note:** Yahan kuch bhi is par nahi tika ki hash map apni keys kis order me rakhta hai. `unordered_map` aur `HashMap` ka iteration order defined nahi hai, aur wo runs aur versions ke beech badal sakta hai. Hum sirf keys dhoondhte hain, isliye order kabhi maayne nahi rakhta.

## Jaancho aur seekho

Chalo code ko Example 2, `5 3 3 8 5 1` par chalate hain. Dekho ki doosre 3 par `left` koodta hai, aur doosre 5 par wahin rehta hai.

[[visual:streak-dry-run]]

Scan har gaane ka index `last` me save karta hai. Index 2 par gaana 3 aakhri baar index 1 par dikha tha, block ke andar, to `left` 2 par kood jaata hai. Index 4 par gaana 5 aakhri baar index 0 par dikha tha. Wo `left` ke peeche hai, to `left` 2 par rehta hai. Block badh kar `3 8 5 1` ho jaata hai, index 2 se 4 gaane, jo position 3 hai. Hum `4 3` print karte hain.

**Time complexity:** average O(n). `right` `n` baar chalta hai, `left` sirf aage koodta hai, aur har step 1 map lookup aur 1 map store karta hai, har ek average O(1). `n = 10^5` ke liye ye lagbhag 2 · 10^5 map operations hain. Brute force ko lagbhag 5 · 10^9 tak chahiye.

**Space complexity:** map ke liye O(n), jo har alag id ki zyada se zyada 1 entry rakhta hai.

Dilchasp baatein:

- **Monotone left end.** Ye baat ki `L(r)` kabhi peeche nahi jaata, O(n^2) search ko O(n) bana deti hai. Kai window problems ki yahi shakal hai: agar window achhi hai, to uske andar ki har chhoti window bhi achhi hai.
- **Map kabhi nahi bhoolta.** Window se nikalne wali ids hum nahi hataate. Purani entry nuksaan nahi karti kyunki hum uska index `left` se compare karte hain. Isse code bachta hai aur bugs se bachav hota hai.
- **Hash map ek bada sparse array hai.** Hume 10^9 tak ki ids ke liye `last[id]` chahiye, par unme se sirf 10^5 hoti hain. Hash map theek unhi keys ke liye array jaisa access deta hai.
- **Tie ka rule muft me mila.** `right` ko left se right strict `>` ke saath scan karna pehle hi sabse pehla start rakhta hai. Humne extra code jodne ki jagah use saabit kiya.

Humne ise kaise test kiya:

- Brute force, jo har start try karta hai aur windows ke baare me kuch nahi jaanta, ne har chhota test check kiya.
- Samples aur kai edge tests me kisi gaane ki purani copy `left` ke peeche hai. Wo us code ko pakadte hain jo `left` ko peeche koodata hai.
- "Backjump" tests pattern `x y y x` ko kai baar repeat karte hain, jo galat code me `left` ko bahut baar peeche le jaata hai.
- 10^5 alag ids ka log har-start tareeke se lagbhag 5 · 10^9 steps karwata hai, jo use TLE se pakadta hai.
- 25000 ya 40000 gaano me ghoomne wale logs dobara-scan tareeke se lagbhag 2 · 10^9 ya zyada steps karwate hain, jo use TLE se pakadta hai.
- End ke paas 1 lambe block wale logs check karte hain ki jawab scan me der se bhi mil sakta hai.
- Sab-barabar logs aur 1-gaane wale logs sabse chhote jawab check karte hain, aur kai ties wale logs sabse pehle start ka rule check karte hain.
- 10^9 ke paas ki ids check karti hain ki hum kabhi id se array index karne ki koshish na karein.

Aam galtiyan:

- Jab purani copy window ke peeche ho, `left` ko `last[x] + 1` par peeche le jaana.
- C++ me missing key par `last[x]` padhna, jo ek 0 insert karta hai.
- Java me `get` use karna aur `null` unbox karna.
- Best update karte waqt `>` ki jagah `>=` use karna, jo sabse pehle ki jagah sabse baad ka start rakhta hai.
- Start 0 se print karna.
- 10^9 size ka array use karne ki koshish.

Is chapter ke related problems: `duplicate-within-k` (last-seen map batata hai ki koi value `k` steps ke andar waapas aayi ya nahi) aur `distinct-in-windows` (count map track karta hai ki fixed-size window me kitni alag values hain).

Interview follow-ups:

- **Agar hisse me har id zyada se zyada do baar aa sakti ho to?** Last-seen map ki jagah window ke liye count map use karo. Jab kisi id ka count 3 ho jaaye, `left` ko ek baar me 1 gaana aage badhao, counts ghataate hue, jab tak wo count phir 2 na ho jaaye. `left` ab bhi kabhi peeche nahi jaata, to ye ab bhi average O(n) hai.
- **Agar zyada se zyada `k` alag ids wala sabse lamba hissa chahiye to?** Phir count map, plus ek counter ki kitni ids ka count 0 se upar hai. Jab tak wo counter `k` se upar hai, `left` ko aage badhao.
- **Agar ids lowercase letters hon to?** Tab 26 cells ka array map ki jagah le leta hai. Map bhi chalta hai, par array simple aur fast hai.
- **Agar block khud print karna ho to?** Tumhare paas pehle se `start` aur `best` hain, to `a[start..start+best-1]` print karo.
- **Agar koi tumhara hash todne ke liye input banaye to?** Ye ek baad ke chapter ka anti-hash topic hai. Abhi bas ye jaano ki random seed wala custom hash function usse bachata hai.

**Revision card:** log par do pointers; ek map `last[id]` = aakhri index; har `right` ke liye `p = last.get(x, -1)`, agar `p >= left` to `left = p + 1`, phir `last[x] = right`; strictly lambe block par best update; `left` kabhi peeche nahi jaata; average O(n).

**Right end ko chalne do, left end ko sirf aage koodne do, aur ek map ko yaad rakhne do ki har gaana aakhri baar kahan baja tha.**
