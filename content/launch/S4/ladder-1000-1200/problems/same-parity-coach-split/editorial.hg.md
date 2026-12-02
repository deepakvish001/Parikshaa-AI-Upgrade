## Samasya

**`n` students aur `k` coaches diye hain. Students ko aise baanto ki har coach ko kam se kam 1 student mile aur saari `k` counts odd hon, ya saari `k` counts even hon. Aisa 1 baantwara print karo, ya `NO` agar koi nahi hai. `t` trips hain.**

```
Input:
4
10 3
9 3
8 5
5 1

Output:
YES
2 2 6
YES
1 1 7
NO
YES
5
```

3 coaches me 10 students ke liye 3 odd counts kabhi jud kar 10 nahi ban sakti, par 2, 2 aur 6 ban sakti hain. 5 coaches me 8 students ke liye koi bhi tarah kaam nahi karti, to hum `NO` print karte hain.

## Samasya samjho

Ye "kuch banao" wali problem hai: hum 1 number compute nahi karte, ek baantwara banate hain. Aisi problems ke 2 hisse hote hain, aur unhe alag rakhna madad karta hai:

1. **Kab mumkin hai?** Hume ek exact shart chahiye, kyunki baantwara hone par `NO` print karna galat hai, aur toota hua baantwara print karna bhi galat hai.
2. **Agar mumkin hai, to 1 baantwara kaise banayein?** Koi bhi sahi baantwara maana jaata hai, to hum sabse aasaan wala chun sakte hain.

Baantwara sahi kab hai:

- **Theek `k` numbers**, har coach ka 1.
- **Har number kam se kam 1 hai.** Koi coach khaali nahi chalta.
- **Unka jod `n` hai.** Har student safar karta hai.
- **Wo saare odd hain, ya saare even.** Mel nahi.

Output kaisa dikhta hai: `YES` aur phir agli line par `k` counts, ya bas `NO`. Kyunki kai baantware sahi ho sakte hain, judge ek checker use karta hai jo ye 4 niyam test karta hai, koi fixed expected text nahi.

Hal ka dhaancha, hal jaanne se pehle:

```
for each trip: try an all-odd split -> else try an all-even split -> else print NO
```

### Input ke baare me sawaal

- Kitni trips? **1000 tak.**
- Kitne students? **1 se 10^9 tak.** To hum har baantwara nahi aazma sakte, `n` tak loop bhi nahi chala sakte.
- Kitne coaches? **1 se 100 tak.** To har trip par `k` numbers print karna sasta hai: kul zyada se zyada 1000 · 100 = 10^5 numbers.
- Kya `n` `k` se chhota ho sakta hai? **Haan.** Tab koi coach khaali rahega, to jawab `NO` hi hona chahiye.

### Output ke baare me sawaal

- Kya kai jawab sahi ho sakte hain? **Haan.** 3 coaches me 9 students ke liye `1 1 7`, `3 3 3` aur `1 3 5` sab theek hain. Koi ek print karo.
- Kya 0 count allowed hai? **Nahi.** 0 even hai, to lubhaata hai, par har coach ko kam se kam 1 student chahiye.
- Kya akela coach hamesha chalta hai? **Haan.** `k = 1` ke saath akela baantwara `n` khud hai, aur 1 number apne aap saare odd ya saare even hai.

> **Note:** Constructive problem me pehle "mumkin" ki exact shart dhoondho, phir sabse saral construction chuno jise tum saabit kar sako. 3 ya 4 chhote cases par shart ko haath se test karna zyaadatar bugs ko code banne se pehle pakad leta hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Statement kabhi nahi batata ki kaunsa tool use karna hai. Clues: **"saare odd ya saare even"** **parity** ka sawaal hai, number ki sabse neeche wali bit. Aur **"koi bhi sahi baantwara print karo"** batata hai ki ye constructive problem hai: hume sirf 1 jawab chahiye jo saabit kar sakein, sabse accha nahi. Parity number ki sabse neeche wali bit hai, S4 ke bit manipulation basics chapter se, aur "koi bhi sahi jawab" S4 ka constructive basics chapter hai.

Chalo pehle examples nikaalte hain.

