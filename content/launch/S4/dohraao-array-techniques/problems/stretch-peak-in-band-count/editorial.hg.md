## Samasya

**`n` daam `p[1..n]` aur ek band `L..R` (dono sire shaamil) diye hain. Wo daur `p[l..r]` gino jinka sabse ooncha daam (shikhar) band me hai.**

```
Input:
7 3 6
2 5 1 7 4 3 8

Output:
7
```

Shaant daur `2 5`, `5`, `2 5 1` aur `5 1` (shikhar 5), `4` aur `4 3` (shikhar 4), aur `3` (shikhar 3, theek `L`) hain. Akele daur `2` aur `1` ke shikhar 3 se neeche hain, aur 7 ya 8 wale har daur ka shikhar 6 se upar hai. To jawab 7 hai.

## Samasya samjho

Ye checkpoint problem hai, isliye statement tool ka naam nahi leta. Pehle theek se samajhte hain ki daur shaant kab hota hai.

**Daur** lagaatar dino ka block hai. Uska **shikhar** uska sabse ooncha daam hai. Daur shaant hai jab `L ≤ peak ≤ R`. Ise do baar padho, kyunki ye jitna lagta hai usse kam kehta hai:

- **Sirf shikhar check hota hai.** Shaant daur ke baaki din kuch bhi ho sakte hain jo **shikhar se upar na hon**, `L` se bahut neeche ke daam bhi. Example me `2 5 1` shaant hai: 2 aur 1 `L = 3` se neeche hain, par shikhar 5 band me hai.
- **Dono sire shaamil hain.** Theek `L` ya theek `R` ka shikhar shaant hai. Example me daur `3` ka shikhar 3 = `L` hai, aur wo ginta hai.
- **Daur poora block hai,** to andar kahin bhi `R` se upar ka daam shikhar ko `R` se upar dhakel deta hai aur daur shaant nahi rehta.

Hum kya ginte hain? Daur, din nahi aur daam nahi. `n` dino me `n · (n + 1) / 2` daur hain: `n = 2 · 10^5` ke liye lagbhag **2 · 10^10**. Agar har daam band me ho, to har daur shaant hai, to jawab khud lagbhag 2 · 10^10 ho sakta hai. Ye `int` ki lagbhag 2.1 · 10^9 ki limit se bahut upar hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read p, L, R -> count the stretches with L <= peak <= R, without visiting all 2 * 10^10 of them -> print the count
```

> **Note:** Jab shart kisi aisi cheez par "L aur R ke beech" ho jo sirf badhti hai (yahan, din jodne par daur ka shikhar sirf badhta hai), to "zyada se zyada R" aur "zyada se zyada L - 1" alag alag gin kar ghataao. Har ek-taraf wali ginti aksar bahut aasaan hoti hai.

### Input ke baare me sawaal

- Kitne din? **1 se 2 · 10^5 tak.**
- Ek daam kitna bada? **1 se 10^9 tak.** Sab positive.
- Band kya hai? **`1 ≤ L ≤ R ≤ 10^9`.** `L = R` allowed hai: tab shikhar theek wahi daam hona chahiye.

### Output ke baare me sawaal

- Kya jawab 0 ho sakta hai? **Haan,** jab har daam `R` se upar ho, ya jab har daur ka shikhar band se bahar ho, jaise teesre sample me.
- Ye kitna bada ho sakta hai? **`n = 2 · 10^5` ke liye `n · (n + 1) / 2 = 20000100000` tak.** Iske liye 64-bit counter chahiye: C++ me `long long`, Java me `long`.
- Kya output unique hai? **Haan,** ye ek ginti hai.

Ab theek pata hai kya ginna hai. Chalo raasta dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 7`, band 3 se 6, daam `2 5 1 7 4 3 8` → `7`.

**Kyun ye example?** Isme band se neeche ke daam (2, 1), andar ke (5, 4, 3) aur upar ke (7, 8) hain. Isme ek shaant daur hai jisme `L` se neeche ke daam hain (`2 5 1`), aur ek shaant daur jiska shikhar theek `L` hai (`3`). Jo hal har daam ko band me chahta hai, ya `L` ko bahar maanta hai, wo galat ho jaata hai.

**Example 2:** `n = 4`, band 1 se 10, daam `3 3 3 3` → `10`.

**Kyun ye example?** Har daam band ke andar hai, to har daur shaant hai, aur jawab daur ki kul ginti hai, `4 · 5 / 2 = 10`. Aise 2 · 10^5 dino ke saath wahi soch 20000100000 deti hai, jo `int` tod deta hai.

