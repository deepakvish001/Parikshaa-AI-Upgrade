## Samasya

**`n` profits ki ek line ko do hisson me baanto: pehle `k` dukaanein, aur baaki dukaanein, dono hisse non-empty, taaki dono sums jitna ho sake utne paas hon. `k` aur difference print karo; tie par sabse chhota `k`. Ek function dono jawab lautata hai.**

```text
Input              Output
6                  5 2
4 -2 7 1 -3 5
```

`k = 5` par Raghav ko `4 - 2 + 7 + 1 - 3 = 7` milta hai aur Sohan ko `5`. Difference `|7 - 5| = 2` hai, aur koi doosra bantwara isse behtar nahi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Is samasya me teen chhote niyam chhupe hain (`k` ki range, ties, negative profits), aur har ek aisa sawaal hai jo tum das second me pooch sakte ho.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` profits ki **ek list** `a` milti hai, lane ke kram me.
- Bantwara ek number `k` hai. Raghav ko **pehli `k` dukaanein** milti hain, `a[0]` se `a[k - 1]` tak. Sohan ko **baaki**, `a[k]` se `a[n - 1]` tak. Hisse **ek doosre ke bagal me** hain: koi beech se dukaanein nahi chunta.
- **Har bhai ko kam se kam ek dukaan milti hai.** To `k` `1` se `n - 1` tak jaata hai. Ye zaroori hai: `k = 0` aur `k = n` bantware nahi hain.
- Bantware ka **difference** `|left sum - right sum|` hai. Hume **sabse chhota** difference chahiye.
- Hum **do numbers** print karte hain: sabse achha `k` aur uska difference. Agar do bantware barabar hon, to **chhota `k`** jeetta hai.
- Ek function **dono** jawab lautata hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
void bestSplit(const vector<long long>& a, int& bestK, long long& bestDiff) {
    // try the splits, keep the best k and its difference
}
```

Is signature ka har hissa kuch kehta hai:

- `const vector<long long>& a`: list ki copy nahi (tez) aur usme koi badlaav nahi (surakshit).
- `int& bestK` aur `long long& bestDiff`: do **reference parameters**. Ye `main` ke variables ke doosre naam hain, isliye function `void` lautate hue bhi do jawab likh sakta hai.

Java me numbers ke liye reference parameters nahi hote. Java version ek chhota array lautata hai, `return new long[] {bestK, bestDiff};`, aur `main` `r[0]` aur `r[1]` padhta hai. Python me function ek pair lautata hai.

Andar ka code abhi nahi pata. Par input (ek list), output (do numbers) aur wo wapas kaise jaate hain, ye pata hai.

### Dukaanon ke baare me sawaal

- Kam se kam kitni dukaanein? **2.** To hamesha kam se kam ek bantwara hai, `k = 1`.
- Kya profit negative ho sakta hai? **Haan**. Nuksaan wali dukaan ka profit negative hai.
- Kya profit zero ho sakta hai? **Haan**.
- Profit kitna bada ho sakta hai? **-10^9 se 10^9 tak.**
- Sum kitna bada ho sakta hai? Size me **`5·10^4 × 10^9 = 5·10^13` tak**. Ye 2^31 − 1 se bahut aage hai, isliye har sum ko `long long` (C++) ya `long` (Java) chahiye.

> **Note:** Ye sawaal chhote lagte hain, par har jawab code badalta hai. "Negative?" ka matlab hai lamba prefix hamesha bada prefix nahi hota. "Kitna bada?" ka matlab hai `int` kaafi nahi. "Kam se kam 2?" ka matlab hai hume kabhi "koi jawab nahi" print nahi karna.

### `k` ke baare me sawaal

- Sabse chhota `k`? **1**, Raghav sirf pehli dukaan leta hai.
- Sabse bada `k`? **`n - 1`**, Sohan sirf aakhri dukaan leta hai.
- Kya do bantware ek hi difference de sakte hain? **Haan**, aur tab hum **chhota** `k` print karte hain.
- Kya difference `0` ho sakta hai? **Haan**, jab dono hisson ka sum barabar ho.

### Output ke baare me sawaal

- Ek line: `k`, ek space, difference.
- Difference kabhi negative nahi hota, kyunki ye absolute value hai.
- Jawab hamesha hota hai.

