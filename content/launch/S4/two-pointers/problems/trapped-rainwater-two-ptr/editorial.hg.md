## Samasya

**Chhat par agal-bagal khade eenton ke columns ki oonchaiyan `h[1..n]` di hain, har column 1 unit chauda. Pata karo chhat par kitna baarish ka paani khada hai. Column `i` `min(L, R) - h[i]` rokta hai, jahan `L` `1..i` me sabse ooncha column hai aur `R` `i..n` me sabse ooncha. Kul print karo.**

```
Input:
8
3 0 2 0 4 1 0 2

Output:
10
```

Columns 2, 3 aur 4 baayen 3 ki deewar aur daayen 4 ki deewar ke beech hain. Wahan paani 3 tak chadhta hai, neechi deewar tak, to wo `3 + 1 + 3 = 7` rokte hain. Columns 6 aur 7 4 ki deewar aur 2 ki deewar ke beech hain, to level 2 hai aur wo `1 + 2 = 3` rokte hain. Kul 10 hai.

## Samasya samjho

Turant code par mat koodo. Line ko side se socho, ek bar chart ki tarah. Paani har gaddha bharta hai, aur sirf wahin rukta hai jahan uske **dono** taraf deewar ho. Problem ki poori physics yahi hai, aur statement ka formula theek yahi kehta hai:

- **`L`, column `i` ki baayin deewar:** baayen kinaare se `i` tak sabse ooncha column, column khud shaamil.
- **`R`, column `i` ki daayin deewar:** `i` se daayen kinaare tak sabse ooncha column, column khud shaamil.
- **Level:** `min(L, R)`. Paani tab tak chadhta hai jab tak 2 deewaron me se neechi wali ke upar se beh na sake, bilkul `container-max-water` ke 2 khambon ke beech ki chadar ki tarah.
- **Column `i` ke upar paani:** `min(L, R) - h[i]`. Kyunki `L` aur `R` dono me `h[i]` khud shaamil hai, level kabhi `h[i]` se neeche nahi, to ye kabhi negative nahi. Jo column ek taraf sabse ooncha hai wo 0 rokta hai.

Ye raha Sample 1, column-dar-column:

| column | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| h | 3 | 0 | 2 | 0 | 4 | 1 | 0 | 2 |
| L | 3 | 3 | 3 | 3 | 4 | 4 | 4 | 4 |
| R | 4 | 4 | 4 | 4 | 4 | 2 | 2 | 2 |
| level | 3 | 3 | 3 | 3 | 4 | 2 | 2 | 2 |
| paani | 0 | 3 | 1 | 3 | 0 | 1 | 2 | 0 |

Paani wali row ka jod 10 hai.

`container-max-water` ke ulat, **yahan har column maayne rakhta hai.** Us problem me 2 khambe 1 tank banaate the aur unke beech ke khambe nazarandaaz hote the. Yahan har column ek farsh bhi hai (apni oonchai) aur shayad apne padosiyon ki deewar bhi.

> **Note:** Interview me koi bhi algorithm bolne se pehle bar chart banao aur haath se paani daalo. Poochho: "Kya pehle aur aakhri column ke baahar ka paani ginta hai?" Yahan nahi: wo chhat se beh jaata hai. Ye 1 jawab tay karta hai ki bahar wale columns paani rok sakte hain ya nahi, aur neeche ke 2 galat hal isi se aate hain.

Hal ka dhaancha, hal jaane se pehle:

```
read n and h[1..n] -> for each column find L and R somehow -> add min(L, R) - h[i] -> print the total
```

### Input ke sawaal

- Kitne columns? **1 se 2 · 10^5 tak.** 1 ya 2 columns ke saath koi gaddha nahi, to jawab 0 hai.
- Column kitna ooncha ho sakta hai? **0 se 10^9 tak.** 0 oonchai khaali chhat hai.
- Sorted? **Nahi.** Kram chhat par ka kram hai, aur wo maayne rakhta hai.
- Kya oonchaiyan dohra sakti hain? **Haan.** Barabar deewarein aam hain, aur kaunsi taraf khiskaani hai ye tay karte waqt dhyaan chahiye.

