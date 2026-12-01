## Samasya

**`n` students ke marks diye hain, har ek 0 se 100 tak ka poora number. Sabko non-decreasing order me print karo.**

```
Input:
6
45 90 45 0 100 72

Output:
0 45 45 72 90 100
```

6 marks us order me aate hain jis order me answer sheets waapas aayin. Notice board par unhe sabse kam, 0, se sabse zyada, 100, tak jaana hai. Mark 45 do students ka hai, to wo 2 baar likha jaata hai. Poora task yahi hai: marks ko sort karo.

Ye ek blank-file problem hai. Starter me sirf ek khaali `main` hai. Input padhna, hal nikaalna aur print karna, sab tum khud likhte ho.

## Samasya samjho

Sorting aisa task lagta hai jo tum pehle se jaante ho. Tumne bubble, selection aur insertion sort seekha, aur har language me ek library sort hai. To ye alag problem kyun hai?

Doosra constraint dekho. **Har mark 0 aur 100 ke beech hai.** Students 2 · 10^5 tak hain, par **sirf 101 sambhav marks** hain. To list dohraav se bhari hai. 2 · 10^5 students aur 101 marks ke saath, ausatan har mark lagbhag 2000 students ka hota hai. Jo sort marks ko aapas me compare karta hai, wo is baat ka bilkul faayda nahi uthaata. Ye chapter aise sort ke baare me hai jo uthaata hai.

Pehle details pakki karte hain.

- **Non-decreasing order** ka matlab hai har mark apne pichle mark se kam nahi hai. Barabar marks ek doosre ke paas khade hote hain. Hum "increasing" nahi kehte, kyunki dohraav ke saath strictly increasing order mumkin hi nahi.
- **Har copy print hoti hai.** Agar 3 students ko 72 mila, to output me 72 teen baar hai. Hum sirf alag marks print nahi karte.
- **Output 1 line hai**, marks ke beech single spaces.
- **0 aur 100 dono allowed hain.** 0 ek asli mark hai, "gair-haazir" nahi, aur 100 poore marks hain. Dono sire sambhaalne hain.

Hal ka dhaancha, hal jaanne se pehle:

```
read n marks -> put them in order (repeats kept) -> print them on 1 line
```

### Input ke baare me sawaal

- Kitne students? **1 se 2 · 10^5 tak.** Hamesha kam se kam 1 mark hai.
- Mark kya ho sakta hai? **0 se 100 tak ka poora number.** Dono sire gin kar ye 101 alag values hain.
- Kya marks dohra sakte hain? **Haan, aur bahut dohraayenge.** 101 se zyada students ho to koi mark dohrana hi padega.
- Kya input pehle se sorted hai? **Aam taur par nahi.** Wo sorted, ulta ya mila-jula ho sakta hai.

### Output ke baare me sawaal

- Kya jawab unique hai? **Haan.** Same marks ki sorted list hamesha ek hi list hoti hai.
- Kya student ki position chahiye? **Nahi.** Sirf marks print hote hain. 45 wale do students board par ek jaise dikhte hain, to kaunsa 45 pehle aaye, yahan fark nahi padta.
- Output kitna bada hai? **2 · 10^5 numbers tak,** sabse bure case me lagbhag 800 KB. To printing bhi tez honi chahiye.

> **Note:** Jab values ki **range chhoti** ho (yahan 0 se 100) par **values bahut** hon (yahan 2 · 10^5 tak), to poochho: "kya main values ko compare karne ki jagah har value gin sakta hoon?" Ye sawaal kai sorting tasks ko input par ek pass aur range par ek pass me badal deta hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** marks `45 90 45 0 100 72` → `0 45 45 72 90 100`.

**Kyun ye example?** Isme ek dohraav hai (45 do baar), range ke dono sire hain (0 aur 100), aur marks mile-jule order me aate hain. Agar tumhara tareeka dohraav rakhta hai aur dono sire sambhaalta hai, to ye pass hota hai.

**Example 2:** marks `100 100 100 100 100` → `100 100 100 100 100`.

