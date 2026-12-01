## Samasya

**`n` dino ka doodh `d[1..n]` aur ek block length `k` diye hain. `k` lagaatar dino ke har block ka total print karo, din 1 se shuru hone wale block se lekar din `n` par khatam hone wale block tak, sab 1 line par.**

```
Input:
7 3
40 35 50 45 30 55 60

Output:
125 130 125 130 145
```

3 dino ke 5 blocks hain: din 1 se 3, 2 se 4, 3 se 5, 4 se 6 aur 5 se 7. Unke total 125, 130, 125, 130 aur 145 hain, aur hum unhe isi order me print karte hain, ek ek space se alag.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki block kya hai, kitne hain, aur output line kaisi dikhti hai.

Block **theek `k` lagaatar din** hai. Din `s` se shuru hone wala block `s, s + 1, ..., s + k - 1` ko dhakta hai. Uska aakhri din maujood hona chahiye, to `s + k - 1 ≤ n`, yaani `s ≤ n - k + 1`. To shuruaati din `1, 2, ..., n - k + 1` hain, aur line me **`n - k + 1` numbers** hain.

Is ginti ko 2 siron par check karo. `k = n` ke saath theek 1 block hai, poori list, aur `n - n + 1 = 1`. `k = 1` ke saath har din apna block hai, aur wo `n` hain, `n - 1 + 1 = n`. `k = 1` par output bas input ki readings dobara hai, jo ek accha self-check hai.

Output ka dhaancha tay hai: **1 line, ek ek space se alag numbers, shuruaati din ke order me.** Aage koi ginti nahi, har number ki alag line nahi.

Hal ka dhaancha, use jaanne se pehle:

```
read d -> for every start s: total of days s..s+k-1 -> append it to the line -> print the line once
```

> **Note:** Ab tak ke zyaadatar problems ke ulat, yahan output bada hai. `n = 2 · 10^5` aur `k = 1` ke saath tum 2 · 10^5 numbers print karte ho. Kaise print karte ho, ye utna hi maayne rakhta hai jitna kaise compute karte ho.

### Input ke baare me sawaal

- Kitne din? **1 se 2 · 10^5 tak.**
- Block kitna lamba? **1 se `n` tak.** `k = n` allowed hai, aur theek 1 number deta hai.
- Reading kitni badi? **0 se 10^9 millilitre tak.** 0 allowed hai: wo din jab doodh phenk diya gaya.
- Total kitna bada ho sakta hai? **`k · 10^9 = 2 · 10^14` tak.** Iske liye 64 bits chahiye: C++ me `long long`, Java me `long`. 10^9 ke 3 din bhi 3 · 10^9 banate hain, jo `int` me nahi samaata.

### Output ke baare me sawaal

- Kya line kabhi khaali hoti hai? **Nahi.** Kyunki `k ≤ n`, hamesha kam se kam 1 block hai.
- Kya 2 blocks ka total same ho sakta hai? **Haan.** Dono print hote hain; kuch milaaya ya chhoda nahi jaata.
- Kya order tay hai? **Haan,** shuruaati din se. To theek 1 sahi line hai.

Inme se har jawab code ki ek line hai: 64-bit type, totals ki ginti, aur line kaise banti hai.

Ab hum kaam jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se karte hain.

**Example 1:** `n = 7, k = 3`, doodh `40 35 50 45 30 55 60` → `125 130 125 130 145`.

**Kyun ye example?** Isme 5 blocks hain, ye dekhne ke liye kaafi ki 1 block se agle tak total kaise badalta hai. 2 totals dohraate hain (125 aur 130), jo dikhata hai ki barabar totals dono print hote hain.

**Example 2:** `n = 4, k = 4`, doodh `10 0 7 3` → `20`.

**Kyun ye example?** `k = n`, to theek 1 block hai. Galat seema wala loop yahan kuch bhi print nahi karta. Isme ek 0 wala din bhi hai, jo ek normal value hai, koi khaas case nahi.

**Example 3:** `n = 4, k = 3`, doodh `1000000000 1000000000 1000000000 5` → `3000000000 2000000005`.

**Kyun ye example?** Pehla total 3 · 10^9 hai, `int` ki pakad 2147483647 se zyada. 32-bit total yahan negative number print karta hai.

Example 1 par index 0 se shuru karke har block haath se jodte hain. Code me din indices 0 se 6 par hain, to din 1 se 3 ka block indices 0 se 2 hai.

- Din 1 se 3: `40 + 35 + 50 = 125`.
- Din 2 se 4: `35 + 50 + 45 = 130`.
- Din 3 se 5: `50 + 45 + 30 = 125`.
- Din 4 se 6: `45 + 30 + 55 = 130`.
- Din 5 se 7: `30 + 55 + 60 = 145`.