### Output ke sawaal

- Kitne numbers? **Theek 1:** kul paani.
- Kya ye 0 ho sakta hai? **Haan:** sirf badhti, sirf ghatti, ek akeli choti, ya saari barabar oonchaiyan.
- Kitna bada? Level zyada se zyada `10^9` hai, aur zyada se zyada `n - 2` columns paani rok sakte hain. To kul `2 · 10^5 · 10^9 = 2 · 10^14` se kam hai. **Kul ke liye 64 bits chahiye:** C++ me `long long`, Java me `long`. Sample 3 pehle hi `3 · 10^9` deta hai, `int` ki limit `2,147,483,647` se aage.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch chhaton par paani daalte hain.

**Example 1:** Sample 1, `h = 3 0 2 0 4 1 0 2` → `10`.

**Kyun ye example?** Isme alag levels ke 2 talaab hain, sabse oonche column ke baayen 3 aur daayen 2. Jo tareeka poori chhat ke liye ek level use karta hai wo galat hota hai. Isme talaab ke andar ek column bhi hai (column 3 me `h = 2`) jo apne padosiyon se kam paani rokta hai.

**Example 2:** `h = 5 4 3 2 1` → `0`.

**Kyun ye example?** Kisi column ke daayen usse ooncha column nahi, to har boond daayen kinaare se beh jaati hai. Ye check karta hai ki hum bahar ki deewaron ke upar kabhi paani na ginein: column 5 ke daayen kuch nahi, aur column 1 ke baayen kuch nahi.

**Example 3:** `h = 2 7 1 4 0 3` → `6`.

**Kyun ye example?** Sabse ooncha column, 7, baayen ke paas hai. Uske daayen column 3 `4 - 1 = 3` rokta hai aur column 5 `3 - 0 = 3`. 7 ke daayen level kabhi 7 nahi, kyunki daayin deewarein (4 aur 3) neechi hain. Jo tareeka sab kuch sabse oonche column tak bharta hai wo bahut sa aisa paani jod dega jo hai hi nahi.

**Example 4:** `h = 0 3 0 0 3 0` → `6`.

**Kyun ye example?** Dono siron ki khaali chhat kuch nahi rokti, jabki wo baaki sab se neechi hai. Sirf 3s ke beech ki 2 cells paani rokti hain, `3 + 3 = 6`.

Chalo index 0 se shuru karte hain aur Example 1 haath se, column-dar-column, dheeme tareeke se karte hain: har column ke liye baayen uski sabse oonchi deewar dekho, daayen uski sabse oonchi deewar dekho, neechi wali lo.

- Column 1, `h = 3`: baayan hissa `3` → `L = 3`. Daayan hissa `3 0 2 0 4 1 0 2` → `R = 4`. Level 3, paani `3 - 3 = 0`.
- Column 2, `h = 0`: `L = max(3, 0) = 3`, `R = 4`. Level 3, paani 3.
- Column 3, `h = 2`: `L = 3`, `R = 4`. Paani `3 - 2 = 1`.
- Column 4, `h = 0`: `L = 3`, `R = 4`. Paani 3.
- Column 5, `h = 4`: `L = 4`, `R = 4`. Paani 0.
- Column 6, `h = 1`: `L = 4`, `R = max(1, 0, 2) = 2`. Paani `2 - 1 = 1`.
- Column 7, `h = 0`: `L = 4`, `R = 2`. Paani 2.
- Column 8, `h = 2`: `L = 4`, `R = 2`. Paani 0.

Kul `0 + 3 + 1 + 3 + 0 + 1 + 2 + 0 = 10` hai.

Observations:

- **Column ka paani sirf 2 maxima par tika hai,** ek uske baayen aur ek daayen. Line ki baaki koi baat maayne nahi rakhti.
- **Daayen jaate hue `L` sirf badhta hai.** Column `i + 1` ka `L` column `i` ke `L` aur `h[i + 1]` me bada wala hai. Ye ek running maximum hai.
- **Baayen jaate hue `R` sirf badhta hai,** doosre sire se isi tarah.
- **Level 2 deewaron me neechi wali hai.** To har column ke liye sirf neechi taraf sach me maayne rakhti hai. Agar kisi tarah pata ho ki kaunsi taraf neechi hai, to sirf us taraf ka maximum chahiye.
- **Sabse ooncha column chhat ko baantta hai.** Uske baayen, daayin deewar kam se kam sabse oonche column jitni hai, to level bas `L` hai. Uske daayen, level bas `R` hai.

**Pehle ek galat raasta.** "Paani sabse oonche column tak chadhta hai, to har column `max(h) - h[i]` rokta hai." Example 1 par ye `1 + 4 + 2 + 4 + 0 + 3 + 4 + 2 = 20` deta hai. **Lekin ye galat jawab hai!** Jawab 10 hai. 4 ke daayen daayin deewar sirf 2 hai, to wahan ka paani 2 ke upar se beh jaata hai. Example 2 par aur bura: jo chhat kuch nahi rokti uske liye ye 10 print karta hai, kyunki ye dhalaan ko aise bharta hai jaise aakhri column ke baad 5 ki deewar ho. **Seekh: paani ko dono taraf deewar chahiye. Ek global maximum sirf ek taraf ki deewar hai.**

**Doosra galat raasta.** "`i` ke sakht baayen aur `i` ke sakht daayen sabse ooncha column lo, aur `min(left, right) - h[i]` jodo." Ye kitaabi formula hai, 1 detail badla hua: column khud shaamil nahi. Ab Example 1 ke column 1 ke baayen koi column nahi, to uski baayin deewar 0 ginti hai, aur wo `min(0, 4) - 3 = -3` jodta hai. Column 5, choti, `min(3, 2) - 4 = -2` jodta hai. **Lekin ye galat jawab hai!** Kul 10 ki jagah 3 aata hai. Bahar ki deewaron aur chotiyon ke upar paani nahi, aur yahan wo paani ghataate hain. **Seekh: ya to column ko dono maxima me shaamil karo, ya har column ka paani 0 par clamp karo. Negative paani toote formula ki nishani hai, chhoti detail nahi.**

### Brute force

Haath wala run pehle se ek algorithm hai: har column ke liye baayen sabse ooncha scan karo, daayen sabse ooncha scan karo, antar jodo.

```
water = 0
for i = 1 .. n:
    L = max of h[1..i]
    R = max of h[i..n]
    water += min(L, R) - h[i]
print water
```

Ye saaf taur par sahi hai: ye statement ka formula hai, shabdashah, 64-bit total ke saath.

Kitna dheema hai? Har column poori line scan karta hai, `n` steps, to kul `n^2` steps. `n = 2 · 10^5` ke liye ye `4 · 10^10` steps hain. Hamara C++ version `n = 10^5` par hi lagbhag 7.6 second leta hai, aur `2 · 10^5` par uska lagbhag 4 guna. Limit 1 second hai.

Barbaadi kahan hai? Column `i + 1` lagbhag wahi baayan hissa scan karta hai jo column `i`, bas 1 column lamba. `i + 1` ka baayan maximum `i` ka baayan maximum hai 1 aur number ke saath. Hum use har baar shuru se nikaalte hain.

### Better

Kyunki `L` ek running maximum hai, saare ek baar nikaalo, baayen se daayen, aur saare `R` ek baar, daayen se baayen:

```
pre[1] = h[1];  pre[i] = max(pre[i - 1], h[i])
suf[n] = h[n];  suf[i] = max(suf[i + 1], h[i])
water = sum over i of min(pre[i], suf[i]) - h[i]
```

