## Samasya

**Tumhe −10^9 se 10^9 ke beech `n` poore numbers diye gaye hain. Do alag positions i ≠ j ke beech sabse chhoti doori |a_i − a_j| print karo.**

```
Input:
7
52 17 90 31 64 40 95

Output:
5
```

Sabse paas ke do scores 90 aur 95 hain, jo 5 door hain. Koi aur do scores itne paas nahi: agla sabse achha pair 31 aur 40 hai, jo 9 door hain.

## Samasya samjho

Turant hal par mat koodo. Pehle statement dheere padho aur sawaal poochho; isse chhoti galti ka mauka kam hota hai.

> **Note:** Interview me constraint zor se bolo: "n 2 · 10^5 ho sakta hai, to har pair jaanchna lagbhag 2 · 10^10 kadam hai." Ye ek vaakya interviewer ko batata hai ki tum jaante ho pair loop khatam hai, aur kyun.

Statement ko tod kar dekho:

- **Do alag positions.** i ≠ j. Score ko khud se nahi milate. Par do alag teams ka score barabar ho sakta hai, aur tab doori 0 hai.
- **Doori matlab |a_i − a_j|.** Ye kabhi negative nahi. Dono ka order matter nahi karta: |3 − 10| = |10 − 3| = 7.
- **Values negative ho sakti hain.** Penalties score ko 0 se neeche, −10^9 tak, le ja sakti hain.
- **Sirf doori.** Hum ye print nahi karte ki kaunsi teams.

Hal pata nahi, par dhaancha pata hai:

```
closest_gap(a) -> min over i != j of |a[i] - a[j]|
```

### Input ke sawaal

- `n` kitna bada hai? **2 · 10^5 tak.** Aur kam se kam 2, to pair hamesha hai.
- Kya values repeat ho sakti hain? **Haan.** Tab jawab 0 hai.
- Kya values negative ho sakti hain? **Haan**, −10^9 tak.
- Kya input sorted hai? **Nahi.** Order random hai.

### Output ke sawaal

- Sabse chhota jawab kya? **0**, jab do scores barabar hon.
- Sabse bada jawab kya? **2 · 10^9**, jab n = 2 aur scores −10^9 aur 10^9 hon.
- Kya 2 · 10^9 32-bit `int` me aata hai? **Haan, par bas kinare par.** `int` me 2147483647 tak aata hai, aur 2000000000 usse lagbhag 1.5 · 10^8 kam hai. Agar values ±1.1 · 10^9 tak jaatin, to ye nahi aata. Bahut log yahan phir bhi `long long` / `long` lete hain, bas safe rehne ke liye, aur hamara code bhi.

Ab constraints ko speed limit me badlo, jaise lesson ne kiya tha.

| Idea | Steps at n = 2 · 10^5 | Time at 10^8 per second |
|---|---|---|
| every pair, O(n²) | about 2 · 10^10 | about 200 seconds |
| sort, then one pass, O(n log n) | about 3.6 · 10^6 | about 36 ms |

Lesson ki table yahi kehti hai: n lagbhag 10^5 se 10^6 ho to O(n log n), aur wahan typical idea sorting hai.

Ye dekhna madad karta hai ki line kahan hai. Agar n zyada se zyada 5000 hota, to pair loop lagbhag 1.25 · 10^7 checks karta, aur aaram se paas hota. n = 10^4 par ye 5 · 10^7 hai, abhi bhi theek. Setter ne 2 · 10^5 jaan-boojh kar chuna: 10^4 se 400 guna zyada pairs, aur budget ke kaafi paar.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** `52 17 90 31 64 40 95` → 5.

**Kyun ye example?** Ye sample hai. Sabse paas wala pair, 90 aur 95, input me ek doosre ke bagal me nahi hai, isliye jo hal sirf input order ke padosi dekhta hai wo fail hota hai.

**Example 2:** `10 50 12` → 2.

