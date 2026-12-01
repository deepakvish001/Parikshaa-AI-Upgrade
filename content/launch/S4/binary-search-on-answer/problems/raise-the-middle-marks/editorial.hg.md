## Samasya

**Ek class me `n` students hain, `n` odd, marks `a[i]` ke saath. Ek grace mark ek student me 1 jodta hai. `q` budgets `k` me se har ek ke liye, wo sabse bada median print karo jo class kul zyada se zyada `k` grace marks se pa sakti hai.**

```
Input:
5 3
3 8 1 6 5
4
10
0

Output:
7
9
5
```

Sort karne par marks `1 3 5 6 8` hain, aur median 5 hai. 4 grace marks ke saath sabse achha median 7 hai, 10 ke saath 9, aur bina grace marks ke wo 5 hi rehta hai. Har budget unhi marks se dobara shuru hota hai.

## Samasya samjho

Pehle shabd **median**. Marks sort karo. Kyunki `n` odd hai, beech ki theek ek place hai, place `(n + 1) / 2`, 1 se ginkar. 0-based code me wo index `n / 2` (neeche round) hai. `n = 5` ke liye beech place 3 hai, index 2. Median wahan ki value hai, chahe wo kisi ke bhi ho.

Phir, **grace marks**:

- 1 grace mark theek 1 student me theek 1 jodta hai.
- Ek hi student ko kai mil sakte hain. Marks ki koi upari seema nahi.
- Marks kabhi kam nahi hote.
- Budget `k` "zyada se zyada" hai: kam use karna allowed hai.
- `q` budgets alag sawaal hain. Ek budget agle ke liye kuch khatam nahi karta.

Ye Sample 1 hai, sorted, apni places ke saath:

| place | 1 | 2 | 3 (middle) | 4 | 5 |
|---|---|---|---|---|---|
| mark | 1 | 3 | 5 | 6 | 8 |

Median 5 hai. Ab ise uthane ki koshish karo. Agar 5 wale student ko 1 grace mark do, to marks `1 3 6 6 8` hain, aur median 6. Usi student ko 1 aur do: `1 3 7 6 8`, sorted `1 3 6 7 8`, aur median ab bhi 6 hai! Jis student ko uthaya wo 6 ke upar nikal gaya, aur ab 6 beech me hai. Median 7 banane ke liye 6 ko bhi kam se kam 7 banna hoga.

> **Note:** Poori mushkil ek tasveer me yahi hai. Median "beech wala student" nahi, "beech ki place ki value" hai. Ek student ko uthana use doosron ke upar dhakel sakta hai, aur tab koi aur beech me hota hai. Median ko `x` tak uthane ke liye beech ki place se upar har mark kam se kam `x` hona chahiye.

Program ka dhaancha:

```
read n, q, a -> sort a -> precompute what the checks need -> for each budget k: find the largest x the budget can pay for -> print it
```

### Questions about the input

- Kitne students? **1 se 199999 tak, hamesha odd.** 1 student ke saath median wahi student hai.
- Ek mark kitna bada? **0 se 10^9 tak.** Marks sorted nahi, aur barabar marks allowed hain.
- Kitne budgets? **1 se 10^4 tak.**
- Ek budget kitna bada? **0 se 10^18 tak.** Iske liye 64-bit integer chahiye, aur answer ke liye bhi.

### Questions about the output

- Kitni lines? **`q`, har budget ki ek, input ke order me.**
- Answer kitna bada ho sakta hai? **`10^9 + 10^18` tak, 1 student, mark `10^9` aur budget `10^18` ke saath.** Ye `1000000001000000000` hai, phir bhi `2^63 - 1 ≈ 9.22 · 10^18` se neeche.
- Kya answer aaj ke median se neeche ho sakta hai? **Nahi.** Kuch na dena aaj ka median rakhta hai, aur marks kabhi girte nahi.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Chalo kuch classes haath se solve karte hain.

**Example 1:** Sample 1, marks `3 8 1 6 5`, budgets `4 10 0` → `7 9 5`.

**Kyun ye example?** Ye dikhata hai ki sirf median student ko uthana kaafi nahi: uske upar ke 6 aur 8 raaste me aate hain. 3 budgets 3 alag jagah khatam hote hain: 2 marks ke beech (7), har mark ke upar (9), aur bilkul bina badlaav (5). Ye dry run bhi hai.

**Example 2:** Sample 2, `10^9` wala ek akela student, budgets `10^18` aur 0 → `1000000001000000000` aur `1000000000`.

**Kyun ye example?** 1 student ke saath har grace mark median ko jaata hai. Answer aaj ke sabse bade mark se bahut upar hai, isliye jo search aaj ke sabse bade mark par rukta hai wo fail hota hai, aur numbers ko 64 bits chahiye.

**Example 3:** Sample 3, marks `10 10 10 10 50 60 70`, budgets `40 45` → `50 52`.

