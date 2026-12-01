## Samasya

**Ek sadak ke kinaare `n` khambe khade hain jinki heights `a[1..n]` hain, sadak ke order me, sorted nahi. `q` requests `h` me se har ek ke liye pehle khambe (sabse chhota `i`) ka number print karo jiske liye `a[i] ≥ h`, ya -1 agar koi khamba itna lamba nahi.**

```
Input:
6 5
4 9 3 12 7 15
8 4 13 20 10

Output:
2
1
6
-1
4
```

Khamba 1 se chalo. Request 8 ke liye khamba 1 (height 4) chhota hai aur khamba 2 (height 9) kaafi lamba hai: 2 print karo. 4 ke liye khamba 1 hi chal jaata hai. 13 ke liye sirf khamba 6 (height 15) kaafi lamba hai. 20 ke liye koi nahi: -1 print karo. 10 ke liye khambe 1 se 3 chhote hain aur khamba 4 (height 12) chalta hai.

## Samasya samjho

Sawaal dheere padho, kyunki isme 2 shabd saara kaam karte hain: **pehla** aur **kaafi lamba**.

- **Kaafi lamba** matlab `a[i] ≥ h`. Theek `h` ka khamba bhi ginta hai. Statement "kam se kam" kehta hai, "se lamba" nahi.
- **Pehla** matlab sabse chhota khamba number, panchayat office ke sabse paas wala. Sabse lamba khamba nahi, aur wo khamba bhi nahi jiski height `h` ke sabse kareeb hai.
- **-1** matlab har khamba `h` se chhota hai, jo theek tab hota hai jab poori sadak ka sabse lamba khamba `h` se chhota ho.

Heights **sorted nahi** hain. Wo usi order me hain jisme khambe sadak par khade hain. Yahi is problem ko is chapter ki pehle ki "pehli value kam se kam `x`" problems se alag banata hai: hum search khud `a` par nahi chala sakte.

Ye raha Sample 1 ek table ki tarah, ek aur row ke saath jo jaldi chahiye hogi:

| khamba | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| height `a` | 4 | 9 | 3 | 12 | 7 | 15 |
| ab tak sabse lamba | 4 | 9 | 9 | 12 | 12 | 15 |

Row "ab tak sabse lamba" har khambe `i` ke liye batati hai ki khambe 1 se `i` me sabse badi height kya hai. Dekho ye kaise chalti hai: 4, 9, 9, 12, 12, 15. Ye kabhi neeche nahi jaati. Lambe ke baad aaya chhota khamba, jaise khamba 2 ke baad khamba 3, ise kam nahi karta. Ye yaad rakho.

> **Note:** Interviewer se poochhne layak sawaal hai "pehla khamba, ya sabse sahi khamba?". Agar worker ko sabse chhota khamba chahiye hota jo phir bhi kaafi lamba ho, to jawab heights sort karke aata. Yahan worker khamba 1 se chalta hai aur pehle chalne wale khambe par rukta hai, isliye sadak ka order maayne rakhta hai aur use bachaana padega.

Hal ka dhaancha, hal jaane se pehle:

```
read n, q and a[1..n] -> prepare something in O(n) -> answer each h with a fast search -> print q lines
```

### Input ke sawaal

- Kitne khambe? **1 se 2 · 10^5 tak.**
- Kitni requests? **1 se 2 · 10^5 tak.**
- Khamba kitna lamba, aur request kitni badi? **1 se 10^9 tak.** Dono `int` me aate hain.
- Kya heights sorted hain? **Nahi.** Wo sadak ke order me hain, aur 2 khambon ki height same ho sakti hai.
- Kya 2 requests same ho sakti hain? **Haan.** Har ek ki apni line hai.

### Output ke sawaal

- Kitni lines? **Har request ki 1, `q` lines.**
- Kaun se numbers aa sakte hain? **1 se `n` tak ek khamba number, ya -1.**
- Kya jawab kabhi 0 hota hai? **Nahi.** Khambe 1 se gine jaate hain, aur "koi nahi" -1 likha jaata hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch requests haath se hal karte hain.

**Example 1:** Sample 1, heights `4 9 3 12 7 15`, requests `8 4 13 20 10` → `2 1 6 -1 4`.

**Kyun ye example?** Isme lambe khambon ke baad chhote khambe hain (khamba 2 ke baad khamba 3, khamba 4 ke baad khamba 5), ek request jiska jawab khamba 1 deta hai, ek request jiska jawab sirf aakhri khamba deta hai, ek request jiska jawab koi khamba nahi deta, aur ek request jiska jawab beech me hai. Is page ka dry run bhi isi par hai.

