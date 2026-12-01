## Samasya

**`n` bachche marks `marks[1..n]` ke saath ek line me khade hain. Har bachche ko kam se kam 1 toffee milti hai, aur jis bachche ke marks kisi padosi se zyada hain use us padosi se zyada toffees milti hain. Kul sabse kam toffees print karo.**

```
Input:
6
4 6 5 3 7 2

Output:
10
```

Sabse acchi baant `1 3 2 1 2 1` hai. 5 marks wale bachche ko apne peeche 3 marks wale ko beat karne ke liye 2 chahiye, to 6 marks wale bachche ko, jise 5 wale ko beat karna hai, 3 chahiye. 7 wala bachcha dono padosiyon ko 2 se beat karta hai. Total `1 + 3 + 2 + 1 + 2 + 1 = 10` hai, aur isse chhota koi total dono niyam nahi maanta.

## Samasya samjho

Turant code par mat koodo. Niyam chhote hain, par har shabd maayne rakhta hai, to chalo unhe khol kar dekhte hain.

- **Line ka ek order hai.** Bachcha 1 aage hai aur bachcha `n` peeche. Padosi sirf theek aage wala aur theek peeche wala bachcha hai. Pehle aur aakhri bachche me se har ek ka 1 padosi hai.
- **Niyam 1:** har bachche ko **kam se kam 1** toffee milti hai. Kisi ko 0 nahi.
- **Niyam 2:** agar padosiyon `i` aur `j` ke liye `marks[i] > marks[j]`, to bachche `i` ko bachche `j` se **strictly zyada** toffees milti hain.
- **Barabar marks:** koi niyam nahi. Har ek 8 marks wale 2 padosi 2 aur 1 le sakte hain, ya 1 aur 1. Ise "barabar marks ko barabar toffees" padh lena aasaan hai. Aisa nahi hai.
- **Lakshya:** sabse chhota **total**. Hum 1 number print karte hain, baant nahi.

Ye raha Sample 1 positions ke saath. Hamara code 0 se ginta hai, to statement ka bachcha `i + 1` code me index `i` hai:

| index | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| marks | 4 | 6 | 5 | 3 | 7 | 2 |
| toffees | 1 | 3 | 2 | 1 | 2 | 1 |

Har padosi jodi par niyam check karo: `4 < 6` aur `1 < 3`; `6 > 5` aur `3 > 2`; `5 > 3` aur `2 > 1`; `3 < 7` aur `1 < 2`; `7 > 2` aur `2 > 1`. Sab theek.

> **Note:** Interview me kuch bhi likhne se pehle poochho "barabar marks par kya hota hai?". "Barabar marks ko barabar toffees" jaisa niyam alag jawab wali alag problem deta hai, aur dono versions aam hain.

Hal ka dhaancha, hal jaane se pehle:

```
read n and marks -> work out each child's need -> add the needs up -> print the total
```

### Input ke sawaal

- Kitne bachche? **1 se 10^5 tak.**
- Marks kitne bade? **0 se 10^6 tak.** 0 allowed hai.
- Kya padosiyon ke marks barabar ho sakte hain? **Haan,** aur tab unke beech koi niyam nahi.
- Kya marks sorted hain? **Nahi.** Wo chadh sakte hain, gir sakte hain, zigzag kar sakte hain ya flat reh sakte hain.
- Kya 1 bachcha ho sakta hai? **Haan.** Tab jawab 1 hai.

### Output ke sawaal

- Kya jawab hamesha hai? **Haan.** Niyam kabhi ek doosre ke khilaaf nahi jaate, kyunki "zyada marks" kabhi circle me nahi ghoomta.
- Kitna chhota ho sakta hai? **`n`**, jab har padosi jodi ke marks barabar hon: har ek ko 1 toffee.
- Kitna bada ho sakta hai? Rising order me 10^5 bachchon ke saath bachchon ko `1, 2, 3, ..., 10^5` toffees chahiye, to total `10^5 · (10^5 + 1) / 2 = 5000050000` hai. **Ye `2,147,483,647` se zyada hai**, sabse bada `int`. Total ko 64 bits chahiye: C++ me `long long`, Java me `long`. Ek bachche ko kabhi `10^5` se zyada nahi chahiye, to har bachche ke liye `int` theek hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch lines haath se aazmaate hain.

