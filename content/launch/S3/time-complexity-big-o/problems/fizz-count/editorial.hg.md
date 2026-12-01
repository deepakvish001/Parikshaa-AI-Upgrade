## Samasya

**Meena ki society har us flat par diya jalati hai jiska number 3 ka multiple ya 5 ka multiple hai. Har sawaal `n` ke liye print karo ki numbers 1, 2, ..., `n` me se kitne 3 ya 5 se divide hote hain.**

```
Input:
2
15
10

Output:
7
5
```

`n = 15` ke liye marked numbers hain 3, 5, 6, 9, 10, 12 aur 15. Ye 7 numbers hain. Number 15 3 aur 5 dono ka multiple hai, par wo phir bhi 1 flat hai aur use 1 diya milta hai. `n = 10` ke liye marked numbers hain 3, 5, 6, 9 aur 10, to jawab 5 hai.

Ye samasya ek aise loop ke baare me hai jo khatam nahi ho sakta. Seedha hal 1 se `n` tak chalta hai aur har number check karta hai. Par `n` 10^18 ho sakta hai. Koi computer ek second me, ya poori zindagi me, 10^18 steps nahi chalta. To hume aisa jawab chahiye jo `n` ke size par bilkul nirbhar na kare: ek formula jo `n = 15` aur `n = 10^18` dono ke liye utna hi chhota time le.

## Samasya samjho

Turant hal par mat koodo. Pehle statement dheere padho aur sawaal poochho; isse chhoti galti ka mauka kam hota hai.

> **Note:** Interview me constraint `n ≤ 10^18` ek tagda ishaara hai. Ye kehta hai "tum `n` tak loop nahi chala sakte". Ye ye bhi kehta hai "apna type check karo, aur check karo ki number kaise padhte ho".

Statement ko tod kar dekho:

- **"3 ya 5 se divide"** matlab dono me se kam se kam ek. Jo number dono se divide ho, jaise 15 ya 30, wo ek baar ginta hai, do baar nahi.
- **Hum 1 se `n` tak ke numbers ginte hain, dono sire shaamil.** Agar `n` khud 3 ya 5 ka multiple hai, to wo ginta hai.
- **Kai sawaal.** Har sawaal alag hai, aur har ek ko apni line milti hai.

Hal pata nahi, par dhaancha pata hai:

```
answer(n) = how many x in 1..n have x % 3 == 0 or x % 5 == 0
```

### Input ke sawaal

- `n` kitna bada ho sakta hai? **10^18 tak.** Ye 32-bit seema 2147483647 se upar hai, isliye `n` ko C++ me `long long` aur Java me `long` chahiye. Ye 2^53 se bhi upar hai, jo Java ke `StreamTokenizer` aur JavaScript ke liye matter karta hai, jaisa hum dekhenge.
- Kitne sawaal? **10^5 tak.** To har jawab bahut sasta hona chahiye, aur output ek string me banna chahiye.
- Kya `n` 1 ya 2 ho sakta hai? **Haan.** Tab kuch marked nahi, aur jawab 0 hai.

### Jawab ke size ke sawaal

Jawab zyada se zyada `n` hai, to agar `n` 64 bits me aata hai, to jawab bhi aata hai. Asal me ye `n` ke aadhe se thoda kam hai. `n = 10^18` ke liye ye 466666666666666667 hai. Signed 64-bit type lagbhag 9.2·10^18 tak rakhta hai, to kaafi jagah hai.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** `n = 15` → 7.

**Kyun ye example?** Ye pehla `n` hai jisme 3 aur 5 dono se divide hone wala number hai. Jo hal 15 ko do baar ginta hai wo yahan 8 print karta hai.

**Example 2:** `n = 10` → 5.

**Kyun ye example?** Yahan koi number dono se divide nahi hota, isliye 3 ke multiples (3) aur 5 ke multiples (2) ka saadha jod sanyog se sahi hai. Galat hal ye wala pass kar sakta hai. Isiliye hum kabhi sirf ek example se test nahi karte.

**Example 3:** `n = 1` → 0.

