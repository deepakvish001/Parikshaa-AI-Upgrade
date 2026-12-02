## Samasya

**Shelf par `n` prices `p[1..n]` di hain. Tay karo ki kya theek 2 jagahon `i < j` ke tins badalne se prices non-decreasing order me aa jaati hain. Agar wo pehle se order me hain to `0 0` print karo, agar 1 badlaav unhe theek karta hai to jagahein `i j`, warna `-1`.**

```
Input:
6
10 50 30 40 20 60

Output:
2 5
```

Order me prices `10 20 30 40 50 60` hongi. Shelf par jagah 2 par 50 hai, jahan 20 hona chahiye, aur jagah 5 par 20 hai, jahan 50 hona chahiye. Baaki har jagah par pehle se sahi price hai. Jagah 2 aur 5 ke tins badalne se poori shelf theek ho jaati hai, to hum `2 5` print karte hain.

## Samasya samjho

Turant code par mat koodo. Pehle "order me" aur "1 swap" shabdon ko bilkul saaf karte hain.

**Order me** ka matlab non-decreasing: `p[1] ≤ p[2] ≤ ... ≤ p[n]`. Barabar prices ek doosre ke paas khadi ho sakti hain. To `20 20 30 40 40` order me hai, aur wo shelf bhi jahan har price same hai.

**Swap** 2 jagahein `i < j` chunta hai aur 2 tins aapas me badal deta hai. Aur kuch nahi hilta. Prices numbers ka wahi set rehti hain; sirf unki jagahein badalti hain.

3 mumkin jawab hain:

- Shelf pehle se order me hai: `0 0` print karo. Is case me hum kuch swap nahi karte, chahe 2 barabar tins badalne se bhi shelf order me rehti.
- Shelf order se bahar hai, aur 1 swap use theek karta hai: 2 jagahein print karo, chhoti pehle.
- Shelf order se bahar hai, aur koi akela swap use theek nahi karta: `-1` print karo.

Jagahein 1 se gini jaati hain, jaise Ravi ginta hai. Agar code ke andar array 0-based hai, to print karte waqt 1 jodo.

Program ka dhaancha, tareeka jaanne se pehle:

```
read p -> is it already in order? -> else: which 2 places would 1 swap have to touch? -> does that swap work? -> print
```

> **Note:** Jo problem poochhti hai "kya 1 move se goal tak pahunch sakte hain?", usme pehle goal ko bilkul saaf likho. Agar goal ek akela, tay arrangement hai, to moves try karne ki jagah input ko seedhe usse compare kar sakte ho.

### Input ke baare me sawaal

- Kitne tins? **1 se 10^5 tak.** 1 tin ke saath shelf hamesha order me hai.
- Price kitni badi? **1 se 10^9 tak.** Ye 32-bit `int` me aati hai, aur hum prices jodte nahi, to overflow mumkin nahi.
- Kya prices repeat ho sakti hain? **Haan.** Zyaadatar galat solutions yahin toot te hain, jaise hum dekhenge.
- Kya shelf lagbhag sorted hai? **Zaroori nahi.** Wo koi bhi order ho sakta hai.

### Output ke baare me sawaal

- Kya hamesha output hai? **Haan:** `0 0`, ek pair, ya `-1`.
- Kya 2 alag pairs dono kaam kar sakte hain? **Nahi, kabhi nahi, order se bahar shelf ke liye.** Hum neeche ise prove karte hain. Statement phir bhi batata hai ki kai pairs hote to kaun sa print karna, par wo case kabhi nahi hota.
- Kya pair `i j` ki tarah print hota hai jahan `i < j`? **Haan,** chhoti jagah pehle.

Ab hum task jaante hain. Tool dhoondhte hain.

## Hal tak pahuncho

Ye checkpoint problem hai, to statement koi technique ka naam nahi leta. Clues ikattha karte hain.

