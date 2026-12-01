## Samasya

**Orders ki ek list `a` aur alag codes wala menu card `b` diya hai. Orders ko menu card par unki jagah ke hisaab se sort karke print karo. Jo codes menu par nahi, wo aakhir me badhte kram me jaate hain.**

```
Input:
7 3
20 5 10 30 20 2 10
30 10 20

Output:
30 10 10 20 20 2 5
```

Menu kehta hai pehle 30, phir 10, phir 20. To 30 ki 1 plate pehle aati hai, phir 10 ki 2 plates, phir 20 ki 2 plates. Codes 5 aur 2 menu par nahi, to wo aakhir me aate hain, chhota pehle: 2, phir 5.

## Samasya samjho

Turant code par mat koodo. Ye sorting ka problem hai, par kram numbers ka aam kram **nahi** hai. Chalo theek se pakka karte hain ki kaunsi plate kis se pehle aati hai.

Codes `x` aur `y` wali 2 plates lo. Pehle kaunsi serve hoti hai?

- **Dono menu par:** jiska code menu card par pehle aata hai. 30 10 se pehle, chahe 30 bada hai.
- **Sirf ek menu par:** menu wali dish. Har menu dish har special request se pehle aati hai, chahe special request ka code chhota ho (example me 2 20 ke baad aata hai).
- **Koi bhi menu par nahi:** chhota code pehle. 2 5 se pehle.
- **Same code:** farak nahi padta, dono ek jaise print hote hain.

To hamare paas **do alag kram jude hue** hain: menu dishes ke liye menu ka kram, phir baaki ke liye numbers ka kram. Hamara kaam inhe ek sort me badalna hai.

Ab wo details jo output tay karti hain:

- **Dohraav rakhe jaate hain.** Agar 10 do baar order hua, to 10 do baar print hota hai. Hum orders sort kar rahe hain, dishes ki list nahi bana rahe.
- **Jo menu dish kisi ne order nahi ki wo nahi dikhti.** Menu order list se lamba ho sakta hai.
- **Menu ke saare codes alag hain,** to har menu dish ki theek 1 jagah hai.
- **Hum theek `n` codes** 1 line par print karte hain.

Hal ka dhaancha, hal jaanne se pehle:

```
read a and b -> give each plate a position rule -> sort the plates by that rule -> print them
```

> **Note:** Jab bhi sort ek "ajeeb" kram use kare, to us kram ko **har item ke liye ek number**, ek key, ke roop me likhne ki koshish karo. Agar ho gaya, to problem "keys nikaalo, keys sort karo" ban jaata hai, aur baaki library sort kar deta hai.

### Input ke baare me sawaal

- Kitne orders aur menu dishes? **Har ek 10^5 tak.**
- Code kitna bada? **1 se 10^9 tak.** Array index ki tarah use karne ke liye bahut bada.
- Kya menu sorted hai? **Nahi.** Wo serve ke kram me hai, jo kuch bhi ho sakta hai.
- Kya orders dohra sakte hain? **Haan.** Kya menu codes dohra sakte hain? **Nahi.**
- Kya koi order menu se gaayab ho sakta hai? **Haan.** Kya har order gaayab ho sakta hai? **Haan**, jaise Sample 3 me.

### Output ke baare me sawaal

- Kitne numbers? **Theek `n`.**
- Kya koi tie todna hai? **Sirf barabar codes ke beech**, aur barabar codes ek jaise print hote hain, to output unique hai.

Chhote sawaal, par har ek code badalta hai: 10^9 tak ke codes jagahon ke saade array ko rok dete hain, dohraav set ko rok deta hai, aur gaayab codes ko apna alag niyam chahiye.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** orders `20 5 10 30 20 2 10`, menu `30 10 20` → `30 10 10 20 20 2 5`.

**Kyun ye example?** Isme sab kuch hai: menu dishes aise menu kram me jo numbers ka kram nahi, dohraav, aur 2 special requests jo "galat" kram me aati hain (5 2 se pehle).

**Example 2:** orders `4 4 1 9 1 4`, menu `9 7 4 3 1` → `9 4 4 4 1 1`.

**Kyun ye example?** Har order menu par hai, aur 2 menu dishes (7 aur 3) kabhi order nahi hui. Ye check karta hai ki bina order wali menu dishes koi nishaan nahi chhodti, aur ek hi dish ki 3 plates saath rehti hain.

**Example 3:** orders `8 3 8 1`, menu `5 6` → `1 3 8 8`.

**Kyun ye example?** Kuch bhi menu par nahi. Tab jawab bas code se sorted orders hai. Jo program sirf menu dishes sambhaalta hai wo yahan kuch print nahi karta.

Chalo Example 1 ko index 0 se haath se chalaate hain. Pehle har menu dish ki jagah likho: 30 jagah 0, 10 jagah 1, 20 jagah 2. Ab orders par chalo:

- `a[0] = 20`: menu par, jagah 2.
- `a[1] = 5`: menu par nahi.
- `a[2] = 10`: jagah 1.
- `a[3] = 30`: jagah 0.
- `a[4] = 20`: jagah 2.
- `a[5] = 2`: menu par nahi.
- `a[6] = 10`: jagah 1.

Jagah ke hisaab se sorted menu plates: 30 (jagah 0), 10, 10 (jagah 1), 20, 20 (jagah 2). Baaki code se sorted: 2, 5. Saath me: `30 10 10 20 20 2 5`.

Observations:

- **Har menu dish ki jagah 0 se `m - 1` tak ka number hai.** Menu plates sort karna matlab us number se sort karna.
- **Special requests ko har jagah se bade numbers chahiye,** aur wo numbers code ke saath badhne chahiye.
- **Codes array ke liye bahut bade hain,** to code ki jagah hash map ya binary search se dhoondhni padegi.
- **Barabar codes ko barabar keys milti hain,** to wo bagal bagal aate hain, jo hame chahiye.

### Brute force

Sabse seedha tareeka menu card ko waise follow karta hai jaise cook karta hai.

```
out = empty
for each menu code c, in menu order:
    for each order x:
        if x == c: append x to out
extras = the orders that are not on the menu, sorted
append extras to out
print out
```

Ye saaf sahi hai: ye theek waise serve karta hai jaise statement batata hai. Kitna dheema hai? `m` menu codes me se har ek ke liye ye saare `n` orders scan karta hai, to `n · m` kadam. `n = m = 10^5` par ye `10^10` kadam hain, bahut dheema. Chhote tests par ye hamara checker hai, `brute.py`.

### Optimal

Brute force `m` baar poochta hai "kaunse orders ye dish hain?" Chalo ise palat dete hain aur har order ke liye ek baar poochte hain **"ye plate kahan jaayegi?"**, ek number ke roop me, **key**.

- Agar `x` menu par jagah `p` par hai, to key **`p`** hai, 0 se `m - 1` tak ka number.
- Agar `x` menu par nahi, to key **`m + x`** hai.

`m + x` kyun? Kyunki `x ≥ 1`, key `m + x` kam se kam `m + 1` hai, har menu jagah se badi. Aur kyunki ye `x` ke saath badhti hai, chhote code wali special requests ko chhoti keys milti hain. To **keys sort karne se theek serve ka kram milta hai**: pehle saari menu jagahein, menu ke kram me, phir saari special requests, code se.

Sort ke baad har key ko waapas code me badalte hain:

- Key `k < m` menu ki jagah hai, to code `b[k]` hai.
- Key `k ≥ m` special request hai, to code `k - m` hai.

Ye key trick lesson ka "sort key me extra jaankari rakho" idea hai. Wahan `value · N + index` jaisi `long` encoding ne ek number ko 2 baatein dhone di. Yahan bhi ek number 2 baatein dhota hai: **kaunsa group** (menu ya nahi) aur **group ke andar kram**.

Code ki jagah dhoondhne ke liye code se jagah ka hash map use karo (Python `dict`, JavaScript `Map`). C++ aur Java me hum sorting ke saath, chapter ke auzaar ke saath, reh sakte hain: menu ke liye `(code, place)` pairs banao, unhe code se sort karo, aur har order ka code **binary search** se dhoondho. Agar code hai, to uski jagah uske bagal me hai. Agar nahi, to plate special request hai.

Chalo Example 1 ko keys ke saath chalaate hain. `m = 3`, jagahein: 30 → 0, 10 → 1, 20 → 2.

```
order:  20   5  10  30  20   2  10
key:     2   8   1   0   2   5   1
```

Special requests ko `3 + 5 = 8` aur `3 + 2 = 5` mile. Keys sort karo: `0 1 1 2 2 5 8`. Decode: 0 → `b[0] = 30`, 1 → 10, 1 → 10, 2 → 20, 2 → 20, 5 → `5 - 3 = 2`, 8 → `8 - 3 = 5`. Output `30 10 10 20 20 2 5`. Sahi.

Example 3: `m = 2`, koi order menu par nahi. Keys `2 + 8 = 10`, `2 + 3 = 5`, `10`, `2 + 1 = 3` hain. Sorted: `3 5 10 10`. Decoded: `1 3 8 8`. Sahi.

Example 2: `m = 5`, jagahein 9 → 0, 7 → 1, 4 → 2, 3 → 3, 1 → 4. Orders `4 4 1 9 1 4` ko keys `2 2 4 0 4 2` milti hain. Sorted: `0 2 2 2 4 4`. Decoded: `9 4 4 4 1 1`. Jagah 1 aur 3 keys me kabhi nahi aati, to 7 aur 3 kabhi print nahi hote, theek jaise statement chahta hai. Bina order wali menu dishes ke liye kuch khaas likhna nahi pada: unki koi plate nahi, to unki koi key nahi.