**Kyun ye example?** Har student ko poore marks mile. Ye wo case hai jo sirf 100 boxes wale count array ko todta hai, kyunki mark 100 ko box number 100 chahiye, aur boxes 0 se 99 sirf 100 boxes hain. Ye 99 par rukne wale output loop ko bhi todta hai.

**Example 3:** marks `3 0 3 0 0 99 3` → `0 0 0 3 3 3 99`.

**Kyun ye example?** 2 marks hain jo dono 3 baar dohraate hain. Jo program har mark ek hi baar print kare, wo yahan `0 3 99` print karega, jo sorted dikhta hai par 4 students kho chuka hai.

Ab Example 1 ko waise karte hain jaise tally sheet wali teacher karti. Wo 0 se 100 tak label wale 101 boxes banaati hain. Phir index 0 se marks padhti hain aur har mark ke box me ek tick lagaati hain:

- index 0, mark 45: box 45 me ek tick. Box 45 me 1.
- index 1, mark 90: box 90 me ek tick. Box 90 me 1.
- index 2, mark 45: box 45 me ek aur tick. Box 45 me 2.
- index 3, mark 0: box 0 me ek tick. Box 0 me 1.
- index 4, mark 100: box 100 me ek tick. Box 100 me 1.
- index 5, mark 72: box 72 me ek tick. Box 72 me 1.

Ab wo boxes ko baayen se daayen padhti hain, pehle box 0. Box 0 me 1 tick: wo 0 likhti hain. Boxes 1 se 44 khaali: kuch nahi likhti. Box 45 me 2 tick: wo 45 45 likhti hain. Phir 72, phir 90, phir 100. Board par `0 45 45 72 90 100` likha hai. Unhone kabhi 2 marks ko aapas me compare nahi kiya. Order **boxes ke order** se aaya, aur boxes pehle se order me hain kyunki unke label 0, 1, 2, ..., 100 hain.

Observations:

- **Box ka label khud mark hai.** To mark `x` seedha box `x` me jaata hai, bina kisi search ke.
- **Boxes banaavat se hi sorted hain.** Unhe 0 se 100 tak padhne par marks kam se zyada tak milte hain.
- **Box me count hota hai, list nahi.** Kyunki barabar marks ek jaise dikhte hain, unhe waapas likhne ke liye count hi kaafi hai.
- **Kaam hai `n` marks par 1 pass aur 101 boxes par 1 pass.** Kuch bhi is par nirbhar nahi ki input kitna mila-jula hai.

### Brute force

Hum me se zyaadatar ka pehla idea compare karke sort karna hota hai. Elementary sorts chapter ke sabse seedhe sorts aise karte hain, jaise selection sort:

```
for i = 0 to n - 2:
    m = i
    for j = i + 1 to n - 1:
        if a[j] < a[m]: m = j
    swap a[i], a[m]
print a
```

Ye saaf sahi hai: har pass bache hue sabse chhote mark ko position `i` par rakhta hai. Par ye lagbhag `n^2 / 2` comparisons karta hai. `n = 2 · 10^5` par ye **2 · 10^10 comparisons** hain. Ek tez C++ program shayad 10^9 seedhe kadam per second karta hai, to isko lagbhag 20 second chahiye, aur limit 1 second hai. Mili-juli list par insertion sort aur bubble sort ki bhi wahi `n^2` badhat hai. To haath se likha elementary sort yahan bahut dheema hai.

Aur **library sort**? C++ me `sort`, Java me `Arrays.sort`, Python me `sorted`. Ye O(n log n) hain. `n = 2 · 10^5` par `log2 n` lagbhag 18 hai, to ye lagbhag `2 · 10^5 · 18 = 3.6 · 10^6` comparisons hain. Ye tez hai. **To library sort bhi ye problem pass karta hai**, aur hamara `brute.py` theek yahi hai: `sorted(marks)`. Hum isse har test check karte hain.