Example 1 ke liye: `pre = 3 3 3 3 4 4 4 4` aur `suf = 4 4 4 4 4 2 2 2`, jo table ki `L` aur `R` rows hi hain. Minimum row `3 3 3 3 4 2 2 2` hai, aur paani `0 3 1 3 0 1 2 0`, kul 10.

Ye O(n) time hai, 3 pass. Ye `n` numbers ke 2 extra arrays use karta hai, to O(n) extra space. Is problem ke liye ye bilkul theek hai, aur contest me aksar pehle yahi version likhna chahiye, kyunki ise galat karna mushkil hai. Hamara C reference yahi use karta hai (`pre` 1 running variable ki tarah rakha hai).

Par kya arrays hata sakte hain? "Sirf neechi taraf maayne rakhti hai" wala observation kehta hai haan.

### Optimal

Baayin ungli `l` column 1 par aur daayin ungli `r` column `n` par rakho. `left_max` rakho, baayen se ab tak dekha sabse ooncha column (`h[1..l]`), aur `right_max`, daayen se dekha sabse ooncha (`h[r..n]`).

**Asli sawaal: kis column ka jawab hume pehle se pata hai?** Ungliyon ke neeche ke 2 columns dekho.

- **Agar `h[l] < h[r]`:** column `r` column `l` ke daayen khadi `h[r]` oonchai ki deewar hai. To column `l` ki asli daayin deewar kam se kam `h[r]` hai, jo `h[l]` se zyada hai. Baayin deewar? Wo `h[l]` shaamil karne ke baad `left_max` hai. Aur `left_max` bhi zyada se zyada `h[r]` hai (kyun, ye abhi dekhenge). To column `l` ka level theek `left_max` hai, aur uska paani `left_max - h[l]`. Hum use jodte hain, aur column `l` tay ho gaya. `l` ko daayen khiskao.
- **Warna, `h[l] ≥ h[r]`:** yahi kahaani aaine me. Column `l` column `r` ke baayen kam se kam `h[r]` jitni oonchi deewar hai, to column `r` ka level `right_max` hai (`h[r]` shaamil karne ke baad). `right_max - h[r]` jodo aur `r` ko baayen khiskao.

Ungliyan milte hi rukte hain. Jis column par wo milti hain wo chhat ka ek sabse ooncha column hai, aur wo 0 rokta hai, to use apna alag kadam nahi chahiye.

**Baayin ungli khiskaate waqt `left_max ≤ h[r]` kyun hai?** Ye raha invariant: **ungliyon ne jo bhi column paar kiye hain, har ek ungliyon ke neeche ke 2 columns me se oonche wale se zyada ooncha nahi.** Shuru me kuch paar nahi hua, to ye sach hai. Ungli apna column tabhi chhodti hai jab wo column neecha ho (ya barabar), to jo column wo chhodti hai wo doosri ungli ke column se zyada ooncha nahi, jo apni jagah tika rehta hai. Aur 2 ungli-columns me se ooncha wala kabhi chhota nahi hota, kyunki us par khadi ungli us kadam me hilti nahi. To har kadam ke baad invariant sach rehta hai. Ab jab hum `h[l] < h[r]` ke saath column `l` tay karte hain, to ooncha ungli-column `h[r]` hai. Baayen ka har paar kiya column zyada se zyada `h[r]` hai, aur `h[l] < h[r]` bhi, to `left_max ≤ h[r] ≤ R`. Isliye `min(L, R) = L = left_max`.

Chhote me: **neechi taraf apne running maximum se tay hoti hai, kyunki doosri taraf ek oonchi deewar pakki hai.** Ye wahi "rokne wala sira chhodo" idea hai jo `container-max-water` me tha: neecha column bottleneck hai, to usi ko hum khatam kar sakte hain.

Chalo Example 1, `h = 3 0 2 0 4 1 0 2`, positions 1 se 8 ke saath chalaate hain:

| kadam | l | r | h[l] | h[r] | taraf | update ke baad max | yahan paani | kul |
|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 8 | 3 | 2 | daayin | `right_max = 2` | 0 | 0 |
| 2 | 1 | 7 | 3 | 0 | daayin | `right_max = 2` | 2 | 2 |
| 3 | 1 | 6 | 3 | 1 | daayin | `right_max = 2` | 1 | 3 |
| 4 | 1 | 5 | 3 | 4 | baayin | `left_max = 3` | 0 | 3 |
| 5 | 2 | 5 | 0 | 4 | baayin | `left_max = 3` | 3 | 6 |
| 6 | 3 | 5 | 2 | 4 | baayin | `left_max = 3` | 1 | 7 |
| 7 | 4 | 5 | 0 | 4 | baayin | `left_max = 3` | 3 | 10 |

Ungliyan column 5 par milti hain, sabse ooncha column (4), aur kul 10 hai. Kadam 1 se 3 me daayin ungli kaam karti hai, kyunki column 1 (oonchai 3) daayin taraf ki har cheez se ooncha hai: wo baayin deewar pakki karta hai, aur `right_max = 2` tay karta hai. Kadam 4 me daayin ungli 4 par pahunchti hai, jo 3 se ooncha hai, to ab baayin taraf neechi hai aur baayin ungli kaam karti hai.

**Teesra galat raasta.** Koi 2 ungliyon wala loop likhta hai par **oonche** column wali ungli tay karta hai, is ehsaas ke saath ki "oonchi taraf surakshit hai". Example 3 lo, `h = 2 7 1 4 0 3`. Kadam 1: `h[1] = 2` `h[6] = 3` se neecha hai, to ye version column 6 tay karta hai (0 paani) aur `r` khiskaata hai. Phir har baar baayin ungli oonchi taraf hai: column 1 0 rokta hai, column 2 (7) 0 rokta hai, aur column 3 `left_max = 7` ke saath tay hota hai, to wo `7 - 1 = 6` jodta hai. Column 4 `7 - 4 = 3` jodta hai. Kul 9 hai. **Lekin ye galat jawab hai!** Jawab 6 hai. Column 3 sach me 7 aur 4 ke beech hai, to uska level 4 hai, 7 nahi: baayen ka maximum ek aise column ke liye use hua jiski daayin taraf neechi hai. **Seekh: jo taraf tum tay karo wo wahi honi chahiye jiska level tumhe pakka pata ho, aur wo neechi taraf hai.** `h[l]` aur `h[r]` ki jagah `left_max` aur `right_max` ki tulna bhi chalti hai, bas phir chhote maximum wali taraf tay karo; 2 versions ko milao mat.

> **Note:** 2 pointers ke saath code se pehle invariant 1 vaakya me likho. Yahan: "doosri ungli ke neeche ka column ab tak tay hui har cheez jitni oonchi deewar hai". Agar vaakya shuru me sach hai aur har kadam use sach rakhta hai, to code sahi hai. Agar nahi likh paate, to loop par bharosa karne se pehle brute force ke saath test karo.

**C++.**

```cpp
int l = 0, r = n - 1;
long long leftMax = 0, rightMax = 0, water = 0;
while (l < r) {
    if (h[l] < h[r]) {
        leftMax = max(leftMax, h[l]);
        water += leftMax - h[l];
        l++;
    } else {
        rightMax = max(rightMax, h[r]);
        water += rightMax - h[r];
        r--;
    }
}
```

Maximum paani jodne se **pehle** update hota hai, to `leftMax - h[l]` kabhi negative nahi: agar `h[l]` naya maximum hai, to column 0 rokta hai. Yahi 1 kram ki detail bahar ki deewaron aur chotiyon ko 0 par rakhti hai.

**Java.**

```java
int l = 0, r = n - 1;
long leftMax = 0, rightMax = 0, water = 0;
while (l < r) {
    if (h[l] < h[r]) {
        leftMax = Math.max(leftMax, h[l]);
        water += leftMax - h[l];
        l++;
    } else {
        rightMax = Math.max(rightMax, h[r]);
        water += rightMax - h[r];
        r--;
    }
}
```