**Kyun ye example?** Ye usi jaal ka sabse chhota case hai. Input ke padosi (10, 50) aur (50, 12) hain, dooriyan 40 aur 38. Asli jawab, 2, pehle aur aakhri number ke beech hai.

**Example 3:** `-7 12 -3 12 40` → 0.

**Kyun ye example?** 12 do baar aata hai. Ek hi value wali do alag positions doori 0 deti hain. Isme negative numbers bhi hain, to doori dhyan se nikalni padti hai: |−7 − (−3)| = 4.

**Example 4:** `-1000000000 1000000000` → 2000000000.

**Kyun ye example?** Ye sabse bada jawab hai. Ye result ka type jaanchta hai, aur har bahut chhoti "infinity" ko todta hai, jaise minimum ko 10^9 se shuru karna.

**Example 5:** `5 5 5 5` → 0.

**Kyun ye example?** Har value same hai. Ye jaanchta hai ki hal barabar padosiyon ko chhod na de ya "koi badlav nahi" ko "koi pair nahi" na samjhe.

**Example 6:** `-3 3 -2 2` → 1.

**Kyun ye example?** Signs mile-jule hain. Input order me 3 − (−3) = 6 aur −2 − 3 = −5. Jo hal `abs` bhoolta hai aur sort chhodta hai wo −5 ko apni "sabse chhoti doori" rakhta hai aur negative number print karta hai, jo kabhi doori nahi ho sakta. Sort karke list −3 −2 2 3 hai, gaps 1, 4 aur 1 hain, aur jawab 1 hai.

Chalo Example 1 ko sort karke phir dekhte hain:

```
sorted:  17  31  40  52  64  90  95
gaps:      14   9  12  12  26   5
```

Padosiyon ke beech sabse chhota gap 5 hai, jawab ke barabar. Ye kismat nahi hai.

Observations:

- Sort ke baad sabse paas wala pair hamesha **do padosi** hote hain. Ise hum neeche prove karte hain.
- To n(n − 1) / 2 pairs ki jagah hume sirf n − 1 padosi gaps dekhne hain.
- Sorted list me a[i + 1] − a[i] kabhi negative nahi, to hume `abs` ki bhi zaroorat nahi. Isi order me likho: a[i] − a[i + 1] 0 ya negative hoga, aur unka minimum sabse negative gap hoga, sabse chhoti doori nahi.

### Brute force

Har pair try karo aur sabse chhoti doori rakho:

```
best = |a[1] - a[0]|
for i from 0 to n - 1:
    for j from i + 1 to n - 1:
        best = min(best, |a[i] - a[j]|)
print best
```

Ye sahi hai: har pair ek baar jaancha jaata hai. Iske kadam gino: n(n − 1) / 2 pairs, jo n = 2 · 10^5 par lagbhag 2 · 10^10 hai. Har second 10^8 kadam ke hisaab se ye lagbhag 200 seconds hai. Time limit 1 second hai.

> **Note:** Doori 0 milte hi ruk sakte ho, kyunki usse chhota kuch nahi. Repeat wali lists par ye madad karta hai, par setter alag-alag values ki ek badi list zaroor daalega. Tab loop aakhir tak chalta hai. Worst case gino, kismat wala case nahi.

Brute force phir bhi hamara referee hai: chhoti lists par hum tez hal ko isse milate hain.

### Optimal

List sort karo. Phir padosiyon par ek baar chalo aur sabse chhota gap rakho.

```
sort a
best = a[1] - a[0]
for i from 1 to n - 2:
    gap = a[i + 1] - a[i]
    if gap < best:
        best = gap
print best
```

Chalo is code ke saath Example 1 par chalte hain. Sorted list 17 31 40 52 64 90 95 hai.

- Pehla gap: 31 − 17 = 14. best = 14.
- 40 − 31 = 9. Chhota hai, to best = 9.
- 52 − 40 = 12. Chhota nahi.
- 64 − 52 = 12. Chhota nahi.
- 90 − 64 = 26. Chhota nahi.
- 95 − 90 = 5. Chhota hai, to best = 5.
- Jawab 5 hai.

