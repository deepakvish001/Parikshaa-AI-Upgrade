## Samasya

**`m` mistakes ke din `d_1, ..., d_m` diye hain, aur har mistake din `d + 1`, `d + 3`, `d + 7` aur `d + 21` par review ke liye waapas aati hai. Har wo din jis par kam se kam 1 review hai, badhte order me print karo, us din ke reviews ki ginti ke saath. Pehle aise dino ki ginti print karo.**

```
Input:
3
2 6 4

Output:
9
3 1
5 2
7 2
9 2
11 1
13 1
23 1
25 1
27 1
```

Din 2 ki mistake din 3, 5, 9 aur 23 par waapas aati hai. Din 6 wali 7, 9, 13 aur 27 par aati hai, aur din 4 wali 5, 7, 11 aur 25 par. Ye 12 reviews hain. Din 5, 7 aur 9 me se har ek par 2 reviews hain, to calendar me 9 alag din hain, 12 nahi.

Yahi wo schedule hai jo ye chapter tumhe apni mistake diary ke liye rakhne ko kehta hai: ek mistake ek baar theek karne se khatam nahi hoti. Tum use 1 din, 3 din, 1 hafte aur 3 hafte baad phir dekhte ho, aur har baar wo thodi aur pakki hoti hai. Yahan ka program poore club ke liye wo calendar banata hai.

## Samasya samjho

Turant code par mat koodo. Calendar wala task aasan lagta hai, aur thik tabhi hum details chhod dete hain. Statement dheere padhte hain aur mark karte hain ki output kya tay karta hai.

- **Har mistake theek 4 reviews deti hai.** Offsets fixed hain: 1, 3, 7 aur 21. To reviews ki kul ginti hamesha `4m` hai.
- **Alag mistakes ke reviews same din par aa sakte hain.** Ek din kai mistakes ke reviews jama kar sakta hai, aur tab wo ek baar print hota hai, kul ginti ke saath.
- **Kai mistakes ek hi din ho sakti hain.** Tab unke reviews bilkul same 4 dino par aate hain, aur un dino me se har ek par har mistake ka 1 review hota hai.
- **Input ke din sorted nahi hain.** Example 1 me din 6, din 4 se pehle aata hai.
- **Output din ke hisaab se badhte order me hai,** aur ek line se shuru hota hai jo batati hai ki aage kitne din hain.

Hal ka dhaancha, hal jaanne se pehle:

```
read m days -> make 4 review days from each -> group equal days -> print the count, then "day count" in increasing order
```

To asli task beech wale kadam me chhupa hai: **barabar values ko group karo aur har group gino, sorted order me.** Ye ek classic shakal hai, aur ise pehchaanna faayde ka hai kyunki ye kai problems me waapas aati hai: words ki ginti, har candidate ke votes, har item ki sales.

> **Note:** Kuch bhi likhne se pehle, sabse chhote input par output format bol kar dekho. Din 1 par 1 mistake ke saath jawab 5 lines hai: `4`, phir `2 1`, `4 1`, `8 1`, `22 1`. Agar ye bina ruke bol sakte ho, to tumhe har line ka matlab pata hai.

### Input ke baare me sawaal

- Kitni mistakes? **1 se 2 · 10^4 tak.** Hamesha kam se kam 1 hai.
- Ek din kitna bada? **1 se 10^9 tak.**
- Kya 2 mistakes ek din share kar sakti hain? **Haan.** Statement ye kehta hai, aur Example 2 dikhata hai.
- Kya list sorted hai? **Nahi.**
- Ek review din kitna bada? **Zyada se zyada `10^9 + 21`.** Ye 32-bit `int` me aata hai, jiska top lagbhag `2.147 · 10^9` hai. Yahan overflow nahi, par check karna accha hai, kyunki dino ke baare me agla sawaal memory ka hai, overflow ka nahi.

### Output ke baare me sawaal

- Kitni lines? **1 + `t`,** jahan `t` alag review dino ki ginti hai.
- `t` kitna bada ho sakta hai? **Zyada se zyada `4m = 8 · 10^4`,** jab koi 2 reviews ek din share nahi karte.
- `t` kitna chhota ho sakta hai? **Kam se kam 4.** 1 mistake ke 4 reviews 4 alag dino par hain, to jab saari mistakes 1 din ki hon tab bhi 4 din print hote hain.
- Ek ginti kitni badi ho sakti hai? **Zyada se zyada `m`.** 1 mistake kisi ek din par zyada se zyada 1 review deti hai, kyunki uske 4 offsets alag hain.