**Example 2:** Sample 2, heights `2 7 1 1 6`, requests `6 3 7` → `2 2 2`.

**Kyun ye example?** Har jawab khamba 2 hai, kyunki khamba 2 lamba hai aur jaldi aata hai. Request 6 ke liye sadak me aage theek 6 ka ek khamba bhi hai, khamba 5, aur wahi sabse chhota khamba hai jo kaafi lamba hai. Jo program "sabse fit" khamba dhoondhta hai wo 5 print karta hai. Jo program raw heights par binary search karta hai wo bhi yahan galat hota hai, jaise hum dekhenge.

**Example 3:** Sample 3, heights `10 10 10 10`, requests `10 11 1` → `1 -1 1`.

**Kyun ye example?** Saare khambe barabar hain. Us height ke barabar request ko khamba 1 ginna hi chahiye, to `≥` aur `>` ka farak test hota hai. Height se sirf 1 zyada request -1 deti hai, aur sabse chhoti mumkin request, 1, ka jawab khamba 1 deta hai.

Chalo khamba 1 se shuru karte hain aur Example 1 haath se hal karte hain, jaise worker chalta hai.

- Request 8: khamba 1 4 hai, chhota. Khamba 2 9 hai, aur `9 ≥ 8`. 2 print karo.
- Request 4: khamba 1 4 hai, aur `4 ≥ 4`. 1 print karo.
- Request 13: khambe 1 se 5 4, 9, 3, 12, 7 hain, sab 13 se neeche. Khamba 6 15 hai. 6 print karo.
- Request 20: hum saare 6 khambe chalte hain aur koi 20 ya zyada nahi. -1 print karo.
- Request 10: 4, 9 aur 3 chhote hain; khamba 4 12 hai. 4 print karo.

Observations:

- **"Khambe 1 se `i` me koi kaafi lamba hai" aur "khambe 1 se `i` me sabse lamba kaafi lamba hai" ek hi baat hai.** Agar unme sabse lamba `≥ h` hai, to wahi sabse lamba khamba chalta hai; agar sabse lamba `< h` hai, to unme se har ek `< h` hai.
- **Ab tak sabse lamba kabhi neeche nahi jaata.** Ise `pm[i] = max(a[1], ..., a[i])` kaho. Tab `pm[i + 1] = max(pm[i], a[i + 1]) ≥ pm[i]`.
- **To test "`pm[i] ≥ h`" false, false, ..., false, phir true, true, ..., true hai.** Ek baar ab tak sabse lamba `h` tak pahunch jaaye, to har agle khambe par wo `h` par ya upar rehta hai. "First true" search ko theek yahi shape chahiye.
- **Pehla `i` jahan `pm[i] ≥ h`, wahi jawab hai.** Us `i` par `pm[i - 1] < h ≤ pm[i]`. Maximum khamba `i` par uchhla, to khambe 1 se `i` me sabse lamba khud khamba `i` hai: `a[i] = pm[i] ≥ h`. Aur koi pehle wala khamba nahi chalta, kyunki wo sab zyada se zyada `pm[i - 1] < h` hain.

**Pehle ek galat mod.** Ye chapter "first true" ke baare me hai, aur request hai "pehla khamba jisme `a[i] ≥ h`", to haath template seedha `a` par likh deta hai. Example 2 par, heights `2 7 1 1 6` aur request 6: `lo = 0, hi = 4`, `mid = 2` ki height 1 hai, chhota, to `lo = 3`; `mid = 3` ki height 1 hai, to `lo = 4`; `mid = 4` ki height 6 hai, true, to `ans = 5`. Ye 5 print karta hai. **Par ye galat jawab deta hai!** Khamba 2 (height 7) kaafi lamba hai aur pehle aata hai. Search ne khamba 3 dekha, chhota khamba paaya, aur khambe 1 se 3 phenk diye, khamba 2 samet. **Seekh: binary search sirf tab allowed hai jab test array par false-phir-true ho. Unsorted heights par "`a[i] ≥ h`" true, phir false, phir dobara true ho sakta hai. Aisa array dhoondho jis par test monotone ho, aur us array par search karo.**