**Kyun ye example?** Ye sabse chhota input hai. 1 se 1 tak koi number 3 ya 5 ka multiple nahi. Output 0 hona chahiye, khaali line nahi.

**Example 4:** `n = 30` → 14.

**Kyun ye example?** Isme dono se divide hone wale do numbers hain, 15 aur 30. Haath se gino: 3, 5, 6, 9, 10, 12, 15, 18, 20, 21, 24, 25, 27 aur 30. Ye 14 hain. Dhyan do ki 30 15 ka double hai aur 14 7 ka double. Ise yaad rakho; ye wapas aayega.

**Example 5:** `n = 10^18` → 466666666666666667, aur `n = 10^18 − 1` → 466666666666666666.

**Kyun ye example?** Ye do values 1 se alag hain, aur inke jawab bhi. Jo program `n` ko rounding ke saath, `double` ke zariye, padhta hai, wo do lagbhag barabar numbers ko ek hi number samajhta hai, ya paas ka koi aur number. Sirf exact padhna dono ko sahi karta hai.

### Brute force

Seedha tareeka statement follow karta hai:

```
count = 0
for x = 1 to n:
    if x % 3 == 0 or x % 5 == 0:
        count = count + 1
```

Ye sahi hai. Yahi wo program hai jisse hum chhote `n` par apna formula check karte hain. Par chalo iske steps gino. Ek sawaal ke liye loop `n` baar chalta hai.

- `n = 10^6` ke liye: 10^6 steps. Turant.
- `n = 10^9` ke liye: 10^9 steps. Lagbhag 10^8 simple steps per second par lagbhag 10 seconds.
- `n = 10^18` ke liye: 10^18 steps. Ye 10^10 seconds hain, 300 saal se zyada.

Aur 10^5 sawaal ho sakte hain. Agar har `n` sirf 10^9 bhi hota, to kul 10^14 steps hote, lagbhag 10 din. Ye thoda dheema nahi hai. Ye bekaar hai, aur koi tez computer ise nahi bacha sakta.

> **Note:** Jab `n` 10^18 jitna bada ho sakta hai, to O(n) bhi bahut dheema hai. Har sawaal ke liye sirf O(1), O(log n) ya O(√n) ke vikalp bachte hain, aur √(10^18) = 10^9 10^5 sawaalon ke liye pehle hi bahut dheema hai. To intended hal lagbhag pakka O(1) ya O(log n) hai. Constraint shuru karne se pehle hi complexity bata deta hai.

To hume marked numbers ko visit kiye bina ginna hai.

### Optimal

**Kadam 1: ek number ke multiples gino.** 1..`n` me 3 ke kitne multiples hain? Wo hain 3, 6, 9, ..., 3k, jahan 3k sabse bada multiple hai jo zyada se zyada `n` hai. To `k` wo sabse bada poora number hai jiske liye `3k ≤ n`. Ye theek `floor(n / 3)` hai, jo C++ aur Java me integer division `n / 3` aur Python me `n // 3` deta hai.

`n = 10` par check karo: 3 ke multiples 3, 6 aur 9 hain, aur 10 / 3 = 3 (neeche round karke). 5 ke multiples 5 aur 10 hain, aur 10 / 5 = 2. Dono match karte hain.

Yahi niyam kisi bhi `d` ke liye chalta hai: 1..`n` me `d` ke `floor(n / d)` multiples hain.

**Koshish: dono gintiyan jodna.**

Pehla idea hai: 3 ke multiples, plus 5 ke multiples. To `n / 3 + n / 5`.

**Lekin ye galat jawab deta hai!** `n = 15` par ye 5 + 3 = 8 deta hai, par sahi jawab 7 hai. Number 15 dono lists me hai: wo 3 ka 5th multiple hai aur 5 ka 3rd multiple. To wo do baar gina gaya. `n = 30` par 15 aur 30 ke saath yahi hota hai, aur jod 10 + 6 = 16 2 zyada hai. `n = 10^18` par ye 533333333333333333 print karta hai, jo 66666666666666666 se galat hai.

