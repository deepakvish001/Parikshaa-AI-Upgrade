## Samasya

**`n` alag integers `a[1..n]` badhte kram me diye hain (kuch negative ho sakte hain), har seat 1 se `n` par ek card. Wo sabse chhoti seat `i` dhoondho jiska card theek `i` hai. Agar koi seat match nahi karti, to -1 print karo.**

```
Input:
9
-4 -1 1 4 5 6 9 12 15

Output:
4
```

Seat 1 par -4 hai, seat 2 par -1, seat 3 par 1: ye sab apne seat number se kam hain. Seat 4 par 4 hai, ek match. Seats 5 aur 6 bhi match karti hain, par sawaal sabse chhoti ka hai, to hum 4 print karte hain.

## Samasya samjho

Turant code par mat koodo. Pehle saaf-saaf bolte hain ki hum dhoondh kya rahe hain.

`n` seats hain, **1 se** numbered. Seat `i` par card `a[i]` hai. Ek seat **match** hai jab `a[i] = i`: card seat ka apna number dikhata hai. Hamein **sabse chhoti** aisi seat chahiye, ya -1 jab koi nahi hai.

List ke 2 vaade hain, aur dono zaroori hain:

- **Cards badhte kram me hain.** `a[1] < a[2] < ... < a[n]`.
- **Saare cards alag hain.** Ye "strictly increasing" ke andar hi hai: koi 2 cards barabar nahi.

Kyunki cards integers hain aur sab alag, har card pichhle card se **kam se kam 1 zyada** hai: `a[i + 1] ≥ a[i] + 1`. Is line ko yaad rakho. Poora hal isi se nikalta hai.

Wo details jo output tay karti hain:

- **Cards negative ya 0 ho sakte hain.** Minus marks se quiz score zero se neeche ja sakta hai. Negative card kabhi match nahi kar sakta, kyunki seats 1 se shuru hoti hain, par wo phir bhi ek seat leta hai.
- **Seats 1 se shuru hoti hain, 0 se nahi.** Pehli seat par card 0 match nahi hai. 0-based array me pehli seat index 0 hai, to code ko `index + 1` se compare karna hoga, ya array ko 1-based rakhna hoga.
- **Kai seats match kar sakti hain.** Example me seats 4, 5 aur 6 sab match karti hain. Hum sabse chhoti print karte hain.
- **Ho sakta hai koi seat match na kare.** Tab hum -1 print karte hain.

Hal ka dhaancha, hal jaanne se pehle:

```
read a[1..n] -> find the first seat i with a[i] = i -> print i, or -1 if there is none
```

### Input ke baare me sawaal

- Kitni seats? **1 se 5 · 10^4 tak.**
- Card kitna bada? **-10^9 se 10^9 tak.** Ye 32-bit `int` me aata hai, aur `a[i] - i` bhi.
- Kya 2 cards barabar ho sakte hain? **Nahi.** List strictly increasing hai.
- Kya list sorted hai? **Haan, hamesha, badhte kram me.** Hamein use kabhi sort nahi karna.

### Output ke baare me sawaal

- Kya hamesha match hai? **Nahi.** Tab jawab -1 hai.
- Kya kai seats match kar sakti hain? **Haan,** aur hamein sabse chhoti chahiye.
- Kya seat 1-based hai? **Haan.** Hum seat number waise hi print karte hain jaise statement ginta hai.