**Example 1:** `n = 10, k = 3` → `2 2 6`.

**Kyun ye example?** Saare-odd baantwara namumkin hai, aur saare-even chalta hai. Jo hal sirf odd aazmata hai wo yahan fail hota hai.

**Example 2:** `n = 9, k = 3` → `1 1 7`.

**Kyun ye example?** Ab saare-odd baantwara chalta hai. Saare-even namumkin hai, kyunki 3 even numbers ka jod even hota hai, aur 9 odd hai.

**Example 3:** `n = 8, k = 5` → `NO`.

**Kyun ye example?** Ye wo case hai jahan dono fail hote hain, 2 alag kaarano se. Saare odd parity se fail hota hai: 5 odd numbers ka jod odd hota hai, kabhi 8 nahi. Saare even size se fail hota hai: 5 even counts, har ek kam se kam 2, ko kam se kam 10 students chahiye, aur sirf 8 hain.

Chalo index 0 se shuru karke parity ke baare me sochte hain. Har odd number "even + 1" hai. To `k` odd numbers ka jod "even + `k`" hai, aur uski parity `k` ki parity hai. `k` even numbers ka jod hamesha even hai.

Observations:

- **Saare odd ke liye `n` aur `k` ki parity same honi chahiye.** Kyunki `k` odd numbers ka jod `k` ki parity wala number hai. Doosre shabdon me, `n - k` even hona chahiye.
- **Saare odd ko `n ≥ k` bhi chahiye.** Sabse chhoti odd count 1 hai, to `k` coaches ko kam se kam `k` students chahiye.
- **Saare even ke liye `n` even hona chahiye.** Even numbers ka koi bhi jod even hai.
- **Saare even ko `n ≥ 2k` bhi chahiye.** Sabse chhoti positive even count 2 hai, to `k` coaches ko kam se kam `2k` students chahiye.
- **Ye shartein kaafi hain.** Agar `n ≥ k` aur `n - k` even hai, to `1, 1, ..., 1, n - (k - 1)` chalta hai: aakhri count `n - k + 1` hai, jo odd hai (even + 1) aur kam se kam 1. Agar `n ≥ 2k` aur `n` even hai, to `2, 2, ..., 2, n - 2(k - 1)` chalta hai: aakhri count even hai aur kam se kam 2.

Chalo in niyamon se 3 examples check karte hain:

- `10, 3`: `10 - 3 = 7` odd hai, to saare odd fail. `10` even hai aur `10 ≥ 6`, to saare even chalta hai: `2 2 6`.
- `9, 3`: `9 - 3 = 6` even hai aur `9 ≥ 3`, to saare odd chalta hai: `1 1 7`.
- `8, 5`: `8 - 5 = 3` odd hai, to saare odd fail. `8` even hai par `8 < 10`, to saare even fail. `NO`.

Ek chhoti table pattern ko aasaani se dikhaati hai. `k = 2` coaches ke saath: `n = 1` `NO` hai (bahut kam students), `n = 2` deta hai `1 1`, `n = 3` `NO` hai, `n = 4` deta hai `1 3`, `n = 5` `NO` hai aur `n = 6` deta hai `1 5`. Har odd `n` fail hota hai, chahe kitna bhi bada ho, kyunki same parity ke 2 numbers ka jod hamesha even hota hai. `k = 3` coaches ke saath: `n = 3` deta hai `1 1 1`, `n = 4` `NO` hai, `n = 5` deta hai `1 1 3`, `n = 6` deta hai `2 2 2`, `n = 7` deta hai `1 1 5` aur `n = 8` deta hai `2 2 4`. `n = 6 = 2k` se aage `k = 3` ke liye har `n` chalta hai. To tasveer ye hai: `2k` se neeche sirf odd tarah madad kar sakti hai, aur `2k` se aage even `n` hamesha chalta hai, jabki odd `n` tabhi chalta hai jab `k` bhi odd ho.

### Brute force

Seedha sahi tareeka ek khoj hai. 1 tarah (odd ya even) ke liye, `can[j][s]` batata hai ki kya `j` coaches us tarah ki counts ke saath theek `s` students rakh sakte hain. Tab