To kuch naya kyun seekhna? 3 kaaran. Pehla, ginna aur bhi tez hai: lagbhag `2 · 10^5 + 101` kadam, bina kisi comparison ke. Doosra, library sort chhoti range ka faayda nahi utha sakta, aur aage kuch problems tabhi time me hal hoti hain jab tum uthao (jaise jab kai chhoti lists sort karni hon, ya jab 10^7 values hon). Teesra, ginti wala idea radix sort, bucket sort aur is chapter me aage aane wale "sabse bada gap" trick ki neev hai. Ye problem wo jagah hai jahan hum ise sabse aasaan case par practice karte hain.

> **Note:** Comparison sort aam taur par lagbhag `n log n` comparisons se kam me kabhi kaam nahi kar sakta. Counting sort comparison sort nahi hai, to us seema se bandha nahi hai. Keemat ye hai ki values ki range chhoti honi chahiye, yahan 101.

### Optimal

Tally sheet hi algorithm hai. Code me:

1. **101** zeros ka ek array `cnt` banao, har mark 0 se 100 ke liye ek box.
2. Har mark `x` ke liye `cnt[x] += 1` karo.
3. `v` ko 0 se **100** tak chalao (dono sire shaamil), aur `v` ko theek `cnt[v]` baar likho.

101 kyun, 100 kyun nahi? Boxes 0 se 100 tak numbered hain. Gino: 0 se 9 tak 10 boxes, 0 se 99 tak 100 boxes, to 0 se 100 tak **101 boxes**. Aam taur par `lo` se `hi` tak ki range me `hi - lo + 1` values hoti hain. Ye "+ 1" counting sort ka sabse aam bug hai.

Chalo is tareeke se Example 3 ko index 0 se chalaate hain. Marks `3 0 3 0 0 99 3` hain.

- index 0, mark 3: `cnt[3] = 1`.
- index 1, mark 0: `cnt[0] = 1`.
- index 2, mark 3: `cnt[3] = 2`.
- index 3, mark 0: `cnt[0] = 2`.
- index 4, mark 0: `cnt[0] = 3`.
- index 5, mark 99: `cnt[99] = 1`.
- index 6, mark 3: `cnt[3] = 3`.

Ab boxes padho. `v = 0`: `cnt[0] = 3`, `0 0 0` likho. `v = 1` aur `v = 2`: khaali. `v = 3`: `cnt[3] = 3`, `3 3 3` likho. Phir `v = 4` se `v = 98` khaali hain. `v = 99`: `99` likho. `v = 100`: khaali. Output `0 0 0 3 3 3 99` hai. Kul likhe gaye numbers `3 + 3 + 1 = 7 = n` hain, jaise hone chahiye: har student theek ek baar likha gaya.

Ye aakhri baat ek accha self-check hai: **counts ka jod `n` hota hai**. Agar tumhare output me `n` se kam numbers hain, to koi box chhoota ya koi dohraav gira.

**Ye sahi kyun hai?** Step 2 ke baad `cnt[v]` theek un students ki sankhya hai jinka mark `v` hai, kyunki har mark sirf apne box me 1 jodta hai, kisi aur me nahi. Step 3 values ko 0, 1, ..., 100 ke order me likhta hai, to har likha number apne pichle se kam nahi hota. Aur ye `v` ko theek `cnt[v]` baar likhta hai, to har mark output me utni baar aata hai jitna input me. Same marks, same baar, non-decreasing order me: yahi sorted list hai.

Ab lalchaane wale galat mod.

Pehla hai boxes ki ginti. `int cnt[100]` likhna natural lagta hai kyunki "marks 100 tak jaate hain". Example 1 par hi ye fail hota hai: mark 100 `cnt[100]` likhta hai, 101va box, jo maujood hi nahi. **Par isse crash milta hai, ya usse bhi bura!** Java me `ArrayIndexOutOfBoundsException` milta hai. C++ me koi check nahi: program kisi aur memory par likh deta hai aur bakwaas print kar sakta hai, ya chhote tests par theek bhi dikh sakta hai. Seekh: array ka size `max value + 1` rakho.

