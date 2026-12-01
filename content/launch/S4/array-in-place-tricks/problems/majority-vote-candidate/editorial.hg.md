## Samasya

**`n` ballots diye hain, har ek par ek membership number `v[i]` (10^9 tak). Wo number print karo jo aadhe se zyada ballots par hai (`2 · c > n`), ya `-1` agar koi number aisa nahi.**

```
Input:
7
41 17 41 41 8 41 17

Output:
41
```

Member 41 7 me se 4 ballots par hai. 4, 7 ke aadhe se zyada hai, kyunki `2 · 4 = 8 > 7`. To 41 jeetta hai.

## Samasya samjho

Turant code par mat koodo. Pehle, numbers me "aadhe se zyada" ka matlab kya hai, aur kitne vijeta ho sakte hain?

`c` votes wala candidate tab jeetta hai jab **`2 · c > n`**. Ise `2 · c` se likhne par fractions se bachte hain: `n = 7` ke saath aadha 3.5 hai, aur `c = 4` sabse chhoti jeetne wali ginti hai; `n = 6` ke saath aadha 3 hai, aur `c = 3` kaafi **nahi**, sabse chhoti jeetne wali ginti 4 hai. "Theek aadha" kabhi nahi jeetta.

**Zyada se zyada 1 candidate jeet sakta hai.** Agar 2 alag candidates dono ke paas aadhe se zyada hote, to milkar unke paas `n` se zyada ballots hote, jo namumkin hai. To jawab unique hai, aur wo ya to 1 membership number hai ya `-1`.

Wo details jo output tay karti hain:

- **Numbers labels hain, size nahi.** Ek membership number 10^9 ho sakta hai. Hum unhe kabhi jodte nahi ya index ki tarah use nahi karte. Isiliye "index as hash" wali tricks yahan fit nahi hoti, aur vote-ginne wali trick hoti hai.
- **1 ballot jeet hai.** `n = 1` ke saath akele candidate ke paas 1 vote hai aur `2 · 1 > 1`.
- **2 alag ballots tie hain.** `n = 2` aur 2 alag numbers ke saath har ek ke paas 1 vote hai, `2 · 1 = 2`, jo 2 se zyada nahi. Jawab `-1` hai.

> **Note:** Code se pehle "aadhe se zyada" ko integer test me badlo. `2 · c > n` exact hai. Integer division ke saath `c > n / 2` bhi exact hai, par `c >= n / 2` alag niyam hai, aur laaparwaahi se round kiya floating point `c > n / 2` bhi.

### Input ke baare me sawaal

- Kitne ballots? **1 se 2 · 10^5 tak.**
- Membership number kitna bada? **1 se 10^9 tak.** Ye `int` me aata hai, par array index ki tarah use karne ke liye bahut bada hai.
- Kya ballots kisi bhi order me hain? **Haan,** koi bhi order. Vijeta ke votes bikhre ho sakte hain, shuru me jhund me, ya saare ant me.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Hamesha ek output hai:** vijeta, ya `-1`.
- Kya 2 candidates jeet sakte hain? **Nahi,** jaisa upar dikhaya.
- Theek aadhe ka kya? **Jeet nahi: `-1` print karo** (jab tak kisi aur ke paas aadhe se zyada na ho, jo namumkin hai jab 1 candidate ke paas pehle se aadha hai).

Hal ka dhaancha:

```
read the ballots -> find the only possible winner -> count its real votes -> print it if 2*votes > n, else -1
```

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `41 17 41 41 8 41 17` → `41`.

**Kyun ye example?** Vijeta ke paas 7 me se 4 votes hain, 7 ke liye sabse chhoti sambhav majority, aur uske votes doosron ke saath mile hue hain. Ye wo case hai jo har tareeke ko sahi karna hi hai.

**Example 2:** `5 5 7 5 7 7` → `-1`.

**Kyun ye example?** 2 candidates ke paas theek aadha-aadha hai. Jo program "aadha ya zyada" maanta hai wo 5 print karta hai. Jo program check chhod deta hai wo bhi ek number print karta hai, jaise hum dekhenge. Sahi jawab `-1` hai.