Dhyan do ki `n = 10` wala sample ye bug nahi pakadta, kyunki 10 tak koi number dono lists me nahi. Isiliye achhe test set me `n = 15` hota hai.

**Kadam 2: double count theek karo.** 1..`n` me 3 ke multiples ke set ko `A` kaho, aur 5 ke multiples ke set ko `B`. Hume "A ya B" ka size chahiye. Jab hum `A` ka size aur `B` ka size jodte hain, to dono sets me jo bhi number hai wo do baar ginta hai. To hum dono sets wale numbers ek baar ghata dete hain:

`|A or B| = |A| + |B| − |A and B|`

Ise inclusion–exclusion kehte hain: dono ko shaamil karo, phir overlap ko nikaalo.

**Dono me kaunse numbers hain?** Jo number 3 aur 5 dono se divide ho wo 15 se divide hota hai, aur ulta bhi. Kyun? Agar 3 `x` ko divide karta hai aur 5 `x` ko, to `x = 3m`, aur 5 `3m` ko divide karta hai. Kyunki 5 ka 3 ke saath koi factor common nahi, 5 ko `m` divide karna hi hoga. To `m = 5r` aur `x = 15r`. To overlap theek 15 ke multiples hain, aur wo `floor(n / 15)` hain.

Jawab hai:

`answer = n / 3 + n / 5 − n / 15`

Apne examples par check karo:

- `n = 15`: 5 + 3 − 1 = 7. Sahi.
- `n = 10`: 3 + 2 − 0 = 5. Sahi.
- `n = 1`: 0 + 0 − 0 = 0. Sahi.
- `n = 30`: 10 + 6 − 2 = 14. Sahi.
- `n = 10^18`: 333333333333333333 + 200000000000000000 − 66666666666666666 = 466666666666666667. Sahi.

Chalo 15 ke aas-paas ke numbers bhi dekhte hain, jahan overlap pehli baar aata hai. `n = 14` ke liye: 4 + 2 − 0 = 6. `n = 15` ke liye: 5 + 3 − 1 = 7. `n = 16` ke liye: 5 + 3 − 1 = 7. 14 se 15 jaate hue teen me se do gintiyan ek hi pal me badhti hain: `n / 3` 4 se 5 hota hai aur `n / 5` 2 se 3. Teesri ginti ke bina jawab 2 se uchhalta, jaise 2 naye flats ko diya mila ho. Term `n / 15` usi pal 0 se 1 hota hai aur unme se 1 wapas le leta hai. To jawab theek 1 badhta hai, 1 naye flat ke liye. Phir 15 se 16 tak teeno me se koi ginti nahi badalti, aur jawab bhi nahi, kyunki 16 marked nahi hai.

> **Note:** "`a` ka multiple" aur "`b` ka multiple" ka overlap `a` aur `b` ke least common multiple ke multiples hain, hamesha `a · b` ke nahi. 3 aur 5 ke liye dono ek hi hain, 15, kyunki 3 aur 5 ka koi factor common nahi. 4 aur 6 ke liye overlap 12 ke multiples hain, 24 ke nahi: number 12 4 aur 6 dono ka multiple hai.

**30 15 ka double kyun hai, aur 14 7 ka double?** Marked numbers ka pattern har 15 par dohraata hai. Agar `x` marked hai, to `x + 15` bhi marked hai, kyunki 15 jodne se mod 3 aur mod 5 dono remainders wahi rehte hain. To 15 numbers ke har poore block me theek 7 marked numbers hain. Isse doosra sahi tareeka milta hai: `7 · (n / 15)` plus aakhri zyada se zyada 14 numbers ki haath se ginti. Hamara brute solution theek yahi idea use karta hai, taaki wo bade tests bhi check kar sake. Do alag sahi tareeke hona achha hai jo aapas me match karein.

**Kya koi overflow hai?** Hum jo bhi value nikalte hain wo zyada se zyada `n` hai. Quotients `n / 3`, `n / 5` aur `n / 15` sab `n` se chhote hain. Ghatane se pehle unka jod zyada se zyada `n / 3 + n / 5` hai, jo lagbhag 0.53 · `n` hai. To `n` 64-bit type me ho to kuch overflow nahi hota. Is samasya me khatra hisaab me nahi. Wo padhne me hai.