Doosra galat mod iska ulta hai: array kaafi bada hai, par output loop Python me `for v in range(100)` ya C++ me `v < 100` kehta hai. Wo 99 par ruk jaata hai. Example 2 par wo 100 ki 5 copies ki jagah khaali line print karta hai. Loop ko aakhri box tak pahunchna chahiye: `range(101)`, ya `v <= 100`.

Teesra galat mod boxes ko "dekha gaya" flags samajhna hai. Tum sahi ginte ho, par phir `cnt[v] > 0` ho to `v` ek baar print karte ho. Ye "alag marks print karo" ka code hai, ek alag problem. Example 3 par ye `0 3 99` print karta hai. Har dohraav `cnt[v]` baar likhna hai.

> **Note:** Counting sort ke liye chhote inputs par 3 cheezein test karo: **sabse chhoti value** (yahan 0), **sabse badi value** (yahan 100), aur **ek dohraane wali value**. Counting sort ke zyaadatar bugs inhi 3 me se kisi ek par dikhte hain.

**C++: gino, phir boxes se likho.**

```cpp
vector<int> cnt(101, 0);
for (int x : marks) cnt[x]++;
string s;
for (int v = 0; v <= 100; v++) {
    for (int t = 0; t < cnt[v]; t++) {
        if (!s.empty()) s += ' ';
        s += to_string(v);
    }
}
cout << s << "\n";
```

1 string banaakar ek baar print karna 2 · 10^5 chhote `cout` calls se tez hai, haalaanki `sync_with_stdio(false)` ke saath dono pass hote hain.

**Java: wahi, size 101 ke `int[]` aur ek `StringBuilder` ke saath.**

```java
int[] cnt = new int[101];
for (int x : marks) cnt[x]++;
StringBuilder sb = new StringBuilder();
for (int v = 0; v <= 100; v++) {
    for (int t = 0; t < cnt[v]; t++) {
        if (sb.length() > 0) sb.append(' ');
        sb.append(v);
    }
}
System.out.println(sb);
```

Java me naya `int[]` pehle se 0 se bhara hota hai, to use saaf karne ke liye alag loop nahi chahiye. Input `BufferedReader` aur `StringTokenizer` se padho, `Scanner` se nahi: 2 · 10^5 numbers ke liye `Scanner` dheema hai.

## Code likho

Kyunki ye blank-file problem hai, yahan poore program ki checklist hai, sirf core ki nahi:

- Kya tum `n` padhte ho, phir theek `n` marks, tez input ke saath?
- Kya `cnt` me **101** boxes hain, aur sab 0 se shuru hote hain?
- Kya ginti wala loop har mark ke liye `cnt[x]` me 1 jodta hai?
- Kya output loop 0 se 100 tak **aakhri box shaamil karke** jaata hai?
- Kya har `v` `cnt[v]` baar likha jaata hai, ek baar nahi?
- Kya marks single spaces se alag hain, aakhir me 1 newline ke saath?
- Kya counts ka jod `n` hai?

[[code-tabs]]

Saare 5 programs wahi 2 pass karte hain. C++ aur Java pehle output ko 1 string me jamaa karte hain, C chalte-chalte `printf` se print karta hai, aur JavaScript aur Python aakhir me ek list ko ek baar join karte hain. Koi bhi 2 marks compare nahi karta. Java `BufferedReader` par bane ek chhote `In` reader se padhta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki boxes kaise bharte hain, phir output me khaali hote hain.

[[visual:count-dry-run]]

Pehle 6 frames ginti wala pass hain: har mark apne box me girta hai, aur box 45 2 tak pahunchta hai. Agle frames output pass hain: sirf wo 5 boxes jo khaali nahi hain kuch likhte hain, aur box 45 2 copies likhta hai.

**Time complexity:** O(n + 101). Ginti wala pass har ek `n` mark ko ek baar chhoota hai. Output pass 101 boxes dekhta hai aur kul `n` numbers likhta hai. `n = 2 · 10^5` par ye lagbhag 4 · 10^5 seedhe kadam hain, library sort ke lagbhag 3.6 · 10^6 comparisons aur selection sort ke 2 · 10^10 ke muqaable.