**Ek doosra galat mod.** "Heights sorted nahi? To sort kar do!" Koi khambon ko height se sort karta hai, har khambe ka number saath rakhte hue, aur pehli sorted height `≥ h` dhoondhta hai. Example 2 par sorted heights `1 (pole 3), 1 (pole 4), 2 (pole 1), 6 (pole 5), 7 (pole 2)` hain, aur pehli height `≥ 6` 6 hai, khamba 5. Ye 5 print karta hai. **Par ye galat jawab deta hai!** Sort karne se sadak ka order bhool jaata hai, aur "sadak par pehla" poori tarah sadak ke order ki baat hai. Sort sabse chhota kaafi lamba khamba dhoondhta hai, jo alag sawaal hai. **Seekh: sort karne se pehle poochho ki kya jawab asli order par tika hai. Yahan tika hai, to hume ek sorted view chahiye jo order bachaaye: running maximum.**

### Brute force

Seedha tareeka wahi karta hai jo worker karta hai: har request ke liye khamba 1 se chalo aur pehle kaafi lambe khambe par ruko.

```
for each request h:
    ans = -1
    for i = 1 .. n:
        if a[i] >= h: ans = i, stop
    print ans
```

Ye saaf sahi hai: ye khambe sadak ke order me check karta hai aur pehle chalne wale par rukta hai, ya ant tak pahunch kar -1 print karta hai.

Ye kitna dheema hai? Ek request saare `n` khambe chal sakti hai: jab bhi jawab sadak me door ho, ya -1 ho. `n = q = 2 · 10^5` ke saath ye `4 · 10^10` steps tak hai. Hamare sabse bade tests me (lagbhag 1.5 · 10^5 khambe aur 1.2 · 10^5 requests jinke jawab sadak par faile hain) ye lagbhag `10^10` steps hain, aur C++ version 1 second ki limit ke saamne 3 se 9 seconds chalta hai. Chhote tests ke liye ye badhiya checker hai.

Barbaadi kahan hai? Har request sadak ki shuruaat ke unhi chhote khambon par baar baar chalti hai. Har walk asal me jo seekhti hai wo hai "ab tak sabse lamba abhi bhi `h` se neeche hai", aur ye baat har khambe ke liye ek baar taiyaar ki ja sakti hai.

### Optimal

Running maximum ek baar banao, phir har request ke liye us par search karo.

**Step 1: ab tak sabse lamba.** `pm[1] = a[1]` aur `pm[i] = max(pm[i - 1], a[i])`. 0-based code me `pm[0] = a[0]`; sabse aasaan hai ek variable `best` rakhna jo 0 se shuru ho (har height kam se kam 1 hai) aur `best = max(best, a[i]); pm[i] = best` karna.

**Step 2: har request ke liye `pm[mid] >= h` par first true.** `ans = -1` se shuru karo, jo jawab tab hai jab koi khamba kaafi lamba nahi.

```
lo = 0, hi = n - 1, ans = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if pm[mid] >= h: ans = mid + 1, hi = mid - 1    // pole mid + 1 works; look for an earlier one
    else: lo = mid + 1                               // the tallest so far is still short; go right
print ans
```

`ans = mid + 1` 0-based index ko statement ke 1-based khamba number me badalta hai, us ek jagah jahan jawab save hota hai.

Chalo Example 1 chalate hain. `pm = 4 9 9 12 12 15` (0-based indexes 0 se 5).

- Request 8: `mid = 2`, `pm = 9 ≥ 8`, `ans = 3`, `hi = 1`; `mid = 0`, `pm = 4 < 8`, `lo = 1`; `mid = 1`, `pm = 9 ≥ 8`, `ans = 2`, `hi = 0`. Loop khatam. 2 print karo.
- Request 4: `mid = 2` true (`ans = 3`), `mid = 0` true (`ans = 1`), loop khatam. 1 print karo.
- Request 13: `mid = 2` false (`lo = 3`), `mid = 4` false (`pm = 12`, `lo = 5`), `mid = 5` true (`ans = 6`). 6 print karo.
- Request 20: har probe false hai aur `lo` `hi` ke paar nikal jaata hai; `ans` abhi bhi -1 hai. -1 print karo.
- Request 10: `mid = 2` false (`lo = 3`), `mid = 4` true (`ans = 5`, `hi = 3`), `mid = 3` true (`ans = 4`, `hi = 2`). 4 print karo.