**Kyun ye example?** Beech wala mark ek 10 hai, aur uske upar ke marks 50, 60 aur 70 hain. Pehle 40 grace marks akele median student ko 10 se 50 tak uthate hain. Uske baad 10 aur 50 ko saath uthna hai, isliye upar ka har kadam 1 nahi, 2 ka padta hai. Cost har us mark par apni raftaar badalti hai jise wo paar karti hai.

Example 1 aur budget 4 se shuru karo, aur bas socho grace marks kahan jaane chahiye.

- Beech ke neeche ke 2 students (1 aur 3) kabhi maayne nahi rakhte. Unhe uthana unhe sirf beech me dhakel sakta hai, jahan wo aise student ki jagah lenge jiske paas pehle se zyada hai. **Beech ke neeche diye grace marks barbaad hain.**
- Median student (5) ko uthna hai. Use 1 do: median 6 ban jaata hai, abhi tak cost 1.
- 6 ke paar jaane ke liye 6 ko bhi uthna hoga. Dono ko 7 tak uthane ki cost `2 + 1 = 3` hai. Ab marks `1 3 7 7 8` hain, aur median 7.
- 8 tak jaane ke liye 5 aur 6 dono ko 8 par chahiye: `3 + 2 = 5`, 4 se zyada.

To budget 4 7 deta hai. Budget 10 ke saath hum aage ja sakte hain: 8 ki cost 5, 9 ki `4 + 3 + 1 = 8` (ab 8 ko bhi 1 uthna hai), aur 10 ki cost `5 + 4 + 2 = 11` hoti. To budget 10 9 deta hai.

Har baar humne kya nikaala? Ek target `x` ke liye, **upper half** ke har mark, beech wala aur uske upar sab, ko `x` tak uthane ki cost:

`cost(x) = sum over the upper-half marks u with u < x of (x - u)`.

Example 1 ke liye upper half `5 6 8` hai:

| `x` | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|
| `cost(x)` | 0 | 1 | 3 | 5 | 8 | 11 | 14 |

Budget `k` ka answer sabse bada `x` hai jiske liye `cost(x) ≤ k`: `k = 4` ke liye 7, `k = 10` ke liye 9, `k = 0` ke liye 5.

**Ye cost bilkul sahi kyun hai.** Maan lo `h = (n + 1) / 2`, upper half ke marks ki ginti (`n = 5` ke liye `h = 3`).

1. **Median kam se kam `x` theek tab hai jab kam se kam `h` students ke paas kam se kam `x` ho.** Sorted, beech ki place ke upar `h - 1` places hain. Agar kam se kam `h` marks kam se kam `x` hain, to beech ki place me unme se ek hai. Agar `h` se kam hain, to beech ki place me `x` se neeche ka mark hai.
2. **`x` tak laane ke liye sabse saste `h` students sabse oonche `h` hain.** Koi bhi `h` students lo aur unhe sort karo; unme `i`-va sabse neecha upper half ke `i`-ve sabse neeche se zyada nahi, isliye use uthane me kam se kam utna hi lagta hai. To upper half uthana `h` ke kisi aur group ko uthane se kabhi bura nahi.
3. **Upper half ko `x` tak uthane ki cost theek `cost(x)` hai.** `x` se neeche ke har mark ko `x - u` grace marks chahiye, aur jo marks pehle se `x` ya upar hain unhe kuch nahi.

To "kya median zyada se zyada `k` grace marks se `x` tak pahunch sakta hai?" theek "`cost(x) ≤ k`?" hai.

Point 2 haath se ek chhota check maangta hai, kyunki yahin greedy idea phisal sakta hai. Example 1 me 9 ka median paane ke liye humne top 3 marks `5 6 8` `4 + 3 + 1 = 8` me uthaye. Agar 3 ka koi aur group uthayein, maan lo `3 5 6`, aur 8 ko chhod dein? Tab 3 students 9 ya upar khatam hote hain, jo kaafi hai, par group ki cost `6 + 4 + 3 = 13` hai. Ya group `3 6 8`: `6 + 3 + 1 = 10`. 3 ka har doosra group 8 se zyada leta hai, kyunki group ke ek mark ko bahar ke oonche mark se badalna us member ki cost sirf kam kar sakta hai. Ye exchange argument ka sabse saaf roop hai: **agar badalne se hamesha sasta vikalp milta hai, to badal kar aaya vikalp hi sabse achha hai.**

Aur budget "zyada se zyada `k`" hone ka kya? Agar `x` tak pahunchne ka sabse sasta tarika `k` se kam leta hai, to committee bas kam grace marks deti hai. Agar wo saare dena chahti, to extra wale top mark wale student ko de sakti thi, jo median kabhi neeche nahi karta. To yahan "zyada se zyada `k`" aur "theek `k`" same answer dete hain.

**`cost(x)` ka aakaar.** Example 3 dekho, upper half `10 50 60 70`:

| `x` | 10 | 11 | 50 | 51 | 52 | 60 | 61 | 70 | 71 |
|---|---|---|---|---|---|---|---|---|---|
| `cost(x)` | 0 | 1 | 40 | 42 | 44 | 60 | 63 | 90 | 94 |

10 se 50 tak cost har kadam 1 badhti hai: sirf median student `x` ke neeche hai. 50 se 60 tak wo har kadam 2 badhti hai, 60 se 70 tak 3, aur 70 ke upar 4. Kadam ka size `c` hai, `x` ke neeche upper-half marks ki ginti, aur wo sirf badhta hai. Jis function ke kadam kabhi negative nahi wo non-decreasing hai, jo hume chahiye wali monotonicity hai; jis function ke kadam badhte bhi hain wo convex hai, isi liye ek fixed budget `x` badhne par median ke kam aur kam points khareedta hai.

Observations:

- **Sirf upper half maayne rakhta hai.** Ek baar sort karo, aur `a[n/2 .. n-1]` rakho.
- **`cost(x)` `x` badhne par kabhi kam nahi hota.** Har term `max(0, x - u)` badhta hai ya same rehta hai. Isliye "`cost(x) ≤ k`?" ke jawab `x` badhne par `yes, yes, ..., yes, no, no, ..., no` chalte hain.
- **Hume aakhri yes chahiye.** Ye chapter ka "maximise the minimum" wala pehlu hai: grace marks ke baad median upper half ka sabse chhota mark hai, aur hum use jitna ho sake bada chahte hain.
- **Har budget unhi marks ke baare me ek hi tarah ka sawaal poochhta hai.** Sirf `k` badalta hai. Marks se jo bhi taiyaar karein wo saare `q` budgets dobara use kar sakte hain.

**Pehle ek galat mod.** "Median uthane ke liye har grace mark median student ko do." Example 1 me `k = 4` ke saath ye `5 + 4 = 9` print karta hai. **Par ye galat answer deta hai!** Un 4 marks ke baad class `1 3 9 6 8` hai, sorted `1 3 6 8 9`, aur asli median 6 hai, 9 nahi. Sabse achha mumkin median 7 hai. **Seekh: median ek place hai, insaan nahi. Answer ko har us mark ki cost ginni chahiye jise beech ya upar rehna hai, sirf ek student ki nahi.**

**Doosra galat mod.** Humne sahi check dhoondh liya, aur ab koi search range aaj ke median se aaj ke **sabse bade mark** tak rakhta hai, "kyunki median top student se upar kabhi nahi ho sakta". Example 2 ke liye wo range `10^9 .. 10^9` hai, aur program `10^9` print karta hai. **Par ye galat answer deta hai!** 1 student aur `10^18` grace marks ke saath median `10^9 + 10^18` tak pahunchta hai. Grace marks ki koi upari seema nahi, isliye poora upper half saath milkar aaj ke sabse bade mark ko paar kar sakta hai. **Seekh: `hi` aisi value honi chahiye jo pakka fail ho, ya sabse badi value jo shayad chal sake. Use costs se nikaalo, marks se nahi.**

### Brute force

Sabse seedha sahi program, ek budget ke liye, median `x` ko aaj ke median se upar try karta hai aur pehle aise `x` par rukta hai jiski cost bahut zyada hai:

```
x = a[n/2]
while cost(x + 1) <= k: x = x + 1
print x
```

`cost(x + 1)` upper half par chalkar nikalta hai, isliye har kadam O(n) hai. Ye sahi hai, kyunki `cost` sirf badhta hai, isliye pehla fail hone wala `x + 1` matlab har bada value bhi fail hai.

Ye kitna dheema hai? Answer aaj ke median se `10^18` upar ho sakta hai. Ek budget bhi namumkin hai: `10^18` steps. Chhote budget ke saath ye chalta hai, jo ise chhote tests ke liye achha checker banata hai, par ye jawabon ke order ka bilkul faayda nahi uthata.

### Better

Answer par binary search, jaise ye module karta hai, O(n) cost ko check banakar:

```
for each budget k:
    lo = a[n/2], hi = (some value that surely fails, or the largest that may work)
    ans = lo
    while lo <= hi:
        mid = lo + (hi - lo) / 2
        if cost(mid) <= k: ans = mid, lo = mid + 1     // mid works: try higher
        else: hi = mid - 1                             // mid fails: so does everything above
    print ans
```

Jab sirf 1 budget ho tab ye classic solution hai: lagbhag 60 checks, har ek O(n). 1 budget aur `n = 2 · 10^5` ke liye lagbhag `10^7` steps, tez.

Par yahan `q = 10^4` budgets hain. Har budget ke lagbhag 45 checks aur upper half me `10^5` tak marks ke saath ye lagbhag `10^4 · 45 · 10^5 = 4.5 · 10^10` steps hain. C++ me bhi ye dasiyon seconds hain. Check ko tez hona hoga.