Ab basic samajh hai. Chalo hal ki taraf chalte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
3 3              ->  1 0
```

**Kyun ye example?** Ye sabse chhoti lane hai: do dukaanein, ek bantwara. Shuruaat ke liye achha hai kyunki chunne ko kuch nahi; hum sirf jaanchte hain ki difference sahi nikla.

```text
1 1 1 1 10       ->  4 6
```

**Kyun ye example?** Badi dukaan aakhir me hai, isliye sabse achha bantwara aakhri wala hai, `k = 4`: `4` ke saamne `10`. Jo loop ek kadam pehle ruk jaaye, ya sirf beech dekhe, wo ise chook jaata hai.

```text
-5 2 3 0 0       ->  3 0
```

**Kyun ye example?** Isme ek negative profit hai, do bantware jo barabar hain (`k = 3` aur `k = 4` dono `0` dete hain), aur poori lane ka sum `0` hai. Ye aakhri baat ek jaal hai: `k = 0` bhi `|0 - 0| = 0` deta, par `k = 0` allowed nahi.

```text
4 -2 7 1 -3 5    ->  5 2
```

**Kyun ye example?** Isme positive aur negative profits mile hain, ye pattern dikhane laayak lamba hai par dimaag me rakhne laayak chhota bhi, aur sabse achha bantwara pehla wala nahi hai. Haath se chalane ke liye yahi lenge.

Kuch observations:

- Sirf `n - 1` mumkin bantware hain. To hum kuch bhi karein, jawab `n - 1` umeedwaron me se ek hai.
- Kyunki profits negative ho sakte hain, `k` badhne par left sum **hamesha nahi** badhta. Aakhri example me wo `4, 2, 9, 10, 7` chalta hai. Isliye difference badhne lage to hum jaldi ruk nahi sakte; har `k` aazmana hoga.
- Dono sums milkar hamesha lane ka **total** banate hain. Wo total `k` par nirbhar nahi.

### Brute force

Sabse seedhe idea se shuru karte hain: har `k` aazmao, aur har ek ke liye dono hisse jodo.

Chalo `4 -2 7 1 -3 5` par chalate hain, `k = 1` se shuru karke:

- `k = 1`: left `4`, right `-2 + 7 + 1 - 3 + 5 = 8`, difference `4`.
- `k = 2`: left `4 - 2 = 2`, right `7 + 1 - 3 + 5 = 10`, difference `8`.
- `k = 3`: left `9`, right `3`, difference `6`.
- `k = 4`: left `10`, right `2`, difference `8`.
- `k = 5`: left `7`, right `5`, difference `2`.

Sabse chhota difference `2` hai, `k = 5` par. Ye expected output se milta hai.

```python
best_k, best_diff = 1, None
for k in range(1, n):
    left = sum(a[:k])
    right = sum(a[k:])
    diff = abs(left - right)
    if best_diff is None or diff < best_diff:
        best_k, best_diff = k, diff
```

Ye sahi hai. Par dekho ye kitna kaam karta hai. **Har** `k` ke liye ye **saari** `n` dukaanein phir se padhta hai: left ke liye `k` aur right ke liye `n - k`. Har bantware par `n` jod aur `n - 1` bantware, to lagbhag `n × n` jod. `n = 5·10^4` ke liye ye lagbhag `2.5·10^9` jod hain. Computer ek second me mote taur par `10^8` simple kadam karta hai, aur Python usse kaafi kam, to isme kai second lagte hain. **Time limit exceeded.**

To brute force `O(n²)` hai. Kya behtar ho sakta hai? Chalo sochte hain kaunse dabbe tez hain:

- `O(n log n)` ka matlab aksar sorting hota hai. Par sorting dukaanon ko mila degi, aur bantwara lane par unke **kram** par nirbhar hai. Sorting bahar.
- `O(n)` ka matlab ek pass, har `k` par `O(1)` kaam. Kya har difference `O(1)` me milne ka koi tareeka hai?

> **Note:** Abhi tay mat karo ki kaunsa observation kaam aayega. Pehle sabko mez par rakho, phir har ek aazmao.

### Optimal

Brute force ko phir se dekho aur poochho: **kaunsa kaam dohraaya ja raha hai?**

Jab hum `k = 2` se `k = 3` par jaate hain, left hissa **ek** dukaan se badhta hai, `a[2]`. `k = 3` ka left sum, `k = 2` ka left sum plus `a[2]` hai: `2 + 7 = 9`. Hume `4` aur `-2` phir se jodne ki zaroorat nahi; hume pehle se pata hai ki wo `2` banate hain.

To left sum ek **chalta hua sum** ho sakta hai:

```text
left(k) = left(k - 1) + a[k - 1]
```

Aur right hissa? Yahan teesra observation madad karta hai. Dono hisse milkar poori lane hain, to:

```text
right(k) = total - left(k)
```

Hum **total ek baar** jodte hain, loop se pehle. Uske baad har bantware ko **ek jod** aur **ek ghataav** chahiye. Ye har `k` par `O(1)` hai, aur kul `O(n)`.

Chalo jo mila uska recap karte hain:

1. Lane ka total `k` par nirbhar nahi, isliye use ek baar nikaalte hain.
2. Left sum har kadam par ek dukaan se badhta hai, isliye chalta hua sum rakhte hain.
3. Right sum `total - left` hai, isliye use kabhi jodte nahi.

Kuch niyam bache hain:

- **#1 `k` ki range.** Loop `k = 1, 2, ..., n - 1` chalta hai. `0` nahi, `n` nahi.
- **#2 Ties.** Best ko tabhi badlo jab naya difference **strictly chhota** ho. Tab lane me aage aane wala barabar difference pehle wale `k` ko nahi hatata, aur sabse chhota `k` bana rehta hai.
- **#3 Best ki shuruaati value.** `best_diff` ko `0` se shuru nahi karna, kyunki tab kuch bhi kabhi "strictly chhota" nahi hoga aur jawab `k = 1` aur difference `0` hi rahega. Hum pehle asli bantware se shuru karte hain: `k = 1` par difference jo bhi ho, wahi ab tak ka best ban jaata hai.
- **#4 Overflow.** `total`, `left`, `right` aur difference sab 64-bit hain.

Ye raha pseudocode:

```text
total = sum of all a[i]
left = 0
for k = 1 to n - 1:
    left = left + a[k - 1]
    right = total - left
    gap = |left - right|
    if k == 1 or gap < best_diff:
        best_k = k
        best_diff = gap