**Example 1:** Sample 1, `4 6 5 3 7 2` → `10`.

**Kyun ye example?** Isme chadhaav aur utaar hain, aur ek bachcha (6 marks wala) jiski zaroorat **right** side se ek chain ke zariye aati hai: 6 5 ko beat karta hai, aur 5 3 ko.

**Example 2:** `5 5 5 8 8` → `6`.

**Kyun ye example?** Isme barabar padosi hain. Pehle 3 bachchon me se har ek ko 1 milti hai. Aakhri bachche ke 8 marks hain, sabse zyada, phir bhi use 1 toffee milti hai, kyunki uske akele padosi ke bhi 8 hain.

**Example 3:** `9 7 4 2` → `10`.

**Kyun ye example?** Marks sirf girte hain. Sab kuch peeche se force hota hai: aakhri bachche ko 1, phir aage ki taraf 2, 3, 4. Jo tareeka sirf aage wale bachche ko dekhta hai wo yahan galat hota hai.

**Example 4:** `1 2 3 1` → `7`.

**Kyun ye example?** 3 marks wala bachcha ek peak hai jiski **left** side se zaroorat (3, rising streak `1 2 3` se) right side ki zaroorat (2, use sirf aakhri bachche ko beat karna hai) se badi hai. Jo tareeka right side ko left side overwrite karne deta hai wo yahan toot-ta hai.

Chalo Example 1 ke index 0 se shuru karte hain aur pehle sirf aage wale bachche ko dekhte hain:

- index 0 ke aage koi nahi: 1.
- index 1: `6 > 4`, to use index 0 se 1 zyada chahiye: 2.
- index 2: `5 < 6`, aage se koi niyam nahi: 1.
- index 3: `3 < 5`: 1.
- index 4: `7 > 3`: 2.
- index 5: `2 < 7`: 1.

Isse `1 2 1 1 2 1` milta hai. Ab har bachche ke peeche ke niyam check karo. Index 2 ke 5 marks hain aur index 3 ke 3, par dono ke paas 1 toffee hai. Toota. To hum peeche se dekhte hain:

- index 5 ke peeche koi nahi: 1.
- index 4: `7 > 2`: 2.
- index 3: `3 < 7`: 1.
- index 2: `5 > 3`: 2.
- index 1: `6 > 5`: 3.
- index 0: `4 < 6`: 1.

Isse `1 3 2 1 2 1` milta hai. Har bachche ko dono lists ek saath satisfy karni hain, to har bachcha bada number leta hai: `1 3 2 1 2 1`, total 10.

Observations:

- **Aage se bachche ki zaroorat us rising streak ki lambai hai jo us par khatam hoti hai.** Index 1 par streak `4 6` ki lambai 2 hai.
- **Peeche se bachche ki zaroorat us falling streak ki lambai hai jo us se shuru hoti hai,** aage se padhkar. Index 1 par streak `6 5 3` ki lambai 3 hai.
- **2 sides ek doosre me dakhal nahi deti.** Aage ki side ke liye hum jo bhi dein, peeche ki side apna sawaal khud poochhti hai.
- **Barabar marks streak tod dete hain.** Streak sirf strict chadhaav ginti hai, to `5 5` 1 lambai ki nayi streak shuru karta hai.

### Lalchaane wale galat greedy

Lesson kehta hai: greedy par bharosa karne se pehle use todne ki koshish karo. Ye rahe 3 jo theek dikhte hain aur hain nahi.