**Example 3:** `n = 3`, band 5 se 6, daam `1 2 9` → `0`.

**Kyun ye example?** 9 ke bina wale daur ke shikhar 1 aur 2 hain, bahut neeche. 9 wale daur ka shikhar 9 hai, bahut upar. Kuch bhi shaant nahi. Ye dikhaata hai ki daur neeche se bhi fail ho sakta hai aur upar se bhi.

Chalo Example 1 par haath se chalte hain, din 1 se shuru karke, aur daur ko unki shuruaat ke hisaab se running shikhar ke saath list karte hain:

- Din 1 se shuru: `2` (shikhar 2, neeche), `2 5` (5, shaant), `2 5 1` (5, shaant), `2 5 1 7` (7, upar), aur har lamba daur bhi 7 rakhta hai. 2 shaant.
- Din 2 se shuru: `5` (shaant), `5 1` (shaant), phir 7. 2 shaant.
- Din 3 se shuru: `1` (neeche), phir 7. 0 shaant.
- Din 4 se shuru: `7` aur uske baad sab: upar. 0 shaant.
- Din 5 se shuru: `4` (shaant), `4 3` (shaant), phir 8. 2 shaant.
- Din 6 se shuru: `3` (shikhar 3 = `L`, shaant), phir 8. 1 shaant.
- Din 7 se shuru: `8` (upar). 0 shaant.

Kul `2 + 2 + 0 + 0 + 2 + 1 + 0 = 7`.

2 baatein dekho. Pehli, jab daur `R` se upar ke daam se takraata hai, to usi shuruaat se har lamba daur bhi bahar hai: shikhar kabhi neeche nahi aata. Doosri, "neeche" wala daur (shikhar `L` se neeche) baad me shaant ban sakta hai, jab band ka daam usme judta hai: `2` neeche tha, `2 5` shaant tha.

### Brute force

Haath wala tareeka, code ki tarah: har shuruaat ke liye daayein badho aur running maximum rakho.

```
count = 0
for l = 1 to n:
    peak = 0
    for r = l to n:
        peak = max(peak, p[r])
        if L <= peak <= R: count = count + 1
print count
```

Ye saaf sahi hai: ye har daur ko ek baar dekhta hai, aur `peak` theek uska maximum hai. Yahi hamara `brute.py` hai.

Ye kitna dheema hai? Ye har daur par 1 kadam leta hai, to `n · (n + 1) / 2` kadam: **n = 2 · 10^5 ke liye lagbhag 2 · 10^10**. C++ me ye lagbhag 20 seconds hai, aur limit 1 second hai. Hamare tests me ye program C++ me 20 seconds ke baad bhi chal raha tha.

Size mehsoos karo: `n = 2 · 10^5` ke saath brute force apne inner loop se theek `20000100000` baar guzarta hai, aur har baar ek comparison, ek maximum aur ek test hai. Bahut umeed bhare 2 · 10^9 simple kadam per second par bhi, ye 1 second ki limit ke liye 10 seconds ka kaam hai.

Tum inner loop ko `peak > R` hone par rok kar ise thoda tez kar sakte ho, kyunki koi lamba daur shaant nahi ho sakta. Par agar har daam band me ho, to `peak > R` kabhi nahi hota, aur ye phir bhi 2 · 10^10 kadam hai. Hamare tests me theek ye case hai.

> **Note:** "Jab safal na ho sake to jaldi ruk jao" acchi aadat hai, par ye worst case nahi badalti. Hamesha poochho ki kaunsa input break ko kabhi trigger nahi karta.

### Optimal

Ab pattern pehchaante hain. Statement me ishaare:

- **Ishaara 1: "daur gino".** Lagbhag `n^2 / 2`, to har ek ko dekh nahi sakte. Bahut saare daur ek saath ginne honge.
- **Ishaara 2: "shikhar zyada se zyada kuch" aasaan hai.** Daur ka shikhar `≤ T` theek tab hai jab uska **har** daam `≤ T` ho. Ye maximum wale sawaal ko "chhote" daamon ke runs ka sawaal bana deta hai.
- **Ishaara 3: "L aur R ke beech, dono shaamil".** 2-taraf wali shart. Ise 2 ek-taraf wali shartein me todo.