Shabdon me yahi brute force hai: har block ke liye uske `k` din jodo.

Ab 2 padosi blocks ko saath saath dekho:

```
days 1..3:  40  35  50
days 2..4:      35  50  45
```

Wo 35 aur 50 share karte hain. Doosra total pehla hai, minus bahar gaya din (40), plus andar aaya din (45): `125 - 40 + 45 = 130`. 1 line me yahi is chapter ka poora idea hai.

Observations:

- **`n - k + 1` totals hain,** aur sab print karne hain, to hum lagbhag `n` steps ke kaam se behtar nahi kar sakte.
- **2 padosi blocks `k - 1` din share karte hain.** Sirf 1 din aata hai aur 1 din jaata hai.
- **Totals bahut bade ho sakte hain,** to chalta total 64-bit hona chahiye.
- **Output lamba hai,** to use ek baar banana aur ek baar print karna chahiye.

### Brute force

Seedha tareeka har block ko shuru se jodta hai.

```
for s = 1 to n - k + 1:
    total = 0
    for j = s to s + k - 1:
        total = total + d[j]
    print total (with a space before it, except the first)
```

Ye saaf taur par sahi hai, aur hamara `brute.py` hai. Kitna slow? `k` jod wale `n - k + 1` blocks, to `(n - k + 1) · k` jod. Ye `k = 1` aur `k = n` par chhota hai, aur `k = n / 2` ke paas sabse bada, jahan ye lagbhag `n^2 / 4` hai. `n = 2 · 10^5` ke liye ye **10^10 jod** hain, C++ me lagbhag 10 seconds, jabki limit 1 second hai. Hamare bade tests `n = 2 · 10^5` ke saath `k = 10^5` use karte hain, to brute force sach me time out hota hai.

> **Note:** `k = 1` ya `k = n` wala test O(n · k) hal ko nahi pakad sakta, kyunki wahan product sirf `n` hai. Slow case beech me hai. Window problem ke liye apne tests banao to hamesha `k = n / 2` jodo.

### Optimal

1 number rakho, `total`, abhi wale block ka sum. Block ko 1 din right khiskane se theek 2 din badalte hain:

- naya right din andar aata hai: use jodo;
- purana left din bahar jaata hai: use ghatao.

Beech ke `k - 1` din pehle se `total` me hain, to unhe chhodo.

Ab indices, 0-based. Jo block index `i` par **khatam** hota hai wo indices `i - k + 1` se `i` hai. Pehla block `i = k - 1` par khatam hota hai. `i - 1` par khatam hone wale block se `i` par khatam hone wale block par jaate waqt din `d[i]` andar aata hai aur din `d[i - k]` bahar jaata hai, kyunki `i - k` naye pehle index `i - k + 1` ke theek left me hai. Aakhri block `i = n - 1` par khatam hota hai.

```
total = d[0] + d[1] + ... + d[k - 1]     // the first block
print total
for i = k to n - 1:
    total = total + d[i] - d[i - k]      // d[i] comes in, d[i - k] leaves
    print " " + total
```

Ye kitne numbers print karta hai? 1 loop se pehle, aur `k` se `n - 1` tak har `i` ke liye 1, jo `n - k` aur hain. Milkar `n - k + 1`. Ye shuru wali ginti se milta hai, to koi block khoya nahi aur koi do baar print nahi hua.

Example 1 chalte hain:

- Pehla block, indices 0 se 2: `40 + 35 + 50 = 125`. 125 print karo.
- `i = 3`: andar `d[3] = 45`, bahar `d[0] = 40`. `125 + 45 - 40 = 130`.
- `i = 4`: andar `30`, bahar `d[1] = 35`. `130 + 30 - 35 = 125`.
- `i = 5`: andar `55`, bahar `d[2] = 50`. `125 + 55 - 50 = 130`.
- `i = 6`: andar `60`, bahar `d[3] = 45`. `130 + 60 - 45 = 145`.

Line `125 130 125 130 145` hai, wahi jo haath se aayi.

Isi update ko dekhne ka ek doosra tareeka bhi hai. Indices 0 se `i - 1` ke total ko `pre[i]` likho. `i` par khatam hone wale block ka total `pre[i + 1] - pre[i - k + 1]` hai, aur `i - 1` par khatam hone wale block ka total `pre[i] - pre[i - k]` hai. In 2 ko ghatao aur lagbhag sab kat jaata hai: bachta hai `d[i] - d[i - k]`. To sliding window pichhle chapter ka prefix sum idea hi hai, bas prefix sums ka array phenk diya gaya kyunki hume hamesha sirf sabse naya fark chahiye. Isi liye dono tareeke har test par bilkul same numbers dete hain.