Har chhota jawab code ko shakal deta hai. Din ka size har din ke 1 box wale array ko rad kar deta hai. Count line ka matlab hai ki din print karne se pehle hume `t` pata hona chahiye, ya pehle lines bana kar unhe ginna hoga.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch cases haath se nikaalte hain.

**Example 1:** din `2 6 4` → 9 din, din 5, 7 aur 9 par ginti 2.

**Kyun ye example?** Isme mistakes ke alag pairs se overlaps hain: din 2 aur 4 din 5 par milte hain (`2 + 3 = 4 + 1`), din 4 aur 6 din 7 par milte hain, aur din 2 aur 6 din 9 par milte hain (`2 + 7 = 6 + 3`). Aur input sorted nahi hai. Ye itna chhota hai ki dimaag me check ho jaaye.

**Example 2:** din `10 10` → 4 din, har ek par ginti 2.

**Kyun ye example?** Ye "same din" wala case hai. Din 10 ki 2 mistakes sirf 4 dino par 8 reviews deti hain. Jo hal diary ko dino ka set maanta hai, wo inme se aadhe kho deta hai.

**Example 3:** din `1000000000 999999994` → 7 din, 1000000001 par ginti 2.

**Kyun ye example?** Din bade hain. Har din ka 1 box rakhne wala koi bhi idea, jaise size 10^6 ka counting array, yahan toot jaata hai. Isme range ke top par ek overlap bhi hai: `999999994 + 7 = 1000000000 + 1`.

Chalo Example 1 par index 0 se shuru karte hain aur bas likhte hain kya hota hai:

- Mistake 0, din 2: reviews 3, 5, 9, 23 par.
- Mistake 1, din 6: reviews 7, 9, 13, 27 par.
- Mistake 2, din 4: reviews 5, 7, 11, 25 par.

Ab hamare paas 12 numbers hain: `3 5 9 23 7 9 13 27 5 7 11 25`. Sawaal ye hai ki har alag number kitni baar aata hai, badhte order me. Haath se hum shayad sabse chhota dhoondhenge, use ginenge, kaat denge, aur dohraayenge. Ye shabdon me brute force hai.

Observations:

- **Pehle kadam ke baad offsets se fark nahi padta.** 12 numbers milne ke baad task sirf "barabar values gino" hai. 1, 3, 7, 21 bas ye batate hain ki numbers kaise bane.
- **2 mistakes `a < b` ek review din tabhi share karti hain jab `b - a` 2 offsets ka farak ho:** 2, 4, 6, 14, 18 ya 20. Jaise `a + 21 = b + 7` jab `b - a = 14`. Isse overlaps samajh aate hain, aur hume acche haath se bane tests milte hain.
- **Ek din ek saath 4 alag mistakes tak se reviews le sakta hai:** din 30 ko din 29, 27, 23 aur 9 ki mistakes se reviews milte hain.
- **Output sorted hona chahiye.** To kisi bhi tareeke ko kabhi na kabhi dino ko order me rakhna hi hoga.

### Brute force

Seedha tareeka: saare `4m` review dino ki list banao. Phir har alag din ke liye, badhte order me, poori list scan karke gino ki wo list me kitni baar hai.

```
reviews = []
for each day x in d: append x + 1, x + 3, x + 7, x + 21
lines = []
for each different value v in reviews, smallest first:
    c = 0
    for each r in reviews: if r == v: c = c + 1
    add the line "v c"
print the number of lines, then the lines
```

Ye saaf taur par sahi hai: har alag review din ek baar print hota hai, order me, theek utni ginti ke saath jitni baar wo aata hai. Ye hamara `brute.py` hai, aur ye chhote tests check karta hai.

Ye kitna slow hai? List me `4m` values hain, `8 · 10^4` tak. Sabse bure case me sab alag hain, to `8 · 10^4` alag din hain, aur har ek `8 · 10^4` values scan karta hai: **lagbhag 6.4 · 10^9 comparisons.** C++ me 1 second ke liye ye bahut zyada slow hai, aur Python me to bilkul nahi chalega. Upar se, "har alag value, sabse chhoti pehle" ke liye khud ek sort chahiye, jo asli hal ka ishaara hai.