Ye chhote jawab hi code ko shape dete hain: 1-based seats, "koi match nahi" ka check, aur shabd "sabse chhoti".

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 9`, cards `-4 -1 1 4 5 6 9 12 15` → `4`.

**Kyun ye example?** Isme list ke beech me 3 matching seats ki ek line hai, 4, 5 aur 6. Jo search pehle match par ruk jaata hai jahan wo pahunch gaya, wo yahan 5 print kar sakta hai. Hamein sabse chhoti chahiye.

**Example 2:** `n = 5`, cards `-3 0 2 5 8` → `-1`.

**Kyun ye example?** Seat 3 par card 2 hai, 1 kam. Seat 4 par card 5 hai, 1 zyada. Seats 3 aur 4 ke beech cards seat numbers ke **upar se kood** jaate hain, to koi seat match nahi karti. Jo hal "pehla card jo apni seat se neeche nahi hai" dhoondh kar bina check kiye print kar deta hai, wo 4 print karega.

**Example 3:** `n = 6`, cards `1 2 3 4 5 6` → `1`.

**Kyun ye example?** Har seat match karti hai. Jawab bilkul pehli seat hai. Ye check karta hai ki search list ke baayein sire tak ja sakta hai.

Example 1 par seat 1 se shuru karte hain aur har card ko uski seat se compare karte hain:

- Seat 1: card -4. 1 se kam.
- Seat 2: card -1. 2 se kam.
- Seat 3: card 1. 3 se kam.
- Seat 4: card 4. Barabar. **Ruko: jawab 4 hai.**

Ye chalna hi brute force hai. Ab Example 1 ki har seat ke liye **gap** `d[i] = a[i] - i` likhte hain, card minus seat:

```
seat i:     1   2   3   4   5   6   7   8   9
card a[i]: -4  -1   1   4   5   6   9  12  15
d = a - i: -5  -3  -2   0   0   0   2   4   6
```

Gaps **kabhi kam nahi hote**. Pehle negative hain, phir kuch der 0, phir positive. Match wo seat hai jahan gap theek 0 hai.

Kya ye is example ka lucky sanyog hai? Nahi. Koi bhi 2 padosi seats lo. Cards alag integers hain badhte kram me, to `a[i + 1] ≥ a[i] + 1`. Dono taraf se `i + 1` ghatao: `a[i + 1] - (i + 1) ≥ a[i] - i`. Yaani `d[i + 1] ≥ d[i]`. **1 seat daayein chalne par card kam se kam 1 badhta hai aur seat theek 1 badhti hai, to gap same reh sakta hai ya badh sakta hai, kabhi ghatta nahi.**

Observations:

- **`d` non-decreasing hai.** To seats 2 block me bant jaati hain: pehle har seat jahan `d < 0`, phir har seat jahan `d ≥ 0`. Koi bhi block khaali ho sakta hai.
- **Matches bhi ek block hain.** Saari seats jinka `d = 0` hai ek doosre ke saath baithti hain, `d ≥ 0` block ki shuruaat me.
- **Sabse chhota match, agar hai, to wo pehli seat hai jahan `d ≥ 0`.** Agar us seat par `d = 0` hai, wahi jawab hai. Agar `d > 0` hai, to gaps 0 ke upar se kood gaye, aur koi match hai hi nahi.
- **"Sorted list pehli baar kisi value tak kahan pahunchti hai?" jaisa sawaal binary search ka hi kaam hai.** Yahan sorted list `d` hai, aur value 0 hai.

> **Note:** Binary search ko ye nahi chahiye ki jo list aapko di gayi wahi search ho. Use **koi** aisi cheez chahiye jo index badhne ke saath sirf ek taraf chale. Yahan wo `a[i] - i` hai, jo jis seat ko dekhte hain wahin nikaal lete hain. Hum `d` ko array ki tarah kabhi banaate nahi.

### Brute force

Seedha tareeka seats ko kram se chalta hai aur pehle match par ruk jaata hai.

```
for i = 1 to n:
    if a[i] == i: print i, stop