Aur Example 3, `-7 12 -3 12 40`. Sort karke ye −7 −3 12 12 40 hai.

- Pehla gap: −3 − (−7) = 4. best = 4.
- 12 − (−3) = 15. Chhota nahi.
- 12 − 12 = 0. Chhota hai, to best = 0.
- 40 − 12 = 28. Chhota nahi.
- Jawab 0 hai.

**Padosi kaafi kyun hain?** Ek sorted list lo aur koi bhi pair jo bagal me nahi: positions i < k < j, beech me koi k. Tab

```
a[j] - a[i] = (a[j] - a[k]) + (a[k] - a[i])
```

Dono brackets 0 ya zyada hain, kyunki list sorted hai. To a[j] − a[i] kam se kam a[k] − a[i] hai. Example 1 ke asli numbers se: 40 − 17 = (40 − 31) + (31 − 17) = 9 + 14 = 23, aur 23, 9 aur 14 dono se bada hai. Shabdon me: kisi number ko laangho to doori sirf badh sakti hai, ya utni hi rehti hai. Ise tab tak dohrao jab tak koi number na laangha jaaye, aur tum ek padosi pair par pahunchte ho jo kam se kam utna hi paas hai. To saari dooriyon me sabse chhoti hamesha n − 1 padosi gaps me se ek hai.

Do aur chhote walks. Example 4, sorted −1000000000 1000000000: sirf ek gap hai, 2000000000, aur loop ki body kabhi nahi chalti, to best usi pehle gap par rehta hai. Example 5, sorted 5 5 5 5: pehla gap 0 hai, aur koi baad ka gap chhota nahi ho sakta, to jawab 0.

Keemat sort ke liye O(n log n) aur walk ke liye O(n) hai. n = 2 · 10^5 par sort lagbhag 2 · 10^5 · 18 = 3.6 · 10^6 kadam leta hai. Ye 10^8 ke kaafi andar hai.

Ab lalchane wala galat raasta. Sorting "extra kaam" lagta hai, to tum use chhodne ki koshish kar sakte ho: list ko input order me chalo aur |a[i + 1] − a[i]| lo. **Lekin ye galat jawab deta hai!** Example 2 dekho: `10 50 12`. Input ke padosi 40 aur 38 dete hain, to ye 38 print karta hai. Sahi jawab 2 hai, 10 aur 12 ke beech, jo input me bagal me nahi hain. Sample par bhi ye fail hota hai: 52 17 90 31 64 40 95 ke input padosi 35, 73, 59, 33, 24 aur 55 dete hain, to ye 5 ki jagah 24 print karta hai. Upar ka proof sorted list maangta hai. Sort ke bina padosiyon ka koi matlab nahi.

Kya hum O(n log n) se behtar kar sakte hain? Is sawaal ke liye chalaak O(n) tareeke hain, par wo hashing aur random choices use karte hain aur likhne me bahut mushkil hain. n = 2 · 10^5 ke liye O(n log n) kuch million kadam hai. Constraints isse zyada nahi maangte, to seedha sort hi sahi auzaar hai.

Doosra galat raasta "infinity" ka hai. Agar tum `best = 1e9` se shuru karo, ye soch kar ki "koi gap isse bada nahi", to Example 4 2000000000 ki jagah 1000000000 print karta hai. Pehle asli gap, a[1] − a[0], se shuru karo, jaise hamara code karta hai. Tab koi banawati value hai hi nahi.

> **Note:** C++ me `long long` par `abs` ke liye `llabs` ya `<cstdlib>` ka `std::abs` lo. Purana C `abs` `int` leta hai aur value kaat sakta hai. Sort ke baad `abs` chahiye hi nahi, jo ye sawaal hi hata deta hai.

## Code likho

Agar examples aur pseudocode saaf hain, to ye hissa aasan hai. Pehle sanity checks:

- Kya list **value ke hisaab se**, chhote se bade, sort hui?
- Kya loop har padosi pair dekhta hai, (a[0], a[1]) se (a[n − 2], a[n − 1]) tak?
- Kya `best` asli gap se shuru hua, andaaze wali "infinity" se nahi?
- Kya input tez padha gaya? 2 · 10^5 numbers: C++ me `ios::sync_with_stdio(false)`, Java me `BufferedReader` ke saath `StreamTokenizer`.
- Kya negative numbers sahi padhe gaye? `cin`, `scanf` aur `StreamTokenizer` sab minus sign padhte hain. `StreamTokenizer` `double` deta hai, jo 2^53 tak har poore number ke liye exact hai, to 10^9 safe hai.

[[code-tabs]]

Sort hi wo jagah hai jahan bhashayein sabse zyada alag hain:

- **C++:** `std::sort` har case me O(n log n) hai. `vector<long long>` lo.
- **Java:** `long[]` par `Arrays.sort` ek tez quicksort hai. Normal data par O(n log n). Kuch judges ke paas ise dheema karne wale khaas tests hote hain; agar aisa mile, to pehle array shuffle karo ya `Long[]` sort karo, jo merge sort use karta hai.
- **Python:** `list.sort()` O(n log n) hai aur 2 · 10^5 numbers ke liye tez.
- **JavaScript:** dhyan rakho. `[10, 9, 1].sort()` `[1, 10, 9]` deta hai, kyunki plain array **text** ki tarah sort hota hai. Compare function, `(x, y) => x - y`, do, ya `Float64Array` lo, jo value se sort karta hai. Hamara code doosra tareeka use karta hai.
- **C:** compare function ke saath `qsort`. `<` aur `>` se compare karo, `x - y` return karke nahi: ±10^9 ke paas values par subtraction `int` ki range ke paar ja sakta hai.

> **Note:** Sorting input ka order badal deta hai. Yahan theek hai, kyunki hume sirf doori chahiye. Agar sawaal pair ki asli positions maangta, to tum (value, position) ke pairs sort karte.

## Jaancho aur seekho

Chalo code ko sample par chalate hain aur sorted padosiyon par chalte hue `best` ko chhota hote dekhte hain.

[[visual:closest-dry-run]]

Sorted gaps 14, 9, 12, 12, 26 aur 5 hain. `best` do baar girta hai: pehle 9 par, phir bilkul aakhri pair par 5 par. Jo hal jaldi ruk jaaye, ya aakhri pair chhod de, wo 9 print karega. Ye bhi dekho ki dry run kya nahi karta: wo 17 ko 95 se, ya 31 ko 64 se, kabhi nahi milata. Wo 15 pairs jo padosi nahi hain kabhi dekhe nahi jaate, aur proof kehta hai unki kabhi zaroorat thi hi nahi.

**Time complexity (samay):** sort ke liye O(n log n) plus walk ke liye O(n): n = 2 · 10^5 par lagbhag 3.6 · 10^6 kadam. Pair loop O(n²) tha, lagbhag 2 · 10^10.

**Space complexity:** list ke liye O(n). C++, Java aur Python me sort usi jagah hota hai.

Dilchasp observations:

- **Sorting saare pairs ke sawaal ko padosiyon ka sawaal bana deta hai.** Contests me sorting ka ye sabse aam use hai.
- **Constraint hi hint tha.** n ≤ 2 · 10^5 O(n²) ke liye bahut bada aur O(n log n) ke liye bahut aaram ka hai. Jab ye dikhe, poochho: "kya sorting madad kar sakta hai?"
- **Sort mehnga hissa hai.** Walk n − 1 subtractions hai; sort lagbhag n log₂ n comparisons, is n par 18 guna zyada. Jab O(n log n) hal dheema ho, sort shayad hi dikkat ho, par dheema input padhna aksar hota hai.
- **Barabari aasani se chhoot jaati hai.** Repeats ke saath jawab 0 hai. Barabar numbers sort ke baad bagal me aa jaate hain, to wahi walk unhe dhoondh leta hai.
- **Sabse bada jawab `int` me aata hai, par bas kinare par.** 2 · 10^9 < 2147483647. Margin jaano, phir type soch-samajh kar chuno.

