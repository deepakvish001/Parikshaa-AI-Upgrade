## Samasya

**1 se `n + 1` tak ke `n` alag numbers badhte kram me diye hain, us range ka theek 1 number gayab hai. Use print karo.**

```
Input:
9
1 2 3 4 6 7 8 9 10

Output:
5
```

Tiffins 1 se 10 hone chahiye. List me 1, 2, 3, 4 hain, phir seedha 6 par koodti hai. Number 5 wo hai jo kabhi wapas nahi aaya.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki list kaisi dikhti hai, kyunki uska shape bahut kasa hua hai.

`n + 1` sambhav numbers hain, `1, 2, ..., n + 1`, aur list unme se `n` rakhti hai, sab alag, badhte kram me. To theek **1 number gayab hai**. Hum use print karte hain.

List ke har number ko ek **jagah** dete hain: pehla number jagah 1 par, doosra jagah 2 par, aur aise hi jagah `n` tak. Jagah **1 se** gini jaati hai, tiffins ki tarah.

Wo details jo output tay karti hain:

- **Gayab number 1 ho sakta hai.** Tab list 2 se shuru hoti hai.
- **Gayab number `n + 1` ho sakta hai.** Tab list bilkul `1, 2, ..., n` hai, aur uske andar kuch galat nahi dikhta. Zyaadatar hal yahi case bhoolte hain.
- **Hamesha theek 1 jawab hai.** Hum kabhi -1 print nahi karte aur kabhi 2 jawabon me se nahi chunte.
- **Hum tiffin number print karte hain, jagah nahi.** Is problem me dono ek hi number nikalte hain, aur ye kyun hai ye dekhna hi hal ki chaabi hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read a[1..n] -> find where the list first skips a number -> print the skipped number
```

### Input ke baare me sawaal

- Kitne numbers? **1 se 10^5 tak.**
- Number kitna bada? **1 se `n + 1` tak,** zyada se zyada 100,001.
- Kya 2 numbers barabar ho sakte hain? **Nahi.** List strictly increasing hai.
- Kya wo sorted hai? **Haan, hamesha.** Hum use kabhi sort nahi karte.

### Output ke baare me sawaal

- Kya jawab 1 ho sakta hai? **Haan.**
- Kya wo `n + 1` ho sakta hai, har jagah se bada number? **Haan.**
- Kya koi jawab na ho, aisa ho sakta hai? **Nahi.** Theek 1 number gayab hai.

Ye jawab hi code ko shape dete hain: search ko aakhri jagah ke **baad**, `n + 1` par, utar paana chahiye.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 9`, list `1 2 3 4 6 7 8 9 10` → `5`.

**Kyun ye example?** Gap beech me hai. Ye list ke 2 hisse saaf dikhata hai, aur yahi neeche hamara dry run hai.

**Example 2:** `n = 5`, list `2 3 4 5 6` → `1`.

**Kyun ye example?** Gap bilkul pehle number se pehle hai. Jagah 1 se hi har jagah "galat" hai. Search ko baayein sire tak pahunchna hoga.

**Example 3:** `n = 4`, list `1 2 3 4` → `5`.

**Kyun ye example?** Gayab number `n + 1` hai. List ki koi jagah galat nahi dikhti. Jawab list ke **aage** rehta hai, aur sirf jagah 1 se `n` par chalne wala search use kabhi nahi dhoondh sakta.

Example 1 par jagah 1 se shuru karte hain aur har number ko uski jagah se compare karte hain:

```
place i:   1  2  3  4  5  6  7  8  9
number:    1  2  3  4  6  7  8  9 10
a[i] - i:  0  0  0  0  1  1  1  1  1
```

Jagah 1 se 4 apne hi numbers rakhti hain. Jagah 5 par hum 5 ki ummeed karte hain par 6 milta hai, aur **wahan se aage har number apni jagah se theek 1 zyada hai**.

Kya ye hamesha sach hai? Maan lo gayab number `m` hai. `m` se chhote numbers `1, 2, ..., m - 1` hain, sab maujood, aur sabse chhote numbers hone ke naate wo jagah 1 se `m - 1` bharte hain. To har `i < m` ke liye `a[i] = i`. `m` se bade numbers `m + 1, ..., n + 1` hain, sab maujood, aur wo jagah `m` se `n` bharte hain. Unme pehla, `m + 1`, jagah `m` par baithta hai, agla jagah `m + 1` par, aur aise hi: har `i ≥ m` ke liye `a[i] = i + 1`.