**Ye sahi kyun hai?** Loop se pehle `total` indices 0 se `k - 1` ka sum hai, pehla block. Agar step `i` se pehle wo indices `i - k` se `i - 1` ka sum hai, to `d[i]` jodna aur `d[i - k]` hatana theek indices `i - k + 1` se `i` chhodta hai, yaani `i` par khatam hone wala block. To har print hua number sahi total hai, shuruaati din ke order me, aur wo `n - k + 1` hain.

Ab lalchaane wale galat mod.

Pehla hai **ghatana bhool jaana**. Tum `total += d[i]` likhte ho aur print karte ho. Example 1 par pehla number sahi hai, 125, par agla `125 + 45 = 170` hai, phir 200, phir 255. "Block" din 1 se badhta hi rehta hai. **Par ye galat jawab deta hai!** Window ke 2 sire hain, aur dono khisakne chahiye. Ek jaldi wala self-check ye bug pakadta hai: `k = 1` ke saath output khud input hona chahiye. Badhta hua total uski jagah running sums print karta hai.

Doosra galat mod loop ki seema hai. Agar tum "abhi wala block print karo, phir khisko" ko `for (s = 0; s < n - k; s++)` se likhte ho, to `n - k` numbers print hote hain. Aakhri din par khatam hone wala block kabhi print nahi hota. Example 2 par, `k = n`, loop chalta hi nahi, aur line khaali hai. Hamesha `k = n` test karo: wahan theek 1 number hona chahiye.

Teesra galat mod type hai. `int total` Example 3 ke liye `-1294967296` print karta hai, kyunki 3 · 10^9 32 bits me ghoom jaata hai. Java tumhe warning nahi deta; number bas ghoom jaata hai. `total` ke liye `long long` ya `long` use karo. Readings ko bhi 64-bit rakhna zyada safe hai, taaki `d[i] - d[i - k]` bhi 64 bits me nikle.

Chautha galat mod print karne ki speed ka hai, compute karne ka nahi. C++ me har number ke liye `cout << total << endl;` har baar output flush karta hai, jo 2 · 10^5 numbers ke liye seconds le sakta hai. Java me har number ke liye `System.out.print(total + " ")` bhi slow hai. Line ko `string` ya `StringBuilder` me banao aur ek baar print karo. Computation O(n) hai; printing ko slow hissa mat banne do.

> **Note:** Ho sake to trailing space se bacho, space ko pehle number ke alawa har number ke **pehle** rakhkar. Bahut judges use ignore karte hain, par exact checker shayad na kare, aur is aadat ki koi keemat nahi.

**C++: `long long` me chalta total, 1 output string.**

```cpp
long long total = 0;
for (int i = 0; i < k; i++) {
    total += d[i];
}
string out = to_string(total);
for (int i = k; i < n; i++) {
    total += d[i] - d[i - k];
    out += ' ';
    out += to_string(total);
}
cout << out << "\n";
```

`d` ek `vector<long long>` hai, to `d[i] - d[i - k]` 64-bit difference hai, aur `to_string` har total ko text banata hai.

**Java: wahi `long` aur `StringBuilder` ke saath.**

```java
long total = 0;
for (int i = 0; i < k; i++) {
    total += d[i];
}
StringBuilder out = new StringBuilder().append(total);
for (int i = k; i < n; i++) {
    total += d[i] - d[i - k];
    out.append(' ').append(total);
}
System.out.println(out);
```

`append(long)` number seedha likhta hai, har total ke liye pehle alag `String` banaye bina.

## Code likho

Idea chhota hai. Bugs details me rehte hain. Sanity checks:

- Kya `total` 64-bit hai, aur kya readings 64-bit hain ya kam se kam 64 bits me judti hain?
- Kya pehla block indices 0 se `k - 1` ka sum hai, loop se pehle print hua?
- Kya loop `i = k` se `i = n - 1` tak jaata hai, `d[i]` jodta aur `d[i - k]` ghatata hai?
- Kya line me `n - k + 1` numbers hain? `k = n` (1 number) aur `k = 1` (`n` numbers, khud input) check karo.
- Kya output ek baar bana aur ek baar print hua, numbers ke beech ek ek space ke saath?

[[code-tabs]]

