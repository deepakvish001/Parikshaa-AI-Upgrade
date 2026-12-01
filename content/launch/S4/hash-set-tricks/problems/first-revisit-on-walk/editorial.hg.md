## Samasya

**Ek robot tile `(0, 0)` se shuru hota hai aur `n` kadamon ka route follow karta hai, har kadam `U`, `D`, `L` ya `R`. Wo pehla kadam number print karo jiske baad robot aisi tile par khada ho jahan wo pehle khada ho chuka hai (shuruaati tile bhi ginti hai), ya `-1` agar aisa kabhi na ho.**

```
Input:
10
URRDDLLURR

Output:
8
```

Robot `(0, 0) → (0, 1) → (1, 1) → (2, 1) → (2, 0) → (2, -1) → (1, -1) → (0, -1) → (0, 0)` jaata hai. Kadam 8 ke baad wo shuruaati tile par waapas hai, jo wo pehle hi saaf kar chuka hai. Koi pehle ka kadam purani tile par nahi padta, to jawab 8 hai. Kadam 9 aur 10 matter nahi karte.

## Samasya samjho

Turant code par mat koodo. "Pehla kuch" wale sawaal me rukne ke niyam bilkul theek hote hain, aur hum unhe saaf chahte hain.

Robot ka itihaas tiles ki ek list hai: shuruaat, phir har kadam ke baad 1 tile. Kadam `k` use list ki position `k` wali tile par le jaata hai. Hume **sabse chhota `k`** chahiye jiske liye tile `k` tiles `0, 1, ..., k - 1` me se kisi ke barabar ho. Agar aisa koi `k` nahi, to `-1` print karte hain.

Output tay karne wali details:

- **Shuruaati tile visit hui maani jaati hai.** Example me dohraav khud shuruaat hai. Jo program shuruaat bhoolta hai wo kuch baad ka, ya `-1`, print karta hai.
- **Hum kadam number print karte hain, 1 se gin kar.** Kadam 1 route ka pehla letter hai.
- **"Pehle" ka matlab strictly pehle.** Jis tile par robot abhi aaya, wo khud ki wajah se "pehle visit hui" nahi ginni chahiye.
- **Hum pehle dohraav par rukte hain.** Uske baad ka sab ignore.
- **`-1` ka matlab walk ki har tile alag hai.** Tab walk `n + 1` alag tiles visit karti hai.

Program ka dhaancha:

```
read n and s -> walk from (0, 0); after each step ask "was I here before?" -> print the first step where the answer is yes, or -1
```

> **Note:** "Pehli baar kuch hota hai" wale problems me code se pehle tay karo: kya 0 se gina jaata hai aur kya 1 se, "pehle" kya hai, aur kabhi na ho to kya print karna hai. Yahan: kadam 1 se, shuruaat pehle me ginti hai, aur `-1`.

### Input ke baare me sawaal

- Route kitna lamba? **1 se 2 · 10^5 letters tak.**
- Kaunse letters? **Sirf `U`, `D`, `L` aur `R`.**
- Robot kitni door ja sakta hai? **Har disha me zyada se zyada `n` tiles,** to coordinates -2 · 10^5 aur 2 · 10^5 ke beech rehte hain, aur negative ho sakte hain.
- Kya route tiles ko kai baar dohra sakta hai? **Haan,** par sirf pehla dohraav matter karta hai.

### Output ke baare me sawaal

- Kya print karna hai? **Ek integer: 1 se `n` tak ka kadam number, ya `-1`.**
- Kya jawab 1 ho sakta hai? **Nahi.** Kadam 1 ke baad robot shuruaat se 1 tile door hai, aur usne sirf shuruaat dekhi hai. Sabse chhota sambhav jawab 2 hai, jaise `LR` me.
- Kya `-1` aam hai? **Ye tab hota hai jab walk kabhi khud ko na kaate:** seedhi line, baahar ki taraf spiral, aage badhta zigzag.

Ye jawab tests ke baare me bhi bata dete hain: `-1` ke liye seedhi aur spiral walks, aur theek shuruaat par lautne wali walks.