```
can[0][0] = true
can[j][s] = true if some allowed count v (v <= s) has can[j - 1][s - v] = true
```

Agar `can[k][n]` true hai, to `(k, n)` se peeche chalo: koi bhi `v` jo chala use chuno, ek coach ko do, aur `(k - 1, n - v)` se aage badho. Ye bina kisi parity soch ke sahi baantwara banata hai, to ye hamare formula ki acchi jaanch hai.

Ye kitna dheema hai? Table me `k · n` cells hain, aur har cell `n / 2` tak values aazmata hai, to lagbhag `k · n^2 / 2` kadam. `n = 10^9` ke saath ye bekaar hai: akeli table ko bhi 10^11 cells chahiye. Hamara `brute.py` ise chhote numbers par chalata hai. Bade `n` ke liye wo pehle `n` ko ek even maatra se lagbhag 300 tak chhota karta hai (1 coach me 2 students jodna us coach ki parity kabhi nahi badalta, aur 300 pehle hi `2k` se zyada hai), aur hataaye gaye students aakhri coach ko waapas deta hai. Isse brute force har us test par imaandaar rehta hai jo wo check karta hai.

### Optimal

Observations ko code me badlo. Har trip ke liye:

1. `left_odd = n - (k - 1)` nikaalo, jo aakhri coach ko milta hai jab `k - 1` coaches har ek 1 le lein. Agar `left_odd ≥ 1` aur `left_odd` odd hai, to `YES` print karo, phir `k - 1` ones aur `left_odd`.
2. Warna `left_even = n - 2(k - 1)` nikaalo, jo aakhri coach ko milta hai jab `k - 1` coaches har ek 2 le lein. Agar `left_even ≥ 2` aur `left_even` even hai, to `YES` print karo, phir `k - 1` twos aur `left_even`.
3. Warna `NO` print karo.

Ye 2 checks upar ki sharton jaise kyun hain: `left_odd ≥ 1` ka matlab `n ≥ k`, aur `left_odd` odd ka matlab `n - k + 1` odd, yaani `n - k` even. `left_even ≥ 2` ka matlab `n ≥ 2k`, aur `left_even` even ka matlab `n` even, kyunki `2(k - 1)` even hai. To hum theek sahi shartein check karte hain, aur jo numbers print karte hain wahi saboot hain.

Chalo samples ka Example 2, trip `12 6`, chalaate hain:

- `left_odd = 12 - 5 = 7`. Ye kam se kam 1 aur odd hai. `YES` aur `1 1 1 1 1 7` print karo.

Even baantwara `2 2 2 2 2 2` bhi sahi hai, aur checker use maan leta. Hum odd pehle sirf isliye aazmate hain kyunki wo hamare code me pehle aata hai.

Aur trip `3 5`:

- `left_odd = 3 - 4 = -1`. 1 se kam: fail.
- `left_even = 3 - 8 = -5`. 2 se kam: fail.
- `NO` print karo.

**Ye sahi kyun hai?** Agar hamara program `YES` print karta hai, to print hui counts ek parity ke `k` positive numbers hain jinka jod `n` hai: `(k - 1) · 1 + (n - k + 1) = n` aur `(k - 1) · 2 + (n - 2k + 2) = n`. Agar hamara program `NO` print karta hai, to `n < k` ya `n - k` odd hai, to koi saare-odd baantwara nahi (parity tark aur "kam se kam 1" seema se), aur `n < 2k` ya `n` odd hai, to koi saare-even baantwara nahi (parity tark aur "kam se kam 2" seema se). To `NO` sirf tab print hota hai jab kuch kaam na kare.

Ab lubhaane wale galat mod.

Pehla hai sirf saare-odd baantwara aazmana. Kai learners pehle "odd" dekhte hain, wo case hal karte hain, aur baaki me `NO` print karte hain. Trip `9 3` par ye chalta hai. **Par ye galat jawab deta hai!** `10 3` par odd baantwara fail hota hai, aur program `NO` print karta hai, jabki `2 2 6` theek hai. Seekh: jab statement kehta hai "ye **ya** wo", to dono shaakhaon ko apna check chahiye.