Pehle ishaara 3. Shikhar `≤ R` wala har daur ya to shikhar `≥ L` rakhta hai (shaant) ya shikhar `≤ L - 1` (bahut neeche). Ye 2 groups overlap nahi karte aur milkar shikhar `≤ R` wale saare daur banate hain. To:

```
calm = count(peak <= R) - count(peak <= L - 1)
```

Kyunki daam integers hain, `peak ≤ L - 1` wahi hai jo `peak < L`.

Ab ishaara 2: 1 threshold `T` ke liye `count(peak ≤ T)` tez kaise ginein? Daam ko **chhota** kaho agar wo `≤ T` ho. Daur ka shikhar `≤ T` theek tab hai jab uske saare daam chhote hon. To hume sirf chhote daamon se bane daur ki ginti chahiye.

Din `i` par **khatam** hone wale daur dekho. Agar `p[i]` chhota nahi, to unme se koi nahi chalta, kyunki sab din `i` rakhte hain. Agar `p[i]` chhota hai, to chalne wale daur `i..i`, `i - 1..i`, aur aise hi peeche, chhote daamon ke maujooda run ki shuruaat tak. To din `i` par khatam hone wale chalne wale daur ki ginti **din `i` par khatam hone wale chhote daamon ke run ki lambaai** hai. Aur wo run length chalte hue rakhna aasaan hai:

```
run = run + 1   if p[i] <= T
run = 0         otherwise
count = count + run
```

Ye subarrays chapter wala "yahan khatam hone wale runs" idea hi hai: wahan humne har din maujooda positive run ki lambaai jod kar positive daur gine the.

Chalo ise 1 din par dekhte hain. Example 1 me `T = 6` ke saath, din 3 par khatam hone wale daur `1`, `5 1` aur `2 5 1` hain. Saare 3 me sirf `≤ 6` daam hain, aur 4th koi nahi, kyunki din 1 pehla din hai. Din 3 par khatam hone wala `≤ 6` daamon ka run `2 5 1` hai, lambaai 3. Din 5 par run sirf `4` hai, kyunki din 4 (daam 7) use todta hai, aur sach me din 5 par khatam hone wala shikhar `≤ 6` ka akela daur `4` hai: `7 4` ka shikhar pehle hi 7 hai.

Chalo ise Example 1 par `T = R = 6` ke saath aazmaate hain. Chhota matlab `≤ 6`:

```
day:    1  2  3  4  5  6  7
price:  2  5  1  7  4  3  8
run:    1  2  3  0  1  2  0      sum = 9
```

To 9 daur ka shikhar `≤ 6` hai. Aur `T = L - 1 = 2` ke saath, chhota matlab `≤ 2`:

```
day:    1  2  3  4  5  6  7
price:  2  5  1  7  4  3  8
run:    1  0  1  0  0  0  0      sum = 2
```

2 daur ka shikhar `≤ 2` hai: akele din `2` aur `1`. To jawab `9 - 2 = 7` hai, theek haath wali ginti.

Baaki 2 samples par wahi check. Example 2 me har daam band 1 se 10 me hai, to `run_r` 1, 2, 3, 4 chalta hai (jod 10) aur `run_l` 0 rehta hai (koi daam 1 se neeche nahi). Jawab `10 - 0 = 10` hai. Example 3 me, band 5 se 6 ke saath, `≤ 6` daamon ka `run_r` 1, 2, 0 chalta hai (jod 3), aur `< 5` daamon ka `run_l` 1, 2, 0 (jod 3). Jawab `3 - 3 = 0` hai: shikhar `≤ 6` wale har daur ka shikhar `< 5` bhi hai.

Shaant daur seedha 1 run se kyun na ginein? Kyunki shaant hona har din ki property nahi hai. Daur "saare daam `≤ R`" theek tab hai jab uska har din `≤ R` ho, aur isi wajah se runs chalte hain. Par "shikhar `≥ L`" poore daur par nirbhar hai: `2` shaant nahi, `2 5` hai. Aisa koi akela per-day test nahi jise run follow kar sake. Ghataav hi band ko 2 per-day tests me badalta hai.

Hume 2 alag passes ki zaroorat bhi nahi. Dino par ek baar chalo aur dono runs ek saath rakho: `≤ R` daamon ke liye `run_r`, `< L` daamon ke liye `run_l`. Din `i` par `run_r - run_l` din `i` par khatam hone wale shaant daur ki ginti hai. Ise count me jodo.