### 10^18 ko exact padhna

Number ko bina badle program me aana chahiye.

- **C++:** `cin` (speed ke liye `ios::sync_with_stdio(false)` ke saath) ya `scanf("%lld")` se `long long` me padho. `int` me padhna turant overflow karega.
- **Java:** har line padho aur `Long.parseLong` use karo. `Integer.parseInt` 2147483647 se upar ke kisi bhi `n` par `NumberFormatException` phenkta hai, to program runtime error ke saath crash hota hai. `StreamTokenizer` doosra jaal hai. Wo har number ko `double` me rakhta hai, aur `double` ke paas digits ke liye sirf 53 bits hain. 2^53 ke upar, lagbhag 9·10^15, wo har poora number nahi rakh sakta. Jab humne 999999999999999999 ek `StreamTokenizer` program ko diya, to usne 466666666666666666 ki jagah 466666666666666726 print kiya.
- **JavaScript:** isi wajah se `Number("999999999999999999")` 10^18 hai. `n` ke liye `BigInt` lo aur divisions `3n`, `5n` aur `15n` se karo. BigInt division zero ki taraf round karta hai, jo positive numbers ke liye neeche round karne jaisa hi hai.
- **Python:** `int` kisi bhi size ke liye exact hai. Kuch karna nahi.

## Code likho

Agar formula aur padhna saaf hai, to ye hissa aasaan hai. Pehle sanity checks:

- Kya `n` **64-bit** aur **exact** padha gaya? C++ me `long long`; Java me `Long.parseLong` (kabhi `Integer.parseInt` nahi, in values ke liye kabhi `StreamTokenizer` nahi); JavaScript me `BigInt`.
- Kya formula `n / 3 + n / 5 − n / 15` hai, minus ke saath?
- Kya division integer division hai, neeche round karta hua? C++ aur Java me poore numbers par `/` positive values ke liye pehle se yahi karta hai. Python me `//` lo, `/` nahi, kyunki `/` float deta hai.
- Kya output ek string me banke ek baar print hota hai? 10^5 lines ke saath ye matter karta hai.

[[code-tabs]]

Output par bhi thoda dhyan chahiye. 10^5 sawaalon ke saath print karne ko 10^5 lines hain. Har line alag se print karna, C++ me `endl` ya Java me `System.out.println` ke saath, output ko baar-baar flush karta hai aur poore hisaab se zyada mehnga pad sakta hai. Isliye har reference ek string me jodta hai (C++ me `string`, Java me `StringBuilder`, Python aur JavaScript me aakhir me join hone wali list) aur use ek baar print karta hai.

C++ aur Java references me formula ek chhote function `countMarked` me hai. Har sawaal use ek baar bulata hai, to har sawaal ki keemat 3 divisions, 1 jod aur 1 ghatana hai.

## Jaancho aur seekho

Chalo code ko sample par chalate hain, pehle `n = 15` aur phir `n = 10`, aur teeno gintiyan dekhte hain.

[[visual:fizz-dry-run]]

`n = 15` ke liye code 3 ke 5 multiples, phir 5 ke 3 multiples, phir 15 ka 1 multiple dhoondhta hai. Wo 5 + 3 − 1 = 7 return karta hai. `n = 10` ke liye wo 3, phir 2, phir 0 dhoondhta hai, aur 5 return karta hai. Output 7 aur 5 hai, har line me ek.

Ab visual ke bina sabse bade sawaal `n = 10^18` ke baare me socho. Function wahi 3 divisions karta hai: 333333333333333333, 200000000000000000 aur 66666666666666666. Wo 466666666666666667 utne hi chhote time me return karta hai jitne me `n = 15` ke liye. Brute force ko 10^18 steps chahiye hote.

Hidden tests kya dekhte hain, taaki tum apna code bhi waise hi test kar sako:

- `n` = 14, 15 aur 16, jahan overlap pehli baar aata hai.
- `n` = 2147483647 aur 2147483648, 32-bit seema ke dono taraf. 2147483647 ka jawab 1002159035 hai, jo abhi bhi `int` me aata hai, par `n` = 2147483648 khud nahi aata.
- `n` = 9007199254740993, jo 2^53 + 1 hai, pehla poora number jo `double` nahi rakh sakta.
- 10^18 ke paas ki kai values, aur ek test me kai sawaal, dheeme loops aur dheema input pakadne ke liye.

**Time complexity:** har sawaal O(1), to saare sawaalon ke liye O(t). Input padhna aur output banana hisaab se zyada time lete hain.

**Space complexity:** output string ke alawa har sawaal O(1).

Dilchasp baatein:

- **Gino, visit mat karo.** `floor(n / d)` 1..`n` me `d` ke multiples ko list kiye bina ginta hai. Yahi ek baat O(n) loop ko ek division me badal deti hai.
- **"Ya" matlab overlap ghatao.** Jab bhi "A ya B" ke liye do gintiyan jodo, poochho ki kya do baar gina gaya. Yahan wo 15 ke multiples hain.
- **Constraint ne tareeka chuna.** `n ≤ 10^18` `n` tak ke har loop ko rad karta hai, aur 10^5 sawaalon ke liye √n tak ke loop ko bhi. Formula hi ek raasta tha.

Aam galtiyan:

- 1 se `n` tak loop: kisi bhi bade `n` par TLE.
- `− n / 15` bhoolna: har `n ≥ 15` par galat.
- Factor share karne wale numbers ke overlap ke liye product niyam lagana (4 aur 6 ke liye wo 12 hai, 24 nahi).
- `n` ko `int` me padhna, ya Java me `Integer.parseInt` se: overflow ya crash.
- `n` ko Java me `StreamTokenizer` se ya JavaScript me saadhe `Number` ki tarah padhna: 10^18 ke paas chupchaap rounding.

Is chapter ke related problems: `stacked-cups-total` (ek aur loop jo aise formula se badla jaata hai jo kisi bhi `n` ke liye utna hi time leta hai) aur `even-sum-pairs` (har jodi visit karne ki jagah groups se ginna).

Interview follow-ups:

- **3, 5 ya 7 se divide?** Teen sets ke saath inclusion–exclusion: `n / 3 + n / 5 + n / 7` jodo, jodiyan `n / 15 + n / 21 + n / 35` ghatao, phir triple `n / 105` wapas jodo. `n = 105` ke liye ye 35 + 21 + 15 − 7 − 5 − 3 + 1 = 57 hai.
- **3 aur 5 me se theek ek se divide, dono se nahi?** "Ya" wali ginti lo aur overlap ek baar aur hatao: `n / 3 + n / 5 − 2 · (n / 15)`. `n = 15` ke liye ye 5 + 3 − 2 = 6 hai: 15 ke bina 7 marked numbers.
- **`1..n` ki jagah range `l..r` me gino?** Wahi function do baar use karo: `answer(r) − answer(l − 1)`. `l − 1` tak ke numbers hat jaate hain, aur baaki theek `l..r` hain.
- **Marked numbers ka jod, unki ginti nahi?** `n` tak 3 ke multiples ka jod `k = n / 3` ke saath `3 · k(k + 1)/2` hai. 5 aur 15 ke liye bhi yahi karo aur phir se inclusion–exclusion lagao. `n = 10^18` ke liye jod lagbhag 2.3·10^35 hai, 64 bits se bahut aage, to isko big integers ya modulus chahiye.

**Revision card:** 1..`n` me `d` ke multiples `n / d` (neeche round) hain. "3 ya 5 se divide" inclusion–exclusion se `n / 3 + n / 5 − n / 15` hai, har sawaal O(1). `n ≤ 10^18` ko `long long` / `Long.parseLong` / `BigInt` me padho, kabhi `int`, `Integer.parseInt`, `StreamTokenizer` ya saadha JS `Number` nahi.

**Jab `n` itna bada ho ki usme se guzra na ja sake, to division se gino aur overlap theek karo.**