**Galat greedy 1: aage se 1 pass.** Har bachche ko aage wale se 1 zyada do jab uske marks zyada hon, warna 1. `9 7 4 2` par har bachche ke marks aage wale se kam hain, to sabko 1 milti hai: total 4. **Lekin ye galat jawab hai!** 9 marks wale ke paas peeche ke 7 wale se zyada marks hain par utni hi toffees. Sahi jawab `4 3 2 1` hai, total 10. **Seekh: dono padosiyon ke niyam ko dono taraf se dekhna padta hai.**

**Galat greedy 2: neeche wale padosi gino.** Har bachche ko 1 do, plus har us padosi ke liye 1 jiske marks kam hain. Insaaf jaisa lagta hai: har beat kiye padosi ka bonus. `1 2 3` par: pehla kisi ko beat nahi karta, 1; doosra pehle ko beat karta hai, 2; teesra doosre ko, 2. Total 5. **Lekin ye galat jawab hai!** Teesre ke paas 2 toffees hain, doosre jitni, par marks zyada. Sahi jawab `1 2 3` hai, total 6. **Seekh: niyam chain banate hain. Bachche ko us padosi ko beat karna hai jise kisi aur padosi ko beat karna hai, to zaroorat sirf 1 step nahi, poori streak par badh sakti hai.**

**Galat greedy 3: 2 passes, par doosra overwrite karta hai.** Aage wala pass karo, phir peeche se jao aur jab bhi `marks[i] > marks[i + 1]` ho tab `c[i] = c[i + 1] + 1` set karo. `1 2 3 1` par aage wala pass `1 2 3 1` deta hai. Peeche wala pass index 2 par pahunchta hai: `3 > 1`, to wo `c[2] = c[3] + 1 = 2` set karta hai. Ab baant `1 2 2 1` hai, total 6. **Lekin ye galat jawab hai!** 3 marks wala bachcha ab aage ke 2 marks wale ke barabar hai. Sahi jawab 3 rakhta hai: `1 2 3 1`, total 7. **Seekh: jab 2 sharten har ek "kam se kam" maangti hain, to jawab badi maang hai, to `max` se jodo, kabhi replace karke nahi.**

### Brute force

Sabse surakshit idea seedhe niyam follow karta hai. Sabko 1 toffee se shuru karo. Line par aage se peeche sweep karo, aur jahan bhi niyam toote, zyada marks wale bachche ko padosi se 1 zyada tak badhaao. Tab tak sweep karte raho jab tak poora sweep kuch na badle.

```
c = [1, 1, ..., 1]
repeat:
    changed = false
    for i = 0 .. n-1:
        if i > 0 and marks[i] > marks[i-1] and c[i] <= c[i-1]:
            c[i] = c[i-1] + 1, changed = true
        if i < n-1 and marks[i] > marks[i+1] and c[i] <= c[i+1]:
            c[i] = c[i+1] + 1, changed = true
until not changed
print sum of c
```

**Ye sahi kyun hai?** Har badhaana zaroori hai. Koi bhi sahi baant `d` lo. Shuru me har bachche ke liye `c[i] = 1 ≤ d[i]`. Jab hum `c[i]` ko `c[j] + 1` tak badhaate hain kyunki `marks[i] > marks[j]`, hum jaante hain `d[i] > d[j] ≥ c[j]`, to `d[i] ≥ c[j] + 1`, aur `c` ab bhi `d` par ya usse neeche rehta hai. To `c` kabhi kisi sahi baant se aage nahi jaata, aur jab rukta hai to khud sahi hai. Jo sahi baant har sahi baant par ya usse neeche ho wo sabse chhoti hai.