Barbaadi kahan hai? Har check usi sorted upper half par chalta hai aur uske ek prefix ke liye `x - u` jodta hai. Marks checks ke beech ya budgets ke beech kabhi nahi badalte. Sirf `x` aur `k` badalte hain. Wo sum ek baar taiyaar kiya ja sakta hai.

### Optimal

**Faisle ka sawaal.** Budget `k` ke liye: "Kya median kam se kam `x` tak pahunch sakta hai?", yaani "`cost(x) ≤ k`?". Hum wo **aakhri** `x` dhoondhte hain jo yes kehta hai.

**Ye monotone kyun hai, seedhe shabdon me.** Agar budget upper half ko `x + 1` tak utha sakta hai, to wo use `x` tak utha sakta hai: har mark ko 1 kam uthao, ya bilkul nahi agar wo pehle se wahan hai. Isme kabhi zyada nahi lagta. To agar `x + 1` chalta hai, `x` chalta hai; aur agar `x` fail hai, har badi value fail hai.

**Tez `cost(x)`.** Maan lo `up[0..h-1]` upper half hai, sorted (`up[0]` aaj ka median), aur `pre[c] = up[0] + ... + up[c - 1]`, `pre[0] = 0` ke saath. `x` se neeche ke marks `up` ka ek **prefix** hain, kyunki `up` sorted hai. Maan lo `c` uski lambai hai, pehla index jahan `up[c] ≥ x` (ya `h` agar har mark `x` se neeche hai). Tab

`cost(x) = (x - up[0]) + ... + (x - up[c - 1]) = c · x - pre[c]`.

`c` dhoondhna khud `up` par ek "first true" search hai, O(log n). Sum 1 lookup hai. To har check O(n) ke bajaye O(log n) hai.

Example 1 ke liye `up = 5 6 8` aur `pre = 0 5 11 19`:

- `x = 7`: 7 se neeche ke marks `5 6` hain, `c = 2`, `cost = 2 · 7 - 11 = 3`.
- `x = 9`: saare 3 marks 9 se neeche, `c = 3`, `cost = 3 · 9 - 19 = 8`.
- `x = 5`: koi mark 5 se neeche nahi, `c = 0`, `cost = 0`.

Sab table se milte hain.

**Range `lo..hi`.**

- `lo = up[0]`, aaj ka median. Uski cost 0 hai, jo har budget me aati hai, isliye answer kabhi `lo` se neeche nahi, aur search ke paas save karne ko hamesha ek yes hai.
- `hi = up[h - 1] + k / h` (integer division). Iske upar kuch kyun nahi chal sakta. Koi bhi `x > up[h - 1]` lo. Tab `h` me se har mark `x` se neeche hai, aur `cost(x) = h · x - pre[h] ≥ h · x - h · up[h - 1] = h · (x - up[h - 1])`. Agar `x > up[h - 1] + k / h`, to `x - up[h - 1] ≥ k / h + 1` (integer `k / h` ke saath), aur `h · (k / h + 1) > k`. To cost `k` se zyada hai. Har answer zyada se zyada `hi` hai.

Example 1 me `k = 4` ke saath: `h = 3`, `hi = 8 + 4 / 3 = 9`. `k = 10` ke saath: `hi = 8 + 3 = 11`. `k = 0` ke saath: `hi = 8`. Example 2 ke liye: `h = 1`, `hi = 10^9 + 10^18`, jo theek answer hai.

Dhyan do ki `hi` ka khud chalna zaroori nahi. `k = 4` ke liye `cost(9) = 8 > 4`, to 9 fail hai. Ye theek hai: `hi` sirf ye vaada karta hai ki **uske upar kuch** nahi chalta. Last-true search answer sirf yes par save karta hai, aur `lo` ek yes hai, isliye `ans` hamesha `lo..hi` ke andar sabse badi chalne wali value par khatam hota hai. Thoda zyada ooncha bound zyada se zyada 1 extra probe leta hai; bahut neecha bound, jaise aaj ka sabse bada mark, galat answers deta hai.

**Ye `hi` arithmetic ko bhi safe kyun rakhta hai.** Search ke andar `mid ≤ hi` aur `c ≤ h`, isliye

`c · mid ≤ h · hi = h · up[h - 1] + h · (k / h) ≤ 10^5 · 10^9 + 10^18 ≈ 1.0001 · 10^18`.

Ye `2^63 - 1 ≈ 9.22 · 10^18` se bahut neeche hai. `pre[c]` zyada se zyada `10^5 · 10^9 = 10^14` hai. To `c · mid - pre[c]` 64-bit integer ko kabhi overflow nahi karta, aur na hi `mid + 1` ya khud `hi`.