- **"order me"**, **"`p[1] ≤ p[2] ≤ ... ≤ p[n]`"**: goal ek **sorted** row hai. Jab bhi problem ka goal "sorted" ho, poochho: sorted version kaisa dikhta hai, aur kya main use seedhe bana sakta hoon?
- **"tins badalna"**: swap kabhi nahi badalta ki shelf par **kaun si** prices hain, sirf ye ki wo **kahan** khadi hain. To theek shelf, agar hai, to usme abhi wali prices hi hain, non-decreasing order me.
- **"1 swap"**: swap theek **2 jagahein** badalta hai. Baaki har jagah pehle se sahi honi chahiye.
- **`n ≤ 10^5`**: saare pairs try karna bahut zyada hai, jaise hum ginenge.

Pehle 2 clues jodo. Prices ke ek tay set ke kitne non-decreasing orders hote hain? Theek 1. Agar tum prices chhoti se badi likho, to barabar prices saath khadi hoti hain aur kahin koi choice nahi: price list me barabar price wale tins ek jaise dikhte hain. To **theek shelf sirf `p` ki sorted copy ho sakti hai**. Clues is taraf ishaara karte hain: **ek copy sort karo, phir use shelf se compare karo**.

Pehle kuch cases haath se karte hain.

**Example 1:** `10 50 30 40 20 60` → `2 5`.

**Kyun ye example?** 2 galat jagah wale tins door door hain, jagah 2 aur 5 par. Jo solution sirf padosiyon ko badalna try karta hai wo ise chhod deta hai. Aur unke beech wo tins hain jo pehle se sahi hain.

**Example 2:** `20 20 30 40 40` → `0 0`.

**Kyun ye example?** Ye order me hai, par isme barabar padosi hain. Jo check strict badhna chahta hai, `p[i] < p[i + 1]`, wo ise order se bahar kahega. Statement barabar prices ko saath saath allow karta hai.

**Example 3:** `30 10 20 40 50` → `-1`.

**Kyun ye example?** Ye order se bahar hai, par 3 sabse chhoti prices ghoomi hui hain: 30 wahan hai jahan 10 hona chahiye, 10 wahan jahan 20, 20 wahan jahan 30. 1 swap in 3 me se zyada se zyada 2 jagahein theek karta hai, to jawab `-1` hai.

Example 1 ko haath se chalate hain, index 0 se, sorted copy `10 20 30 40 50 60` ke saath jagah dar jagah:

- Jagah 1: shelf 10, copy 10. Same.
- Jagah 2: shelf 50, copy 20. **Alag.**
- Jagah 3: shelf 30, copy 30. Same.
- Jagah 4: shelf 40, copy 40. Same.
- Jagah 5: shelf 20, copy 50. **Alag.**
- Jagah 6: shelf 60, copy 60. Same.

2 jagahein alag hain: 2 aur 5. Unhe badalne se jagah 2 par 20 aur jagah 5 par 50 aata hai, jo bilkul copy hai. Jawab `2 5`.

Observations:

- **Goal unique hai:** sorted copy.
- **Swap theek 2 jagahon ko chhoota hai,** to 1 swap ke baad shelf apne purane roop se zyada se zyada 2 jagahon par alag ho sakti hai.
- **Copy se alag saari jagahein swap ke andar honi chahiye.** Swap ke bahar ki jagah apna tin rakhti hai, to use pehle se match karna chahiye.

### Brute force

Seedha tareeka har swap try karta hai.

```
if p is in order: print 0 0, stop
for i = 1 to n:
    for j = i + 1 to n:
        exchange p[i] and p[j]
        if p is in order: print i j, stop
        exchange p[i] and p[j] back
print -1
```

Ye paribhasha se hi sahi hai: ye har mumkin swap try karta hai, pehle sabse chhota `i` aur phir sabse chhota `j` ke order me, aur har baar poori shelf check karta hai.

Kitna dheema? Lagbhag `n^2 / 2` pairs hain, aur har check `n - 1` padosiyon par chalta hai. Ye lagbhag `n^3 / 2` steps hai. `n = 10^5` ke liye ye **5 · 10^14** hai, bilkul nahi chalega. Check ke bina bhi, sirf `5 · 10^9` pairs ki list banana bahut dheema hai. Chhote tests par ye achha checker hai, aur yahi hamara `brute.py` hai.

### Optimal

Observations ko pakka banao.