print -1
```

Ye saaf taur par sahi hai: ye seats ko sabse chhoti se dekhta hai, to jo pehla match dikhe wahi sabse chhota hai. Isme `n` kadam tak lagte hain, to O(n). `n = 5 · 10^4` par ye sirf 5 · 10^4 comparisons hain, is problem ke liye kaafi tez.

To aur kyun karein? Is wajah se ki scan kya **nazarandaaz** karta hai. Wo kabhi is baat ka use nahi karta ki cards sorted aur alag hain. Is baat ke saath hum 5 · 10^4 ki jagah lagbhag `log2(5 · 10^4) ≈ 16` seats dekh kar jawab de sakte hain. Input padhna ab bhi O(n) hai, par asli use me list aksar pehle se memory me hoti hai aur sawaal kai baar poocha jaata hai, aur tab 50,000 ke saamne 16 baar dekhna hi poori kahani hai. Ye wahi follow-up bhi hai jo har interviewer poochta hai: "list sorted hai, kya scan se behtar kar sakte ho?"

### Optimal

Hum chapter ke closed template aur ek answer variable se **pehli seat jahan `a[i] - i ≥ 0`** dhoondhte hain.

Hum 2 sire rakhte hain, `lo` aur `hi`, ek jawab `ans`, aur 1 vaada, **loop invariant**:

- `[lo, hi]` ki seats abhi tay nahi hui hain. `lo` ke baayein ki har seat par `d < 0` hai, aur `hi` ke daayein ki har seat par `d ≥ 0`.
- `ans` ab tak dekhi gayi sabse baayein seat hai jahan `d ≥ 0`, ya -1 agar humne aisi koi nahi dekhi.

Hum `lo = 1`, `hi = n` aur `ans = -1` se shuru karte hain. Abhi kuch tay nahi hua, to vaada sach hai. Har round beech ki seat `mid = lo + (hi - lo) / 2` dekhta hai:

- Agar `a[mid] - mid ≥ 0`, to seat `mid` doosre block me hai. Ab tak ka sabse accha candidate yahi hai, to `ans = mid`. Isse chhota sirf iske baayein ho sakta hai, to `hi = mid - 1`.
- Agar `a[mid] - mid < 0`, to seat `mid` aur usse pehle ki har seat pehle block me hai. Jawab daayein hai. To `lo = mid + 1`.

Loop tab tak chalta hai jab tak `lo ≤ hi`, yaani jab tak koi seat abhi tay nahi hui. Jab wo rukta hai, `ans` pehli seat hai jahan `d ≥ 0`, ya -1 agar har gap negative hai. Phir 1 aakhri check:

- Agar `ans ≠ -1` aur `a[ans] = ans`, to `ans` print karo.
- Warna -1 print karo.

Example 1 par chalte hain. Gaps `-5 -3 -2 0 0 0 2 4 6` hain.

- `lo = 1`, `hi = 9`. `mid = 1 + 8 / 2 = 5`. Seat 5 par card 5, gap 0, to `d ≥ 0`: `ans = 5`, `hi = 4`.
- `lo = 1`, `hi = 4`. `mid = 1 + 3 / 2 = 2`. Seat 2 par card -1, gap -3: `lo = 3`.
- `lo = 3`, `hi = 4`. `mid = 3 + 1 / 2 = 3`. Seat 3 par card 1, gap -2: `lo = 4`.
- `lo = 4`, `hi = 4`. `mid = 4`. Seat 4 par card 4, gap 0: `ans = 4`, `hi = 3`.
- `lo = 4 > hi = 3`. Loop `ans = 4` ke saath rukta hai. Seat 4 par card 4 barabar hai, to hum 4 print karte hain.

9 seats par 4 nazarein. 5 · 10^4 seats par ye lagbhag 16 nazarein hain, 5 · 10^4 tak ke saamne.

Pehli nazar par dhyaan do. Wo seat 5 par giri, jo match **hai**. Hum wahan ruke nahi. `mid` par match sirf itna batata hai ki "jawab `mid` hai ya baayein", to search ne 5 ko `ans` me likha aur baayein chalta raha, jab tak seat 4 ne use badal nahi diya.

Ab Example 2, cards `-3 0 2 5 8`, gaps `-4 -2 -1 1 3`:

- `lo = 1`, `hi = 5`, `mid = 3`. Gap -1: `lo = 4`.
- `lo = 4`, `hi = 5`, `mid = 4`. Gap 1: `ans = 4`, `hi = 3`.
- `lo = 4 > hi = 3`. Loop `ans = 4` ke saath rukta hai, par seat 4 par card 5 barabar nahi. Hum -1 print karte hain.

**Ye sahi kyun hai?** Gaps non-decreasing hain, to "`d ≥ 0`" seats ke ek pehle block ke liye false hai aur baaki ke liye true. Jab `mid` true hai, uske daayein ki har seat bhi true hai, to `hi = mid - 1` se unhe hataane me koi chhoti seat nahi khoti, aur `mid` khud `ans` me bach jaata hai. Jab `mid` false hai, uske baayein ki har seat bhi false hai, to `lo = mid + 1` sirf false seats hataata hai. Har round kam se kam 1 seat hataata hai, to loop khatam hota hai. Aakhir me `lo` ke baayein ki har seat false hai aur `lo` se aage ki har seat true, aur `ans` wo aakhri `mid` hai jisne `hi` ko hilaya, jo theek wahi pehli true seat hai; agar `hi` kabhi nahi hila, to koi seat true nahi aur `ans` -1 rehta hai. Har match ka `d = 0 ≥ 0` hai, to koi match `ans` se pehle nahi aa sakta. Agar `ans` khud match nahi hai, to uska gap 0 se upar hai, har baad wala gap kam se kam utna hi bada hai, aur isliye kahin bhi koi match nahi hai.

Ab lalchaane wale galat mod.

Pehla hai **seedha "x dhoondho" search**: `mid` dekho, agar `a[mid] = mid` to use return karo, agar `a[mid] < mid` to daayein jao, warna baayein. Ye lesson ka hi template hai jisme `x` ki jagah seat number hai, to ye wahi search lagta hai jo hum jaante hain. Example 1 par wo pehle seat 5 dekhta hai, card 5 paata hai, aur 5 print karta hai. **Par ye galat jawab deta hai!** Seat 4 bhi match karti hai, aur wo chhoti hai. Wo search tab theek hai jab match ek hi ho, par is problem me matches ki poori line ho sakti hai. Seekh: jab sawaal "sabse chhota" ya "pehla" kahe, to pehle hit par return mat karo. Use `ans` me bachao aur `hi = mid - 1` se baayein search karte raho.

Doosra galat mod hai **aakhri check bhoolna**. Search pehli seat dhoondhta hai jahan `a[i] ≥ i`. `ans` ko seedha print karne ka mann karta hai, kyunki "pehli seat jahan card seat ko pakad leta hai" jawab jaisa lagta hai. Example 2 par ye 4 print karta hai, par seat 4 par card 5 hai. Gaps -1 se 1 par gaye aur **0 chhod diya**. Sorted list kisi bhi value ke upar se kood sakti hai, aur `d` bhi. Seekh: "pehli seat jahan `≥`" wale search ko hamesha 1 aakhri "kya ye sach me barabar hai?" check chahiye.

Teesra galat mod hai **0-based fisalna**. Python, Java ya C++ me cards ko index 0 se list me padhna aur `a[j]` ko `j` se compare karna natural lagta hai. Ye poochta hai "kya card seat number minus 1 ke barabar hai?", ek alag sawaal. Cards `0 2 4` par ye 0 print karta hai, kyunki index 0 par card 0 hai. Par seat 1 par 0 hai, 1 nahi, aur sahi jawab seat 2 hai card 2 ke saath. Fix: array ko 1-based rakho, jaise hum karte hain, ya `a[j]` ko `j + 1` se compare karo.

> **Note:** Kisi binary search par bharosa karne se pehle use aisi list par aazmao jahan jawab **pehla** element ho, ek jahan **aakhri** ho, aur ek jahan **koi nahi** ho. `lo`, `hi`, `ans` aur aakhri check ke zyaadatar bugs in 3 me se kisi ek par dikh jaate hain.

`mid` aur loop par ek baat. Hum `mid = lo + (hi - lo) / 2` likhte hain, `(lo + hi) / 2` nahi. Yahan `hi` zyada se zyada 50,000 hai, to jod kabhi `int` overflow nahi kar sakta. Par ye aadat muft hai, aur agli baar jab `lo` aur `hi` 2 · 10^9 ya usse zyada tak ki values hon, ye aapko bachaayegi. Ye bhi dekho ki loop hamesha ke liye kyun nahi chal sakta: dono updates `mid` ke aage nikal jaate hain, `hi = mid - 1` ya `lo = mid + 1`, to har round `[lo, hi]` se kam se kam 1 seat hataata hai.

> **Note:** Aapko half-open roop bhi mil sakta hai: `hi = n + 1`, `while (lo < hi)`, true par `hi = mid`, false par `lo = mid + 1`, aur aakhir me jawab `lo` hai, bina `ans` ke. Ye wahi seat dhoondhta hai. In 2 roop ko mat milao: `while (lo <= hi)` loop ke andar `hi = mid` kabhi khatam nahi hota jab `lo = hi = mid` ho aur test true ho.

**C++: pehli seat jahan `a[i] - i ≥ 0`, phir 1 check.**

```cpp
int lo = 1, hi = n, ans = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] - mid >= 0) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
if (ans != -1 && a[ans] != ans) ans = -1;
cout << ans << "\n";
```

Array `a` me `n + 1` box hain, `a[0]` unused. `mid` hamesha `lo` aur `hi` ke beech hai, yaani 1 aur `n` ke beech, to `a[mid]` kabhi range ke bahar nahi jaata. Sirf aakhri check `ans = -1` se mil sakta hai, aur `ans != -1` wala hissa `a[ans]` padhne se pehle use rok deta hai.

**Java: wahi search.**

```java
int lo = 1, hi = n, ans = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] - mid >= 0) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
if (ans != -1 && a[ans] != ans) ans = -1;
System.out.println(ans);
```

Java me bhi `&&` jaldi ruk jaata hai, to jab `ans = -1` ho tab `a[ans]` kabhi nahi padha jaata. Check ke 2 hisse ulat do aur program har us test par `ArrayIndexOutOfBoundsException` ke saath crash karega jahan saare cards apni seats se neeche hain.

## Code likho

Agar gap wala idea saaf hai, to code chhota hai. Pehle sanity checks:

- Kya array 1-based hai, taaki seat `i` hi `a[i]` ho?
- Kya `lo`, `hi` aur `ans` 1, `n` aur -1 se shuru hote hain, taaki "kisi seat par `a[i] ≥ i` nahi" `ans = -1` chhode?
- `a[mid] - mid ≥ 0` par kya `ans = mid` aur phir `hi = mid - 1` hai?
- Doosri taraf kya `lo = mid + 1` hai?
- Kya `mid` ko `lo + (hi - lo) / 2` likha hai?
- Loop ke baad kya ek check hai ki `ans ≠ -1` **aur** `a[ans] = ans`, isi kram me?

[[code-tabs]]

Saare 5 programs cards ko 1-based array me padhte hain, pehli seat jahan `a[i] - i ≥ 0` ke liye wahi search chalaate hain, aur equality check se khatam karte hain. C++, Java aur C cards ko 64-bit numbers me rakhte hain, jo yahan zaroorat se zyada hai par limits badhne par bhi `a[mid] - mid` ko safe rakhta hai. JavaScript numbers 10^9 se kaafi aage tak exact hain. Java input `In` reader se padhta hai, kyunki 5 · 10^4 numbers par `Scanner` dheema hai.

## Jaancho aur seekho

Example 1 par code chalaate hain aur range `[lo, hi]` ko seat 4 par simatte dekhte hain.

[[visual:seat-dry-run]]

Pehli nazar seat 5 par girti hai, ek match: search use `ans` me bachata hai aur baayein jaata hai. Seats 2 aur 3 par nazarein bahut chhote cards paati hain, to `lo` daayein badhta hai. Chauthi nazar, seat 4 par, `ans` ko 4 se badal deti hai, aur range band ho jaati hai.

**Time complexity:** search ke liye O(log n), `n = 5 · 10^4` par lagbhag 16 baar dekhna. Input padhna O(n) hai, to poora program O(n) hai, scan jitna hi order. Badalta hai search khud: 5 · 10^4 tak ki jagah 16 baar dekhna.

**Space complexity:** cards rakhne ke liye O(n). Search 3 extra variables use karta hai.

Dilchasp observations:

- **Binary search ek aisi cheez par chal sakta hai jo aap nikaalte ho, sirf stored values par nahi.** `a[i] - i` kabhi store nahi hota, phir bhi wahi sorted list hai jise hum search karte hain.
- **"Strictly increasing integers" ka matlab hai "har kadam par kam se kam +1".** Ye ek baat sorted list ko non-decreasing gap me badal deti hai.
- **Match ek block hai, point nahi.** Barabar gaps ki line ke saath "koi bhi match dhoondho" aur "pehla match dhoondho" alag jawab dete hain.
- **"Pehla jahan `≥`" plus "kya barabar hai?" ek pattern hai.** Ye pehli occurrence, insertion points aur counts me phir aata hai.
- **Jawab "koi nahi" ho sakta hai, aur `ans = -1` use sambhal leta hai** loop ke andar bina kisi special case ke.

Humne ise kaise test kiya:

- Brute force, seats ko kram se chalte hue, ne har chhota test check kiya.
- Matches ki lambi line wale tests, ek line me 3 · 10^4 seats tak, us search ko pakadte hain jo pehle hit par ruk jaata hai.
- Jin tests me gaps negative se seedhe positive par koodte hain, wo missing equality check pakadte hain.
- Jin tests me seat par card seat se 1 kam hai, jaise `0 2 4`, wo 0-based comparison pakadte hain.
- Jin tests me har card apni seat se neeche hai, ya upar, wo `ans = -1` chhodte hain ya seat 1 par bina match ke rukte hain.
- Jin tests me sirf seat 1 ya sirf seat `n` match karti hai, wo range ke dono sire check karte hain.
- `n = 5 · 10^4` aur ±10^9 ke paas cards wale bade tests limits check karte hain.

Aam galtiyan:

- Sabse chhote ki jagah wo pehla match return karna jahan search pahunch gaya.
- `a[i] = i` check kiye bina pehli seat jahan `a[i] ≥ i` print karna.
- `a[j]` ko 0-based index `j` se compare karna.
- Closed loop me `hi` ko `n + 1` se shuru karna, jo `a[n + 1]` padhta hai.
- `while (lo <= hi)` ke andar `hi = mid` likhna, jo `lo = hi` hote hi hamesha loop karta hai, ya `ans = mid` bhoolna, jo jawab kho deta hai.
- `ans ≠ -1` check karne se pehle `a[ans]` padhna.

Is chapter ke related problems: `roll-number-lookup` (kisi value ka seedha search), `first-faulty-bulb-batch` (G/B string par wahi "pehla true" search), `missing-roll-in-sequence` (`a[i]` ko uske apne index se compare karta ek aur search) aur `mountain-peak-index` (slope ki disha par search).

Interview follow-ups:

- **Agar cards dohra sakte hon to?** Tab sirf `a[i + 1] ≥ a[i]`, gap ghat sakta hai (`3 3 3` se gaps 2, 1, 0), aur 2-block wala shape kho jaata hai. Gap par search aam taur par kaam nahi karta. Scan chahiye, ya ek chaalaak recursive search jo phir bhi kai seats dekh sakta hai.
- **Agar sabse badi matching seat chahiye to?** Pehli seat dhoondho jahan `a[i] - i ≥ 1`, phir 1 seat peeche jao aur use check karo.
- **Agar matching seats ki ginti chahiye to?** Matches ek block hain: pehli seat jahan `d ≥ 1` minus pehli seat jahan `d ≥ 0`. 2 searches, O(log n).
- **Agar cards ghatte kram me hon to?** Tab `a[i + 1] ≤ a[i] - 1`, to `a[i] - i` har seat par kam se kam 2 ghatta hai. Zyada se zyada 1 seat match kar sakti hai, aur wahi search test ulat kar kaam karta hai: pehli seat jahan `a[i] - i ≤ 0`.
- **`Arrays.binarySearch` ya `lower_bound` kyun nahi?** Wo stored values me 1 fixed key dhoondhte hain. Hamari key seat ke saath badalti hai, to hum search khud likhte hain. C++ me aap phir bhi test `a[i] - i < 0` ke saath `partition_point` use kar sakte ho.

**Revision card:** strictly increasing integers ka matlab `a[i + 1] ≥ a[i] + 1`, to `d[i] = a[i] - i` non-decreasing hai; `lo = 1`, `hi = n`, `ans = -1`, true par `ans = mid; hi = mid - 1`, false par `lo = mid + 1` se pehli seat jahan `d ≥ 0` dhoondho; phir `ans ≠ -1` aur `a[ans] = ans` check karo; O(log n) baar dekhna.

**Jab list khud wo cheez nahi jise aap search karte ho, to aisi quantity dhoondho jo sirf badhti hai: ek sorted list me kai monotone cheezein chhupi hoti hain, aur har ek ko binary search kiya ja sakta hai.**