### Optimal

Sorting hume kya deti hai? Example 1 phir dekho. Sort karke 12 review din ye hain:

```
3 5 5 7 7 9 9 11 13 23 25 27
```

**Barabar din ab ek doosre ke paas khade hain.** Har alag din barabar values ka ek run hai, aur run ki lambai uski ginti hai. To left se right 1 walk, current din aur use kitni baar dekha ye yaad rakhte hue, har ginti badhte order me de deta hai. Doosre scan ki zaroorat nahi.

Walk:

```
day = days[0], cnt = 1
for i = 1 to 4m - 1:
    if days[i] == day: cnt = cnt + 1
    else: save "day cnt"; day = days[i]; cnt = 1
save "day cnt"          // the last run
```

Chalo sorted list par index 0 se chalaate hain:

- `i = 0`: `day = 3`, `cnt = 1`.
- `i = 1`: 5 naya hai. `3 1` save karo. Ab `day = 5`, `cnt = 1`.
- `i = 2`: 5 phir se, `cnt = 2`.
- `i = 3`: 7 naya hai. `5 2` save karo. `day = 7`, `cnt = 1`.
- `i = 4`: 7 phir se, `cnt = 2`.
- `i = 5`: 9 naya hai. `7 2` save karo. `day = 9`.
- `i = 6`: 9 phir se, `cnt = 2`.
- `i = 7` se `i = 11`: 11, 13, 23, 25 aur 27 har ek naya hai. `9 2`, `11 1`, `13 1`, `23 1`, `25 1` save karo.
- Loop ke baad: aakhri run save karo, `27 1`.

Humne 9 lines save ki, to hum `9` print karte hain aur phir lines. Ye expected output se match karta hai.

**Ye sahi kyun hai?** Sort ke baad kisi value ki saari copies 1 block me hain, kyunki unke beech ki koi bhi value unke barabar hi honi chahiye. Walk theek tab naya block shuru karta hai jab value badalti hai, to har block ek baar save hota hai, apni sahi lambai ke saath. Blocks badhte order me nikalte hain kyunki array sorted hai.

Ab lalchaane wale galat raaste. Har ek asli galti hai, aur har ek mistake diary me kisi category ke neeche jaati hai.

Pehla galat raasta **counting array** hai. Chhoti values ginne ka sabse tez tareeka counting sort hai: har din ke liye 1 box wala array `cnt` banao, `cnt[x + 1]++` wagairah karo, phir array ko left se right chalo. Ye muft me order me print bhi karta hai. Ye perfect lagta hai, aur Example 1 par chalta hai. **Lekin ye galat jawab deta hai, ya crash hota hai!** Din 10^9 + 21 tak jaate hain. 10^9 `int`s ka array 4 GB hai, 256 MB ki limit se bahut upar. Jo learner limit ko 10^6 padh leta hai wo lagbhag 10^6 size ka array banata hai, aur Example 3 phir uske bahar likhta hai: Java me ye `ArrayIndexOutOfBoundsException` hai. Seekh: counting array ko chhoti values chahiye, sirf kam values nahi. Yahan values kam hain (8 · 10^4) par badi hain. **Jo values tumhare paas hain unhe sort karo, wo range nahi jisme wo rehti hain.**

Doosra galat raasta hai diary ko dino ke **set** me badalna, shayad pehle "saaf" karne ke liye. Example 2 dikhata hai ye kyun fail hota hai: `10 10` ka set bas `{10}` hai, to hum har din ke liye 2 ki jagah ginti 1 print karte hain. Ek din ki 2 mistakes 2 mistakes hain. Jab statement kehta hai ki values repeat ho sakti hain, to set ek chetaavni ka nishaan hai.

Teesra galat raasta hai hash map (C++ me `unordered_map`, Java me `HashMap`) se ginna aur use seedha print karna. Ginti sahi hai, aur tez hai. **Par order map ka apna order hai,** jiska badhte dino se koi lena dena nahi. Hash maps "x maine kitni baar dekha?" me bahut acche hain aur "kis order me?" me bure. Agar ek use karo, to print se pehle uski keys bahar copy karke sort karo.