To test **"kya jagah `i` khiski hui hai?", `a[i] ≠ i`,** `m` se pehle har jagah false deta hai aur `m` se aage har jagah true. Aur pehli khiski jagah **khud `m` hai**, gayab number. Agar koi jagah khiski nahi, to gayab number `n + 1` hai.

Observations:

- **List 1 se `n + 1` tak ke numbers hai 1 chhed ke saath, to chhed se pehle ki jagah match karti hain aur uske baad ki theek 1 se hati hui hain.** Kabhi 2 se nahi, kabhi phir 0 se nahi.
- **"`a[i] ≠ i`" false, false, ..., true, true hai.** Pehla true jawab hai, jo ise binary search banata hai.
- **Pehli khiski jagah aur gayab number ek hi number hain.** Hum jagah print karte hain, wahan likha number nahi.
- **"Koi khiski jagah nahi" ek asli case hai,** aur tab jawab `n + 1` hai, aakhri jagah se 1 aage.

> **Note:** Jab ek sorted list "1 se upar har number" honi chahiye, to har value ko uski jagah se compare karo. `a[i] - i` ginta hai ki jagah `i` tak kitne numbers gayab hain. Yahan wo ginti chhed se pehle 0 hai aur uske baad 1.

### Brute force

2 classic seedhe tareeke hain, dono O(n).

Pehla hai **jod**. Numbers 1 se `n + 1` ka jod `(n + 1)(n + 2) / 2` hai. List me 1 ko chhod kar sab hain, to:

```
total = (n + 1) * (n + 2) / 2
missing = total - (a[1] + a[2] + ... + a[n])
```

Example 1 par `total = 10 · 11 / 2 = 55`, list ka jod 50 hai, aur `55 - 50 = 5`.

Doosra hai **XOR**. Saare numbers 1 se `n + 1` ko list ke saare numbers ke saath XOR karo. Har maujood number 2 baar aata hai aur cancel ho jaata hai, to sirf gayab wala bachta hai. XOR kabhi numbers ke size se aage nahi badhta, to overflow nahi ho sakta.

Dono sahi hain aur dono har number ek baar padhte hain. `n = 10^5` par ye tez hai. Hamara `brute.py` jod use karta hai, Python me, jahan integers kabhi overflow nahi hote.

Par C++ aur Java me jod ek jaal chhupata hai. `n = 10^5` par `(n + 1)(n + 2)` lagbhag `10^10` hai, aur total lagbhag `5 · 10^9`. 32-bit `int` sirf lagbhag `2.1 · 10^9` tak rakhta hai. Java me product chupchaap **ghoom jaata hai**, aur jawab galat aata hai. Ajeeb baat ye ki wo hamesha galat nahi hota: ghoomna 2^32 ke modulo arithmetic hai, aur kuch `n` ke liye 2 se division sahi value par gir jaata hai. `n = 10^5` par int version kismat se sahi jawab print karta hai, aur `n = 65536` ya `n = 46341` par nahi. Jo bug "zyaadatar" sahi ho wo sabse bura hota hai, kyunki kuch tests use nahi dikhaate. Fix hai 64-bit type, `long long` ya `long`, total aur jod ke liye.

O(n) se zyada kyun karein? Kyunki koi bhi brute force is baat ka use nahi karta ki list **sorted** hai. Wo shuffled list par bhi utna hi kaam karte. Kram ke saath, chhed dhoondhne ke liye lagbhag `log2(10^5) ≈ 17` nazarein kaafi hain. Input padhna ab bhi O(n) hai, par jab list pehle se memory me ho, ya aisi kai lists ke baare me poocha jaaye, to 10^5 ke saamne 17 nazarein hi asli farq hai, aur ye wahi follow-up hai jo har interviewer poochta hai.

### Optimal

Hum chapter ke closed template aur ek answer variable se **pehli jagah `i` jahan `a[i] ≠ i`** dhoondhte hain.

**Loop invariant**: `[lo, hi]` ki jagah abhi tay nahi hui hain; `lo` ke baayein ki har jagah apna number rakhti hai, aur `hi` ke daayein ki har jagah khiski hui hai. `ans` ab tak dekhi gayi sabse baayein khiski jagah hai, aur wo `n + 1` se shuru hota hai, jo jawab hai jab koi jagah khiski nahi.

Hum `lo = 1`, `hi = n` aur `ans = n + 1` se shuru karte hain. Har round `mid = lo + (hi - lo) / 2` dekhta hai:

