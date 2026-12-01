## Samasya

**`n` readings `t[1..n]` aur ek number `k` diya hai. Line me readings ke us sabse lambe stretch ki lambai print karo jiski sabse oonchi reading minus sabse neechi reading zyada se zyada `k` ho.**

```
Input:
8 4
12 15 11 13 14 18 16 15

Output:
5
```

Minute 1 se 5 `12 15 11 13 14` padhte hain. Sabse oonchi 15 aur sabse neechi 11 hai, to farak `15 - 11 = 4` hai, jo allowed hai. Minute 6 jodne par, jo 18 padhta hai, farak `18 - 11 = 7` ho jaata hai. 6 ya zyada minute ka koi stretch sthir nahi, to jawab 5 hai.

## Samasya samjho

Turant code par mat koodo. Niyam stretch ki sabse oonchi aur sabse neechi reading ki baat karta hai, aur stretch badalne par ye 2 numbers ajeeb tareeke se badalte hain. To pehle saaf ho jaate hain.

- **Readings:** `n` integers, har minute ki 1, samay ke kram me. Ye negative ho sakti hain.
- **Stretch:** paas-paas khade minute `l` se `r`. Hum koi minute chhod nahi sakte, na kuch aage-peeche kar sakte.
- **Sthir:** `max(t[l..r]) - min(t[l..r]) ≤ k`. Ye stretch ka **farak** (spread) hai.
- **Jawab:** saare sthir stretches me sabse bada `r - l + 1`.

Dhyan do ki niyam kya **nahi** kehta. Ye nahi kehta "padosi readings me zyada se zyada `k` ka farak", aur ye bhi nahi kehta "pehli aur aakhri reading me zyada se zyada `k` ka farak". Ye poore stretch ke baare me hai: andar ki har jodi ek doosre se `k` ke andar honi chahiye, aur sabse oonchi ko sabse neechi se check karna ek saath saari jodiyan check kar deta hai.