Saare 5 haath wali walk se milte hain. Aur Example 2, jahan dono galat mod fail hue: heights `2 7 1 1 6` se `pm = 2 7 7 7 7` banta hai. Request 6 ke liye: `mid = 2`, `pm = 7 ≥ 6`, `ans = 3`, `hi = 1`; `mid = 0`, `pm = 2 < 6`, `lo = 1`; `mid = 1`, `pm = 7`, `ans = 2`. 2 print karo. Chhota khamba 3 ab search ko bhatkaata nahi, kyunki `pm` me uski jagah 7 hai, khamba 2 ki height jo usse pehle aaya.

**Ye sahi kyun hai?** Upar humne dikhaya ki pehla index jahan `pm[i] ≥ h` theek wahi pehla khamba hai jisme `a[i] ≥ h`, aur ki `pm` test ko false-phir-true banata hai. Phir "first true" template wo index dhoondhta hai: wo har index save karta hai jahan test sach hai aur left me dhoondhta rehta hai, aur har index jahan test fail hota hai use uske left ke sab kuch ke saath chhod deta hai. Jab loop khatam hota hai, `ans` pehla true index plus 1 hai, ya -1 agar test kabhi sach nahi hua, jiska matlab hai ki `pm[n - 1]` bhi, sadak ka sabse lamba khamba, `h` se chhota hai.

**Ek chhota array: sirf records.** Khamba **record** hai jab wo apne se pehle ke har khambe se lamba ho. Sample 1 me records khamba 1 (4), khamba 2 (9), khamba 4 (12) aur khamba 6 (15) hain. `pm` ki value sirf record par badalti hai aur beech me sapaat rehti hai, to `pm` asal me ek seedhi hai jiske steps records par shuru hote hain. Isse yahi idea likhne ka doosra tareeka milta hai: 2 chhoti lists rakho, record heights `4 9 12 15` (strictly increasing) aur unke khamba numbers `1 2 4 6`, aur record heights par "first true" chalao. Request 10 ke liye pehli record height `≥ 10` 12 hai, jiska khamba number 4 hai. Wahi jawab, chhota array. Random heights par `n` khambon ki sadak me sirf lagbhag `ln n` records hote hain, `n = 2 · 10^5` ke liye lagbhag 12, to ye version ek bahut chhoti list par search karta hai. Jis sadak ki heights sirf badhti hain, wahan har khamba record hai aur 2 versions barabar kaam karte hain. Hum code me poora `pm` rakhte hain kyunki usme 2 ki jagah 1 array hai aur uske indexes seedhe khamba numbers hain, par record wala nazariya samjhata hai ki jawab hamesha ek asli khamba kyun hota hai: seedhi ka har step ek par shuru hota hai.

Chalo Example 3 bhi, jahan saari heights barabar hain, search se chalate hain. `pm = 10 10 10 10`. Request 10 ke liye: `mid = 1` true hai, `ans = 2`, `hi = 0`; `mid = 0` true hai, `ans = 1`, `hi = -1`. 1 print karo. Jab tak test sach hai search left chalti rehti hai, to barabar values me wo pehli tak pahunchti hai, theek jaisa "first true" vaada karta hai. Request 11 ke liye: `mid = 1` false, `mid = 2` false, `mid = 3` false, aur `lo` `hi` ke paar nikal jaata hai. -1 print karo. Strict test `pm[mid] > h` ke saath request 10 bhi -1 print karti, jo wahi bug hai jise pakadne ke liye Sample 3 hai.

Isse ek chhota shortcut nikalta hai: agar `h > pm[n - 1]`, to bina search ke jawab -1 hai. Template ise waise bhi lagbhag 18 steps me sambhal leta hai, to hume special case nahi chahiye.

> **Note:** Upar ki search is chapter ka closed form hai: `lo = 0, hi = n - 1`, `while (lo <= hi)` aur success par save hone wala answer variable. Aapko half-open form `lo = 0, hi = n, while (lo < hi)` bhi dikh sakta hai jo `lo` lautata hai; wo wahi index dhoondhta hai, par tab `lo = n` "koi nahi" ke liye khada hai aur use haath se -1 me badalna padta hai. Answer variable ke saath -1 ek baar, shuru me, likha jaata hai.

**C++.**

```cpp
vector<int> pm(n);
int best = 0;
for (int i = 0; i < n; i++) {
    best = max(best, a[i]);
    pm[i] = best;
}
// for each request h:
int lo = 0, hi = n - 1, ans = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (pm[mid] >= h) { ans = mid + 1; hi = mid - 1; }
    else lo = mid + 1;
}
```