Maan lo `s` `p` ki sorted copy hai, aur `D` un jagahon ki list hai jahan `p[k] ≠ s[k]`.

1. Agar `D` khaali hai, to shelf pehle se `s` ke barabar hai, yaani order me hai: `0 0` print karo.
2. Maan lo jagah `i < j` par 1 swap shelf theek karta hai. Nateeja `s` hona chahiye. `i` aur `j` ke alawa har jagah apna tin rakhti hai, to use pehle se `s` se match karna chahiye. Matlab **`D` `{i, j}` ke andar hai**, to `D` me zyada se zyada 2 jagahein hain.
3. `D` me theek 1 jagah nahi ho sakti. `p` aur `s` me wahi prices hain. Agar wo jagah `k` ke alawa har jagah match karte, to `p[k]` aur `s[k]` dono "bachi hui price" hote, to wo barabar hote. To `D` me 0, 2, ya kam se kam 3 jagahein hain.
4. Agar `D` me theek 2 jagahein `i < j` hain, to `i, j` par swap hamesha kaam karta hai. `i` aur `j` ke bahar shelf `s` se match karti hai, to 2 prices `p[i], p[j]` wahi 2 prices hain jo `s[i], s[j]`. Kyunki `p[i] ≠ s[i]`, hume milta hai `p[i] = s[j]` aur `p[j] = s[i]`. Unhe badalne se bilkul `s` milta hai.
5. Agar `D` me 3 ya zyada jagahein hain, to koi swap sabko cover nahi kar sakta: `-1` print karo.

To poora algorithm hai: **ek copy sort karo, alag jagahein ikattha karo, aur dekho kitni hain.** Step 2 ye bhi prove karta hai ki pair unique hai: kaam karne wale har swap me `D` ki dono jagahein honi chahiye, to wo bilkul `D` hai.

Tareeke par bharosa karne se pehle use baaki 2 examples par check karte hain.

Example 3 `30 10 20 40 50` hai, copy `10 20 30 40 50` ke saath. Jagah 1 par 10 ke saamne 30 hai, jagah 2 par 20 ke saamne 10, jagah 3 par 30 ke saamne 20, aur jagah 4 aur 5 match karti hain. Ye 3 farak hain, to jawab `-1` hai. Dhyan do ki swap ka koi chalaak chunaav bhi madad nahi karta: hum koi bhi 2 jagahein badlein, 3 galat jagahon me se kam se kam 1 achhooti rehti hai aur usme abhi bhi galat price hai.

Example 2 `20 20 30 40 40` hai. Iski sorted copy wahi row hai, to 0 farak hain aur hum `0 0` print karte hain. Hume kabhi sochna nahi pada ki `20 20` "order me" ginta hai ya nahi; copy ne hamare liye tay kar diya.

Sorted copy kyun, aur gintiyon ka hash map kyun nahi? Gintiyan batati hain ki shelf par **kaun si** prices hain, par ye sawaal is baare me hai ki wo **kahan** khadi hain. Dono rows me paribhasha se wahi prices hain, to unki gintiyan hamesha barabar hain aur kuch nahi batatin. Sorted copy jagahein rakhti hai, aur jagahein hi wo cheez hain jo swap badalta hai.

Ab galat mod.

Pehla bahut natural hai. "Swap drops banata hai. Pehli jagah dhoondho jahan price girti hai, `p[k] > p[k + 1]`, uska left tin lo; aakhri drop dhoondho, uska right tin lo; un 2 ko swap karo." Example 1 par ye chalta hai: drops 50 > 30 aur 40 > 20 hain, to ye jagah 2 aur 5 swap karta hai. **Par ye galat jawab deta hai!** `10 30 30 20` lo. Sorted copy `10 20 30 30` hai, jo jagah 2 aur 4 par alag hai, to jawab `2 4` hai. Akela drop jagah 3 aur 4 ke beech `30 > 20` hai. Drop wala tareeka jagah 3 aur 4 swap karta hai aur `10 30 20 30` paata hai, abhi bhi order se bahar, aur `-1` print karta hai. Galat jagah wala 30 2 barabar 30s me se **pehla** tha, drop ke paas wala nahi. Seekh: **barabar values ke saath, "drop ke paas wala tin" hamesha galat jagah wala tin nahi hota.** Sorted copy ko barabar values ke runs se koi farak nahi padta.