Doosra galat mod even case ki seema hai. Learner "`n` even hai aur `n ≥ k`" check karta hai, odd case se seema copy karke. `8 5` par program `2 2 2 2 0` print karta hai. Wo aakhri coach khaali hai, jo niyam mana karte hain. Seema is tarah ki sabse chhoti count se aani chahiye: even ke liye 2, to `n ≥ 2k`.

> **Note:** "Har hissa kam se kam `m`" ke liye total kam se kam `k · m` hona chahiye. `m` ki value hisse ki tarah ke saath badalti hai: kisi bhi positive count ke liye 1, odd counts ke liye 1, positive even counts ke liye 2. Seema sabse chhote legal hisse se check karo, aadat se 1 se nahi.

Teesra galat mod size ke bina parity hai. "`n` aur `k` ki parity same hai, to saare odd chalta hai" poora lagta hai. Par `3 5` ke liye ye `1 1 1 1 -1` print karta hai. Parity zaroori shart hai, kaafi nahi: har coach ko phir bhi 1 student chahiye.

**C++: odd aazmao, phir even, phir NO.**

```cpp
long long left_odd = n - (k - 1);
if (left_odd >= 1 && left_odd % 2 == 1) {
    cout << "YES\n";
    for (int i = 0; i < k - 1; i++) cout << 1 << " ";
    cout << left_odd << "\n";
    continue;
}
long long left_even = n - 2 * (k - 1);
if (left_even >= 2 && left_even % 2 == 0) {
    cout << "YES\n";
    for (int i = 0; i < k - 1; i++) cout << 2 << " ";
    cout << left_even << "\n";
} else {
    cout << "NO\n";
}
```

`left_odd % 2 == 1` test yahan sirf isliye safe hai kyunki humne usi shart me pehle `left_odd >= 1` check kiya. C++ aur Java me negative number ka `%` negative ya 0 hota hai (division zero ki taraf jaata hai), to `-3 % 2` `-1` hai, 1 nahi. "Odd" ko `% 2 != 0` se test karna safe aadat hogi.

**Java: wahi, tez output ke liye `StringBuilder` ke saath.**

```java
long leftOdd = n - (k - 1);
if (leftOdd >= 1 && leftOdd % 2 == 1) {
    out.append("YES\n");
    for (int i = 0; i < k - 1; i++) out.append("1 ");
    out.append(leftOdd).append('\n');
    continue;
}
long leftEven = n - 2L * (k - 1);
if (leftEven >= 2 && leftEven % 2 == 0) {
    out.append("YES\n");
    for (int i = 0; i < k - 1; i++) out.append("2 ");
    out.append(leftEven).append('\n');
} else {
    out.append("NO\n");
}
```

## Code likho

Pehle sanity checks:

- Kya program dono tarah aazmata hai, odd aur even?
- Kya odd ki seema `n ≥ k` hai aur even ki seema `n ≥ 2k`?
- Kya har print hui count kam se kam 1 hai?
- Kya theek `k` counts print hoti hain, aur kya unka jod `n` hai?
- Kya `YES` apni line par hai aur counts agli line par?

[[code-tabs]]

Saare 5 programs pehle `k - 1` ones ke saath saare-odd baantwara aazmate hain, phir `k - 1` twos ke saath saare-even, aur dono fail hon to `NO` print karte hain. 10^9 tak ka `n` `int` me aata hai, par programs phir bhi `n` aur bache hue ke liye 64-bit values use karte hain, taaki koi ghataav chaunka na sake. Java aur Python poora output pehle banate hain aur ek baar print karte hain.

## Jaancho aur seekho

Chalo code ko pehle sample par chalaate hain aur dekhte hain ki har trip apni 2 tarah kaise aazmati hai.

[[visual:coach-split-dry-run]]

`10 3` ke liye odd koshish 8 chhodti hai, ek even number, to wo even koshish par jaata hai, jo 6 chhodti hai. `8 5` ke liye dono koshishein fail hoti hain: 4 even hai, aur 0 bahut chhota.