Saare 5 programs pehla block banate hain, phir 1 jod aur 1 ghataav se 1 din ek baar me khiskate hain, har total ko 1 line me jodte hue. C++, Java aur C 64-bit integers use karte hain. JavaScript numbers 2^53 tak exact hain, lagbhag 9 · 10^15, to 2 · 10^14 tak ke totals safe hain. Python aur JavaScript totals ki list ko spaces se jodte hain; C har total `printf` se print karta hai, jo buffered hai aur kaafi tez hai.

## Jaancho aur seekho

Example 1 par code chalao aur block ko khiskate dekho.

[[visual:milk-window-dry-run]]

Pehle 3 din total 125 banate hain. Uske baad har step 1 jod aur 1 ghataav hai, aur totals ki list 1 se badhti hai: 130, 125, 130, 145.

**Time complexity:** O(n). Pehla block `k` jod leta hai aur `n - k` moves me se har ek 2 operations. Totals ko text banana bhi O(n) characters hai. `n = 2 · 10^5` ke liye ye ek million steps se kam hai, jabki `k = n / 2` par brute force 10^10 karta hai.

**Space complexity:** Readings aur output line ke liye O(n). Window khud 1 number hai.

Dilchasp observations:

- **Padosi windows 2 values se alag hoti hain,** 1 andar aur 1 bahar. Isi liye window O(1) me khisak sakti hai.
- **`k = 1` output ko input ke barabar banata hai.** Ye ghataav wale step ka muft test hai.
- **`k = n` output ko theek 1 number banata hai.** Ye loop ki seema ka muft test hai.
- **Jab output bada ho, printing algorithm ka hissa hai.** Ek baar banao, ek baar print karo.

Humne kaise test kiya:

- Brute force ne, har block jodkar, har chhota test check kiya.
- Spike test (chhote dino ke beech 1 bada din) totals ko badhte aur phir wapas girte dikhata hai; jo hal kabhi nahi ghatata wo unhe upar hi rakhta hai.
- `k = n` wale tests aur wo tests jahan akela alag block aakhir me hai, 1 pehle rukne wale loop ko pakadte hain.
- 10^9 ki readings wale tests 32-bit total ko pakadte hain.
- `n = 2 · 10^5` aur lagbhag `n / 2` wale `k` ke tests brute force se lagbhag 10^10 jod karwaate hain.
- Har test ko 900 KB ki limit ke andar rakhne ke liye sabse lambe tests 0 se 9 tak ki readings use karte hain, aur 10^9 tak ki readings wale tests me zyada se zyada 6 · 10^4 din hain.

Aam galtiyan:

- `n - k + 1` ki jagah `n - k` totals print karna.
- Bahar jaane wala din ghatana bhool jaana.
- Total ko `int` me rakhna.
- Har number ke baad output flush karna (loop me `endl`).
- Har block ko shuru se phir jodna.

Is chapter ke related problems: `k-hour-rain-average` wahi chalta total use karta hai par sirf test paas karne wali windows ginta hai, `vowel-rich-window` sum ki jagah vowels ki ginti khiskata hai, aur `first-negative-each-window` bhi har window ka 1 jawab print karta hai, par wo jawab sum nahi hai, to use alag tarah ki yaaddasht chahiye.

Interview follow-ups:

- **Agar har block ka average print karna ho to?** `total / k` decimal ki tarah print karo, ya, agar exact jawab chahiye, to fraction ya total print karo aur `k` ko samjha hua chhodo. Sliding wala hissa nahi badalta.
- **Agar readings stream ki tarah aayen aur tum sab store na kar sako to?** Sirf aakhri `k` readings ek queue me rakho: naya din push karo, sabse purana pop karo, aur total update karo. Memory O(k) ho jaati hai.
- **Agar kai alag `k` values hon to?** Prefix sums ek baar banao; tab koi bhi block total O(1) me `pre[s + k - 1] - pre[s - 1]` hai.
- **Agar har block ka sum nahi, product chahiye to?** Value 0 ho to product ko safely "un-multiply" nahi kar sakte, to seedha slide toot jaata hai. Tum zeros alag gin sakte ho, ya 2 stacks use kar sakte ho. Sliding tab sabse accha chalta hai jab operation ulta kiya ja sake.
- **Agar blocks aakhri din se pehle din tak ghoom sakte hon to?** Index `i` ko `i % n` maano aur loop `n` blocks ke liye chalao.

**Revision card:** `n - k + 1` totals; pehla total indices 0 se `k - 1` par; `i = k` se `n - 1` tak `total += d[i] - d[i - k]` se slide; 64-bit; 1 line banao aur ek baar print karo; O(n).

**Window ke 2 sire hain: ek par jodo, doosre par ghatao, aur bharosa karne se pehle ginti ko `k = 1` aur `k = n` par check karo.**