Doosra galat mod copy me hi hai. Java me `int[] s = p;` array ko copy **nahi** karta. Ye `s` ko usi array ka doosra naam bana deta hai. Phir `Arrays.sort(s)` shelf ko bhi sort kar deta hai, har jagah match karti hai, aur program har input par `0 0` print karta hai. `int[] s = p.clone();` likho. C++ me `vector<int> s = p;` copy banata hai, par `vector<int>& s = p;` nahi banata. Python me `s = sorted(p)` nayi list banata hai, jabki `p.sort()` khud `p` ko badal deta hai.

Teesra galat mod chhota sochna hai: "1 swap 1 drop theek karta hai, to main pehle drop ke 2 padosi swap karke test karta hoon." Ye `1 3 2 4 5` sambhaal leta hai, par Example 1 nahi, jahan 2 tins 3 jagah door hain.

> **Note:** Jab barabar values allowed hon, har idea ko aise input par test karo jisme gadbad wali jagah ke paas barabar values ka run ho, jaise `10 30 30 20`. Padosiyon ko dekhne wale niyam, jaise "pehla drop", aksar run ka galat sadasya chunte hain.

**C++: asli copy, use sort karo, farak ikattha karo.**

```cpp
vector<int> s = p;
sort(s.begin(), s.end());
vector<int> wrong;
for (int i = 0; i < n; i++) {
    if (p[i] != s[i]) wrong.push_back(i + 1);
}
if (wrong.empty()) cout << "0 0\n";
else if (wrong.size() == 2) cout << wrong[0] << " " << wrong[1] << "\n";
else cout << "-1\n";
```

`vector<int> s = p;` saari `n` prices copy karta hai, to `s` sort karne se `p` waisa hi rehta hai. `wrong` 1-based jagahein rakhta hai, to use seedhe print kiya ja sakta hai.

**Java: wahi `clone()` ke saath.**

```java
int[] s = p.clone();
Arrays.sort(s);
ArrayList<Integer> wrong = new ArrayList<>();
for (int i = 0; i < n; i++) {
    if (p[i] != s[i]) wrong.add(i + 1);
}
if (wrong.isEmpty()) System.out.println("0 0");
else if (wrong.size() == 2) System.out.println(wrong.get(0) + " " + wrong.get(1));
else System.out.println("-1");
```

`p.clone()` same prices ke saath naya array banata hai. `p[i] != s[i]` 2 `int` values compare karta hai, jo safe hai; sirf `Integer` objects ko `.equals` chahiye.

## Code likho

Submit karne se pehle sanity checks:

- Kya copy asli copy hai, taaki shelf khud unsorted rahe?
- Kya "order me" wala test non-strict hai, taaki barabar padosi allowed hon? (Sorted copy se compare karna ye tumhare liye sambhaal leta hai.)
- Kya kuch alag na hone par tum `0 0` print karte ho, `-1` ya pair nahi?
- Kya tum 1-based jagahein print karte ho, chhoti pehle?
- Kya tum 3 ya zyada farak par `-1` print karte ho, aur theek 2 par kabhi nahi?

[[code-tabs]]

Saare 5 programs ek copy sort karte hain aur gin te hain ki kitni jagahon par wo shelf se alag hai. Python `sorted(p)` use karta hai, C++ `vector` copy karta hai, Java `clone()` use karta hai, C `qsort` se pehle doosre array me copy karta hai, aur JavaScript `Int32Array` me copy karta hai jiska `sort()` numbers compare karta hai, text nahi. Java `In` reader se padhta hai, kyunki `Scanner` se `10^5` numbers dheeme honge.

## Jaancho aur seekho

Program ko Example 1 par chalate hain aur shelf aur copy ko saath saath dekhte hain.

[[visual:sorted-copy-dry-run]]