`water` ek `long` hai. Oonchaiyan bhi `long[]` me rakhi hain, to har ghataav 64-bit hai; `int` total ke saath Sample 3 ki chhat hi wrap ho jaati hai.

**Complexity ke dabbe.** Brute force O(n^2) hai. Sorting madad nahi karti: paani is par tika hai ki deewarein kahan khadi hain. O(n) space ke saath O(n) 2 running maxima se aata hai (Better version). O(1) space ke saath O(n) 2 ungliyon se aata hai, har kadam 1 column tay karta hai. O(n) sabse achha mumkin hai, kyunki har column ki oonchai padhni hi padegi.

## Code likho

Pehle sanity checks:

- Kya ungliyan dono siron se shuru hoti hain, aur kya loop `l < r` tak chalta hai?
- Kya **neeche** column wali ungli khisakti hai?
- Kya paani jodne se **pehle** maximum `h[l]` (ya `h[r]`) se update hota hai, taaki koi column negative na jode?
- Kya total 64-bit hai, aur kya ghataav 64-bit me hote hain?
- Kya `n = 1` chalta hai? Loop nahi chalta, aur 0 print hota hai.
- Tie par, `h[l] = h[r]`, kya theek 1 ungli khisakti hai? (Hamara code `r` khiskaata hai.)

**Input ke size ke baare me.** 2 · 10^5 tak numbers, to C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java `Scanner` ki jagah `In` class. Output 1 number hai.

**Brute force ke saath test karo.** 1 se 8 columns aur 0 se 4 oonchai wali random lines ka stress test no-clamp wali galti aur global maximum wali galti pehli kuch koshishon me pakad leta hai, kyunki lagbhag har random line ke ek sire par dhalaan hoti hai. Ye tie ka niyam bhi achhe se check karta hai, kyunki chhoti oonchaiyan bahut dohraati hain. Ye `int` overflow nahi pakad sakta; uske liye hidden tests me dono siron par `10^9` ki deewaron wali lines hain.

[[code-tabs]]

C++, Java, Python aur JavaScript references 2 ungliyon wala version hain, line-dar-line ek jaise. C reference Better version hai, suffix-max array aur running prefix maximum ke saath, jo wahi jawab deta hai aur O(n) space wala tareeka poora dikhata hai. JavaScript numbers lagbhag `9 · 10^15` tak poore numbers theek rakhte hain, aur hamara sabse bada total lagbhag `2 · 10^14` hai.

## Jaancho aur seekho

Chalo code Sample 1 par chalaate hain. Dekho kaunsi ungli khisakti hai: pehle daayin, jab tak column 1 baayin taraf ki pehredaari karta hai, phir baayin, jab daayin ungli 4 par khadi ho jaaye.

[[visual:school-roof-dry-run]]

Daayin ungli 0, 2 aur 1 jodti hai, baayin ungli 0, 3, 1 aur 3 jodti hai, aur ungliyan 4 oonchai wale column par milti hain. Kul 10 hai.

**Time complexity:** O(n). Har kadam 1 column tay karta hai aur 1 ungli khiskaata hai, to loop `n - 1` baar O(1) kaam ke saath chalta hai. `n = 2 · 10^5` ke liye ye lagbhag `2 · 10^5` kadam hain, brute force ke lagbhag `4 · 10^10` ke saamne.

**Space complexity:** oonchaiyon ke alaava O(1): 2 ungliyan, 2 maxima aur total. Better version 2 arrays ke liye O(n) use karta hai.

Dilchasp observations:

- **Running maxima `+` ki jagah `max` wale prefix sums hain.** Better version pichhle chapters ka prefix-sum pattern hai, alag operation ke saath.
- **Sirf neechi taraf maayne rakhti hai.** Yahi ek baat 2 arrays ki jagah 2 ungliyan rakhne deti hai.
- **Ungliyan hamesha ek sabse oonche column par milti hain.** Ungli kabhi aise column se nahi hatti jo doosri ungli ke column se ooncha ho, to global maximum kabhi paar nahi hota.
- **Paani ke level "seedhiyan" banaate hain.** Sabse oonche column ke baayen level baayen se running maximum hai; uske daayen, daayen se running maximum. Sabse oonche column ki taraf level kabhi neeche nahi jaata.
- **Bahar ke columns kabhi paani nahi rokte.** Unki apni oonchai hi unki baayin (ya daayin) deewar hai, to unka level unki oonchai hai.

Humne kaise test kiya:

- Brute force ne har chhota test check kiya.
- Jin lines me sabse ooncha column baayen sire ke paas hai aur daayin deewar ke aage neeche columns hain wo global maximum wali galti pakadti hain.
- Har line jiska pehla ya aakhri column 0 nahi wo no-clamp wali galti pakadti hai, jo bahar ki deewaron ke upar paani ghataati hai.
- Sirf badhti, sirf ghatti, ya 1 pahaad wali oonchaiyan check karti hain ki jawab 0 ho sakta hai.
- `9 0 9 0 ...` wali lines bahut se alag talaab check karti hain.
- 2 · 10^5 columns ke dono siron par `10^9` ki deewarein lagbhag `2 · 10^14` deti hain, jo `int` pakadta hai.
- 2 · 10^5 columns O(n^2) scan pakadte hain.

Aam galtiyan:

- Sab kuch global maximum tak bharna.
- Column ko `L` aur `R` se baahar rakhna aur 0 par clamp karna bhoolna.
- Maximum update karne se **pehle** paani jodna, jo naye maximum par negative paani deta hai.
- Oonche column wali ungli khiskaana.
- Total 32-bit `int` me rakhna.

Is chapter ki judi problems: `container-max-water` (2 khambe aur beech ke khambe nazarandaaz; wahi "neechi taraf chhodo" wala move), `two-strings-backspace-compare` (peechhe se chalte 2 pointers, extra arrays na banaane ka ek aur tareeka) aur `squares-of-sorted-signed` (siron par 2 ungliyan, badi taraf se jawab bharna).

Interview ke follow-ups:

- **Agar chhat 2D ho, oonchaiyon ka grid?** Ab paani 4 dishaon me nikal sakta hai, aur 2 ungliyon wali tarkeeb kaam nahi karti. Aam tareeka saari boundary cells ko min-heap me rakhkar andar badhta hai, O(R · C · log(R · C)).
- **Agar oonchaiyan badlein, ek baar me 1 column, aur har badlaav ke baad jawab dena ho?** Dobara nikaalna har badlaav par O(n) hai. Maxima par segment tree deewarein dhoondhne me madad karta hai, par total mushkil hai; trade-off par charcha karo.
- **Agar ye bhi print karna ho ki kitne alag talaab hain?** Level array par chalo aur 0 se zyada paani wale columns ki lambi kataarein gino.
- **Agar chhat ke kinaaron par `E` oonchai ki deewarein hon?** Tab `left_max` aur `right_max` 0 ki jagah `E` se shuru karo, aur bahar ke columns `E - h[i]` rok sakte hain.
- **Kya stack ke saath 1 pass me kar sakte ho?** Haan: monotonic stack paani parat-dar-parat, horizontal tukdon me bharta hai. Ye O(n) time aur O(n) space hai; jaanna achha hai, par yahan 2 ungliyan zyada saral hain.

**Revision card:** column `i` ka level = `min(tallest in 1..i, tallest in i..n)`; Better: prefix max aur suffix max arrays; Optimal: dono siron par ungliyan, neechi taraf ko uske apne running max se tay karo (pehle max update), use khiskao; 64-bit total; kabhi global maximum nahi, kabhi negative paani nahi.

**Jab koi value har taraf ki sabse achhi deewar par tiki ho, to sirf neechi taraf chahiye, aur doosri taraf ki oonchi deewar column ko hamesha ke liye tay karne ka kaafi saboot hai.**