**Time complexity:** har trip par O(k), bas counts print karne ke liye. Kul O(t · k), zyada se zyada 10^5 numbers.

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Jod ki parity sirf is par nirbhar hai ki usme kitne odd terms hain.** `k` odd numbers ki parity `k` ki hai.
- **Yahan "mumkin" ko 2 checks chahiye: parity aur size.** Akeli parity khaali coaches chhod deti hai, akela size odd totals chhod deta hai.
- **Sabse aasaan construction sabse chhote legal hisse use karta hai.** `k - 1` coaches ko minimum do aur baaki aakhri ko; agar ye fail hota hai, to us tarah ka kuch bhi kaam nahi karta.
- **Koi bhi sahi jawab matlab checker.** Humne apna output usi checker se test kiya jo judge use karta hai.

Humne kaise test kiya:

- Brute force ne, ek table khoj jo parity ke baare me kuch nahi jaanti, har chhota test check kiya.
- `10 3` jaisi trips "sirf odd" pakadti hain.
- `8 5` aur `4 3` jaisi trips even ki seema `n ≥ k` pakadti hain.
- `n < k` wali trips, jaise `3 5` aur `99 100`, "sirf parity" pakadti hain.
- Theek `n = 2k` wali trips, jaise `198 99`, even seema ko doosri taraf se check karti hain.
- 10^9 ke paas `n` aur `k = 100` wali trips output ka size aur 64-bit bache hue check karti hain.

Aam galtiyan:

- **Sirf 1 tarah aazmana.** Statement "ya" kehta hai, to dono tarah ko check chahiye.
- **Even case ke liye `n ≥ k` use karna.** Ye seema me off-by-one hai, stage ki off-by-one-in-a-window galti ka hi parivaar: sabse chhota even hissa 2 hai, 1 nahi.
- **Size ke bina parity.** Negative ya 0 aakhri count nikal jaati hai.
- **C++ ya Java me negative number par `% 2 == 1`** false deta hai, kyunki negatives ke liye `/` aur `%` zero ki taraf jaate hain, jo stage ki 10 aam galtiyon me se ek hai. Pehle size check karo, ya `% 2 != 0` test karo.
- **Counts ko `YES` wali line par hi print karna.** Format unhe agli line par rakhta hai.

Is ladder ki related problems: `and-beats-xor-pairs` (jahan sabse oonchi bit sab tay karti hai, jaise yahan sabse neeche wali) aur `double-triple-equal-scores` (ek aur "mumkin ya -1" sawaal jo us cheez se tay hota hai jo kabhi nahi badalti).

Interview follow-ups:

- **Agar counts sab alag hone chahiye?** Tab sabse chhota saare-odd baantwara `1, 3, 5, ...` hai, jiska jod `k^2` hai, aur sabse chhota saare-even `2, 4, ..., 2k`, jiska jod `k(k + 1)` hai. Wo seemaayein aur parity check karo, phir extra aakhri coach par rakho.
- **Agar har coach ki capacity `c` hoti?** Saari counts zyada se zyada `c` bhi honi chahiye. Extra ko saara aakhri coach ko dene ki jagah 2 ke kadmon me coaches par failaao.
- **Agar baantware ginne hote?** Saare odd hisson me har ek ko `2y + 1` likho; `y` ka jod `(n - k) / 2` hai, aur tareekon ki ginti ek binomial coefficient hai, stars-and-bars ginti.
- **Agar 3 tarah allowed hoti, jaise "saare 3 ke multiples"?** Wahi plan: sabse chhota legal hissa guna `k` size ki seema hai, aur kadam ke modulo baaki "parity" shart hai.
- **Agar `k` 10^9 tak hota?** Tab `k` numbers print karna bahut zyada hai; jawab chhota karke print karo, jaise "1 ke `k - 1` coaches aur `n - k + 1` ka 1 coach".

**Revision card:** saare odd ⇔ `n ≥ k` aur `n - k` even, `k - 1` ones aur baaki print karo; saare even ⇔ `n ≥ 2k` aur `n` even, `k - 1` twos aur baaki print karo; warna `NO`.

**Constructive problem me pehle exact shart dhoondho, phir jawab sabse chhote legal tukdon se banao aur baaki 1 jagah rakho.**