Humne kaise test kiya:

- Brute force ne repeats aur negatives wali bahut si chhoti random lists jaanchi.
- Aisi lists jahan sabse paas wala pair input me door-door hai, to sort chhodna fail hota hai.
- −10^9 aur 10^9 ke saath n = 2, to chhoti "infinity" fail hoti hai.
- Upar sorted, neeche sorted, sab barabar, sab negative lists.
- Alag-alag values ki badi lists, taaki pair loop ko aakhir tak chalna pade.
- Repeats se bhari badi lists, jahan jawab 0 hai aur barabar values input me door-door hain.

Aam galtiyan:

- Har pair jaanchna (bahut dheema).
- Bina sort kiye padosiyon ko milana.
- `best` ko kisi banawati, bahut chhoti value se shuru karna.
- JavaScript array ko compare function ke bina sort karna.
- Galat order me ghatana, a[i] − a[i + 1], jo 0 ya negative gaps deta hai.

Is chapter ke related sawaal: `pair-sum-target-exists` (ek aur pair wala sawaal jahan constraints pair loop ko rok dete hain) aur `count-inversions-small` (jahan n itna chhota hai ki har pair jaanchna allowed hai).

Interview follow-ups:

- **Sabse badi doori ka kya?** Wo bas max − min hai. Sort ki zaroorat nahi: ek pass, O(n).
- **Agar do scores print karne hon?** Wo position i yaad rakho jahan `best` aakhri baar chhota hua. Pair sorted list ka a[i] aur a[i + 1] hai.
- **Kitne pairs ki doori sabse chhoti hai?** Walk ke baad padosiyon par doosra pass karo aur `best` ke barabar gaps gino. Jab `best` 0 se zyada ho, ye poori ginti hai: same sabse chhoti doori wale do pairs dono padosi pairs hone chahiye. Agar `best` 0 hai aur koi value k baar aati hai, to wo k barabar values k(k − 1) / 2 pairs banati hain, k − 1 nahi, isliye barabar values ke runs gino. `5 5 5 5` me run ka k = 4 hai, to doori 0 par 4 · 3 / 2 = 6 pairs hain.
- **Agar do scores do alag leagues se aane chahiye?** Dono lists sort karo. Har ek ki shuruaat par ek ungli rakho. Dono current values milao, unki doori likho, aur chhoti value wali ungli aage badhao. Har kadam ek ungli khiskata hai, to do sorts ke baad walk O(n + m) hai. Leagues 1 8 20 aur 6 15 ke liye checks hain 1 aur 6, phir 8 aur 6, phir 8 aur 15, phir 20 aur 15: dooriyan 5, 2, 7 aur 5, to jawab 2.
- **Agar numbers ek-ek karke aayein, aur har ek ke baad current jawab print karna ho?** Tab aisa structure chahiye jo aate numbers ko sorted rakhe, jaise balanced tree ya `std::set`. Usi proof se, har naye number ko sirf usse theek neeche aur theek upar wale number se milana hai. Maan lo set me 10 30 70 hain aur 33 aata hai, to sirf 30 aur 70 matter karte hain: 33 − 30 = 3, jo naya jawab hai. Har kadam O(log n) ka hai.

**Revision card:** sort karo, phir jawab sabse chhota gap a[i + 1] − a[i] hai; padosi kaafi hain kyunki number laanghne se pair kabhi paas nahi hota; O(n log n); pehle asli gap se shuru karo; 2 · 10^9 `int` me aata hai, par `long long` / `long` safe aadat hai.

**Jab har pair zaroori lage, pehle sort karo aur poochho ki kaunse pairs ab bhi jeet sakte hain.**