> **Note:** Code se pehle niyam ki apni samajh ek chhote case par test karo jahan mumkin matlab alag jawab dete hon. `10 30 12` aur `k = 3` ke liye "pehli banaam aakhri" kehta hai sthir (`|12 - 10| = 2`), "padosi" kehta hai sthir nahi, aur "sabse oonchi minus sabse neechi" kehta hai sthir nahi (`30 - 10 = 20`). Aisa ek chhota case, interview me zor se poochha gaya, matlab tay kar deta hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k and t[1..n] -> slide a window, always knowing its max and min -> print the longest valid length
```

### Input ke sawaal

- Kitni readings? **1 se 2 · 10^5 tak.**
- Reading kitni badi? **-5 · 10^4 se 5 · 10^4 tak.** Negative values allowed hain.
- `k` kitna bada? **0 se 10^5 tak.** `k = 10^5` par har stretch sthir hai, kyunki koi 2 readings `10^5` se zyada alag nahi.
- Kya `k` 0 ho sakta hai? **Haan.** Tab sthir stretch ki saari readings barabar honi chahiye.
- Kya readings sorted hain? **Nahi.** Wo samay ke kram me aati hain, aur wo kram bana rehna chahiye.

### Output ke sawaal

- Kya print hota hai? **1 integer, ek lambai.** Stretch khud nahi.
- Kya ye 0 ho sakta hai? **Nahi.** Akele minute ka farak 0 hai, jo zyada se zyada `k` hai, to jawab kam se kam 1 hai.
- Kya ye `n` ho sakta hai? **Haan,** jab saari readings ka farak zyada se zyada `k` ho.
- Overflow? **Nahi.** Farak zyada se zyada `10^5` aur lambai zyada se zyada `2 · 10^5` hai; `int` kaafi hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch records haath se hal karte hain.

**Example 1:** `12 15 11 13 14 18 16 15`, `k = 4` → `5`.

**Kyun ye example?** Sabse achha stretch shuru me hai, phir ek garam reading (18) use todti hai, aur window ko phir sthir hone se pehle kai minute chhodne padte hain. Window ke sarakne par uski sabse oonchi aur sabse neechi readings bhi jagah badalti hain: minimum kuch der 11 hai, phir 13, phir 14.

**Example 2:** `20 20 21 21 21 20`, `k = 0` → `3`.

**Kyun ye example?** `k = 0` ke saath sawaal ban jaata hai "barabar readings ki sabse lambi line". Ye check karta hai ki theek `k` ka farak (yahan 0) sthir gina jaaye, aur barabar readings dhyan se sambhali jaayein.

**Example 3:** `10 11 30 12 13 11 12`, `k = 3` → `4`.

**Kyun ye example?** Ek akeli garam spike (30) beech me baithi hai. Stretch `11 30 12` ke sire sirf 1 se alag hain, phir bhi uska farak 19 hai. Sabse achha stretch, `12 13 11 12`, spike ke right me hai.

**Example 4:** `0 3 3 3 5 4`, `k = 3` → `5`.

**Kyun ye example?** Window `0 3 3 3` sthir hai, phir 5 use todta hai. Sabse achha stretch, `3 3 3 5 4`, purane window ke **andar** se, minute 2 se, shuru hota hai. Jo hal purana window phenk kar 5 se dobara shuru karta hai wo ise kabhi nahi dekhta.

Chalo minute 1 se shuru karte hain aur Example 1 seedhe tareeke se hal karte hain: har shuruaat se right ki taraf badhao jab tak farak zyada se zyada 4 rahe.

- Minute 1 (12) se shuru: 15 jodo (farak 3), 11 (farak 4), 13 (4), 14 (4), 18 (farak 7, ruko). Lambai 5.
- Minute 2 (15) se shuru: 11 (4), 13 (4), 14 (4), 18 (farak 7, ruko). Lambai 4.
- Minute 3 (11) se shuru: 13, 14 (farak 3), 18 (farak 7, ruko). Lambai 3.
- Minute 4 (13) se shuru: 14 (1), 18 (5, ruko). Lambai 2.
- Minute 5 (14) se shuru: 18 (4), 16 (4), 15 (4). Lambai 4, record khatam.
- Minute 6, 7, 8 se shuruaat 3, 2 aur 1 deti hai.

Sabse achha 5 hai, minute 1 se.

Observations:

- **Sthir stretch ke siron se minute kaatne par wo sthir hi rehta hai.** Readings hataane se sabse oonchi sirf neeche aur sabse neechi sirf upar ja sakti hai, to farak sirf ghat sakta hai.
- **To longest-window template lagta hai.** `right` badhao; jab tak window sthir nahi, `left` khiskaao. Ek baar window `l..r` toot gaya, to `r' > r` wala har window `l..r'` bhi toota hai, to `left` ko kabhi wapas aane ki zaroorat nahi.
- **Mushkil hissa max aur min hai.** Jab `right` chalta hai, naya max aasaan hai: `max(old max, t[right])`. Par jab `left` chalta hai, jaane wali reading max ya min ho sakti thi, aur tab hume agla chahiye. Ek akela variable ye nahi bata sakta.

**Pehle ek galat raasta.** "Sirf sire chalte hain, to sirf sire maayne rakhte hain: jab tak `|t[right] - t[left]| > k` sikodo." Example 1 par, `right = 5` (18) par window `12 15 11 13 14 18` ke sire 12 aur 18 hain, farak 6, to `left` 15 par jaata hai: `|18 - 15| = 3` theek hai, aur window `15 11 13 14 18` maan liya jaata hai. Par uska farak `18 - 11 = 7` hai. **Lekin ye galat jawab hai!** Ye hal Example 1 par 7 print karta hai. **Seekh: poore window ka niyam poore window par check hona chahiye. Agar sirf sire check karo, to beech ki readings dikhti hi nahi.**

**Doosra galat raasta.** "`hi` aur `lo` ko 2 variables me rakho. Jab nayi reading niyam tode, to us reading se naya window shuru karo." Example 4 par window `0 3 3 3` me `hi = 3`, `lo = 0` hai. Reading 5 se `5 - 0 = 5 > 3`, to window `5` se dobara shuru hota hai, phir `5 4`. Jawab 4 aata hai. **Lekin ye galat jawab hai!** Stretch `3 3 3 5 4` ka farak 2 aur lambai 5 hai. **Seekh: jab window toote, to sirf wo readings nikalni chahiye jo tootne ki wajah hain, poora window nahi. Ye jaanne ke liye abhi ke max aur min se zyada chahiye: unke peeche intezaar karte agle max aur agle min chahiye.**

### Brute force

Upar ka haath wala run hi brute force hai: har shuruaat se tab tak badhao jab tak farak zyada se zyada `k` rahe.

```cpp
int best = 0;
for (int i = 0; i < n; i++) {
    int hi = t[i], lo = t[i], j = i;
    while (j < n) {
        hi = max(hi, t[j]);
        lo = min(lo, t[j]);
        if (hi - lo > k) break;
        j++;
    }
    best = max(best, j - i);   // t[i..j-1] is the longest steady stretch from i
}
```

```java
int best = 0;
for (int i = 0; i < n; i++) {
    int hi = t[i], lo = t[i], j = i;
    while (j < n) {
        hi = Math.max(hi, t[j]);
        lo = Math.min(lo, t[j]);
        if (hi - lo > k) break;
        j++;
    }
    best = Math.max(best, j - i);   // t[i..j-1] is the longest steady stretch from i
}
```

Ek fixed shuruaat se right jaate hue `hi` aur `lo` sirf door hote hain, to yahan 2 variables kaafi hain, aur code sahi hai.

Ye kitna dheema hai? Har shuruaat apne sthir stretch jitna door chalti hai. Jab readings dheere-dheere khiskti hain, sthir stretches das-hazaaron minute lambe hote hain, aur lagbhag har shuruaat utna chalti hai. Sabse bure case me har stretch sthir hai aur walks milkar `n + (n - 1) + ... + 1` hoti hain, `n = 2 · 10^5` ke liye lagbhag `n^2 / 2 = 2 · 10^10` steps. Hamare sabse bade tests C++ me is tarah 8 se 20 second lete hain, 1 second ki limit ke saamne.

Barbaadi kahan hai? Shuruaat `i + 1` se walk lagbhag wahi dhakti hai jo `i` se walk ne dhaka. Window template ye dohraav hata deta hai: `left` aur `right` dono zyada se zyada `n` baar chalte hain. Kami hai `left` chalne ke baad window ka max aur min jaanne ke tareeke ki.

### Better

Window ki readings ek **sorted container me rakho jo dohraav allow kare**. Tab sabse chhoti aage, sabse badi peeche hai, aur 1 reading jodne ya hataane ki keemat O(log n) hai.

- **C++:** `std::multiset<int>`. `*ms.begin()` min hai, `*ms.rbegin()` max hai.
- **Java:** reading se window me uski ginti tak ka `TreeMap<Integer, Integer>`. `firstKey()` min hai, `lastKey()` max hai. (Java me multiset nahi hota; counts uska kaam karte hain. Ye S3 ke hashing chapter wala map hai, par sorted.)

```cpp
multiset<int> ms;
int best = 0, left = 0;
for (int right = 0; right < n; right++) {
    ms.insert(t[right]);
    while (*ms.rbegin() - *ms.begin() > k) {
        ms.erase(ms.find(t[left]));   // remove exactly 1 copy
        left++;
    }
    best = max(best, right - left + 1);
}
```

```java
TreeMap<Integer, Integer> cnt = new TreeMap<>();
int best = 0, left = 0;
for (int right = 0; right < n; right++) {
    cnt.merge(t[right], 1, Integer::sum);
    while (cnt.lastKey() - cnt.firstKey() > k) {
        if (cnt.merge(t[left], -1, Integer::sum) == 0) cnt.remove(t[left]);
        left++;
    }
    best = Math.max(best, right - left + 1);
}
```

> **Note:** C++ me `ms.erase(value)` multiset se `value` ki **har** copy hata deta hai. Agar window me 20 ki 3 readings hain aur unme se 1 jaati hai, to `ms.erase(20)` saari 3 phenk deta hai, aur window ab asal se zyada sthir dikhta hai. Hamesha `ms.erase(ms.find(value))` likho, jo theek 1 copy hatata hai. Hamara ek wrong solution theek yahi chook karta hai; Sample 2 hi use pakad leta hai.

Java me jaal ulta hai: 0 tak giri ginti map se hatani padti hai, warna `firstKey()` aur `lastKey()` ab bhi wo reading batayenge jo window se ja chuki hai. `merge(key, -1, Integer::sum)` nayi ginti lautata hai, to check 1 line me aa jaata hai.

Ye O(n log n) hai: har reading ek baar insert aur zyada se zyada ek baar remove hoti hai, har baar O(log n). `2 · 10^5` readings ke liye ye kuch million steps hain, aaraam se tez. Contest me ye hal dikhe to submit karna theek hai. Par ek saaf O(n) idea hai, aur wo ek aisa auzaar sikhata hai jo baar-baar wapas aata hai.

### Optimal

Hume saari readings sorted kram me nahi chahiye. Hume sirf max aur min chahiye, aur wo jo baad me max ya min **ban sakti** hain.

Maximum ke baare me socho. Maan lo window me minute 4 par reading 13 hai, aur phir minute 5 par reading 14 aati hai. **Minute 4 window se minute 5 se pehle niklega,** kyunki `left` sirf aage chalta hai. To ab se jab bhi 13 window me hai, 14 bhi usme hai, aur 14 bada hai. 13 phir kabhi maximum nahi ban sakta. Max ke liye wo bekaar hai, aur hum use bhool sakte hain.

Isse max ke liye positions ki **monotonic deque** ka niyam milta hai:

- Jab `t[right]` aaye, peeche se har wo position pop karo jiski reading `≤ t[right]` hai. Wo phir kabhi max nahi ban sakti. Phir `right` push karo.
- Ab deque ke saath-saath readings aage se peeche **neeche** jaati hain, to front window ka max hai.
- Jab `left` front position ke paar jaaye, use aage se pop karo.

Min ki deque iska aaina hai: peeche se har reading `≥ t[right]` pop karo, to readings **upar** jaati hain aur front min hai.

Dono deques ke saath window loop template hi hai:

1. `right` ko dono deques me push karo, unke peeche se dabi hui positions pop karte hue.
2. Jab tak `t[maxd.front] - t[mind.front] > k`: `left` ko 1 aage badhao, aur agar kisi deque ke front ki position ab `< left` hai to use pop karo.
3. Window `left..right` sthir hai. Sabse achha `right - left + 1` rakho.

Chalo Example 1 chalate hain, `t = 12 15 11 13 14 18 16 15`, `k = 4`. Positions 0-based hain (minute = position + 1); deques readings dikhati hain, front pehle.

| right | t[right] | maxd (readings) | mind (readings) | farak | left | lambai | best |
|---|---|---|---|---|---|---|---|
| 0 | 12 | 12 | 12 | 0 | 0 | 1 | 1 |
| 1 | 15 | 15 | 12 15 | 3 | 0 | 2 | 2 |
| 2 | 11 | 15 11 | 11 | 4 | 0 | 3 | 3 |
| 3 | 13 | 15 13 | 11 13 | 4 | 0 | 4 | 4 |
| 4 | 14 | 15 14 | 11 13 14 | 4 | 0 | 5 | 5 |
| 5 | 18 | 18 | 14 18 | 7 → 4 | 4 | 2 | 5 |
| 6 | 16 | 18 16 | 14 16 | 4 | 4 | 3 | 5 |
| 7 | 15 | 18 16 15 | 14 15 | 4 | 4 | 4 | 5 |

Row 5 dekho. Reading 18 `maxd` se 14 aur 15 dono pop karti hai, kyunki wo 18 ko kabhi nahi hara sakte. Push ke baad `mind` `11 13 14 18` hai, aur farak `18 - 11 = 7` hai. To `left` chalta hai: 1 par (minute 1 jaata hai, wo kisi front par nahi tha), 2 par (minute 2 jaata hai), 3 par (minute 3, yaani 11, jaata hai aur `mind` se pop hota hai; farak ab `18 - 13 = 5` hai), aur 4 par (minute 4, yaani 13, jaata hai aur pop hota hai; farak `18 - 14 = 4` hai). Window minute 5 se 6 hai.

Ab restart wala jaal, Example 4: `0 3 3 3 5 4`, `k = 3`. `right = 4` (5) par `mind` readings `0 3 5` rakhti hai (raaste me 3s ne ek doosre ko pop kiya, kyunki `3 ≥ 3`) aur farak `5 - 0 = 5` hai. `left` 1 par jaata hai: minute 1, yaani 0, jaata hai aur `mind` se pop hota hai. `mind` ka front ab position 3 wala 3 hai, farak `5 - 3 = 2`. Window minute 2 se 5 hai, aur wo minute 2 se 6 tak badhta hai: lambai 5. Deque ne 0 ke peeche intezaar karta "agla min" yaad rakha, jo theek wahi hai jo 2 saade variables ke paas nahi tha.

**Har kadam average O(1) kyun hai?** Har position har deque me theek ek baar push hoti hai aur zyada se zyada ek baar pop, ya to peeche se (kisi nayi reading se haar kar) ya aage se (`left` ne use paar kiya). To poore run me har deque par zyada se zyada `2n` push aur `2n` pop hain, plus `left` ke zyada se zyada `n` moves. Andar ke `while` loops darawne lagte hain, par unka kul kaam linear hai. Ye wahi amortised tark hai jo lesson ka "har element window me ek baar aata hai aur ek baar jaata hai", bas deques par bhi lagaaya gaya.

**Ye sahi kyun hai?** Har `right` ke liye `while` us sabse chhote `left` par rukta hai jiske liye `t[left..right]` sthir hai. Koi bhi pehle ki shuruaat un readings ko shaamil karti hai jinhone farak bahut bada kiya, to wo sthir nahi. Aur deque ke fronts theek `t[left..right]` ke max aur min hain: window ki har position jo peeche se pop hui, use window me abhi bhi maujood ek baad ki reading ne haraaya tha, to wo kabhi jawab nahi thi. To har `right` ke liye hum wahan khatam hone wala sabse lamba sthir stretch score karte hain, aur unme sabse achha jawab hai.

**Ek dilchasp baat: `while` ki jagah `if`.** Is problem me tumhe aisa code mil sakta hai jo window tootne par `left` ko sirf 1 badhata hai (`while` ki jagah `if`), aur wo phir bhi pass hota hai. Kyun? `if` ke saath window kabhi sikudta nahi: har kadam wo ya to 1 badhta hai (jab sthir ho) ya 1 sarakta hai (jab toota ho). Uski lambai tab hamesha ab tak mili sabse achhi lambai hoti hai, aur wo tabhi badhti hai jab koi lamba sthir window maujood ho. Ye "longest" problems ki ek jaani-maani trick hai. Par ye naazuk hai: jo window wo rakhta hai wo toota hua ho sakta hai, to tum usse aur kuch nahi padh sakte (na stretch, na uska max), aur ye "shortest" aur "count" problems me fail hoti hai. `while` likho; bas jaano ki `if` wali trick maujood hai.

**Complexity ke dabbe.** Brute force O(n^2) hai. Readings sort karne se samay ka kram kho jaayega, to wo seedhe madad nahi karta; window ke **andar** sorted container kar sakta hai, aur wahi O(n log n) wala multiset hai. Jawab par binary search bhi chalta hai (kya lambai `L` ka sthir stretch hai? fixed-size window se O(n) me check karo), wo bhi O(n log n). Deques O(n) tak pahunchti hain, aur hum har value ek baar padhne se behtar nahi kar sakte.

## Code likho

Agar deque wali table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya deques **positions** rakhti hain, readings nahi? (Hume positions chahiye taaki pata chale kab koi window se jaati hai.)
- Kya `maxd` peeche se `≤` pop karti hai aur `mind` `≥`? (`<` aur `>` ke saath barabar readings jama hoti hain; tab bhi chalta hai, par dheema hai aur galti karna aasaan.)
- Kya shrink `t[maxd.front] - t[mind.front] > k` par ek `while` hai?
- `left++` ke baad, kya har front sirf tab pop hota hai jab uski position ab `< left` ho?
- Kya lambai `right - left + 1` hai, aur kya `n = 1` par `best` kam se kam 1 hai?

**C++.**

```cpp
deque<int> maxd, mind;   // positions
int best = 0, left = 0;
for (int right = 0; right < n; right++) {
    int v = t[right];
    while (!maxd.empty() && t[maxd.back()] <= v) maxd.pop_back();
    maxd.push_back(right);
    while (!mind.empty() && t[mind.back()] >= v) mind.pop_back();
    mind.push_back(right);
    while (t[maxd.front()] - t[mind.front()] > k) {
        left++;
        if (maxd.front() < left) maxd.pop_front();
        if (mind.front() < left) mind.pop_front();
    }
    best = max(best, right - left + 1);
}
```

**Java.**

```java
ArrayDeque<Integer> maxd = new ArrayDeque<>(), mind = new ArrayDeque<>();   // positions
int best = 0, left = 0;
for (int right = 0; right < n; right++) {
    int v = t[right];
    while (!maxd.isEmpty() && t[maxd.peekLast()] <= v) maxd.pollLast();
    maxd.addLast(right);
    while (!mind.isEmpty() && t[mind.peekLast()] >= v) mind.pollLast();
    mind.addLast(right);
    while (t[maxd.peekFirst()] - t[mind.peekFirst()] > k) {
        left++;
        if (maxd.peekFirst() < left) maxd.pollFirst();
        if (mind.peekFirst() < left) mind.pollFirst();
    }
    best = Math.max(best, right - left + 1);
}
```

Kya `while` ke andar koi deque khaali ho sakti hai? Nahi. Position `right` dono deques me hai, aur `left` kabhi `right` ke paar nahi jaata: jab `left = right`, window me 1 reading aur farak 0 hai, to loop ruk jaata hai.

Java me `ArrayDeque<Integer>` har position ko box karta hai. `2 · 10^5` positions ke liye ye phir bhi tez hai. Agar boxing se bachna ho, to size `n` ka `int[]` head aur tail index ke saath deque ka kaam karta hai, kyunki har position sirf ek baar push hoti hai. C aur JavaScript versions theek yahi karte hain.

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum window ko 5 minute tak badhte, 18 ko use todte, aur window ke phir sthir hone se pehle `left` ko 4 baar chalte dekhenge.

[[visual:mushroom-shed-dry-run]]

Minute 1 se 5 ke window ka farak 4 hai aur wo `best = 5` set karta hai. 18 farak ko 7 banata hai, phir minute 1 se 4 ke jaane par 5, phir 4. Uske baad ke windows wapas 4 minute tak badhte hain, to 5 print hota hai.

**Time complexity:** O(n). Har position har deque me zyada se zyada ek baar push aur pop hoti hai, aur `left` aur `right` dono zyada se zyada `n` baar chalte hain. `n = 2 · 10^5` ke liye ye lagbhag `10^6` saade steps hain, har shuruaat se walk ke lagbhag `2 · 10^10` ke saamne. Multiset version O(n log n) hai, yahan wo bhi kaafi tez.

**Space complexity:** readings ke liye O(n) aur, sabse bure case me, deques ke liye (sirf neeche jaane wala record `maxd` bhar deta hai).

Dilchasp observations:

- **"Longest window" ko sirf 1 guna chahiye: valid window ke sub-windows valid hon.** Farak me ye guna hai, bilkul positive numbers ke sums aur distinct values ki ginti ki tarah.
- **Window ki state ek number se zyada ho sakti hai.** Sums ke liye humne 1 integer rakha. "Sabse oonchi aur sabse neechi" ke liye hum 2 deques rakhte hain, kyunki abhi wala max jaaye to agla max taiyaar hona chahiye.
- **Monotonic deque sirf ummeedwaar rakhti hai.** Jo reading kisi baad ki, badi reading se haar gayi wo phir kabhi max nahi ban sakti. Use phenkna hi deque ko chhota aur kaam ko linear rakhta hai.
- **Wahi readings, alag jaal.** C++ me `ms.erase(value)` saari copies hatata hai; Java `TreeMap` me purani ginti ek jaa chuki reading ko rakhti hai. Dohraayi readings wahi jagah hain jahan window code toot-ta hai.
- **`if` banaam `while`.** Longest-window problems me na sikudne wala window sahi lambai de deta hai; baaki har kaam ke liye `while` hi window ko valid rakhta hai.

Humne kaise test kiya:

- Har shuruaat se badhne wale brute force ne har chhota test check kiya.
- Samples aur beech me garam ya thandi spike wale tests sirf sire compare karna pakadte hain.
- Jin tests me sabse achha stretch toote window ke andar se shuru hota hai, aur lambi random walks, window dobara shuru karna pakadti hain.
- Barabar readings ki lines ke saath `k = 0`, aur dohraayi readings ke plateaus, `ms.erase(value)` pakadte hain.
- `-5 · 10^4` aur `5 · 10^4` par readings `k = 10^5` ke saath poori range check karti hain, aur unpar `k = 0` barabar jodiyan check karta hai.
- Dheere khiskti, ya `k` chaudai ki patti me rehti, 2 · 10^5 readings har shuruaat se walk ko `10^10` ya zyada steps lene par majboor karti hain.

Aam galtiyan:

- Sirf `|t[right] - t[left]|` check karna.
- Max aur min ko 2 variables me rakhna aur unke niyam todne par window dobara shuru karna.
- C++ multiset se value ko `erase(find(value))` ki jagah `erase(value)` se hatana.
- Java `TreeMap` se 0 ginti hatana bhoolna.
- Deques me positions ki jagah readings rakhna, to pata nahi chalta ki front kab window se gaya.
- Har shuruaat se chalna, jo O(n^2) hai.

Is chapter ke related problems: `longest-at-most-two-kinds` (window jo apni alag-alag values ki ginti se seemit hai), `budget-longest-stretch` (window jo apni values ke sum se seemit hai) aur `longest-k-distinct-letters` (window jo distinct letters ki ginti se seemit hai). 3 problems wahi badhao-aur-sikodo loop use karte hain; sirf window ki state badalti hai.

Interview follow-ups:

- **Agar sirf lambai nahi, stretch print karna ho to?** Jab bhi `best` sudhre, `left` aur `right` yaad rakho.
- **Agar farak ki seema ek anupaat ho, sabse oonchi zyada se zyada sabse neechi ki dugni?** Wahi window chalta hai, jab tak readings positive hon: check ban jaata hai `t[maxd.front] ≤ 2 · t[mind.front]`.
- **Agar sthir stretches ki ginti chahiye to?** Har `right` ke liye `left` se `right` tak ki har shuruaat ek sthir stretch deti hai, to `right - left + 1` jodo. Total lagbhag `2 · 10^10` tak ja sakta hai, to 64 bits use karo.
- **Agar readings hamesha aati rahein aur har ek ke baad ab tak ki sabse achhi lambai batani ho?** Deque wala window online chalta hai; uski memory window hai, poora record nahi.
- **Agar window me theek `m` minute hone chahiye aur sabse chhota farak chahiye?** Ye wahi 2 deques ke saath fixed-size window hai: sliding window maximum aur minimum.

**Revision card:** max − min ≤ k wala sabse lamba window; right badhao, jab tak farak bahut bada ho left sikodo; max aur min positions ki 2 monotonic deques se (O(n)) ya multiset / counts ke TreeMap se (O(n log n)); `erase(find(v))`, `erase(v)` nahi; kabhi sirf sire compare mat karo; kabhi window dobara shuru mat karo.

**Jab window ka niyam uski sabse badi ya sabse chhoti value par tika ho, to monotonic deque rakho: wo theek un values ko yaad rakhti hai jo abhi wali ke jaane par jagah le sakti hain.**