**Kitna slow hai?** Aage se sweep rising streak ko ek baar me sambhal leta hai, kyunki har bachcha aage ka pehle se badha hua bachcha dekhta hai. Par falling streak har sweep me sirf 1 step khisakti hai: `9 7 4 2` par sweeps `2 2 2 1`, phir `3 3 2 1`, phir `4 3 2 1` dete hain, phir 1 aur sweep ye dekhne ke liye ki kuch nahi badla. `10^5` bachchon ki girti line ko `10^5` bachchon ke lagbhag `10^5` sweeps chahiye: lagbhag `10^10` steps. Hamara C++ version aisi line par 14 second chalta hai, jabki limit 1 second hai.

Barbaadi kahan hai? Har sweep 1 number ko 1 se khisakane ke liye poori line dobara check karta hai. Par hum pehle se jaante hain numbers kahan pahunchenge: ek streak ki lambai. Hum streaks seedhe nikaal sakte hain.

### Optimal

Do passes aur ek `max`.

**Pass 1, aage se:** `left[0] = 1`, aur `i = 1..n-1` ke liye:

```
left[i] = left[i-1] + 1   if marks[i] > marks[i-1]
left[i] = 1               otherwise
```

**Pass 2, peeche se:** `right[n-1] = 1`, aur `i = n-2` se neeche `0` tak:

```
right[i] = right[i+1] + 1   if marks[i] > marks[i+1]
right[i] = 1                otherwise
```

**Jawab:** bachche `i` ko `max(left[i], right[i])` milta hai, aur hum jod print karte hain.

Chalo Example 1, `4 6 5 3 7 2`, chalate hain:

| index | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| marks | 4 | 6 | 5 | 3 | 7 | 2 |
| left | 1 | 2 | 1 | 1 | 2 | 1 |
| right | 1 | 3 | 2 | 1 | 2 | 1 |
| max | 1 | 3 | 2 | 1 | 2 | 1 |

Jod 10 hai. Example 4, `1 2 3 1`: `left = 1 2 3 1`, `right = 1 1 2 1`, max `1 2 3 1`, total 7. Peak left side se apna 3 rakhta hai, jo galat greedy 3 ne kho diya tha. Example 2, `5 5 5 8 8`: `left = 1 1 1 2 1` (doosra 8 pehle 8 se zyada nahi, to uski streak dobara shuru hoti hai), `right = 1 1 1 1 1`, total 6. Example 3, `9 7 4 2`: `left = 1 1 1 1`, `right = 4 3 2 1`, total 10.

**C++.**

```cpp
vector<int> left(n, 1), right(n, 1);
for (int i = 1; i < n; i++)
    left[i] = (marks[i] > marks[i - 1]) ? left[i - 1] + 1 : 1;
for (int i = n - 2; i >= 0; i--)
    right[i] = (marks[i] > marks[i + 1]) ? right[i + 1] + 1 : 1;
long long total = 0;
for (int i = 0; i < n; i++) total += max(left[i], right[i]);
```

Har `left[i]` aur `right[i]` zyada se zyada `10^5` hai, to wo `int` me aate hain. Sirf `total` ko `long long` chahiye.

**Java.**

```java
int[] left = new int[n], right = new int[n];
Arrays.fill(left, 1);
Arrays.fill(right, 1);
for (int i = 1; i < n; i++)
    left[i] = (marks[i] > marks[i - 1]) ? left[i - 1] + 1 : 1;
for (int i = n - 2; i >= 0; i--)
    right[i] = (marks[i] > marks[i + 1]) ? right[i + 1] + 1 : 1;
long total = 0;
for (int i = 0; i < n; i++) total += Math.max(left[i], right[i]);
```

`new int[n]` zeros se shuru hota hai, to hum pehle dono arrays 1 se bharte hain. Java me `int` total overflow par crash nahi karta: wo wrap ho jaata aur bina chetaavni galat number print karta.

### Greedy sahi kyun hai