**Space complexity:** boxes ke liye O(101), saath me input aur output khud. Aam taur par counting sort ko O(range) extra jagah chahiye, isliye ye chhoti range par fit hota hai, 10^9 tak ki values par nahi.

Dilchasp observations:

- **Counting sort kabhi 2 values compare nahi karta.** Order boxes ke order se aata hai.
- **Cost range par nirbhar hai, is par nahi ki input kitna mila-jula hai.** Sorted, ulta ya random input, sab ek jitna time lete hain.
- **Counts ka jod `n` hai.** Ye muft ka self-check hai.
- **Library sort bhi pass hota hai,** kyunki `n = 2 · 10^5` par O(n log n) chhota hai. Counting sort zyada tez aur zyada khaas auzaar hai.
- **Jab barabar values ek jaisi dikhti hain, to count kaafi hai.** Agar har value ke saath naam ya roll number hota, to neeche wala stable version chahiye hota.

Humne ise kaise test kiya:

- Library sort, `sorted(marks)`, ne har test check kiya.
- Sirf 100 wale, aur sirf 0 aur 100 wale tests, 100 boxes wale array aur 99 par rukne wale loop ko pakadte hain.
- Bahut dohraav wale tests, jaise 37 ki 5 · 10^4 copies, har mark ek baar print karne ko pakadte hain.
- 2 · 10^5 marks ke sorted, ulte aur random inputs speed aur output size, lagbhag 800 KB, check karte hain.
- 1 aur 2 students wale chhote tests sabse chhote inputs check karte hain, akele 0 mark samet.

Aam galtiyan:

- 101 ki jagah 100 boxes banaana.
- Output loop ko 99 par rokna.
- Har mark `cnt[v]` baar ki jagah ek baar print karna.
- Java me `Scanner` ya bahut saare unbuffered prints use karna, aur 2 · 10^5 numbers par dheema chalna.
- Haath se O(n^2) elementary sort likhna.

Is chapter ki related problems: `gaps-in-ticket-series` (sort ke baad padosiyon ko dekho aur jo gaayab hai wo dhoondho), `dense-rank-scoreboard` (index rakh kar sort karo, taaki har position ka jawab de sako), aur `widest-gap-bucket-method` (bucket idea, ginti ka rishtedaar, 10^9 tak ki values ke liye).

Interview follow-ups:

- **Agar har mark ke saath roll number ho, aur barabar marks ko apna input order rakhna ho?** Ye **stable** counting sort hai. Counts ko prefix sums me badlo, taaki `start[v]` mark `v` ki pehli output position ho. Phir students ko input order me lo aur har ek ko `start[x]` par rakho, phir `start[x]` me 1 jodo. Ye ab bhi O(n + range) hai, aur barabar marks apna order rakhte hain.
- **Agar marks -50 se 50 tak ho sakte hon?** Unhe khiskaao: box `x + 50` use karo. Range ab bhi 101 hai.
- **Agar values 10^9 tak jaayein?** 10^9 boxes ka count array bahut bada hai. Library sort use karo, ya **radix sort**, jo counting sort ko digit dar digit chalaata hai.
- **Agar sirf median, ya k-th sabse chhota mark chahiye?** Boxes par chalo aur counts jodte jao jab tak jod `k` tak na pahunche. Koi output list nahi chahiye.
- **Agar marks ek-ek karke aayein aur aakhir me sorted list print karni ho?** Boxes waise hi kaam karte hain: har naya mark 1 increment hai.

**Revision card:** marks 0..100 → size 101 ka `cnt`; har mark ke liye `cnt[x]++`; `v = 0..100` ke liye `v` ko `cnt[v]` baar likho; counts ka jod `n`; O(n + range); library sort bhi pass hota hai.

**Jab values chhoti range me rehti hain, to compare karna chhodo aur ginna shuru karo: boxes pehle se order me hain, to ginne ka 1 pass aur padhne ka 1 pass poora sort hai.**