return best_k, best_diff
```

Chalo `4 -2 7 1 -3 5` par haath se chalate hain. Pehle total: `4 - 2 + 7 + 1 - 3 + 5 = 12`. Ab loop, `k = 1` se shuru karke:

- `k = 1`: `left = 0 + 4 = 4`, `right = 12 - 4 = 8`, `gap = 4`. Pehla bantwara, to `best_k = 1`, `best_diff = 4`.
- `k = 2`: `left = 4 - 2 = 2`, `right = 10`, `gap = 8`. `8 < 4`? Nahi.
- `k = 3`: `left = 2 + 7 = 9`, `right = 3`, `gap = 6`. Nahi.
- `k = 4`: `left = 10`, `right = 2`, `gap = 8`. Nahi.
- `k = 5`: `left = 10 - 3 = 7`, `right = 5`, `gap = 2`. `2 < 4`? Haan: `best_k = 5`, `best_diff = 2`.

Function `5` aur `2` wapas deta hai. Brute force jaisa hi, paanch poore sums ki jagah paanch chhote kadmon me.

Ab tie ka niyam jaanchne ke liye doosra example, `-5 2 3 0 0`. Total `0` hai.

- `k = 1`: `left = -5`, `right = 5`, `gap = 10`. Best: `k = 1`.
- `k = 2`: `left = -3`, `right = 3`, `gap = 6`. Behtar: `k = 2`.
- `k = 3`: `left = 0`, `right = 0`, `gap = 0`. Behtar: `k = 3`.
- `k = 4`: `left = 0`, `right = 0`, `gap = 0`. `0 < 0`? **Nahi**, to `k = 3` bana rehta hai.

Hum `3 0` print karte hain, jaisa expected hai.

Ek galat raasta jo dekhna chahiye: chalta hua sum likhne ke baad loop ko "poora" banane ka mann karta hai, `k = 0` se `k = n` tak, `k = 0` ke liye `best_diff = |total|` se shuru karke. `-5 2 3 0 0` par total `0` hai, to `k = 0` ko turant difference `0` mil jaata hai aur use koi hara nahi sakta. Code `0 0` print karta hai: Raghav ko kuch nahi, Sohan ko sab kuch, aur "barabar" bantwara bantwara hi nahi. **Seekh: jab samasya kahe "har hissa non-empty", to wo range seedhe loop me likho, aur ek aisa case test karo jahan khaali bantwara perfect dikhe.**

> **Note:** Ek chhota sa rewrite yahi baat ek formula me dikhata hai: `left - right = left - (total - left) = 2·left - total`. To difference `|2·left - total|` hai. Hume wo prefix sum `left` chahiye jo total ke aadhe ke sabse paas ho. Equation me likhna achhi aadat hai: isse aksar dikh jaata hai ki asal me kya zaroori hai.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya total loop se pehle **ek baar** nikla? Haan.
- Kya loop `k = 1` se `k = n - 1` tak chalta hai? Haan: `for (int k = 1; k < n; k++)`.
- Kya `left` me `a[k - 1]` judta hai, Raghav ke hisse ki aakhri dukaan? Haan. `k = 1` ke liye wo `a[0]` hai.
- Kya tulna strict hai, `gap < bestDiff`? Haan, isliye ties chhota `k` rakhte hain.
- Kya best pehle asli bantware, `k == 1`, se shuru hota hai? Haan.
- Kya `total`, `left`, `right`, `gap` aur `bestDiff` 64-bit hain? Haan.
- C++ me kya `bestK` aur `bestDiff` par `&` hai, taaki `main` unhe dekhe? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

> **Note:** Tez version likhne ke baad brute force ko sambhaal kar rakho. Dono ko bahut saari chhoti random lanes par chalao (paanch-chhe dukaanein, profits `-5` se `5` ke beech) aur outputs milao. Chhoti values wali chhoti lanes me tie bahut aate hain, isliye ye jaldi pakad leta hai ki kahin `<` ki jagah `<=` hai, ya loop `0` se shuru hota hai. Ek dheeme, saaf sahi program ki tez program se tulna ko **stress testing** kehte hain, aur ye wo bugs dhoondh leti hai jo haath se bane examples chook jaate hain.

## Jaancho aur seekho

Chalo pehle sample par code chalte dekhte hain: chalta hua sum, total se right hissa, aur wo pal jab best badalta hai.

[[visual:split-total-dry-run]]

### Time complexity kya hai?

Total ke liye ek pass aur `n - 1` bantwaron par ek pass, har kadam `O(1)`. To time complexity `O(n)` hai. `5·10^4` dukaanon ke liye ye `2.5·10^9` ki jagah lagbhag `10^5` simple kadam hain.

### Space complexity kya hai?

`O(1)` extra: mutthi bhar variables. List `const` reference se jaati hai, isliye copy nahi hoti.

### Dilchasp observations

- Brute force wahi jod baar-baar kar raha tha. **"Kaunsa kaam dohraaya ja raha hai?"** poochhne se `O(n²)`, `O(n)` ban gaya. Chalta hua sum **prefix sums** ki taraf pehla kadam hai, ek auzaar jo tum aage kai samasyaon me use karoge.
- "Har hissa non-empty" loop ki range `1..n-1` ban gaya. Statement ke niyam aksar loop ki **seemaayein** ban jaate hain.
- Tie ka niyam ek character ban gaya: `<=` ki jagah `<`. Chhote symbols bade niyam uthate hain.
- Do jawab function se ek saath nikle. C++ references aur Java array ek hi kaam karte hain: function dono nikaalta hai, aur `main` ko dono milte hain.
- Negative profits ne "difference badhne lage to ruk jao" wala idea khatam kar diya. Sirf positive values ke saath difference pehle girta hai aur phir badhta hai, aur hum jaldi ruk sakte the; negatives ke saath wo kai baar upar-neeche ho sakta hai.

### Aam galtiyan

- Har `k` ke liye dono sums phir se nikaalna. Sahi, par `O(n²)` aur bahut dheema.
- `k` ko `0` ya `n` hone dena. Ek bhai ko koi dukaan nahi milti.
- `<=` lagana. Tie par **aakhri** best `k` jeetta hai.
- `best_diff` ko `0` se shuru karna. Kuch bhi kabhi strictly chhota nahi hota, isliye jab bhi asli best difference `0` se upar ho, jawab galat hota hai.
- Sums ko `int` me rakhna. `10^9` ki teen dukaanein hi overflow kar deti hain.
- `a[k - 1]` ki jagah `a[k]` jodna. Tab Raghav ke hisse me ek dukaan zyada ho jaati hai.

### Edge cases jo hamare tests jaanchte hain

Do dukaanein, sirf nuksaan wali lanes, aisi lanes jinka sum `0` hai (jahan `k = 0` perfect dikhta), har bantwara barabar (saare zero, ya dono siron par ek badi dukaan aur beech me zero), sabse achha bantwara pehla, sabse achha bantwara aakhri, mirror lanes jahan beech perfect hai, 2^31 − 1 se bahut upar ke sums, aur `5·10^4` dukaanon wali lambi lanes.

### Related problems

- `sum-and-count-even`: wahi "ek function, do jawab" pattern, ek pass me.
- `min-and-max-together`: phir do jawab, "best ko asli value se shuru karo" niyam ke saath.
- `before-and-after-change`: ek function jo caller ka array badalta hai, phir doosra function jo do jawab lautata hai.

### Interview follow-ups

- "Aisa prefix aur suffix baanto jahan left sum right sum se zyada na ho, aur jitna ho sake utna bada ho." Wahi loop, andar alag jaanch.
- "Kai lanes ka jawab do, ya ek lane par kai queries." Chalte sums ko ek array `prefix[k]` me rakho, taaki kisi bhi hisse ka sum ek ghataav ho. Yahi prefix-sum array hai.
- "Agar bhai koi bhi dukaanein le sakein, sirf prefix nahi?" Tab ye ek alag, kaafi mushkil samasya hai (subset sums). Ye pehchaanna ki "bagal-bagal" wala niyam ise aasan banata hai, jawab ka hissa hai.

**Reflection naye idea ko purane se jodta hai: chalta hua sum wahi "running total rakho" wala loop hai jo tum pehle se jaante ho, aur right hissa bas total minus wo hai jo tum dekh chuke ho.**