- Agar `a[mid] ≠ mid`, to jagah `mid` khiski hui hai. Chhed `mid` par hai ya usse pehle. Hum `ans = mid` bachate hain aur `hi = mid - 1` se aur baayein dekhte hain.
- Agar `a[mid] = mid`, to `mid` tak har jagah apna number rakhti hai. Chhed `mid` ke baad hai. Hum `lo = mid + 1` karte hain.

Loop tab tak chalta hai jab tak `lo ≤ hi`. Jab wo rukta hai, `ans` pehli khiski jagah hai, ya ab bhi `n + 1` agar koi nahi. Dono haalat me **wahi gayab number hai**, aur hum `ans` print karte hain.

Kya `a[mid]` hamesha asli jagah hai? `mid` hamesha `lo` aur `hi` ke beech hai, yaani 1 aur `n` ke beech. Hum kabhi `a[n + 1]` nahi padhte; number `n + 1` sirf `ans` me rehta hai.

Example 1 par chalte hain, list `1 2 3 4 6 7 8 9 10`:

- `lo = 1`, `hi = 9`, `ans = 10`. `mid = 1 + 8 / 2 = 5`. Jagah 5 par 6 hai, 5 nahi: khiski hui. `ans = 5`, `hi = 4`.
- `lo = 1`, `hi = 4`. `mid = 1 + 3 / 2 = 2`. Jagah 2 par 2 hai: apni jagah. `lo = 3`.
- `lo = 3`, `hi = 4`. `mid = 3 + 1 / 2 = 3`. Jagah 3 par 3 hai: apni jagah. `lo = 4`.
- `lo = 4`, `hi = 4`. `mid = 4`. Jagah 4 par 4 hai: apni jagah. `lo = 5`.
- `lo = 5 > hi = 4`. Loop rukta hai. Hum `ans = 5` print karte hain.

Example 2, list `2 3 4 5 6`:

- `lo = 1`, `hi = 5`, `ans = 6`. `mid = 3`. Jagah 3 par 4 hai: khiski hui. `ans = 3`, `hi = 2`.
- `lo = 1`, `hi = 2`, `mid = 1`. Jagah 1 par 2 hai: khiski hui. `ans = 1`, `hi = 0`.
- `lo = 1 > hi = 0`. Hum 1 print karte hain.

Example 3, list `1 2 3 4`:

- `lo = 1`, `hi = 4`, `ans = 5`. `mid = 2`. Jagah 2 par 2 hai: apni jagah. `lo = 3`.
- `lo = 3`, `hi = 4`, `mid = 3`. Jagah 3 par 3 hai: apni jagah. `lo = 4`.
- `lo = 4`, `hi = 4`, `mid = 4`. Jagah 4 par 4 hai: apni jagah. `lo = 5`.
- `lo = 5 > hi = 4`. `ans` kabhi nahi badla, to hum 5 print karte hain, ek aisi jagah jo list me maujood nahi, aur yahi bilkul sahi hai.

**Ye sahi kyun hai?** Test `a[i] ≠ i` gayab number `m` se pehle false hai aur `m` se aage true, jaise humne dikhaya. Jab `mid` true hai, uske daayein ki har jagah bhi true hai, to `hi = mid - 1` aisa kuch nahi hataata jo pehli true jagah ho sake, aur `mid` `ans` me bach jaata hai. Jab `mid` false hai, uske baayein ki har jagah bhi false hai, to `lo = mid + 1` sirf false jagah hataata hai. Har round kam se kam 1 jagah hataata hai, to loop khatam hota hai. Aakhir me `ans` wo aakhri `mid` hai jisne `hi` ko hilaya, jo pehli true jagah, `m`, hai; agar `hi` kabhi nahi hila, to koi jagah khiski nahi, aur `ans = n + 1 = m`.

Ab lalchaane wale galat mod.

Pehla hai **`ans = -1`**, "x dhoondho" template ki aadat, jahan -1 ka matlab "nahi mila" hai. Ye safe lagta hai. Examples 1 aur 2 par ye sahi jawab print karta hai. **Par ye galat jawab deta hai!** Example 3 par koi jagah khiski nahi, `ans` kabhi set nahi hota, aur program -1 print karta hai, jabki ek tiffin hamesha gayab hai. Gayab number `n + 1` ki array me koi jagah nahi, to use `ans` ki shuruaati value hona chahiye. Seekh: `ans` ka default wahi jawab hai jab test kabhi true na ho, aur yahan wo jawab `n + 1` hai, "koi nahi" nahi.