**Ye sahi kyun hai?** 2 plates ke liye unki keys compare karo. Dono menu par: keys unki jagahein hain, to pehli jagah pehle aati hai. Ek menu par: uski key zyada se zyada `m - 1` hai, doosre ki kam se kam `m + 1`, to menu dish pehle aati hai. Koi nahi: keys `m + x` aur `m + y` hain, jo `x` aur `y` ki tarah compare hoti hain. Har case serve ke niyam se milta hai, to key se sort karna niyam se sort karna hai.

Ab lalchaane wale galat mod.

Pehla hai **map ki default value**. C++ me `std::map` ya `unordered_map` par `pos[x]` entry na ho to bana deta hai, value 0 ke saath. Ye ek tez lookup jaisa lagta hai, to tum `key = pos[x]` likhte ho. Example 1 par plates 5 aur 2 ko jagah 0 milti hai, 30 jaisi. **Par ye galat jawab deta hai!** `(place, code)` se sort karne par `2 5 30 10 10 20 20` print hota hai: special requests pehli menu dish ke saath serve ho jaati hain. Seekh: key hai ya nahi ye **poochhne** ke liye kabhi `[]` use mat karo. C++ me `find` ya `count`, Java me `containsKey` ya `getOrDefault`, Python me `in` use karo. Aur pakka karo ki "gaayab" jawab asli jagah jaisa na dikhe.

Doosra hai **special requests ko input ke kram me rakhna**. Agar tum unhe alag list me jama karke seedha jod dete ho, to `5 2` `5 2` hi nikalta hai, par statement `2 5` maangta hai. Har group ka niyam padho, sirf mukhya wale ka nahi.

Teesra hai **dohraav girana**. Ek shortcut "har menu dish ke liye, agar order hui to print karo" order hue codes ka set use karta hai. Ye Example 1 me 10 ek baar print karta hai, par 10 do baar order hua tha. Hum plates ki list sort kar rahe hain, dishes ki list nahi. Ginti se ye theek ho jaata (har menu dish `count[c]` baar print karo), aur ye ek sahi vikalp hai, isi idea ka counting-sort wala roop.

> **Note:** Jab 2 groups ke liye key banao, to unke beech aisa gap rakho jo koi asli value paar na kar sake. Yahan har menu jagah `m` se neeche hai aur har special key `m` se upar. Agar special requests ko `m + x` ki jagah key `x` milti, to code 1 jagah 0 aur 2 ke beech aa jaata aur kram tod deta.

**C++: sorted (code, place) pairs, binary search, phir keys sort karo.**

```cpp
vector<pair<long long, int>> menu(m);
for (int i = 0; i < m; i++) menu[i] = {b[i], i};
sort(menu.begin(), menu.end());
vector<long long> keys(n);
for (int i = 0; i < n; i++) {
    long long x = a[i];
    auto it = lower_bound(menu.begin(), menu.end(), make_pair(x, INT_MIN));
    keys[i] = (it != menu.end() && it->first == x) ? it->second : m + x;
}
sort(keys.begin(), keys.end());
for (int i = 0; i < n; i++) {
    long long k = keys[i];
    cout << (i ? " " : "") << (k < m ? b[k] : k - m);
}
cout << "\n";
```

`(x, INT_MIN)` ke saath `lower_bound` pehla pair dhoondhta hai jiska code kam se kam `x` ho. Agar uska code `x` ke barabar hai, to dish menu par hai.

**Java: wahi, har menu dish ke liye 1 `long` ke saath.**

```java
final long S = 1L << 17;
long[] menu = new long[m];
for (int i = 0; i < m; i++) menu[i] = b[i] * S + i;
Arrays.sort(menu);
long[] keys = new long[n];
for (int i = 0; i < n; i++) {
    long x = a[i];
    int lo = 0, hi = m;
    while (lo < hi) {
        int mid = (lo + hi) >>> 1;
        if (menu[mid] < x * S) lo = mid + 1;
        else hi = mid;
    }
    keys[i] = (lo < m && menu[lo] / S == x) ? menu[lo] % S : m + x;
}
Arrays.sort(keys);
```

`S = 2^17 = 131072 > 10^5` ke saath `code · S + place` pack karna pair ko 1 `long` me rakhta hai (zyada se zyada lagbhag `1.3 · 10^14`), to primitive array par `Arrays.sort` bina boxing ke code se sort karta hai. Phir `menu[lo] / S` code hai aur `menu[lo] % S` jagah.

## Code likho

Agar key ka idea saaf hai, to code chhota hai. Pehle sanity checks:

- Kya menu dish ko uski jagah milti hai, 0 se `m - 1`?
- Kya gaayab dish ko `m + x` milta hai, aur galti se kabhi jagah 0 nahi?
- Kya keys 64-bit type me hain? (`m + x` zyada se zyada lagbhag `1.0001 · 10^9` hai, jo abhi bhi `int` me aata hai, par Java ki packing `code · S` nahi aati.)
- Kya har key waapas decode hoti hai: `k < m` ke liye `b[k]`, warna `k - m`?
- Kya dohraav rakhe gaye, taaki theek `n` codes print hon?

[[code-tabs]]

Saare 5 programs har plate ki 1 key nikaalte hain, keys sort karte hain, aur unhe decode karte hain. Python aur JavaScript jagah hash map se dhoondhte hain; C++, Java aur C menu ko code se sort karke binary search use karte hain. Output ek buffer me banta hai aur ek baar print hota hai, kyunki `10^5` alag prints dheeme hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain har plate ko uski key kaise milti hai.

[[visual:menu-key-dry-run]]

Plates ko keys `2 8 1 0 2 5 1` milti hain. Sort ke baad wo `0 1 1 2 2 5 8` hain, jo decode hokar `30 10 10 20 20 2 5` banti hain.

**Time complexity:** menu sort karne ke liye O(m log m), binary searches ke liye O(n log m), aur keys sort karne ke liye O(n log n). Hash map ke saath har lookup average O(1) hai. `n = m = 10^5` ke liye ye kuch million kadam hain, brute force ke `10^10` ke muqable.

**Space complexity:** keys aur menu ke liye O(n + m).

Dilchasp observations:

- **Custom kram ek number ban jaata hai.** Har plate ko key milte hi koi bhi sort chalta hai, aur stability bhi maayne nahi rakhti kyunki barabar keys ka matlab barabar codes.
- **Do groups ko key me gap chahiye.** Jagahein `m` se neeche rehti hain, special requests upar.
- **Key decode ho sakti hai,** to hame asli code uske saath dhona nahi pada.
- **Counting ka nazariya:** har menu dish ke orders gino aur `b[0]` ko `count` baar print karo, phir `b[1]`, aur aise hi. Ye O(n + m) plus special requests ka sort hai, menu jagahon par ek counting sort.

Humne kaise test kiya:

- Brute force, jo dish dar dish serve karta hai, ne har chhota test check kiya.
- Random kram me bahut special requests wale tests "input ke kram me jodo" pakadte hain.
- Jin tests me special requests ke codes menu codes se chhote hain, wo jagah 0 paane wali gaayab dish pakadte hain.
- Kam alag dishes aur bahut dohraav wale tests us program ko pakadte hain jo har dish ek baar print karta hai.
- Jin tests me koi order ya har order menu par hai, wo dono groups ko akele check karte hain.
- `n = 10^5` aur `10^9` tak ke codes wale tests speed aur badi values check karte hain.

Aam galtiyan:

- `x` menu par hai ya nahi ye test karne ke liye `map[x]` use karna.
- Special requests ko `m +` gap ke bina key `x` dena.
- Special requests sort karna bhoolna.
- Har menu dish ko har plate ke liye ek baar ki jagah sirf ek baar print karna.
- `10^9` tak ke codes ke saath saada array `place[code]` use karna.

Is chapter ke related problems: `dense-rank-scoreboard` (sort ke dauraan indices rakhna), `consistency-badge-level` (sort ki jagah count array), aur `k-lightest-parcels-positions` (`(value, index)` pairs sort karna).

Interview follow-ups:

- **Agar special requests ko apna input kram rakhna ho?** Unhe key `m + i` do, jahan `i` orders me unki position hai.
- **Agar codes strings hon?** String se jagah ka hash map use karo, aur special requests ko alag se string se sort karke jodo.
- **Kya plates sort kiye bina kar sakte ho?** Haan: hash map se har menu dish ke orders gino, har `j` ke liye `b[j]` ko `count[b[j]]` baar print karo, aur sirf special requests sort karo.
- **Agar wahi menu kai dino ke orders ke liye use ho?** Code-se-jagah map ek baar O(m) me banao. Phir har din sirf apni keys ke liye O(n log n) leta hai, menu chahe kitna bhi lamba ho.

**Revision card:** key = `x` ki jagah (0 se `m - 1`) agar menu par hai, warna `m + x`; keys sort karo; `k < m` ko `b[k]` decode karo, warna `k - m`; jagah hash map se ya sorted `(code, place)` pairs par binary search se.

**Jab sort ek ajeeb kram follow kare, to us kram ko har item ke liye ek number me badlo, groups ke beech gap chhodo, aur ek saadharan sort ko kaam karne do.**