Yahan ek accha check chhupa hai: `run_r - run_l` kabhi negative nahi hota. `< L` wala daam `≤ R` bhi hai, kyunki `L ≤ R`. To jab bhi `run_l` badhta hai, `run_r` bhi badhta hai, aur jab bhi `run_r` reset hota hai, `run_l` bhi reset hota hai. Bahut chhote daamon ka run hamesha chhote daamon ke run ke andar fit hota hai.

**Ye sahi kyun hai?** Ek din `i` fix karo. Din `i` par khatam hone wale saare daam `≤ R` wale daur theek `j..i` hain, `j` `i - run_r + 1` se `i` tak: ye `run_r` daur hain. Inme se saare daam `< L` wale `j..i` hain, `j` `i - run_l + 1` se `i` tak, `run_l` daur, aur wo ek subset hain. Antar din `i` par khatam hone wale wo daur hain jinka shikhar `≤ R` hai par `< L` nahi, yaani `L ≤ peak ≤ R`. Har daur theek 1 din par khatam hota hai, to saare dino ke antar jodne se har shaant daur theek ek baar gina jaata hai.

Ab lalchaane wale galat mod.

Pehla hai shart ko "har daam band me hai" padh lena. Ye natural lagta hai: "shaant daur shaant dino ka daur hai". Code bhi lagbhag same dikhta hai: `L ≤ p[i] ≤ R` wale daamon ka 1 run. Example 2 par, jahan saare daam band me hain, ye 10 print karta hai, sahi jawab. **Par ye galat jawab deta hai!** Example 1 par ye `2 5`, `2 5 1` aur `5 1` chhod deta hai, kyunki unme `L` se neeche ke daam hain, aur 4 print karta hai. Seekh: padho ki shart kis cheez ke baare me hai. Yahan wo shikhar hai, to andar neeche ke daam allowed hain.

Doosra galat mod hai neeche ki seema. `count(peak ≤ R) - count(peak ≤ L)` likhna aasaan hai, dono taraf same `≤` ke saath, kyunki ye "symmetric dikhta hai". Par ye theek `L` shikhar wale daur ghata deta hai, jo shaant hain. Example 1 par ye daur `3` phenk deta hai aur 6 print karta hai. Ilaaj hai `peak ≤ L - 1`, jo run test me `p[i] < L` hai. **Jab band dono sire shaamil kare, to ghataayi jaane wali ginti neeche ke sire se 1 pehle rukni chahiye.**

Teesra galat mod hai counter ka type. Har din zyada se zyada `run_r` jodta hai, jo zyada se zyada `n` hai, to sochna aasaan hai ki "`int` kaafi hai". Par saare dino ka jod `n · (n + 1) / 2` tak hai, lagbhag 2 · 10^10. Har daam band me aur `n = 2 · 10^5` ke saath sahi jawab 20000100000 hai, aur `int` counter galat value par wrap ho jaata hai. Count ke liye `long long` ya `long` use karo.

> **Note:** Counter ka type chunne se pehle, constraints se uski sabse badi mumkin value nikaalo, sabse bada akela kadam nahi. `n` tak ke `n` kadmon ka jod `n^2 / 2` tak pahunch sakta hai.

Yahi baat kehne ka ek aur 1-pass tareeka bhi hai. Dino par chalo aur 2 positions yaad rakho: `bad`, `R` se upar daam wala aakhri din, aur `good`, band ke andar daam wala aakhri din. Din `i` par khatam hone wala daur theek tab shaant hai jab wo `bad` ke baad shuru ho aur kam se kam `good` tak peeche pahunche. To din `i` `max(0, good - bad)` shaant daur jodta hai. Example 1 par din 3 par `bad = 0` aur `good = 2` hai, to ye 2 jodta hai: daur `2 5 1` aur `5 1`. Dono tareeke O(n) aur sahi hain; run wala version "zyada se zyada R minus zyada se zyada L - 1" idea se seedha nikalta hai, isliye hum wahi use karte hain.

**C++: 1 pass me 2 runs, 64-bit count.**

```cpp
long long run_r = 0, run_l = 0, count = 0;
for (int i = 0; i < n; i++) {
    run_r = (a[i] <= R) ? run_r + 1 : 0;
    run_l = (a[i] < L) ? run_l + 1 : 0;
    count += run_r - run_l;
}
cout << count << "\n";
```

2 comparisons hi poora band hain: `<= R` upar ka sira andar rakhta hai, `< L` neeche ka sira andar rakhta hai (ye sirf `L` se strictly neeche ke shikhar hataata hai).