**Example 3:** `1000000000 3 1000000000 3 1000000000` → `1000000000`.

**Kyun ye example?** Membership numbers bahut bade hain, to tum number se indexed counts ka array nahi bana sakte. Aur vijeta ke votes ek doosre candidate ke votes ke saath baari-baari aate hain.

Chalo Example 1 par index 0 se shuru karte hain aur haath se ginte hain: 41 indexes 0, 2, 3 aur 5 par hai, to 4 baar. 17 1 aur 6 par hai, 2 baar. 8 ek baar hai. Sirf 41 `2 · c > 7` paas karta hai.

Yahi shabdon me brute force hai: har candidate ke liye uske votes gino.

Observations:

- **Zyada se zyada 1 vijeta hai,** to hume saari ginti nahi chahiye. Hume sirf 1 candidate dhoondh kar use check karna hai.
- **Vijeta ke votes baaki saare votes milakar se zyada hain.** Agar 41 ke paas 4 votes hain, to baaki sab ke paas milakar sirf 3. Yahi key fact hai.
- **Theek aadha ek jaal hai.** Ye wo case hai jahan "baaki sab se zyada" ek tie se fail hota hai.

### Brute force

Sabse seedha tareeka har ballot ke candidate ko poori list par ginta hai.

```
for i = 0 to n - 1:
    c = 0
    for j = 0 to n - 1:
        if v[j] == v[i]: c += 1
    if 2 * c > n: print v[i]; stop
print -1
```

Ye saaf taur par sahi hai: agar vijeta hai, to uska pehla ballot aata hai, uski ginti check hoti hai, aur wo print hota hai. Agar vijeta nahi, to har ginti fail hoti hai aur `-1` print hota hai.

Ye kitna dheema hai? Jab koi vijeta nahi, `n` me se har ballot saare `n` ballots par ginta hai: `n^2` comparisons. `n = 2 · 10^5` ke liye ye **4 · 10^10 comparisons** hain. Computer ek second me lagbhag 10^8 se 10^9 seedhe kadam karta hai, to isme kai seconds lagte hain, jabki limit 1 se 2 seconds hai. Hamare tests me 2 · 10^5 ballots hain bina vijeta ke, aur aise bhi jahan vijeta ke saare votes ant me hain, to ye idea sach me time out hota hai.

Behtar idea **hash map** hai: har number ginne ke liye 1 pass, phir sabse badi ginti check karo. Ye O(n) time aur O(n) extra space hai, aur pass hota hai. `brute.py` bhi yahi karta hai (Python ke `Counter` se), kyunki ye seedha aur saaf sahi hai. Ballots sort karke runs ginna bhi chalta hai, O(n log n) me. Example 2 par map `{5: 3, 7: 3}` banta hai. Leader ke paas 3 votes hain, aur `2 · 3 = 6` 6 se zyada nahi, to jawab `-1` hai. Dhyaan do ki map version ko bhi wahi strict test chahiye: "theek aadha" wali galti is baat par depend nahi karti ki tum kaunsa tareeka chunte ho.

> **Note:** Extra-memory map version yahan accept hota hai; tests tumhari memory nahi dekh sakte. Is chapter ka, aur interview sawaal ka, point neeche wala O(1)-space idea hai. Agar interviewer kahe "ab map ke bina", to ye vote-cancel wali trick ka ishaara hai.

### Optimal

Ye rahi trick, **Boyer-Moore vote**. Socho ballots ek hall me log hain. Har vo insaan jo ek candidate ko support karta hai, kisi alag candidate ke supporter ke saath jodi banata hai, aur dono hall chhod dete hain. Ye tab tak dohrao jab tak alag pasand wale 2 log na bachen. Hall me kaun reh sakta hai?