> **Note:** Ek sorted map dono kaam ek saath karta hai: C++ me `map<int, int>` ya Java me `TreeMap<Integer, Integer>` keys ko badhte order me rakhta hai, to saare `4m` dino ke liye `cnt[day]++`, phir map par loop, bhi ek sahi O(m log m) hal hai. Practice me saade array ko sort karna aam taur par tez hota hai, kyunki ye kam memory leta hai aur tree nodes nahi banata, par yahan dono pass hote hain.

Ek aur detail: count line pehle aati hai. Upar wale walk ke saath sabse aasan fix hai lines ko ek list (ya `StringBuilder`) me save karna aur pehle size print karna. Doosra tareeka hai pehle pass me runs ginna (run wahan shuru hota hai jahan `days[i] != days[i - 1]`), wo print karna, phir walk dobara karke chalte chalte print karna. Hamara C program yahi karta hai.

**C++: 1 vector, 1 sort, 1 walk.**

```cpp
int m;
cin >> m;
vector<int> days;
for (int k = 0; k < m; k++) {
    int x;
    cin >> x;
    days.push_back(x + 1); days.push_back(x + 3); days.push_back(x + 7); days.push_back(x + 21);
}
sort(days.begin(), days.end());
vector<pair<int, int>> out;
int day = days[0], cnt = 1;
for (size_t i = 1; i < days.size(); i++) {
    if (days[i] == day) cnt++;
    else { out.push_back({day, cnt}); day = days[i]; cnt = 1; }
}
out.push_back({day, cnt});
cout << out.size() << "\n";
for (auto& [dd, c] : out) cout << dd << " " << c << "\n";
```

**Java: wahi `int[]` aur `Arrays.sort` ke saath.**

```java
int m = in.nextInt();
int[] days = new int[4 * m];
for (int k = 0; k < m; k++) {
    int x = in.nextInt();
    days[4 * k] = x + 1; days[4 * k + 1] = x + 3; days[4 * k + 2] = x + 7; days[4 * k + 3] = x + 21;
}
Arrays.sort(days);
StringBuilder body = new StringBuilder();
int lines = 0, day = days[0], cnt = 1;
for (int i = 1; i < days.length; i++) {
    if (days[i] == day) cnt++;
    else { body.append(day).append(' ').append(cnt).append('\n'); lines++; day = days[i]; cnt = 1; }
}
body.append(day).append(' ').append(cnt).append('\n');
lines++;
System.out.print(lines + "\n" + body);
```

`days[0]` hamesha maujood hai, kyunki `m ≥ 1` kam se kam 4 review din deta hai. Agar `m` 0 ho sakta, to `days[0]` padhne se pehle walk ko ek guard chahiye hota.

## Code likho

Ye chapter ka blank-file problem hai: starter khaali hai, aur tum poora program likhte ho, input se output tak. Contest me tum bilkul yahi karte ho, to bina template ke ye karna acchi practice hai. Submit se pehle sanity checks:

- Kya tum `m` padhte ho, phir theek `m` din?
- Kya har mistake theek 4 din jodti hai, offsets 1, 3, 7 aur 21 ke saath?
- Kya walk se pehle din sort hote hain?
- Kya walk loop ke baad aakhri run save karta hai?
- Kya count line pehle print hoti hai, aur kya wo din wali lines ki ginti ke barabar hai?
- Kya har line me pehle din aur phir ginti hai?
- Kya output tez hai? `8 · 10^4` lines tak: 1 string banao ya `StringBuilder` use karo, har line ke liye 1 `System.out.println` nahi.

[[code-tabs]]

Saare 5 programs `4m` review din banate hain, unhe sort karte hain aur runs ginte hain. Python, C++ aur Java lines jama karke pehle unki ginti print karte hain. C pehle pass me runs ginta hai taaki chalte chalte print kar sake. JavaScript `Float64Array` use karta hai, jiska `sort()` numbers compare karta hai. Saade array ka `sort()` bina compare function ke text ki tarah sort karta hai, aur 100 ko 23 se pehle rakh deta.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki walk har run kaise ginta hai.

[[visual:review-calendar-dry-run]]

3 mistakes 12 review din deti hain. Sort ke baad har nayi value ek run shuru karti hai aur usse pehle wala save karti hai; har dohraayi value current run me 1 jodti hai. Din 5, 7 aur 9 ginti 2 tak pahunchte hain, aur aakhri run, din 27, loop ke baad save hota hai.