**Java: wahi `long` ke saath.**

```java
long run_r = 0, run_l = 0, count = 0;
for (int i = 0; i < n; i++) {
    run_r = (a[i] <= R) ? run_r + 1 : 0;
    run_l = (a[i] < L) ? run_l + 1 : 0;
    count += run_r - run_l;
}
System.out.println(count);
```

`run_r` aur `run_l` kabhi `n` paar nahi karte, to wo `int` ho sakte the. Sirf `count` ko sach me 64 bits chahiye, par 3 ko `long` banane me kuch kharch nahi aur `count += run_r - run_l` ke `int` me nikalne ka khatra khatam hota hai.

## Code likho

Agar ghataav saaf hai, to code ek hi loop hai. Pehle sanity checks:

- Kya upar ka test `p[i] <= R` hai, taaki theek `R` ka shikhar gine?
- Kya neeche ka test `p[i] < L` hai, taaki theek `L` ka shikhar **na** ghate?
- Kya har run apna test fail hone par 0 par reset hota hai, aur warna 1 badhta hai?
- Kya `run_r - run_l` **har** din joda jaata hai, un dino par bhi jahan ye 0 hai?
- Kya count 64-bit hai?

[[code-tabs]]

Saare 5 programs daamon par ek baar chalte hain, 2 runs rakhte hain aur unka antar jodte hain. C++, Java aur C 64-bit counters use karte hain. JavaScript numbers 2^53 tak exact hain, lagbhag 9 · 10^15, to 2 · 10^10 ka count safe hai. Java `In` reader se padhta hai, kyunki `Scanner` se 2 · 10^5 numbers dheeme honge.

## Jaancho aur seekho

Chalo Example 1 par code chalaate hain aur dekhte hain ki har din apne par khatam hone wale shaant daur kaise jodta hai.

[[visual:calm-stretches-dry-run]]

Din 0, 2, 2, 0, 1, 2 aur 0 jodte hain. Din 4 (daam 7) aur din 7 (daam 8) dono runs reset karte hain, aur din 1 kuch nahi jodta kyunki uska akela daur, `2`, bahut neeche hai. Count 7 par khatam hota hai.

**Time complexity:** O(n). 1 pass, har din 2 comparisons aur 3 jod. `n = 2 · 10^5` ke liye ye lagbhag 2 · 10^5 kadam hain, jabki brute force ko lagbhag 2 · 10^10.

**Space complexity:** daam rakhne ke liye O(n), ya O(1) extra agar har daam padhte waqt use ho, jaisa C aur JavaScript programs karte hain.

Dilchasp baatein:

- **2-taraf wala band 2 ek-taraf wali gintiyan ban jaata hai.** `count(≤ R) - count(≤ L - 1)` ek chaal hai jo tab chalti hai jab property daur ke badhne par sirf badhti ho.
- **"Max ≤ T" matlab "sab ≤ T".** Ye maximums ko runs me badal deta hai.
- **Ek din par khatam hone wale daur run length se gine jaate hain.** Ye subarrays chapter me positive daur ginne wala idea hi hai.
- **Shaant daur ke andar neeche ke daam theek hain.** Sirf shikhar faisla karta hai.
- **Jawab size me quadratic hai,** jabki algorithm linear hai: hum daur ko list kiye bina ginte hain.
- **1 threshold ke liye closed form hai.** Lambaai `len` ke maximal run ke har din run length jodne se `1 + 2 + ... + len = len · (len + 1) / 2` milta hai. Example 1 me `T = 6` ke saath maximal runs `2 5 1` aur `4 3` `6 + 3 = 9` dete hain, pehle wala hi 9.

Humne kaise test kiya:

- Brute force, har daur par running maximum ke saath, ne har chhota test check kiya.
- `L` se neeche ke daamon ko band wale shikhar ke saath milaane wale daur "har daam band me" wali padhai pakadte hain.
- Tests jahan bahut daam theek `L` hain (`L = R` samet), ghataaye gaye run me `<= L` pakadte hain.
- Har daam band me aur `n = 2 · 10^5` wale tests jawab 20000100000 banate hain, jo `int` counter pakadta hai, aur brute force se 2 · 10^10 kadam karwaate hain, chahe wo `R` se upar ke daamon par jaldi ruke.
- Sirf `L` se neeche, sirf `R` se upar, aur sirf `L - 1`, `L`, `R` aur `R + 1` daamon wale tests band ke dono sire check karte hain.