Hume 2 facts chahiye: koi sahi baant kisi bachche par chhoti nahi ho sakti, aur hamari baant sahi hai. Dono milkar kehte hain ki hamara total sabse kam hai. Ye bachche-dar-bachche lagaaya "stays ahead" idea hai: greedy har bachche ko utna deta hai jitna use kabhi bhi kam se kam milna hi hai.

**Fact 1: har sahi baant `d` me `d[i] ≥ left[i]`.** Us rising streak ko dekho jo bachche `i` par khatam hoti hai: bachche `i - left[i] + 1, ..., i`, har ek aage wale se zyada marks ke saath. Niyam 1 unme se pehle ko kam se kam 1 deta hai. Niyam 2 har agle ko pichhle se kam se kam 1 zyada deta hai. To bachche `i` ko kam se kam `left[i]` milta hai. Isi tarah, bachche `i` se shuru hone wali falling streak `d[i] ≥ right[i]` deti hai. To **har bachche ke liye `d[i] ≥ max(left[i], right[i])`.**

**Fact 2: `c[i] = max(left[i], right[i])` dono niyam maanta hai.** Niyam 1 sahi hai kyunki dono zaroortein kam se kam 1 hain. Niyam 2 ke liye `marks[i] > marks[i - 1]` wale padosi lo. Tab `left[i] = left[i - 1] + 1`. Saath hi `right[i - 1] = 1`, kyunki bachche `i - 1` ke marks bachche `i` se zyada nahi. To `c[i - 1] = max(left[i - 1], 1) = left[i - 1]`, aur `c[i] ≥ left[i] = left[i - 1] + 1 > c[i - 1]`. Case `marks[i] > marks[i + 1]` `right` ke saath iska aaina hai. Barabar marks ka koi niyam check nahi karna.

To greedy total kisi bhi sahi baant ke total se zyada nahi (Fact 1, saare bachchon par joda) aur khud sahi hai (Fact 2). Ye sabse kam hai.

Ise exchange ki tarah bhi keh sakte ho. Koi bhi best baant lo. Agar kisi bachche ke paas `max(left[i], right[i])` se zyada hai, to us bachche ko theek `max(left[i], right[i])` tak ghatao; naye numbers par Fact 2 se niyam ab bhi sahi hain, aur total badha nahi. Har bachche ke liye aisa karna kisi bhi best baant ko bina bigade hamari baant me badal deta hai, to hamari bhi best baant hai.

> **Note:** "Kam se kam itna, aur itna kaafi hai" un greedy problems ke liye mazboot proof pattern hai jo numbers baant-te hain. Pehle ek lower bound dikhao jo har jawab ko maanna hai, phir dikhao ki tumhara jawab use theek maanta hai.

**Hal ki ek tasveer.** Marks ko pahadi profile ki tarah banao, bachcha-dar-bachcha. Har ghaati wala bachcha (koi padosi kam marks ka nahi) 1 leta hai. Ghaati se dhalaan par chadhte hue toffees 1, 2, 3, ... chadhti hain, har bachche par ek step. Peak 2 dhalaanon ke upar baitha hai, har taraf se ek, aur 2 chadhaaiyon me se lambi leta hai. Example 1 par 6 marks wale peak ki left se 2 ki chadhaai hai (`4 6`) aur right se 3 ki (`3 5 6`, peeche se padhkar), to use 3 milta hai. 7 marks wale peak ki chadhaaiyan 2 aur 2 hain, to use 2 milta hai. Shabdon me poora jawab yahi hai: **ghaatiyon ko 1, dhalaan upar ginti hai, peak lambi dhalaan leta hai.** Flat step (barabar marks) uske baad shuru hone wali dhalaan ke liye ghaati jaisa kaam karta hai.