Ek aur sawaal abhi poochhna kaam ka hai: **kya set ki jagah booleans ka grid use kar sakte hain?** Tile ke 2 coordinates hain, har ek -2 · 10^5 se 2 · 10^5 tak. Har sambhav tile dhakne wale grid me lagbhag 400001 · 400001, yaani 1.6 · 10^11, boxes hain. Ye 256 MB me nahi aata, bits ki tarah bhi nahi. Par robot zyada se zyada `n + 1 = 200001` tiles par khada hota hai. To hume sirf wahi tiles yaad rakhni hain jo wo sach me visit karta hai, aur hash set theek wahi rakhta hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `URRDDLLURR` → `8`.

**Kyun ye example?** Pehla dohraav shuruaati tile hai, 8 kadamon ke ek loop ke baad jo kabhi seedha waapas nahi jaata. Ye chhooti shuruaat aur is idea dono ko pakadta hai ki dohraav sirf "kadam ke baad uska ulta" hai. Kadam 8 ke baad ke 2 letters check karte hain ki hum rukte hain.

**Example 2:** `UURRDD` → `-1`.

**Kyun ye example?** Walk do baar mudti hai par kabhi purani tile ko nahi chhooti: `(0, 1)`, `(0, 2)`, `(1, 2)`, `(2, 2)`, `(2, 1)`, `(2, 0)`. Jawab `-1` hai, "kabhi nahi hota" wala case.

**Example 3:** `LR` → `2`.

**Kyun ye example?** Sabse chhota sambhav jawab. Kadam 1 `(-1, 0)` par jaata hai, kadam 2 seedha shuruaat par waapas aata hai. Isme negative coordinate bhi hai.

Chalo Example 1 par index 0 se shuru karte hain, visit hui tiles ki list rakhte hue:

- shuruaat: `(0, 0)`. Visit hui: `(0, 0)`.
- kadam 1 `U`: `(0, 1)`, nayi.
- kadam 2 `R`: `(1, 1)`, nayi.
- kadam 3 `R`: `(2, 1)`, nayi.
- kadam 4 `D`: `(2, 0)`, nayi.
- kadam 5 `D`: `(2, -1)`, nayi.
- kadam 6 `L`: `(1, -1)`, nayi.
- kadam 7 `L`: `(0, -1)`, nayi.
- kadam 8 `U`: `(0, 0)`. **Pehle visit hui!** Jawab 8 hai. Ruko.

Observations:

- **Jawab tak har tile nayi hai.** To pehle `k` kadam aur shuruaat `k + 1` alag tiles hain. Jo set hum banaate hain usme kabhi dohraav nahi hota.
- **Har kadam par sawaal hai "kya ye tile mere set me hai?"** Ye hash set lookup hai.
- **Tile ek pair `(x, y)` hai,** to pairs ka set ya packed key chahiye.
- **"Pehle check, phir daalo" ka order matter karta hai.** Agar nayi tile pehle daalkar phir check karein, to wo hamesha khud ko dhoondh leti hai.

### Brute force

Seedha tareeka har tile ko list me rakhta hai aur nayi tile ko sabse compare karta hai.

```
tiles = [(0, 0)]
for k = 1 to n:
    move (x, y) by s[k]
    for each t in tiles:
        if t == (x, y): print k and stop
    append (x, y) to tiles
print -1
```

Ye saaf sahi hai: kadam `k` par list me theek tiles `0` se `k - 1` hain, aur hum nayi tile ko sabse compare karte hain.

Kitna dheema? Kadam `k` `k` tiles se compare karta hai. Jab koi dohraav nahi, jaise seedhi line par, to saare `n` kadam chalte hain, to kaam `1 + 2 + ... + n`, lagbhag `n^2 / 2` hai. `n = 2 · 10^5` ke liye ye **2 · 10^10 comparisons** hain. C++ me bhi kai second, aur limit 1 second hai. Hamare tests me bina dohraav wali lambi walks hain, ya bilkul aakhri kadam par dohraav wali, theek ise rokne ke liye.

### Optimal