Ek dheela bound compare karo. "Akela median student zyada se zyada `k` uth sakta hai, to `hi = up[0] + k`" bhi sach bound hai: jo student upper half me khatam hota hai unme koi beech ya neeche se shuru hua, aur use `x` tak uthane me kam se kam `x - up[0]` lagta hai. Par ye `10^5` guna bada ho sakta hai. 100 marks uthane hon aur `mid` `5 · 10^17` ke paas ho, to `c · mid` `5 · 10^19` hai, jo 64 bits me wrap ho jaata hai. Java me wrap hui value negative hai, check kehta hai "aata hai", aur search ek bahut bade, galat median par kood jaata hai. **Dheela `hi` tabhi safe hai jab check surakshit ho.**

Ye rahi wo galti asli numbers ke saath, hamare ek test se: 199 students, sabke 0 marks, aur `k = 10^18`. Upper half me `h = 100` zero hain, aur sahi answer `10^18 / 100 = 10^16` hai. `hi = 0 + 10^18` ke saath pehla probe `mid = 5 · 10^17` hai, saare 100 marks uske neeche hain, aur `c · mid = 5 · 10^19`. 64-bit signed number zyada se zyada lagbhag `9.22 · 10^18` rakhta hai, isliye product wrap hokar lagbhag `-5.3 · 10^18` par aata hai. "Cost" negative hai, `≤ k`, aur search maan leta hai ki `5 · 10^17` ka median affordable hai. Hamare tests ka galat Java program is class ke liye `563402322211286548` par khatam hota hai. Tight `hi = 0 + 10^18 / 100 = 10^16` ke saath sabse bada product `100 · 10^16 = 10^18` hai, aur kuch wrap nahi hota.

> **Note:** Agar tumhe dheela `hi` pasand hai, to check ko surakshit karo. Bina guna kiye compare karo: `c > 0` ke liye `c · x - pre[c] ≤ k` wahi hai jo integer division ke saath `x ≤ (k + pre[c]) / c`, aur `k + pre[c] ≤ 10^18 + 10^14` fit hota hai. O(n) check me costs ek ek mark jodo aur jaise hi chalta sum `k` paar kare "bahut zyada" lauta do; har term zyada se zyada `hi` hai, isliye sum lagbhag `2 · 10^18` ke paar kabhi nahi jaata. 3 me se koi bhi tarika theek hai. Tight `hi` sabse chhota code hai.

**Template.** Last true: jab `cost(mid) ≤ k`, `ans = mid` save karo aur right dekho (`lo = mid + 1`); warna left dekho (`hi = mid - 1`).

```
sort a; up = a[n/2 .. n-1]; h = (n + 1) / 2
pre[0] = 0; pre[i + 1] = pre[i] + up[i]
for each budget k:
    lo = up[0], hi = up[h - 1] + k / h, ans = lo
    while lo <= hi:
        mid = lo + (hi - lo) / 2
        c = first index with up[c] >= mid   (h if none)
        if c * mid - pre[c] <= k: ans = mid, lo = mid + 1
        else: hi = mid - 1
    print ans
```

**`c` ke liye andar ka search** usi template se hai, index par ek first true: "kya `up[i] ≥ x`?" `up` ke ek prefix ke liye false aur uske baad true hai.

```
lo = 0, hi = h - 1, ans = h
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if up[mid] >= x: ans = mid, hi = mid - 1
    else: lo = mid + 1
return ans
```

`ans` `h` se shuru hota hai, jo sahi value hai jab har mark `x` se neeche ho. C++ me yahi `lower_bound(up.begin(), up.end(), x) - up.begin()` lautata hai, aur Python me ye `bisect_left(up, x)` hai.

Chalo Example 1 chalate hain.

Budget `k = 4`: `lo = 5`, `hi = 9`.

- `mid = 7`: `c = 2`, `cost = 3 ≤ 4`. Yes: `ans = 7`, `lo = 8`.
- `mid = 8`: `c = 2` (8, 8 se neeche nahi), `cost = 2 · 8 - 11 = 5 > 4`. No: `hi = 7`.
- `lo = 8 > hi = 7`: 7 print karo.

Budget `k = 10`: `lo = 5`, `hi = 11`.

- `mid = 8`: `cost = 5 ≤ 10`. Yes: `ans = 8`, `lo = 9`.
- `mid = 10`: `c = 3`, `cost = 30 - 19 = 11 > 10`. No: `hi = 9`.
- `mid = 9`: `c = 3`, `cost = 27 - 19 = 8 ≤ 10`. Yes: `ans = 9`, `lo = 10`.
- `lo > hi`: 9 print karo.

Budget `k = 0`: `lo = 5`, `hi = 8`.

- `mid = 6`: `c = 1`, `cost = 6 - 5 = 1 > 0`. No: `hi = 5`.
- `mid = 5`: `c = 0`, `cost = 0`. Yes: `ans = 5`, `lo = 6`.
- 5 print karo.