**Brute force, Example 1 par chalaya.** `1 1 1 1 1 1` se shuru karo. Sweep 1: index 1 index 0 ko beat karta hai, to 2 ban jaata hai; index 1 index 2 ko bhi beat karta hai par pehle se zyada hai; index 2 index 3 ko beat karta hai, to 2 ban jaata hai; index 4 index 3 ko beat karta hai, 2 banta hai, aur index 5 ko beat karta hai, pehle se zyada. Ab `1 2 2 1 2 1`, aur index 1 (6 marks) index 2 (5 marks) ke barabar hai. Sweep 2 index 1 ko 3 tak badhaata hai: `1 3 2 1 2 1`. Sweep 3 kuch nahi badalta aur rukta hai. 6 bachchon ke liye 3 sweeps theek hain; dikkat sirf lambe girte runs par hai, jahan fix har sweep me 1 step chalta hai.

**Complexity ke dabbe.** Brute force girti line par O(n^2) hai. Kya sorting madad kar sakti hai? Marks se sort karke usi order me baantna bhi chalta hai, O(n log n) me: har bachcha apne kam marks wale padosiyon me bade se 1 zyada leta hai, jo pehle hi ho chuke hain. Ye asli vikalp hai, par 2 passes aasaan aur O(n) hain. O(n) neeche ki seema hai, kyunki har mark padhna hai.

## Code likho

Agar table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya dono arrays 1 se shuru hote hain, 0 se nahi?
- Kya pass 1 `i - 1` se compare karta hai aur pass 2 `i + 1` se?
- Kya pass 2 **ulta** chalta hai, `n - 2` se neeche `0` tak? Use seedha chalaana `right[i + 1]` ko nikalne se pehle use karega.
- Kya comparison strict hai, `>`, taaki barabar marks streak dobara shuru karein?
- Kya jodna `max` hai, replacement nahi?
- Kya `total` 64-bit hai?

**Input size ke baare me.** Sabse bade tests me 7 digits tak ke `10^5` marks hain, lagbhag 800 KB. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai; Java `BufferedReader` wali `In` class. Output 1 number hai.

**Brute force ke saath test karo.** 5 se 10 bachchon aur 0 se 2 tak marks wali random lines ka stress test yahan perfect hai: chhoti mark range se barabar padosi, chadhaav aur utaar sab aam ho jaate hain. Ye galat greedy 1, 2 aur 3 kuch hi koshishon me pakad leta hai. Ye `int` total nahi pakdega, kyunki chhoti lines ke total chhote hain; uske liye `10^5` rising marks wala hidden test chahiye.

[[code-tabs]]

C++, Java aur Python code kadam-kadam milte hain: marks padho, aage wala pass, peeche wala pass, phir maxima ka jod. C version 1 array bachata hai: wo peeche wala pass `right` ko ek variable ki tarah chalata hai aur turant `max(left[i], right)` jodta hai. JavaScript version zarooraton ke liye `Int32Array` use karta hai; total `2^53` se bahut neeche rehta hai, to plain Number use theek rakhta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum dekhte hain `left` aage se bharta hai, phir `right` peeche se, har bachche ki aakhri zaroorat ke saath.

[[visual:toffee-passes-dry-run]]

`left` `1 2 1 1 2 1` banta hai aur `right` `1 3 2 1 2 1`. Maxima `1 3 2 1 2 1` hain, aur total 10 hai.

**Time complexity:** O(n). Har pass har bachche par O(1) kaam karta hai, aur aakhri jod 1 aur pass hai. `n = 10^5` ke liye ye lagbhag `3 · 10^5` simple steps hain, jabki girti line par sweep wale brute force ke lagbhag `10^10`.

**Space complexity:** `left` aur `right` ke liye O(n). C version dikhata hai ki ye 1 array aur kuch variables ho sakta hai.

Dilchasp observations:

- **2-taraf ke niyam 2 ek-taraf ki problems me toot jaate hain.** Har side akele aasaan hai, aur `max` unhe jodta hai kyunki dono "kam se kam" maangein hain.
- **Jawab streak lambaaiyon ka jod hai.** Har bachche ki zaroorat us me aane wali rising streak aur us se nikalne wali falling streak me lambi hai.
- **Barabar marks muft hain.** Wo streaks kaatte hain, jo jawab ko chhota karta hai, kabhi bada nahi.
- **Brute force ek fixed-point computation hai.** Sirf zaroori cheez badhaana sabse chhote sahi jawab tak pahunchta hai; 2 passes seedhe us fixed point par koodte hain.
- **Overflow jod me chhupta hai, hisson me nahi.** Har zaroorat `int` me aati hai; sirf total ko 64 bits chahiye.
- **Sabse acchi baant unique hai.** Har sahi baant har bachche par kam se kam hamari jitni hai, to same total wali koi bhi baant bachcha-dar-bachcha hamari ke barabar honi chahiye. Isliye total ki jagah baant print karne par bhi theek 1 sahi jawab hota.

Humne kaise test kiya:

- Brute force (stable hone tak sweep aur fix) ne har chhota test check kiya.
- `9 7 4 2` aur girte tests akela aage wala pass pakadte hain.
- `1 2 3` aur rising tests neeche wale padosi ginna pakadte hain.
- `1 2 3 1` aur mountain tests `max` ki jagah overwrite pakadte hain.
- `10^5` rising marks `5000050000` dete hain, jo `int` total pakadta hai.
- `10^5` girte marks, aur mountains aur saw shapes ke andar lambe girte runs, O(n^2) sweeping pakadte hain.
- Saare barabar marks wali lines check karti hain ki jawab `n` hai.

Aam galtiyan:

- Sirf 1 pass, 1 taraf se.
- Barabar marks ko niyam maanna (barabar toffees, ya zyada toffees).
- Peeche wala pass seedha chalaana.
- `max` lene ki jagah aage wale pass ki value replace karna.
- `int` total.

Is chapter ke related problems: `letter-boxes-split` (ek running value jo part ke andar sirf badhti hai, phir dobara shuru hoti hai), `most-balanced-slices` (counter aur "stays ahead" proof wala 1-pass greedy) aur `two-centre-exam-allotment` (ek greedy jiska proof 2 choices ke beech exchange hai).

Interview follow-ups:

- **Agar bachche circle me khade hon?** Tab koi pehla bachcha nahi. Sabse kam marks wale bachche ko sirf 1 toffee chahiye. Circle ko us bachche par kaato, usi bachche ko line ke dono siron par rakho, aur `n + 1` jagahon ki us line par 2 passes chalao.
- **Agar barabar marks wale padosiyon ko barabar toffees milni chahiye?** Barabar marks ke har run ko 1 block me milao, blocks ki line hal karo, aur har bachche ko uske block ka number do.
- **Kya O(1) extra space me ho sakta hai?** Haan, line par ek baar chal kar har rising run aur har falling run ki lambai gino, aur unke beech ke peak ko badi lambai do.
- **Agar hume total nahi, baant chahiye?** Har bachche ke liye `max(left[i], right[i])` print karo. Yahan sabse acchi baant unique hai: Fact 1 aur Fact 2 dikhate hain ki har bachche ko theek apna lower bound milta hai.
- **Agar bachche ke 3 tak padosi ho sakte hain, jaise grid me?** Niyam "zyada marks" ke bina cycles wala graph banate hain, aur wahi idea marks ke badhte order me baantkar chalta hai.

**Revision card:** `left[i]` = `i` me aane wali rising streak; `right[i]` = `i` se nikalne wali falling streak; bachcha `max(left[i], right[i])` leta hai; jod 64-bit me; O(n); streaks se lower bound, aur max dono niyam maanta hai; `9 7 4 2`, `1 2 3`, `1 2 3 1` test karo.

**Jab niyam dono taraf dekhta hai, har taraf ko alag hal karo aur maangon ko `max` se jodo: har "kam se kam" poora hona chahiye, aur sabse badi maang poori karna sabko poora karta hai.**
