## Samasya

**`n` characters ki ek attendance string `s` di hai (`1` = present, `0` = absent) aur ek number `k`. Tum zyada se zyada `k` `0`s ko `1`s me badal sakte ho. Lagaatar `1`s ke sabse lambe silsile ki length print karo jo tumhe mil sakta hai.**

```
Input:
10 2
1101001110

Output:
6
```

Absent din 5 aur 6 badlo. Tab din 4 se 9 `111111` padhte hain, 6 ka silsila. 7 dino ke har block me kam se kam 3 absent din hain, aur 2 sessions 3 gaps nahi bhar sakte, to 6 sabse accha hai.

## Samasya samjho

Turant code par mat koodo. Statement dino ko **badalne** ki baat karta hai, par jawab ek **silsile** ke baare me hai. Dono ko jodte hain.

Maan lo present dino ka aakhri silsila din `l` se `r` tak hai. Us block ka har din ant me `1` hona chahiye. Jo din pehle se `1` the unka koi kharch nahi. Har din jo `0` tha use 1 make-up session chahiye. To:

**Block `l..r` tabhi `1`s ke silsile me badal sakta hai jab usme zyada se zyada `k` zeros hon.**

Block ke bahar ka `0` badalna is block ke liye bekaar hai, aur player ko saare `k` sessions use karne zaroori nahi. To problem ban jaata hai:

**String ka sabse lamba block dhoondho jisme zyada se zyada `k` zeros hon.**

Ye "longest valid window" problem hai, `budget-longest-stretch` jaisa hi aakaar. Wahan window kharch ka total rakhti thi; yahan wo **zeros ki ginti** rakhti hai. Ek `1` ka kharch 0 hai, ek `0` ka kharch 1, aur budget `k` hai.

Wo details jo output tay karti hain:

- **`k` 0 ho sakta hai.** Tab kuch nahi badalta, aur jawab `s` me pehle se maujood `1`s ka sabse lamba silsila hai (agar koi nahi to 0).
- **`k` zeros ki ginti se bada ho sakta hai.** Tab har zero badal sakta hai aur jawab `n` hai. Faltu sessions faltu din nahi banate.
- **Jawab kabhi `n` se zyada nahi.** Wo string ke ek block ki length hai.
- **Hum length print karte hain,** badle hue din nahi.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, k, s -> look at blocks of s -> keep the longest one with at most k zeros -> print its length
```

> **Note:** Jab problem kahe "tum zyada se zyada `k` cheezein badal sakte ho", to use aise dobara kehne ki koshish karo: "aisa block dhoondho jisme zyada se zyada `k` kharab cheezein hon". Badalna ek kahani hai; window algorithm hai.

### Input ke baare me sawaal

- String kitni lambi hai? **1 se 2 · 10^5 characters tak.**
- `k` kitna bada? **0 se `n` tak.**
- Kaunse characters aate hain? **Sirf `0` aur `1`.** String ek token hai bina spaces ke, to use string ki tarah padha jaata hai, numbers ki tarah nahi.
- Kya 64 bits chahiye? **Nahi.** Har ginti aur length zyada se zyada `n = 2 · 10^5` hai, jo `int` me fit hoti hai.

### Output ke baare me sawaal

- Kya jawab 0 ho sakta hai? **Haan,** sirf tab jab har din `0` ho aur `k = 0`.
- Kya jawab `n` ho sakta hai? **Haan,** jab zeros ki ginti zyada se zyada `k` ho.
- Kya kai output sahi ho sakte hain? **Nahi.** Sabse lambi length 1 number hai.

Ab hume kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se karte hain.

**Example 1:** `n = 10, k = 2`, `s = 1101001110` → `6`.

**Kyun ye example?** Isme 4 zeros hain, `k` se zyada, 3 alag jagah. Best block, din 4 se 9, beech me hai aur usme theek `k` zeros hain. Teesra zero aane par window ko ek saath 3 din chhodne padte hain.

**Example 2:** `n = 6, k = 0`, `s = 011101` → `3`.

**Kyun ye example?** `k = 0` ke saath window me ek bhi zero nahi ho sakta. Jawab bas `1`s ka sabse lamba silsila hai, yahan din 2 se 4. Ye check karta hai ki `k = 0` baaki kisi `k` ki tarah sambhala jaata hai.

**Example 3:** `n = 4, k = 2`, `s = 1011` → `4`.

**Kyun ye example?** Sirf 1 zero hai par 2 sessions. Jawab 4 hai, poori string, 5 nahi. Jo hal sochta hai "har session 1 din jodta hai", wo `3 + 2 = 5` print karta hai, jo string se lamba hai.

Example 1 par index 0 se shuru karte hain aur din 1 se shuru hone wale blocks aazmaate hain:

- Din 1 se 3: `110`, 1 zero. Theek.
- Din 1 se 5: `11010`, 2 zeros. Theek, length 5.
- Din 1 se 6: `110100`, 3 zeros. Bahut zyada.

Kya din 1 se 7 theek ho sakta hai? Nahi: usme wahi 3 zeros aur zyada hain. **Jab ek block me `k` se zyada zeros ho jaate hain, to usi start wale har lambe block me bhi hote hain.** Aur ulti disha me: agar ek block me zyada se zyada `k` zeros hain, to uske andar ke har block me bhi. Ye wahi "monotone" vyavhaar hai jo kabhi negative na hone wale kharch ka tha, aur yahi window ko kaam karne deta hai.

Observations:

- **Din jodne se zero count kabhi kam nahi hota; hataane se kabhi nahi badhta.**
- **Jawab zyada se zyada `k` zeros wala sabse lamba block hai.** Aur koi cheez maayne nahi rakhti.
- **Kaunse zeros badlenge ye block tay karta hai,** alag se nahi chuna jaata.
- **Window se jaane wala `1` count nahi badalta.** Sirf jaane wala `0` badalta hai.

### Brute force

Seedha tareeka har shuruaati din aazmata hai aur zeros ginta hua right chalta hai.

```
best = 0
for l = 1 to n:
    zeros = 0
    for r = l to n:
        if s[r] == '0': zeros = zeros + 1
        if zeros > k: stop this walk
        best = max(best, r - l + 1)