C++ `lower_bound(pm.begin(), pm.end(), h)` bhi deta hai, kyunki `pm` sorted (non-decreasing) hai. Ye pehli `pm` value `≥ h` ka iterator lautata hai, jo wahi index hai. Dono pass hote hain; hum loop likhte hain taaki "running maximum" se "first true" tak ka step dikhe.

**Java.**

```java
int[] pm = new int[n];
int best = 0;
for (int i = 0; i < n; i++) {
    best = Math.max(best, a[i]);
    pm[i] = best;
}
// for each request h:
int lo = 0, hi = n - 1, ans = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (pm[mid] >= h) { ans = mid + 1; hi = mid - 1; }
    else lo = mid + 1;
}
```

Java me arrays ke liye `lower_bound` nahi hai. `Arrays.binarySearch(pm, h)` value `h` wala koi bhi index lautata hai agar wo hai, pehla nahi, aur `pm` repeats se bhara hai (ab tak sabse lamba lambe stretches tak same rehta hai). To "first true" khud likho.

**Complexity boxes.** Brute force O(n · q) hai. Behtar kya ho sakta hai? Hum sort nahi kar sakte, kyunki sadak ka order maayne rakhta hai. `pm` banana O(n) hai, ek baar. Phir har request `pm` par 1 binary search hai, O(log n), `n = 2 · 10^5` ke liye lagbhag 18 steps. Kya har request O(1) ho sakti hai? Sirf tab jab requests pehle se pata aur sorted hon (tab 2 pointers ke saath 1 sweep sab ka jawab de deta hai), ya heights itni chhoti hon ki har height se uske pehle khambe ki table ban sake. 10^9 tak ki heights aur kisi bhi order ki requests ke saath har request par O(log n) natural lakshya hai.

## Code likho

Agar `pm` aur search saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `pm` left se right, running maximum ki tarah, koi bhi request padhne se pehle banta hai?
- Kya search `pm` par chalti hai, `a` par nahi?
- Kya test `pm[mid] >= h` hai, `>=` ke saath, taaki theek `h` ka khamba gine?
- Kya `ans` -1 se shuru hota hai, aur `mid + 1`, 1-based khamba number, par set hota hai?
- Kya success par search `hi = mid - 1` karti hai (pehle wala khamba dhoondho), aur fail par `lo = mid + 1`?
- Kya input tez padha jaata hai, aur `q` jawab 1 output string me jama hote hain?

**Input size ke baare me.** Sabse bade tests me 2 · 10^5 tak khambe aur 2 · 10^5 tak requests hain, 900 KB input ke paas. Isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class use karta hai (`StringTokenizer` ke saath ek `BufferedReader`), aur dono print karne se pehle poora output 1 string me banate hain.

**Brute force ke against test karo.** Ek chhota stress loop 2 galat mod turant pakad leta hai: `n` 10 tak ke saath sadak ke order me random heights, random requests, aur khamba 1 se walk ke saath tulna. Raw binary search zyaadatar random inputs par fail hoti hai, kyunki random heights shayad hi sorted hoti hain. Sorted-heights wala idea tab fail hota hai jab lamba khamba jaldi aaye aur ek chhota par phir bhi kaafi lamba khamba baad me, jo bhi aam hai.

[[code-tabs]]

Saare 5 programs 1 pass me running maximum banate hain aur har request ka jawab usi "first true" loop se dete hain. C version `a` store bhi nahi karta: wo har height padhta hai, `best` update karta hai, aur sirf `pm` store karta hai. JavaScript `pm` ko `Int32Array` me rakhta hai, jo 10^9 tak ki har height theek rakhta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Pehle hum ab-tak-sabse-lamba row ko khamba dar khamba badhte dekhte hain, phir har request ka jawab us par 1 search se milta hai.

[[visual:tall-pole-dry-run]]

`pm` 4, 9, 9, 12, 12, 15 banta hai. Requests 8, 4, 13, 20 aur 10 jawab 2, 1, 6, -1 aur 4 par khatam hoti hain.

**Time complexity:** `pm` banane me O(n), aur har request par O(log n), to kul O(n + q log n). `n = q = 2 · 10^5` ke liye ye lagbhag `4 · 10^6` steps hain, brute force ke `4 · 10^10` tak ke saamne.

**Space complexity:** `pm` ke liye O(n). `pm` banne ke baad heights khud nahi chahiye.

Dilchasp observations:

- **Running maximum ek unsorted array ko sorted bana deta hai, order khoye bina.** `pm` non-decreasing hai, aur uske indexes abhi bhi sadak ki positions hain.
- **Pehli jagah jahan `pm` `h` tak pahunchta hai, ek asli khamba hai jo `h` tak pahunchta hai.** Maximum sirf us khambe par uchhal sakta hai jo naya record banaye.
- **Sirf record wale khambe kabhi jawab ho sakte hain.** Sample 1 me wo khambe 1, 2, 4 aur 6 hain (heights 4, 9, 12, 15). Pehle ke kisi khambe se chhota khamba kabhi pehla kaafi lamba khamba nahi hota.
- **Yahi trick "pehla din jab score `h` tak pahuncha" ya "pehli dukaan jiska stock kam se kam `h`" ka jawab deti hai.** Kisi fixed unsorted list par koi bhi "pehli position jiski value `≥ h`".

Humne ise kaise test kiya:

- Brute force, khamba 1 se chalte hue, ne har chhota test check kiya.
- Unsorted random heights raw heights par binary search pakadti hain.
- Jaldi aaye lambe khambe aur baad me theek request ke barabar khamba sorted-heights idea pakadte hain.
- Kisi khambe ki height ke barabar requests `≥` ki jagah `>` pakadti hain.
- Sabse lambe khambe se upar ki requests -1 check karti hain; 1 ki requests khamba 1 check karti hain.
- Saare barabar khambe, sorted heights, aur neeche jaati heights search ke kinaare check karti hain.
- 2 · 10^5 tak khambe aur 2 · 10^5 requests jinke jawab sadak par faile hain O(n · q) walk pakadte hain.

Aam galtiyan:

- `a` par seedhe binary search, jaise wo sorted ho.
- Heights sort karke sabse chhote kaafi lambe khambe ki position print karna.
- `pm[mid] > h` test karna, jo theek `h` ka khamba chhod deta hai.
- 0-based index print karna, ya "koi khamba nahi" ke liye -1 ki jagah 0.
- Java me `pm` par `Arrays.binarySearch` use karna, jisme barabar values ke lambe runs hain, aur run ka pehla nahi balki koi bhi index paana.

Is chapter ki related problems: `last-affordable-day` (pehle se sorted list par ek "last true"), `farthest-stop-on-pass` (pehle bana ek monotone array, wahan prefix sum, phir har query ke liye search) aur `which-slot-is-booked` (sorted starts par "last true", phir ek check).

Interview follow-ups:

- **Agar worker door wale ant se chale, khamba `n` se khamba 1 ki taraf?** Running maximum right se banao (suffix maximum) aur us par "last true" use karo.
- **Agar use khamba 1 nahi, khamba `s` se shuru karna ho?** Khamba 1 se prefix maximum ab kaam nahi karta. Range maximums ki sparse table use karo aur range ke ant par binary search karo, O(n log n) banane ke baad har request O(log n), ya ek segment tree jo `s` ke baad pehli position `≥ h` tak neeche utarta hai.
- **Agar requests ke beech kisi khambe ki height badal sake?** `pm` dobara banana padega. Maximums ka segment tree use karo aur sabse left leaf `≥ h` tak neeche chalo, har update aur har request O(log n).
- **Agar har request ye bhi bataye ki use kitne loudspeakers chahiye, `c`, aur pehle `c` kaafi lambe khambe chahiye?** Pehla pehle ki tarah `pm` par search se aata hai. Agle walon ke liye chahiye "position `p` ke baad agla khamba jiski height `≥ h` ho", jiska jawab prefix maximum nahi de sakta; maximums ka segment tree de sakta hai, `p` ke right se sabse left leaf `≥ h` tak neeche chalkar, har loudspeaker ke liye ek baar.
- **Agar saari requests pehle di jaayein?** Unhe sort karo, phir khambon par ek baar sweep karo jabki ek pointer sorted requests me chalta hai. Ye O(n + q log q) hai aur `pm` par binary search nahi chahiye.

**Revision card:** `pm[i] = max(a[0..i])` non-decreasing hai; `pm[mid] >= h` par first true pehla kaafi lamba khamba deta hai; jawab `mid + 1` ya -1; O(n + q log n); unsorted heights par kabhi binary search mat karo, unhe sort karke order mat khoo.

**Jab binary search ko sorted array chahiye aur data sorted nahi, to koi running value dhoondho, jaise maximum, jo sorted ho aur phir bhi wo positions bachaaye jo tumhe report karni hain.**