Doosra galat mod hai **`a[ans]` print karna**. Loop ke baad `ans` pehli khiski jagah hai, aur "wahan jo number mila" print karna natural lagta hai. Example 1 par ye 6 print karta hai, chhed ke theek **baad** wala number. Gayab chhed hai, aur uska number jagah hai, `ans`. Jab gayab number `n + 1` ho to aur bura: `a[n + 1]` maujood nahi, aur C++ me use padhna undefined behaviour hai. Seekh: print karne se pehle poochho "kya mera jawab index hai ya index par rakhi value?"

Teesra galat mod hai **32-bit int me jod**, jo hum brute force me mil chuke. Ye doosri baar zikr ka haqdaar hai kyunki ye sirf kuch `n` par fail hota hai, to kuch random tests sab pass ho sakte hain.

> **Note:** Jab aap 0-based arrays ko 1-based numbers ke saath milaate ho, to test me expected value saaf likho. 0-based array me test `a[j] ≠ j + 1` hai, aur jawab `j + 1`. Array ko 1-based rakhna, jaise hum karte hain, test ko `a[i] ≠ i` aur jawab ko `i` banata hai, convert karne ko kuch nahi.

> **Note:** Aapko half-open roop bhi mil sakta hai: `hi = n + 1`, `while (lo < hi)`, khiski jagah par `hi = mid`, warna `lo = mid + 1`, aur `lo` print karo. Ye bina `ans` ke wahi number deta hai. In 2 roop ko alag rakho: `while (lo <= hi)` ke andar `hi = mid` kabhi khatam nahi hota jab `lo = hi = mid` ho aur jagah khiski hui ho.

**C++: pehli khiski jagah.**

```cpp
int lo = 1, hi = n, ans = n + 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] != mid) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
cout << ans << "\n";
```

Vector `a` me `n + 1` box hain, `a[0]` unused, aur `mid ≤ n` hamesha, to har read uske andar hai. Saari values zyada se zyada 100,001 hain, to search ke liye `int` theek hai; sirf jod wale tareeke ko 64 bits chahiye.

**Java: wahi search.**

```java
int lo = 1, hi = n, ans = n + 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] != mid) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
System.out.println(ans);
```

Agar Java me jod pasand hai, to `long total = (long) (n + 1) * (n + 2) / 2;` likho. Cast multiplication se **pehle** aana chahiye; `(long) ((n + 1) * (n + 2))` us product ko cast karta hai jo pehle hi ghoom chuka.

## Code likho

Search chhota hai; jaal siron par hain. Pehle sanity checks:

- Kya array 1-based hai, taaki jagah `i` hi `a[i]` ho?
- Kya `lo`, `hi` aur `ans` 1, `n` aur `n + 1` se shuru hote hain, taaki koi jagah na khiske to gayab number `n + 1` print ho?
- `a[mid] ≠ mid` par kya `ans = mid` aur phir `hi = mid - 1` hai?
- `a[mid] = mid` par kya `lo = mid + 1` hai?
- Kya `mid` ko `lo + (hi - lo) / 2` likha hai, taaki `mid ≤ n`?
- Kya hum `ans`, jagah, print karte hain, `a[ans]` nahi?

[[code-tabs]]

Saare 5 programs list ko 1-based array me padhte hain aur `a[mid] ≠ mid` par wahi search chalaate hain. Numbers zyada se zyada 100,001 hain, to har jagah 32-bit integers kaafi hain. Java input `In` reader se padhta hai, kyunki 10^5 numbers par `Scanner` dheema hai.

## Jaancho aur seekho

Example 1 par code chalaate hain aur range `[lo, hi]` ko chhed par simatte dekhte hain.

[[visual:tiffin-gap-dry-run]]

Jagah 5 par pehli nazar tiffin 6 paati hai, to chhed jagah 5 par hai ya usse pehle. To `ans = 5`. Agli 3 nazarein, jagah 2, 3 aur 4 par, har tiffin ko apni jagah paati hain, to `lo` 5 tak badhta hai aur range band ho jaati hai.

**Time complexity:** search ke liye O(log n), `n = 10^5` par lagbhag 17 nazarein. Input padhna O(n) hai, to poora program O(n) hai, jod jitna hi order. Badalta ye hai ki hum kitne numbers dekhte hain: saare 10^5 ki jagah lagbhag 17.

**Space complexity:** list rakhne ke liye O(n). Search ko khud 3 variables chahiye. Jod wale tareeke ko O(1) extra chahiye aur wo padhte-padhte bhi chal sakta hai.

Dilchasp observations:

- **Number ki jagah bhi jaankari hai.** Jo list `1, 2, 3, ...` honi chahiye, usme `a[i]` ko `i` se compare karna batata hai ki jagah `i` se pehle kuch gayab hai ya nahi.
- **Pehli khiski jagah hi gayab number hai.** Jawab ek index hai, value nahi.
- **Jawab array se 1 aage ho sakta hai.** `ans = n + 1` use bina kisi special case ke slot deta hai.
- **Ghooma hua 32-bit jod kismat se sahi ho sakta hai.** Wo sizes test karo jahan wo odd baar ghoomta hai, sirf sabse bada `n` nahi.
- **XOR jod wali trick ka bina overflow wala roop hai,** par jod ki tarah wo bhi kram ko nazarandaaz karta hai.

Humne ise kaise test kiya:

- Brute force, Python me jod, ne har chhota test check kiya.
- Jin tests me gayab number `n + 1` hai, `n = 1` se `n = 10^5` tak, wo `ans = -1` pakadte hain.
- Har wo test jahan gayab number `n + 1` nahi, `a[ans]` print karna pakadta hai, aur jahan `n + 1` hai wahan wo version list ke aage padhta hai.
- `n = 46341`, `65536` aur `70000` wale tests 32-bit jod ko odd baar ghumaate hain, to int version fail hota hai; akela `n = 10^5` use nahi pakadta.
- Jin tests me gayab number 1, 2, `n` ya theek pehli beech wali nazar par hai, wo search ki har branch check karte hain.
- `n = 10^5` wale bade tests limits check karte hain.

Aam galtiyan:

- `ans` ko -1 se shuru karna aur gayab `n + 1` kabhi print na karna.
- `ans` ki jagah `a[ans]`, chhed ke baad wala number, print karna.
- `1 + ... + (n + 1)` ko 32-bit `int` me jodna, ya multiplication ke baad `long` me cast karna.
- 0-based array me `a[j]` ko `j` se compare karna, jo galat jagah dhoondhta hai.
- `while (lo <= hi)` ke andar `hi = mid` likhna, jo hamesha loop karta hai, ya `ans = mid` bhoolna, jo pehli khiski jagah kho deta hai.

Is chapter ke related problems: `roll-matches-seat` (`a[i]` ko `i` se compare karta ek aur search, khiskne ki jagah match ke liye), `first-faulty-bulb-batch` (string par wahi "pehla true" search), `mountain-peak-index` (road ke slope par "pehla true" search) aur `roll-number-lookup` (kisi value ka seedha search).

Interview follow-ups:

- **Agar list sorted na ho to?** Tab binary search bahar. 64-bit jod ya XOR use karo, dono O(n) aur O(1) extra space ke saath.
- **Agar numbers 1 se `n + 1` ki jagah kisi `s` se `s + n` tak chalein to?** `a[i]` ko `s + i - 1` se compare karo, jahan `s` `a[1]` ya `a[1] - 1` hai; pehle `a[1]` check karo ki kahin `s` khud to gayab nahi.
- **Agar `k` numbers gayab hon, aur `k`-th gayab number chahiye to?** `a[i] - i` jagah `i` tak gayab numbers ki ginti hai, aur wo kabhi kam nahi hoti. Pehli jagah ke liye binary search karo jahan wo `k` tak pahunche.
- **Agar 2 numbers gayab hon to?** Jod aur squares ka jod 2 equations dete hain, ya XOR numbers ko 1 bit se baant deta hai. Binary search bhi kaam karta hai: jagah `i` se pehle gayab numbers ki ginti 0, phir 1, phir 2 hai.
- **Agar list me 1 duplicate bhi ho sakta ho to?** Tab `a[i] - i` 2 saaf blocks me 0 ya 1 nahi rehta, aur phir se sochna padta hai. Ye classic "missing and repeated" problem hai.

**Revision card:** `1..n + 1` se sorted, alag numbers jinme 1 gayab: chhed se pehle `a[i] = i`, uske baad `a[i] = i + 1`; `lo = 1`, `hi = n`, `ans = n + 1`, true par `ans = mid; hi = mid - 1`, false par `lo = mid + 1` se pehli jagah jahan `a[i] ≠ i` search karo; `ans` print karo; jod wale tareeke ko 64 bits chahiye; O(log n) nazarein.

**Jawab sirf values me nahi, indices me bhi dhoondho: jo list 1, 2, 3 ginni chahiye, usme pehla index jo apni value se match karna band kare, wahi gayab number hai.**