Copy `10 20 30 40 50 60` hai. 6 jagahon par chalte hue sirf jagah 2 aur 5 alag hain, to faraq ki ginti 2 par khatam hoti hai, aur program `2 5` print karta hai.

**Time complexity:** sort ke liye O(n log n), aur comparison ke liye O(n). `n = 10^5` ke liye ye lagbhag `1.7 · 10^6` comparisons hai, brute force ke `5 · 10^14` steps ke mukable.

**Space complexity:** sorted copy ke liye O(n).

Dilchasp observations:

- **Jab goal "sorted" hai, to goal pehle se pata hai.** Moves dhoondhne ki jagah use banao aur compare karo.
- **Swap 2 jagahein badalta hai, to wo zyada se zyada 2 farak theek kar sakta hai.** Farak ginna sawaal ka jawab deta hai.
- **Theek 1 farak namumkin hai,** kyunki shelf aur copy me wahi prices hain.
- **Theek 2 farak hamesha kaam karte hain.** Ginti ke baad koi extra check nahi chahiye.
- **Barabar values padosi wale shortcuts tod deti hain,** aur sorted copy wale tareeke par bilkul asar nahi daalti.

Humne ise kaise test kiya:

- Brute force ne, jo har swap try karta hai, har chhota test check kiya.
- Jin shelves me galat jagah wala tin barabar prices ke run ka pehla hai, wo "pehle aur aakhri drop ke ends swap karo" ko pakadti hain.
- Jin shelves me 2 galat tins door door hain, wo "sirf padosi swap karo" ko pakadti hain.
- Swap wala har test us sort ko pakadta hai jo shelf ko bhi sort kar deta hai, kyunki wo hamesha `0 0` print karta hai.
- Barabar padosiyon wali sorted shelves strict "order me" check ko pakadti hain.
- 2 alag swaps, 3 tins ka ghoomna, ya random order wali shelves ko `-1` print karna chahiye.
- `10^5` tins ki shelves speed check karti hain.

Aam galtiyan:

- Copy ki jagah khud shelf ko sort karna.
- Barabar prices ke aas paas hone par pehla aur aakhri drop use karna.
- Sirf padosi try karna.
- Barabar padosiyon ko "order se bahar" kehna.
- 0-based jagahein print karna.
- Pehle se order wali shelf ke liye `-1` print karna.

Is chapter ki related problems: `least-frequent-badge` (barabar values ko group karne ke tareeke ki tarah sorting), `same-sweets-two-boxes` (2 lists ko value dar value compare karna) aur `trim-k-outliers` (pehle sort karo, phir sorted order me padosi dekho).

Interview follow-ups:

- **Agar `k` swaps tak allowed hon?** Sawaal ban jaata hai "shelf sort karne ke liye kam se kam kitne swaps?" Alag prices ke liye ye `n` minus us permutation ke cycles ki ginti hai jo har tin ko uski sorted jagah le jaata hai.
- **Agar sirf padosi tins badle ja sakein?** Tab kam se kam swaps inversions ki ginti hai, wo pairs `i < j` jinme `p[i] > p[j]`, jo merge sort se O(n log n) me gine ja sakte hain.
- **Agar 1 swap ki jagah ek block ka 1 reversal allowed ho?** Phir se sorted copy se compare karo: alag jagahein 1 block banani chahiye, aur use ulatne se copy milni chahiye.
- **Agar memory tight ho aur array copy na kar sako?** Drops se pehli aur aakhri order se bahar jagah dhoondho, phir barabar values par bahar ki taraf khiskaakar endpoints theek karo; dhyan se O(n) me ho sakta hai, par sorted copy sahi likhna kahin aasaan hai.
- **Agar shelf ghat te order me sorted ho?** Copy ko ghat te order me sort karo; baaki sab same hai.

**Revision card:** asli copy sort karo; `D` = jagahein jahan shelf ≠ copy; `|D| = 0` → `0 0`, `|D| = 2` → 2 jagahein, warna `-1`; O(n log n). Jaal: copy ki jagah aliasing, aur barabar values ke saath drop wale shortcuts.

**Jab goal sorted row ho, to pehle sorted row banao: phir sawaal sirf itna hai ki input usse kitna door hai.**