Example 3, `up = 10 50 60 70`, `pre = 0 10 60 120 190`, `h = 4`. `k = 40` ke liye `hi = 70 + 10 = 80`. Search paata hai ki `cost(50) = 1 · 50 - 10 = 40` aata hai aur `cost(51) = 2 · 51 - 60 = 42` nahi: answer 50. `k = 45` ke liye: `cost(52) = 104 - 60 = 44` aata hai aur `cost(53) = 106 - 60 = 46` nahi: answer 52. Har kadam ki cost me uchhaal dekho: 50 tak sirf `c = 1` mark `x` ke neeche hai, uske baad `c = 2`.

Example 2, ek akela student: `up = [10^9]`, `pre = 0 10^9`, `h = 1`. `k = 10^18` ke liye `lo = 10^9`, `hi = 10^9 + 10^18`. Har `mid` ka `c = 1` hai (jab `mid > 10^9`) aur `cost = mid - 10^9 ≤ 10^18`, isliye har probe yes hai, `lo` chadhta hai, aur lagbhag 60 probes ke baad `ans = hi = 1000000001000000000`. `k = 0` ke liye `hi = lo = 10^9` aur answer `10^9` hai.

**C++.**

```cpp
int firstAtLeast(const vector<long long>& up, long long x) {
    int lo = 0, hi = (int)up.size() - 1, ans = (int)up.size();
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (up[mid] >= x) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    return ans;
}

// in main, after sort(a.begin(), a.end()):
int h = (n + 1) / 2;
vector<long long> up(a.begin() + n / 2, a.end());
vector<long long> pre(h + 1, 0);
for (int i = 0; i < h; i++) pre[i + 1] = pre[i] + up[i];
// for each budget k:
long long lo = up[0], hi = up[h - 1] + k / h, ans = lo;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    int c = firstAtLeast(up, mid);
    long long cost = (long long)c * mid - pre[c];
    if (cost <= k) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
```

**Java.**

```java
static int firstAtLeast(long[] up, long x) {
    int lo = 0, hi = up.length - 1, ans = up.length;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (up[mid] >= x) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    return ans;
}

// in main, after Arrays.sort(a):
int h = (n + 1) / 2;
long[] up = Arrays.copyOfRange(a, n / 2, n);
long[] pre = new long[h + 1];
for (int i = 0; i < h; i++) pre[i + 1] = pre[i] + up[i];
// for each budget k:
long lo = up[0], hi = up[h - 1] + k / h, ans = lo;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    int c = firstAtLeast(up, mid);
    long cost = c * mid - pre[c];
    if (cost <= k) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
```

C++ me cast `(long long)c * mid` product banne se pehle use 64-bit karta hai; iske bina bhi `c * mid` yahan 64-bit hota kyunki `mid` `long long` hai, par cast irada saaf karta hai. Java me `int c` aur `long mid` ke saath `c * mid` `long` product hai. Dono me safety `hi` se aati hai, jaisa upar dikhaya.

**Har budget ka apna search kyun.** Alag budgets ke answers jude hain: bada budget kabhi chhota median nahi deta, kyunki jo kuch chhota budget de sakta hai wo bada bhi de sakta hai. To budget ke hisaab se likhe answers non-decreasing hain. Par budgets kisi bhi order me aate hain, aur har ek ki `x` me apni boundary hai, isliye hum bas har budget ka ek search chalate hain. Ab probe O(log n) hai to ye sasta hai. Agar budgets sorted hote, to monotone answers ek sweep allow karte, jo neeche aakhri follow-up hai.

**Last true, first true nahi.** Is chapter ki "minimise the maximum" problems me chhota `x` fail hota hai aur bada `x` chalta hai, aur hume pehla yes chahiye. Yahan ulta hai: chhota `x` sasta hai aur chalta hai, bada `x` bahut mehenga hai, aur hume aakhri yes chahiye. Inhe milana aasaan hai kyunki code sirf 2 lines me alag hai: yes par last true `lo = mid + 1` karta hai (upar try karo), aur no par `hi = mid - 1`. Is check par first-true search har budget ke liye `lo`, aaj ke median, par ruk jaata, kyunki `lo` hamesha yes hai.

**Kitne steps?** `2 · 10^5` marks sort karna lagbhag `3.5 · 10^6` comparisons hai. Prefix sums `10^5` additions hain. Har budget zyada se zyada lagbhag 60 bahar ke probes karta hai (range zyada se zyada lagbhag `10^18` hai; kai students ke saath ye bahut chhoti hai, lagbhag `10^13` aur 44 probes), aur har probe lagbhag 17 andar ke steps. `10^4` budgets ke liye ye zyada se zyada lagbhag `10^4 · 60 · 17 ≈ 10^7` steps hain. "Better" solution ko `4.5 · 10^10` chahiye the.

**Complexity boxes.** Akela ek budget O(n · log(range)) se khush hai. Kai budgets chahte hain ki check O(n) se O(log n) par aaye, jo prefix sums dete hain. Kya har budget aur tez ho sakta hai? Haan: `x` ke bajaye `c` par search karo (follow-ups dekho), har budget O(log n). Aur agar saare budgets pehle se sorted hote, to `c` par ek pointer sabko O(n + q) me jawab de sakta tha. Dono achhe hain, par chapter ka point faisle ka check hai, aur har budget O(log(range) · log n) pehle se tez hai.