**Time complexity:** O(m log m). List banana `4m` steps hai, `4m` values sort karna O(m log m) hai, aur walk `4m` steps hai. `m = 2 · 10^4` ke liye ye lagbhag `8 · 10^4 · 17 ≈ 1.4 · 10^6` comparisons hain, brute force ke 6.4 · 10^9 ke muqaable.

**Space complexity:** review dino aur output lines ke liye O(m).

Dilchasp observations:

- **Sorting "barabar values group karo" ko "ek baar chalo" bana deti hai.** Ye sort-then-group-runs pattern hai, aur ye un sab values par kaam karta hai jinhe compare kiya ja sake.
- **Kam values aur chhoti values ek baat nahi.** Counting array ko doosri chahiye; sorting ko sirf pehli.
- **Overlaps offsets ke farak se aate hain.** 2, 4, 6, 14, 18 ya 20 din ke farak wali mistakes ek review din share karti hain. Edge tests aise hi bane.
- **Schedule khud ek aadat hai.** 1, 3, 7 aur 21 din reviews ko phaila dete hain: shuru me jaldi jaldi, phir kabhi kabhi. Yahi doori mistake ko theek rakhti hai.

Humne ise kaise test kiya:

- Brute force, har din ko poore scan se ginte hue, ne har chhota test check kiya.
- 10^6 se thoda upar aur 10^9 ke paas wale dino ke tests bahut chhota counting array pakadte hain.
- Kuch hi dino par bahut si mistakes wale tests dino ka set pakadte hain.
- Bade random tests apne order me print hua hash map pakadte hain.
- 2, 4, 14, 18 aur 20 din ke farak wali mistakes ke pairs check karte hain ki har offset pair ke overlaps jud jaate hain.
- Sabse bade outputs me `8 · 10^4` lines hain bina kisi overlap ke, aur doosre sire par sirf 4 lines hain, har ek ginti 2 · 10^4 ke saath.

Aam galtiyan, usi tarah file ki gayi jaise chapter mistake log me karta hai:

- **Misread:** lagbhag 10^6 size ka counting array, kyunki `d` ki limit 10^9 ki jagah 10^6 padhi gayi. Bade dino par crash hota hai. (Hamara `wrong-small-calendar.java`.)
- **Edge case:** dino ka set, jo bhool jaata hai ki 2 mistakes ek din share kar sakti hain. (Hamara `wrong-set-of-days.py`.)
- **Algorithm:** apne order me print hua hash map. Ginti sahi hai; order nahi. (Hamara `wrong-hash-order.cpp`.)
- Loop ke baad aakhri run save karna bhoolna, to sabse bada din gaayab ho jaata hai.
- Count line bhoolna, ya wahan alag dino ki ginti ki jagah `4m` print karna.

Is chapter ke related problems: `mistake-category-counts` (mistake log ko category se ginna, ek fixed tie order ke saath), `practice-window-picks` (rating band me practice problems chunna), aur `reviews-due-queries` (wahi reviews, par kai sawaal "din l se r par kitne reviews aate hain?").

Interview follow-ups:

- **Agar offsets fixed nahi, balki `k` numbers ki list me diye hon?** Size ke alawa kuch nahi badalta: `k · m` review din, O(km log(km)) me sort aur group.
- **Agar din chhote hon, maan lo 10^6 tak?** Tab counting array sabse accha auzaar hai: O(m + maxDay) aur koi sort nahi. Kab ye lagta hai, ye jaanna hi asli baat hai.
- **Agar sirf sabse vyast review din chahiye?** Walk rakho, par har line save karne ki jagah sabse badi ginti track karo. Tie ke liye niyam chahiye, jaise sabse pehla din.
- **Agar nayi mistakes aati rahein aur har ek ke baad calendar print karna ho?** Tab ek sorted map (`map` ya `TreeMap`) jise har mistake par 4 insertions se update karo, natural structure hai.
- **Agar `m` 10^7 ho aur output memory me na aaye?** Tab tum disk par ya tukdon me sort karke merge karte ho, jo bade scale par wahi "sort karo, phir runs chalo" idea hai.

**Revision card:** har mistake ke 4 review din; saare `4m` 1 array me; sort; `day` aur `cnt` ke saath ek baar chalo; har badlaav par aur loop ke baad ek baar save karo; pehle runs ki ginti print karo. O(m log m).

**Jab problem kahe "har value gino aur order me print karo", to pehle sort karo: barabar values line me aa jaati hain, aur 1 walk baaki kaam kar deta hai.**