Agli baar timed test me ye pattern kaise pehchaano:

- **"subarrays gino" plus "maximum (ya minimum) ek range me"** → "zyada se zyada R" minus "zyada se zyada L - 1" gino.
- **"maximum zyada se zyada T"** → "saare elements zyada se zyada T" → runs, aur har element wahan khatam hone wali run length jodta hai.
- **subarrays ginne wala jawab** → ye `n^2 / 2` tak pahunch sakta hai; 64 bits use karo.

Kuch chhote edge tests, unke jawab nikaal kar:

- `n = 1`, band 2 se 5: daam 3 1 shaant daur deta hai, daam 1 0 (bahut neeche) aur daam 6 0 (bahut upar). Ye 3 tests check karte hain ki band ka har sira akele din par lagta hai.
- `n = 5`, band 4 se 4, daam `4 4 4 4 4`: har daur ka shikhar theek 4 hai, to saare `5 · 6 / 2 = 15` shaant hain. `<= L` wali galti 0 print karti hai.
- `n = 5`, band 3 se 6, daam `1 1 6 1 1`: shaant daur wo hain jo din 3 se guzarte hain, shuruaat ke 3 choices aur ant ke 3: 9.
- `n = 6`, band 3 se 6, daam `2 7 2 7 2 5`: 7 dino ko tukdon me kaatte hain. Sirf `5` aur `2 5` shaant hain: 2.
- `n = 6`, band 5 se 9, daam `1 2 3 4 5 1`: sirf din 5 (daam 5 = `L`) se guzarne wale daur shaant hain, unme se `5 · 2 = 10`.

Aam galtiyan:

- Sirf wo daur ginna jinka har daam band me ho.
- `count(peak ≤ L - 1)` ki jagah `count(peak ≤ L)` ghataana.
- `< R` use karna aur `R` ke barabar shikhar kho dena.
- Count ko `int` me rakhna.
- Daam ke test fail hone par run ko 0 par reset karna bhoolna.
- Saare daur par loop chalaana.

Is chapter ke related problems: `all-stretch-totals-sum` (saare daur par ek aur sawaal, jiska jawab har daur ki jagah har element par gin kar milta hai), `longest-mountain-stretch` (chadhte aur utarte runs, ek baar chalte hue rakhe gaye), aur `shortest-k-different-crops` (isi tarah ki rozana list par variable window).

Interview follow-ups:

- **Agar shart minimum par ho: wo daur gino jinka sabse neecha daam [L, R] me hai?** "Min ≥ T" matlab "sab ≥ T", to `≥ L` daamon ke runs minus `≥ R + 1` daamon ke runs use karo.
- **Agar wo daur chahiye jinka shikhar theek `X` hai?** Ye band `[X, X]` hai: `≤ X` daamon ke runs minus `< X` daamon ke runs.
- **Agar unhi daamon par bahut saare sawaal hon, har ek ka apna band?** 1 threshold `T` ke liye `count(≤ T)` chhote daamon ke maximal runs par `len · (len + 1) / 2` ka jod hai. Har `T` ke liye ise pehle se nikaalne ke liye daam sort karne aur `T` badhne par runs jodne padte hain, jo course me aage aata hai.
- **Agar saare daur ke shikharon ka jod chahiye?** Tab har daam ka hissa hai ki kitne daur me wo shikhar hai, jo har taraf sabse paas wale bade daam se milta hai, aage ke module ke stack se.
- **Agar shaant daur kam se kam `k` din lamba bhi hona chahiye?** Din `i` par khatam hone wale daur me, kam se kam `k` lambaai wale run ke pehle `run - (k - 1)` hain, agar wo positive ho. To din `i` `max(0, run_r - k + 1) - max(0, run_l - k + 1)` jodta hai, ab bhi O(n) me.
- **Agar daam stream ki tarah aayein, roz 1, aur office har shaam chalta hua jawab chahe?** Loop pehle se waise hi chalta hai: din `i` padhne ke baad `count` din 1 se `i` tak ka jawab hai.

**Revision card:** `calm = count(peak ≤ R) - count(peak ≤ L - 1)`; shikhar `≤ T` matlab saare daam `≤ T`; `run_r` (`≤ R`) aur `run_l` (`< L`) rakho, har din `run_r - run_l` jodo, 64-bit; O(n).

**Band 2 thresholds hai: upar wale se neeche gino, neeche wale se neeche jo gire use ghatao, aur runs ko daur ke poore groups ek saath ginne do.**