List ki jagah **hash set** rakho. "Kya `(x, y)` set me hai?" tab average O(1) hai, aur poori walk O(n).

Pair ko hash set me daalne ke liye wahi trick use karte hain jo alag cells ginne me thi. Dono coordinates ko `OFF = 200000` se shift karo taaki kabhi negative na hon, aur aise pack karo

```
key = (x + OFF) * M + (y + OFF)        with M = 400001
```

Kyunki shifted `y` zyada se zyada 400000 hai, jo `M` se kam hai, 2 alag tiles ko kabhi same key nahi milti. Key lagbhag 1.6 · 10^11 tak pahunch sakti hai, to 64-bit honi chahiye. Python me ye sab nahi chahiye: tuple `(x, y)` seedha `set` me jaata hai.

Loop tab ye hai:

```
seen = { key(0, 0) }
for k = 1 to n:
    move (x, y) by s[k]
    if key(x, y) is in seen: print k and stop
    add key(x, y) to seen
print -1
```

Chalo Example 3, `LR`, chalaate hain. `seen` `(0, 0)` se shuru hota hai. Kadam 1: `(-1, 0)`, set me nahi, daal do. Kadam 2: `(0, 0)`, set me hai. 2 print karo. Kadam 1 ka negative `x` shift ki wajah se theek hai: `x + OFF = 199999`.

Aur Example 2, `UURRDD`: 6 tiles me se har ek check hoti hai, koi set me nahi, har ek judti hai. Loop bina hit ke khatam hota hai, to hum `-1` print karte hain. Set 7 tiles ke saath khatam hota hai. Dekho kharcha jawab par kaise tika hai. Jab jawab `k` ho, to loop sirf `k` kadam karta hai, to jaldi dohraane wala robot sasta hai. Time ke liye sabse bura case wo walk hai jo kabhi nahi dohraati: saare `n` kadam chalte hain aur set `n + 1` keys tak badhta hai. Ye phir bhi sirf 2 · 10^5 lookups hai.

**Ye sahi kyun hai?** Kadam `k` se pehle `seen` me theek tiles `0` se `k - 1` ki keys hain: shuruaat sabse pehle daali gayi, aur har kadam apni tile apne check ke baad hi daalta hai. To kadam `k` ka check theek yahi poochhta hai "kya tile `k` pehle ki tiles me hai?". Pehla `k` jahan wo haan kahe, jawab hai, aur agar wo kabhi haan na kahe, to koi tile nahi dohraati aur `-1` sahi hai.

Ab galat mod.

Pehla: **"dohraav ka matlab seedha waapas jaana"**. Sirf aisa letter dhoondhna lalchaata hai jiske baad uska ulta aaye, jaise `L` phir `R`. `LR` par ye chalta hai. **Par ye galat jawab deta hai!** Example 1 me robot 8 kadamon ke loop ke baad shuruaat par lautta hai, aur kisi letter ke baad kabhi uska ulta nahi aata. Sabak: dohraav kisi bhi length ka loop band kar sakta hai, to hume har tile yaad rakhni hai, sirf aakhri nahi.

Doosra: **shuruaat bhoolna**. Agar `seen` khaali shuru ho, to Example 1 ka loop kabhi nahi pakda jaata, kyunki wo jis ek purani tile par pahunchta hai wo `(0, 0)` hai. Program chalta rehta hai aur baad ka kadam, ya `-1`, print karta hai.

Teesra, Java me: **key ki tarah `int[]`**. `HashSet<int[]>` compile hota hai, aur `seen.add(new int[]{x, y})` chalta hai. Par Java me arrays `equals` aur `hashCode` override nahi karte. Same numbers wale 2 arrays 2 alag objects hain, to `seen.contains(new int[]{x, y})` hamesha `false` hai, aur program har baar `-1` print karta hai. Packed `long` use karo, ya `record Point(int x, int y)`, jiske `equals` aur `hashCode` fields compare karte hain.

Chautha: **pehle daalo, phir check karo**. `if (seen.contains(key))` se pehle `seen.add(key)` likhne se har kadam apni hi tile dhoondh leta hai, to program 1 print karta hai. Koi kadam kabhi apni hi tile par "pehle" nahi aata.