Agar 41 ke paas aadhe se zyada votes hain, to 41 ke supporters baaki sab milakar se zyada hain. Jaane wali har jodi 41 ke **zyada se zyada 1** supporter ko le jaati hai. To agar har doosra insaan 41 ke kisi supporter ke saath jodi banakar chala jaaye, tab bhi 41 ke kuch supporters bache rehte hain. **Asli majority hamesha bachti hai.**

Ye jodi banana hum left se right padhte hue 2 variables se kar sakte hain:

- `cand`, wo candidate jiske supporters abhi "khade" hain;
- `count`, unme se kitne khade hain aur abhi jodi nahi bani.

Har ballot `x` ke liye:

- agar `count == 0`, koi khada nahi: `x` candidate banta hai, `count = 1`;
- warna agar `x == cand`, 1 aur supporter khada hota hai: `count += 1`;
- warna `x` 1 khade supporter ke saath jodi banata hai aur dono jaate hain: `count -= 1`.

Chalo Example 1 index 0 se chalaate hain:

- index 0, 41: count 0 tha, to `cand = 41`, `count = 1`.
- index 1, 17: alag, `count = 0`.
- index 2, 41: count 0 hai, to phir `cand = 41`, `count = 1`.
- index 3, 41: same, `count = 2`.
- index 4, 8: alag, `count = 1`.
- index 5, 41: same, `count = 2`.
- index 6, 17: alag, `count = 1`.

Bacha hua 41 hai.

Example 3 dikhata hai ki counter ek se zyada baar 0 tak girta hai. Ballots `1000000000 3 1000000000 3 1000000000`: index 0 `cand = 1000000000, count = 1` banata hai; index 1 (3) use 0 tak cancel karta hai; index 2 phir `cand = 1000000000, count = 1` se shuru karta hai; index 3 0 tak cancel karta hai; index 4 phir shuru karta hai, `count = 1`. Bacha hua 1000000000 hai, aur uske paas 5 me se 3 asli votes hain.

**Jab `count` 0 ho to naye sire se shuru karna safe kyun hai?** Us pal tak padhe gaye ballots poori tarah alag votes ki jodiyon me bant jaate hain. Aise prefix me kisi candidate ke paas aadhe se zyada nahi ho sakta: har jodi me uska zyada se zyada 1 vote hai. To agar kisi candidate ke paas saare `n` ballots ka aadhe se zyada hai, to prefix me uske paas zyada se zyada aadha hai, aur isliye **baaki hisse me aadhe se zyada**. Baaki hissa theek wahi hai jo algorithm aage padhta hai, naye sire se. Har 0 par yahi tark dohraata hai, to poori list ka vijeta aakhri naye hisse ka vijeta hai, aur wo hissa use `cand` banakar khatam hota hai.

Reset me hi ek chhoti chook chhupi hai. Agar tum `cand = x` likho par `count = 1` bhool jao, to `count` 0 hi rehta hai, har ballot candidate badal deta hai, aur bacha hua bas aakhri ballot hai. Example 1 par aakhri ballot 17 hai, doosra pass 2 votes ginta hai, aur program `-1` print karta hai jabki 41 jeeta tha. Verify pass ke saath bug ek gaayab vijeta ban jaata hai; uske bina, ek random vijeta.

Ab sabse zaroori hissa, aur pehla galat mod. Learner bache hue ko dekhta hai aur print kar deta hai. Example 1 par ye 41 print karta hai, sahi. **Par ye galat jawab deta hai!** Upar wala tark kehta hai "agar majority hai, to wo bachti hai". Wo ye nahi kehta ki "bacha hua majority hai". Example 2, `5 5 7 5 7 7`, chalao: `cand = 5, count = 1`; 5: `count = 2`; 7: `count = 1`; 5: `count = 2`; 7: `count = 1`; 7: `count = 0`. Survivor variable abhi bhi 5 kehta hai (count 0 ke saath), aur 5 ke paas 6 me se sirf 3 votes hain. Ya `9 9 1 2 3` lo: bacha hua 3 hai, jiske paas 1 vote hai. Seekh: **bacha hua sirf ek candidate hai. Doosre pass ko uske asli votes ginne honge.**

To poore algorithm me 2 passes hain:

1. `cand` paane ke liye Boyer-Moore vote.
2. Gino kitne ballots `cand` ke barabar hain. Agar `2 · votes > n`, to `cand` print karo; warna `-1` print karo.

**Ye sahi kyun hai?** Agar vijeta hai, to pass 1 `cand` ko usi ke barabar chhodta hai (wo jodi banane me bach jaata hai), aur pass 2 `2 · votes > n` pakka karta hai. Agar vijeta nahi, to `cand` jo bhi ho, uski asli ginti test me fail hoti hai, aur hum `-1` print karte hain. Dono case cover hain, aur doosra pass sirf O(n) leta hai.

Doosra galat mod comparison hai. `2 * votes >= n`, ya `votes >= n / 2`, likhna theek aadhe ko maan leta hai. Example 2 par bache hue 5 ke paas 6 me se 3 votes hain, `2 · 3 >= 6` true hai, aur program 5 print karta hai. Niyam "aadhe se zyada" kehta hai, to test strict hona chahiye.

**C++: 2 passes, O(1) extra space.**

```cpp
int cand = 0, count = 0;
for (int i = 0; i < n; i++) {
    int x = v[i];
    if (count == 0) { cand = x; count = 1; }
    else if (x == cand) count++;
    else count--;
}
int votes = 0;
for (int x : v)
    if (x == cand) votes++;
int ans = (2LL * votes > n) ? cand : -1;
cout << ans << "\n";
```

Hum ballots `vector` me rakhte hain kyunki pass 2 ko wo phir chahiye. Wo vector khud input hai; algorithm sirf 3 integers jodta hai. `2LL * votes` kisi bhi size ke liye safe hai, haalaanki yahan `2 · 2 · 10^5` waise bhi `int` me aata hai.

**Java: wahi.**

```java
int cand = 0, count = 0;
for (int i = 0; i < n; i++) {
    int x = v[i];
    if (count == 0) { cand = x; count = 1; }
    else if (x == cand) count++;
    else count--;
}
int votes = 0;
for (int x : v)
    if (x == cand) votes++;
int ans = (2L * votes > n) ? cand : -1;
System.out.println(ans);
```

10^9 tak ke membership numbers `int` me aate hain (limit lagbhag 2.1 · 10^9 hai), to `in.nextInt()` theek hai.

## Code likho

Submit karne se pehle sanity checks:

- Jab `count` 0 ho, kya tum `cand = x` **aur** `count = 1` set karte ho?
- Kya ek doosra pass hai jo `cand` ke asli votes ginta hai?
- Kya aakhri test strict hai, `2 · votes > n`?
- Kya koi na jeete to tum `-1` print karte ho, 0 nahi?
- Kya tum pass 2 ke liye ballots rakhte ho (ya phir padhte ho)?

[[code-tabs]]

Saare 5 programs vote pass chalaate hain, phir counting pass, aur bache hue ko tabhi print karte hain jab uske paas aadhe se zyada ho. Java 2 · 10^5 numbers `In` reader se padhta hai. JavaScript tokens ko strings rakhta hai aur ginte waqt har ek ko number me badalta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur counter ko chadhte-girte dekhte hain.

[[visual:majority-vote-dry-run]]

Counter ek baar 0 chhoota hai, pehle 17 ke baad, aur 41 turant phir liya jaata hai. Bacha hua 41 phir 7 me se 4 votes ke saath check paas karta hai.

**Time complexity:** O(n). Pass 1 aur pass 2 dono `n` ballots ek-ek baar padhte hain, to `n = 2 · 10^5` ke liye lagbhag 4 · 10^5 kadam, jabki brute force ke 4 · 10^10.

**Space complexity:** O(1) extra, bas `cand`, `count` aur `votes`. Hash map version O(n) extra hai.

Dilchasp observations:

- **Jodon me cancel karna majority ko kabhi khatam nahi karta.** Har jodi uska zyada se zyada 1 vote hatati hai, aur uske paas baaki sab milakar se zyada votes hain.
- **Bacha hua candidate hai, jawab nahi.** "Agar majority hai, to wo bachti hai" ek taraf ka vaada hai.
- **`count` kai baar 0 chhoo sakta hai.** Har baar agla ballot naye sire se shuru karta hai, aur ye theek hai: pehle wala hissa poora cancel ho chuka.
- **Theek aadha seema hai.** `n` even ho to `n / 2` votes wala candidate pass 1 me bach sakta hai aur phir bhi pass 2 me haar sakta hai.
- **Yahi idea `n / 3` tak badhta hai.** `n / 3` se zyada votes zyada se zyada 2 values ke ho sakte hain, to 2 candidates aur 2 counters rakho; `majority-third-votes` dekho.

Humne kaise test kiya:

- Brute force (ek `Counter`) ne har chhota test check kiya.
- Jin tests me pass 1 ke bache hue ke paas majority nahi, jaise `9 9 1 2 3`, aur lambe tests jahan lagbhag-vijeta ke votes ant me aate hain, wo gaayab verify pass ko pakadte hain.
- Jin tests me 1 candidate ke paas theek `n / 2` votes hain, wo `>=` ko pakadte hain.
- 2 · 10^5 ballots wale tests, bina vijeta ke, ya vijeta ke saare votes ant me, O(n^2) ginti se lagbhag 2 · 10^10 se 4 · 10^10 comparisons karwaate hain.
- 10^9 ke paas wale membership numbers ke tests pakka karte hain ki koi unhe index ki tarah use na kare.

Aam galtiyan:

- Doosra pass nahi.
- `2 * votes >= n` ya `votes >= n / 2`.
- `count == 0` par `cand = x` set karna par `count = 1` bhoolna.
- `-1` ki jagah 0 print karna.
- Membership number ko 10^9 size ke count array me index ki tarah use karna.

Is chapter ke related problems: `majority-third-votes` (`n / 3` se zyada votes wali saari values, 2 candidates aur 2 counters), `three-colour-flags` (chhote state ke saath ek aur one-pass walk), aur `mark-visited-rooms` (ek alag in-place trick, sign se marking).

Interview follow-ups:

- **Agar input ek stream ho jise sirf ek baar padh sako?** Pass 1 stream par O(1) memory ke saath chalta hai. Pass 2 ko doosri baar padhna chahiye; agar wo namumkin hai, to tum sirf keh sakte ho "agar majority hai, to wo `cand` hai".
- **Agar majority ki guarantee ho?** Tab verify pass chhoda ja sakta hai, aur akela pass 1 jawab hai. Interviewer se hamesha poochho ki guarantee hai ya nahi.
- **`n / k` se zyada votes ka kya?** Zyada se zyada `k - 1` values qualify karti hain. `k - 1` candidates aur counters rakho (Misra-Gries summary), phir har ek verify karo.
- **Kya sort karke kar sakte ho?** Haan: sort ke baad majority index `n / 2` par honi hi chahiye. Us value ki ginti check karo. Ye O(n log n) hai aur array badal deta hai.
- **Agar har ballot ka ek weight ho (2 maalikon wala flat 2 votes deta hai)?** 1 ki jagah weight jodo aur 1 ki jagah weight ghatao, aur jab bhaari ballot halke se mile to bacha hua aage le jao. Jodi wala tark phir bhi chalta hai, "kul weight ke aadhe se zyada" ke saath.
- **Kya ballots alag machines par baante ja sakte hain?** Har hisse par pass 1 chalao, phir (candidate, count) jodon ko usi tarah milao, aur ant me verify karo.

**Revision card:** pass 1: `count == 0` → `cand = x, count = 1`; `x == cand` → `count++`; warna `count--`. Pass 2: `cand` gino; agar `2 · votes > n` to use print karo, warna `-1`. O(n) time, O(1) space.

**Alag votes ki jodiyan banana sachchi majority ko kabhi nahi mita sakta, par ek nakli bacha hua chhod sakta hai: hamesha 1 pass me candidate dhoondho aur agle me use saabit karo.**