## Code likho

Likhne se pehle sanity checks:

- Kya marks kisi bhi budget se pehle ek baar sort hue?
- Kya upper half `a[n/2 .. n-1]` hai, `h = (n + 1) / 2` marks ke saath, khud median milakar?
- Kya `pre` `pre[0] = 0` aur `pre[i + 1] = pre[i] + up[i]` se, 64 bits me bana hai?
- Kya `c` pehla index hai jahan `up[c] ≥ x`, taaki `x` ke barabar marks na gine jaayein (unki cost waise bhi 0 hai)?
- Kya bahar ka search last true hai: yes par `ans = mid; lo = mid + 1`?
- Kya `lo = up[0]` (cost 0) aur `hi = up[h - 1] + k / h` hai?
- Kya `k`, `lo`, `hi`, `mid`, `ans`, `cost` aur `pre` sab 64-bit hain?

**Input size.** 199999 tak marks aur 19 digits tak ke `10^4` budgets. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java `nextLong()` wali chhoti `In` class. Dono `q` answers 1 string me ikattha karke ek baar print karte hain.

**JavaScript ko BigInt chahiye.** Budget `10^18` aur answer `10^18 + 10^9` ho sakta hai, dono `2^53` ke upar, jahan seedhe numbers exactness kho dete hain. JavaScript reference `k`, `up`, `pre`, `lo`, `hi` aur `mid` ko `BigInt` values rakhta hai, aur seedhe numbers sirf indexes ke liye.

**Brute force ke saath test karo.** Yahan brute checker search bilkul nahi karta: har mumkin `c` ke liye wo maanta hai ki upper half ke theek `c` sabse neeche marks `up[c - 1]` aur `up[c]` ke beech ki ek common value `x` tak uthaye jaate hain, sabse bada aisa `x` leta hai jiska paisa `k + pre[c]` de sake, aur saare `c` me sabse achha rakhta hai. Chhoti classes aur chhote budgets par use ek dheemi simulation se bhi compare kiya jaata hai jo grace marks ek ek karke baantti hai, hamesha upper half ke sabse neeche mark ko. Kam alag marks wali random chhoti classes, 0 se kuch sau tak ke budgets, aur `10^18` ke kuch budgets 2 galat mod aur overflow jaldi pakad lete hain.

[[code-tabs]]

5 programs ka plan same hai: sort karo, `up` aur `pre` banao, aur har budget ke liye O(log n) cost ke saath last-true search chalao. C version `up` ko sorted array me ek pointer ki tarah rakhta hai; C++, Java, C aur JavaScript andar ka first-true search usi template se haath se likhte hain, aur Python `bisect_left` use karta hai, jo wahi index lautata hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalayein aur 3 budgets ko apne median dhoondhte dekhein.

[[visual:grace-median-dry-run]]

Budget 4 7 (yes) aur 8 (no) jaanchta hai; budget 10 8, 10 aur 9 jaanchta hai; budget 0 6 aur 5 jaanchta hai. Program 7, 9 aur 5 print karta hai.

**Time complexity:** Sort ke liye O(n log n), prefix sums ke liye O(n), aur har budget O(log(range) · log n), jahan range `up[h - 1] + k / h - up[0] + 1` hai, zyada se zyada lagbhag `10^18`, isliye zyada se zyada lagbhag 60 probes, har ek lagbhag 17 steps. Kul O(n log n + q · log(range) · log n), limits par lagbhag `10^7` steps.

**Space complexity:** Sorted marks aur prefix sums ke liye O(n).

Dilchasp observations:

- **"Median maximise karo" matlab "upper half ka minimum maximise karo".** Sort ke baad median `h` sabse bade marks me sabse chhota hai, aur baaki kisi ko uthana kabhi madad nahi karta.
- **Cost sorted array ke ek prefix ka sum hai.** Isi liye prefix sums plus prefix ki lambai ke liye 1 binary search check ko O(log n) banate hain.
- **`hi` khud cost se nikaala ja sakta hai.** `up[h - 1] + k / h` wo point hai jahan sabse sasta case bhi, top mark se saare `h` marks uthana, `k` se zyada leta hai. Aise nikaala bound tight hai aur arithmetic ko bhi bachata hai.
- **Kai queries target complexity badal deti hain.** Ek budget classic O(n) check se solve hota hai; `10^4` budgets hume marks ek baar taiyaar karne aur har check sasta karne par majboor karte hain.
- **Cost har mark paar karne par tez badhti hai.** `cost(x)` ki dhalaan `c` hai, `x` ke neeche marks ki ginti, aur wo har mark par 1 badhti hai. Aise badhte kadamon wala function hamesha monotone hai.

Humne kaise test kiya:

- Brute force, har `c` par bina search ka formula, jise chhoti classes par kadam dar kadam simulation se cross-check kiya, ne har chhota test jaancha.
- 0 ke budgets jaanchte hain ki aaj ka median lautaya jaata hai aur `lo` ek yes hai.
- 1 student ki class aur `10^18` ka budget sabse bada answer, `10^9 + 10^18`, jaanchte hain aur `hi` = aaj ka sabse bada mark pakadte hain.
- `10^18` budget ke saath 199 zeros, aur bade budgets ke saath 201 ya 50001 students ki classes, bina cap ke dheele `hi` ke liye `c · mid` ko `2^63` ke paar le jaati hain.
- Barabar marks, aur aise budgets jo theek agle mark par ya usse 1 neeche aate hain, andar ke search me strict `up[c] ≥ x` jaanchte hain.
- "Sab median student ko do" Sample 1 par hi fail hota hai.
- 100001 tak students ki classes par `10^4` budgets O(n) check ko 10 seconds se zyada lene par majboor karte hain, isliye use TLE milta hai.

Aam galtiyan:

- Har grace mark median student ko dena.
- Upper half ke bajaye poori class use karna, ya median ke bina upper half (`h = n / 2`).
- `hi` ko aaj ke sabse bade mark par rok dena.
- Bina surakshit `c · mid` ke `up[0] + k` jaisa dheela `hi`.
- Last true ke bajaye first true, jo har baar sabse chhota chalne wala median, aaj ka median, lautata hai.
- `c` aur `pre` ke beech off-by-one: `x` ke neeche ke `c` marks ki cost `c · x - pre[c]` hai, `c · x - pre[c + 1]` ya `(c + 1) · x - pre[c]` nahi. Ek saaf definition rakho, `pre[c]` = `up` ke pehle `c` marks ka sum.
- Har budget ke liye `pre` dobara nikaalna.
- Java me budget `Integer.parseInt` se ya C++ me `int` me padhna: `10^18` fit nahi hota, aur Java pehle bade budget par exception phenkta hai.

Is chapter ki related problems: `raise-lowest-wall` (budget se sabhi deewaron me sabse neechi ko uthao, cost check ke saath wahi last true), `level-the-grain-sacks` (ulta pattern, maximum minimise karo, carry check ke saath), `stall-spacing-for-cows` (sabse chhoti doori maximise karo), aur `torches-for-night-patrol` (ek last true jiska `hi` bhi ek total ko ginti se baant kar nikalta hai).

Interview follow-ups:

- **Agar `n` even ho sake, aur median 2 beech ke marks me neeche wala maana jaaye?** Upper half `a[(n - 1) / 2 .. n - 1]` ban jaata hai, jo `n - (n - 1) / 2` marks hain; baaki same.
- **Agar sawaal median ke bajaye `p`-va sabse ooncha mark ho?** Tab "upper half" `p` sabse oonche marks hain: `p`-va sabse ooncha `x` tak pahunche, iske liye top `p` sab kam se kam `x` hone chahiye. Same check, `h = p`.
- **Agar marks full marks `M` par capped hon?** Koi mark `M` paar nahi kar sakta, to median bhi nahi: `hi = min(M, up[h - 1] + k / h)` lo. Har mark zyada se zyada `M` se shuru hota hai, isliye `lo ≤ hi` abhi bhi sach hai, aur check nahi badalta.
- **Agar har student ke grace mark ki apni keemat `w[i]` ho?** Cost `x` ke neeche ke marks par weighted sum ban jaati hai, aur sabse saste `h` students ab seedhe top `h` nahi. Check abhi bhi monotone hai, par use alag greedy chahiye: fixed `x` ke liye wo `h` students chuno jinka `w[i] · max(0, x - a[i])` sabse chhota hai, jo `x` par nirbhar hai.
- **Kya ek budget ko `x` par search kiye bina O(log n) me jawab mil sakta hai?** Haan. Uthaye gaye marks ki fixed ginti `c` ke liye sabse achha median `min(up[c], (k + pre[c]) / c)` hai (`c = h` par `up[c]` ki seema nahi), aur sabse bada `c` jiske liye `c · up[c - 1] - pre[c] ≤ k` `c` par binary search se milta hai. Ye brute checker ka formula hai, loop ki jagah search ke saath.

**Revision card:** sort; upper half `up` (`h = (n + 1) / 2` marks, median milakar) aur prefix sums `pre`; faisla "`cost(x) = c · x - pre[c] ≤ k`?" jahan `c` = pehla index jahan `up[c] ≥ x`; monotone kyunki neecha target kabhi zyada nahi leta; `up[0] .. up[h - 1] + k / h` par last true, jo `c · x` ko `10^18` ke paas rakhta hai; O(n log n + q · log(range) · log n).

**Jab kai queries alag numbers ke saath ek hi faisla poochhein, check ka har wo hissa jo query par nirbhar nahi ek baar ki taiyaari me le jao, aur `hi` itna tight rakho ki check ka arithmetic safe rahe.**