> **Note:** Java me kisi type ko `HashSet` element ya `HashMap` key tabhi banao jab uske `equals` aur `hashCode` contents compare karein: `Integer`, `Long`, `String`, `List`, aur records karte hain; arrays aur bina override wali tumhari apni classes nahi karti.

**C++: packed key, insert se pehle check, pehle hit par ruko.**

```cpp
const long long OFF = 200000, M = 400001;
unordered_set<long long> seen;
seen.reserve(2 * (n + 1));
long long x = 0, y = 0;
seen.insert((x + OFF) * M + (y + OFF));
int ans = -1;
for (int i = 0; i < n; i++) {
    char c = s[i];
    if (c == 'U') y++;
    else if (c == 'D') y--;
    else if (c == 'L') x--;
    else x++;
    long long key = (x + OFF) * M + (y + OFF);
    if (seen.count(key)) { ans = i + 1; break; }
    seen.insert(key);
}
cout << ans << "\n";
```

Loop index `i` 0-based hai, to kadam number `i + 1` print hota hai. `break` pehle dohraav par rokta hai, to baad ke letters kabhi nahi padhe jaate.

**Java: `HashSet<Long>` aur factor par cast ke saath wahi.**

```java
final int OFF = 200000, M = 400001;
HashSet<Long> seen = new HashSet<>(2 * (n + 1));
int x = 0, y = 0;
seen.add((long) (x + OFF) * M + (y + OFF));
int ans = -1;
for (int i = 0; i < n; i++) {
    char c = s.charAt(i);
    if (c == 'U') y++;
    else if (c == 'D') y--;
    else if (c == 'L') x--;
    else x++;
    long key = (long) (x + OFF) * M + (y + OFF);
    if (seen.contains(key)) { ans = i + 1; break; }
    seen.add(key);
}
System.out.println(ans);
```

`(long)` cast `(x + OFF)` par baitha hai, to guna kuch bhi ghoomne se pehle 64 bits me hota hai.

## Code likho

Sanity checks:

- Kya shuruaati tile pehle kadam se pehle set me hai?
- Kya check insert se **pehle** hota hai?
- Kya 0-based loop ke liye printed kadam `i + 1` hai?
- Kya loop pehle hit par rukta hai, aur `-1` sirf tab print karta hai jab kabhi hit na ho?
- Kya key unique hai (shift, range se bada multiplier) aur 64-bit?

[[code-tabs]]

Python tuples ka set use karta hai. C++ aur Java tile ko 64-bit key me pack karte hain; JavaScript ise saade number me pack karta hai, jo exact hai kyunki 2^53 se neeche rehta hai. C me hash set nahi hai, to wo apna chhota sa rakhta hai: 2^19 slots ki table, keys ki sabse badi ginti se do guna se zyada, linear probing ke saath. Har key plus 1 rakhi jaati hai, taaki 0 ka matlab khaali slot ho sake. 20 lines me hash set ka poora idea yahi hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki robot purani tile milne se pehle 7 nayi tiles jodta hai.

[[visual:first-old-tile-dry-run]]

Kadam 1 se 7 har ek nayi tile jodte hain. Kadam 8 `(0, 0)`, shuruaat, ko pehle se set me paata hai, aur loop jawab 8 ke saath rukta hai.

**Time complexity:** average O(n). Har kadam chalne ke liye O(1) plus 1 hash lookup aur zyada se zyada 1 insert hai, aur loop pehle dohraav par ya `n` kadamon ke baad rukta hai.

**Space complexity:** set ke liye O(n), zyada se zyada `n + 1` tiles.

Dilchasp observations:

- **Set me kabhi dohraav nahi hota.** Jawab tak har tile nayi hai; "pehla dohraav" ka matlab yahi hai.
- **Operations ka order hi poori trick hai.** Check, phir daalo. Ulta karo to har kadam khud ko dhoondh leta hai.
- **Shuruaat visit hui tile hai.** Shuruaat par lautne wala loop baaki dohraavon jaisa hi dohraav hai.
- **Zyaadatar random walks jaldi dohraati hain,** aksar kuch hi kadamon me. Mushkil tests wo hain jo kabhi nahi dohraate, ya sirf ant me dohraate hain.
- **Har loop ki length even hai.** Agar kadam `k` kadam `j` wali tile par pade, to kadam `j + 1` se `k` tak jitni baar left utni baar right aur jitni baar upar utni baar neeche jaate hain, to `k - j` even hai. Isiliye jawab kabhi 1 nahi: sabse chhota loop, bahar aur seedha waapas, 2 length ka hai.
- **Ye cycle detection hai.** Set ke saath "kya main is state me pehle tha?" kisi bhi process ke liye chalta hai, jab tak state key me fit ho.

Humne kaise test kiya:

- Brute force ne, har pehle ki tile se compare karke, har chhota test check kiya.
- Rectangles jinka akela dohraav shuruaat hai, aakhri kadam par, chhooti shuruaat aur "seedha waapas" idea pakadte hain.
- Seedhi lines, baahar ke spirals aur lambe zigzags `n = 2 · 10^5` par `-1` dete hain aur list wale scan se 2 · 10^10 comparisons karwaate hain.
- `n - 1` kadam right aur 1 kadam left wali walk jawab ko kadam `n` par rakhti hai.
- Samples, dohraav ke saath, Java ki `int[]` key pakadte hain, jo kabhi kuch nahi dhoondhti.

Aam galtiyan:

- Shuruaat ko set me na daalna.
- Check se pehle insert karna.
- 0-based kadam print karna.
- Sirf seedha waapas jaane wala kadam dhoondhna.
- Java set element ki tarah `int[]` use karna.
- Visit hui tiles list ya vector me rakhna.

Is chapter ke related problems: `distinct-cells-on-walk` (wahi walk, rukne ki jagah alag tiles ginna), `digit-square-loop` (wahi "kya ye state dekhi hai?" sawaal, jahan state ek number hai), aur `longest-consecutive-roll-numbers` (akele numbers ka set).

Interview follow-ups:

- **Agar ye bhi print karna ho ki robot us tile par pehle kis kadam par tha?** Key se us kadam tak ka map use karo jab wo pehli baar visit hui. Dohraav par purana kadam `first[key]` hai, aur loop ki length `k - first[key]` hai.
- **Agar robot route ko hamesha dohraata rahe?** 1 poore route ke baad wo kisi `(dx, dy)` se khisak chuka hai. Agar wo `(0, 0)` hai, to 2 rounds ke andar dohraata hai; warna har tile ko agle rounds ki tiles se compare karo, jo khiski hui copies hain.
- **Agar farsh chhota ho, jaise 100 × 100 tiles, deewaron ke saath?** Wahan 2D boolean array bilkul theek set hai, aur hashing se tez.
- **Agar 10^5 length ke kai routes ke liye pehla dohraav chahiye?** Routes ke beech set clear karo, ya har key ke saath route number rakho taaki kabhi clear na karna pade.
- **Agar 2 robots ek saath chalein, har second 1 kadam, aur tumhe pehla second chahiye jab dono same tile par hon?** Ye alag sawaal hai: same second par unki positions compare karo, jisme set ki zaroorat hi nahi. Set "kabhi pehle" ka jawab deta hai, "same waqt" ka nahi.
- **Agar "state" tile nahi, balki tile plus disha ho?** Dono ko key me daalo. Set ko fark nahi padta ki state ka matlab kya hai, bas barabar states ko barabar keys milein.

**Revision card:** `(0, 0)` set me daalo; har kadam par chalo, phir check, phir insert; pehla hit kadam `i + 1` print karta hai; koi hit nahi to `-1`; key `(x + OFF) * M + (y + OFF)` 64 bits me, ya tuple, ya Java record; average O(n).

**"Kya main yahan pehle aaya hoon?" ek set lookup hai, bas shuruaat pehle daalo, insert se pehle check karo, aur aisi key chuno jiski barabari ka sach me matlab "wahi jagah" ho.**