print best
```

Ye sahi hai: har start ke liye ye zyada se zyada `k` zeros wale sabse lambe block tak pahunchta hai, aur bahut zyada zeros wale pehle block par rukta hai, jiske baad har block me bhi bahut zyada hain.

Ye kitna slow hai? Jab `k` chhota hai aur zeros aam hain, har walk jaldi rukti hai. Par jab `k` zeros ki ginti jitna ya zyada hai, koi walk jaldi nahi rukti: har start string ke ant tak chalta hai. Ye `n + (n - 1) + ... + 1` hai, lagbhag `n^2 / 2`, **`n = 2 · 10^5` ke liye 2 · 10^10 character checks**. Limit 1 second hai. Hamare tests me aisi strings hain jahan `k` har zero ko cover karta hai, to slow version sach me fail hota hai.

> **Note:** "`k` bada hai" aasaan case lagta hai, aur jawab ke liye hai bhi (wo bas `n` hai). Early `break` wale brute force ke liye ye sabse bura case hai. Aasaan jawab wale inputs ko speed ke liye bhi hamesha test karo.

### Optimal

Hum ek window `l..r` aur uske andar zeros ki ginti rakhte hain.

- **Grow:** `r` ko ek din right khiskao. Agar `s[r]` `0` hai, to count me 1 jodo.
- **Shrink:** jab tak count `k` se upar hai, din `l` dekho. Agar wo `0` hai, 1 ghataao. Har case me `l` ko ek din right khiskao.
- **Record:** ab window me zyada se zyada `k` zeros hain, to `r - l + 1` ko best se compare karo.

Ye bilkul `budget-longest-stretch` ka template hai, bas "kharch jodo" ki jagah "zero gino". Shrink ke baad ki window din `r` par khatam hone wala sabse lamba valid block hai, aur `l` ko kabhi peeche nahi jaana padta, pehle wali wajah se hi: jo start `r` ke liye bahut left tha, wo `r + 1` ke liye bhi bahut left hai.

Example 1 chalte hain, `s = 1101001110`, `k = 2`. Text me din 1-based hain.

- Din 1 se 5 judte hain. Zeros din 3 aur 5 hain, count 2. Har kadam valid hai. Best 5 tak badhta hai.
- Din 6 (`0`) judta hai: count 3, bahut zyada. Din 1 (`1`) jaata hai: count 3 hi rehta hai. Din 2 (`1`) jaata hai: ab bhi 3. Din 3 (`0`) jaata hai: count 2. Window din 4 se 6, length 3.
- Din 7, 8, 9 (`1`s) judte hain: window din 4 se 9, length 6, count 2. **Best 6.**
- Din 10 (`0`) judta hai: count 3. Din 4 (`1`) jaata hai: 3. Din 5 (`0`) jaata hai: 2. Window din 6 se 10, length 5.

Hum 6 print karte hain. Din 6 dekho: window ne 3 din chhode, par unme se sirf 1 zero tha. Left ke `1`s ko bhi jaana pada, kyunki window ek block hai: hum unke upar se kood nahi sakte.

Example 3 par, `s = 1011`, `k = 2`, count kabhi 1 se aage nahi jaata, window kabhi nahi sikudti, aur best 4 ban jaata hai. Code me kahin bhi `k` kisi cheez me nahi judta, to jawab kabhi `n` se aage nahi ja sakta.

Example 2 par, `s = 011101`, `k = 0`, window me ek bhi zero nahi ho sakta. Din 1 `0` hai: wo judta hai, count 1 ho jaata hai, aur wahi din turant chala jaata hai, to window khaali hai aur best 0 rehta hai. Din 2, 3 aur 4 judte hain aur best 3 ho jaata hai. Din 5 `0` hai: wo judkar count 1 banata hai, to din 2, 3, 4 aur 5 sab jaate hain, ek kadam me ek, jab tak count phir 0 na ho. Din 6 judta hai, length 1. Hum 3 print karte hain: `k = 0` ke saath template bina kisi special code ke `1`s ka sabse lamba silsila dhoondh leta hai.

Zeros ko zyada chalaaki se kyun na chunein, jaise "`1`s ke silsilon ke beech sabse chhote gaps wale `k` zeros badlo"? Kyunki jo zeros tum badalte ho wo **string ke order me ek doosre ke saath** hone chahiye: agar tum din 3 aur din 9 ka zero badlo par din 6 ka nahi, to silsila din 6 par toot jaata hai. Accha chunaav hamesha `k` lagaatar zeros hai (sirf zeros ginkar), aur unke aaspaas ke saare `1`s agle na badle zero tak. Window aise har chunaav ko apne aap, left se right, aazma leti hai, to haath se kuch chunne ki zaroorat nahi.

**Ye kitna kaam hai?** Har din ek baar judta hai aur zyada se zyada ek baar jaata hai, aur `l` kabhi peeche nahi jaata. To saari shrinking milkar zyada se zyada `n` kadam hai, aur poora run zyada se zyada `2n` kadam: **amortised O(n)**.

Ab lalchaane wale galat mod.

Pehla hai blocks ki jagah sessions me sochna: "window me kuch `1`s hain, aur `k` sessions `k` aur din jodte hain, to silsila `ones + k` hai." Example 1 par ye sanyog se 6 print karta hai, kyunki best window me theek `k` zeros hain. **Par ye galat jawab deta hai!** Example 3 par window me 3 ones aur sirf 1 zero hai, aur `3 + 2 = 5` string se lamba hai. Seekh: session sirf wahan madad karta hai jahan badalne ke liye `0` ho. Window ki length, `r - l + 1`, badle hue zeros ko pehle se sahi ginti hai.

Doosra galat mod shrink me hai. Ek learner likhta hai: "`l` ko `1`s ke upar se le jao; jab `s[l]` `0` ho, count kam karo." Par wo `l` ko us `0` ke aage le jaana bhool jaata hai. Count kehta hai zero chala gaya, jabki window me wo ab bhi hai. Example 1 par ye 8 print karta hai. Usse bhi bura, agli baar jab count bahut zyada hota hai, `l` usi `0` par baitha hai, count phir girta hai, aur window badhti rehti hai. Fix template hai: **`while` ka har pass theek 1 din hatata hai**: agar wo din `0` hai to count kam karo, aur hamesha `l++` karo.

Teesra galat mod har start se slow walk hai, jo upar naapa ja chuka hai.

**C++: zeros ki ginti aur 2 pointers.**

```cpp
int best = 0, zeros = 0, l = 0;
for (int r = 0; r < n; r++) {
    if (s[r] == '0') zeros++;
    while (zeros > k) {
        if (s[l] == '0') zeros--;
        l++;
    }
    if (r - l + 1 > best) best = r - l + 1;
}
cout << best << "\n";
```

String ko `cin >> s` se `std::string` me padho. Usme spaces nahi, to 1 read poori line le leta hai. Characters ko `'0'` se compare karo, number 0 se nahi.

**Java: wahi `charAt` ke saath.**

```java
int best = 0, zeros = 0, l = 0;
for (int r = 0; r < n; r++) {
    if (s.charAt(r) == '0') zeros++;
    while (zeros > k) {
        if (s.charAt(l) == '0') zeros--;
        l++;
    }
    if (r - l + 1 > best) best = r - l + 1;
}
System.out.println(best);
```

`In` reader ka `in.next()` poori string 1 token ki tarah lautata hai. `s.charAt(i)` O(1) hai, to loop O(n) rehta hai.

## Code likho

Agar Example 1 ka walk saaf hai, to code chhota hai. Pehle sanity checks:

- Kya string string ki tarah padhi gayi, aur characters `'0'` se compare hote hain?
- Kya count sirf tab badalta hai jab `0` judta ya jaata hai?
- Kya `while` ka har pass `l` ko theek 1 se khiskaata hai?
- Kya length `r - l + 1` `while` ke baad record hoti hai, bina `k` jode?
- Kya `k = 0` kaam karta hai, aur kya `k ≥` zeros ki ginti `n` deta hai?

[[code-tabs]]

Saare 5 programs window ke liye zero count rakhte hain, right par badhte hain, aur jab tak count `k` se upar hai left par sikudte hain. Koi value `n` se aage nahi ja sakti, to har jagah saada `int` kaafi hai. Java string `In` reader ke `next()` se padhta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki zero count window ko kaise control karta hai.

[[visual:makeup-window-dry-run]]

Window 2 zeros ke saath 5 din tak badhti hai. Din 6 ka teesra zero left se 3 din bahar karwata hai, jab tak ek zero na chala jaaye. Phir 3 present din judte hain aur window 6 din tak pahunchti hai, ab bhi 2 zeros ke saath. Aakhri zero 2 din bahar karwata hai, aur isse lamba kuch nahi aata.

**Time complexity:** O(n). Har din ek baar judta hai aur zyada se zyada ek baar jaata hai: sabse bade input ke liye lagbhag 4 · 10^5 kadam, jabki `k` har zero ko cover kare to brute force ke 2 · 10^10.

**Space complexity:** string ke liye O(n); window ko sirf `l`, `r` aur count chahiye.

Dilchasp observations:

- **"Zyada se zyada `k` badlo" ka matlab "zyada se zyada `k` kharab items wali window" hai.** Ye dikh gaya, to problem longest valid window hai.
- **Count 0s aur 1s ka sum hai.** Zeros ginna har `0` ke liye 1 aur har `1` ke liye 0 kharch jodne jaisa hai, budget `k` ke saath.
- **`while` ka ek kadam = ek din bahar.** Us din ke liye count update hota hai, aur `l` hamesha khisakta hai.
- **Window ki length me badle hue din pehle se shaamil hain,** to upar se kabhi `k` mat jodo.

Humne ise kaise test kiya:

- Brute force ne, har block me zeros ginkar, har chhota test check kiya.
- Jin tests me zeros ki ginti `k` se kam hai, wo "ones + k" pakadte hain (wo `n` paar kar jaata hai).
- Kai gaps wale tests us shrink ko pakadte hain jo `0` ke aage jaane ki jagah us par ruk jaata hai.
- `k = 0`, saare zeros, saare ones, aur `k = n` wale tests jawab ke kinare check karte hain: 0, ek saada silsila, aur `n`.
- `n = 2 · 10^5` wale tests jahan `k` har zero ko cover karta hai, brute force se lagbhag 2 · 10^10 checks karwaate hain.

Aam galtiyan:

- Window ki length ki jagah `ones + k` jawab dena.
- `0` ke liye count kam karna par `l` ko uske aage na le jaana.
- `1` jaane par count kam karna.
- `s[i]` ko character `'0'` ki jagah number 0 se compare karna.
- Har start se chalna, jo O(n^2) hai.

Is chapter ke related problems: `budget-longest-stretch` (wahi window, count ki jagah sum ke saath), `longest-same-after-k-replacements` (letters ki string: "kharab" din wo hain jo window ke sabse aam letter se alag hain), aur `longest-ones-after-one-delete` (zyada se zyada 1 zero wali window, jahan wo zero badalne ki jagah delete hota hai).

Interview follow-ups:

- **Agar ye bhi batana ho ki kaunse din badalne hain to?** Jab best behtar ho to `l` save karo; `l` aur `l + best - 1` ke beech ke zeros badalne wale din hain.
- **Agar har absent din ka apna kharch ho aur tumhare paas budget ho to?** Tab count kharch ka sum ban jaata hai, aur ye bilkul `budget-longest-stretch` hai jisme `1`s ka kharch 0 rakha gaya.
- **Agar `k` kai queries me badalta ho to?** Zeros ki positions pehle se nikaal lo. Diye gaye `k` ke liye best block ek zero ke theek baad se `k + 1` jagah aage wale zero ke theek pehle tak chalta hai, to har query zero list par ek scan hai.
- **Agar string ek gol ghera ho to?** String ko khud se jodo aur window ki length `n` tak seemit rakho.

**Revision card:** zeros ki ginti ke saath window `l..r`; din `r` jodo; jab tak `zeros > k`, din `l` hatao (agar wo `0` hai to count kam karo) aur `l++`; `best = max(best, r - l + 1)`. O(n).

**Jab tum `k` tak kharab items theek kar sakte ho, to wo sabse lambi window dhoondho jisme unme se zyada se zyada `k` hon: sirf zaroori cheez gino, har kadam ek din hatao, aur window ki length hi jawab hai.**
