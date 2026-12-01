## Samasya

**`n` minuton ke customers `c[1..n]` diye hain, har minute ka neend wala flag `t[1..n]`, aur ek length `k`. Zyada se zyada 1 window chuno, `k` lagaatar minuton ki, jo chust ban jaati hai. Khush customers ki sabse badi sankhya print karo. Customer tab khush hai jab uska minute chust ho, ya to apne aap (`t[i] = 0`) ya chai ki wajah se.**

```
Input:
8 3
4 2 1 6 4 3 5 5
0 1 1 0 1 1 0 1

Output:
23
```

Minute 1, 4 aur 7 waise hi chust hain, aur wo `4 + 6 + 5 = 15` khush customers dete hain. Chai 3 lagaatar minute dhak sakti hai. Sabse acchi jagah minute 6 se 8 hai: minute 6 se 3 customers bachte hain, minute 7 pehle se chust tha, minute 8 se 5 bachte hain. Isse 8 judte hain, to jawab `15 + 8 = 23` hai.

## Samasya samjho

Turant code par mat koodo. Pehle dekhte hain ki chai asal me badalti kya hai, kyunki is samasya ki poori chaal yahi hai.

Har customer theek 1 kism me aata hai, 2 me se:

- **Chust minuton ke customers** (`t[i] = 0`). Ye khush hain, chai ho ya na ho. Bholu kuch bhi kare, inhe nahi badal sakta.
- **Neend wale minuton ke customers** (`t[i] = 1`). Ye naraaz hain, **jab tak** inka minute chai ki window ke andar na aaye. Tab ye khush ho jaate hain.

To jawab 2 hisson ka jod hai:

```
answer = base + rescued
base    = sum of c[i] over the alert minutes        (fixed, does not depend on the window)
rescued = sum of c[i] over the sleepy minutes inside the window
```

Pehla hissa poore din ke liye ek hi number hai. Sirf doosra hissa is par nirbhar hai ki Bholu chai kahan pita hai. To sawaal ban jaata hai: **`k` minuton ki kaunsi window sabse zyada customers bachaati hai?**

Ise ek helper list se pakka karte hain. Har minute ke liye maano

```
g[i] = c[i] if t[i] = 1, else 0        (the same as c[i] * t[i])
```

`g[i]` matlab "agar chai minute `i` ko dhake to wo kitna jodta hai". Chust minute 0 jodta hai, kyunki uske customers pehle se `base` me gine gaye hain. Neend wala minute apne saare customers jodta hai. Ab `s` se shuru hone wali window ka `rescued` bas `g[s] + g[s + 1] + ... + g[s + k - 1]` hai, `k` lagaatar values ka seedha jod. Aur hume aisa sabse bada jod chahiye. Ye ek **fixed-size sliding window** hai.

Kitni windows hain? `s` se shuru hone wali `k` minute ki window `s + k - 1` par khatam hoti hai, aur wo zyada se zyada `n` hona chahiye. To `s` 1 se `n - k + 1` tak chalta hai, yaani **`n - k + 1` windows**. `n = 8` aur `k = 3` ke saath ye 6 hain.

Hal ka dhaancha, hal jaanne se pehle:

```
read c, t -> base = alert customers -> slide a window of k over g = c * t -> keep the largest -> print base + largest
```

> **Note:** Jab koi choice total ke sirf ek hisse ko badalti hai, to pehle total ko ek fixed hisse aur ek badalne wale hisse me baanto. Phir sirf badalne wale hisse ko optimise karo. Yahan chust customers fixed hissa hain, aur unhe window me milaana sabse aam galti hai.

### Input ke baare me sawaal

- Kitne minute? **1 se 2 · 10^5 tak.**
- Chai kitni der chalti hai? **1 se `n` minute tak.** `k = n` allowed hai: tab akeli window poora din hai aur har customer khush hai.
- Ek minute me kitne customers? **0 se 10^9 tak.** Minute khaali bhi ho sakta hai.
- Flags kya hain? **Sirf 0 ya 1.** 1 matlab neend me.
- Jawab kitna bada ho sakta hai? **`n · 10^9 = 2 · 10^14` tak.** Iske liye 64-bit type chahiye: C++ me `long long`, Java me `long`. 10^9 ke 3 minute bhi 3 · 10^9 banate hain, jo `int` se zyada hai.

### Output ke baare me sawaal

- Kya Bholu ko chai peeni hi hai? **Nahi, zyada se zyada ek baar.** Par peene se kabhi nuksaan nahi hota, kyunki har `g[i] ≥ 0`. To hum maan sakte hain ki wo hamesha pita hai.
- Kya jawab 0 ho sakta hai? **Haan,** jab har `c[i]` 0 ho.
- Agar koi minute neend wala na ho? **Tab har window 0 bachaati hai,** aur jawab saare customers ka total hai.

Har sawaal code ki ek line badalta hai: 64-bit type, best window ki shuruaati value, aur window ke andar hum kya jodte hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 8, k = 3`, customers `4 2 1 6 4 3 5 5`, flags `0 1 1 0 1 1 0 1` → `23`.

**Kyun ye example?** Isme chust aur neend wale minute mile hue hain. Sabse acchi window (minute 6 se 8) me ek chust minute hai, minute 7, 5 customers ke saath. Jo program saare customers par slide karta hai wo un 5 ko do baar ginega. Aur pehla neend wala minute, minute 2, wahan nahi hai jahan sabse acchi window shuru hoti hai.

**Example 2:** `n = 5, k = 2`, customers `3 0 4 4 1`, flags `1 1 1 1 1` → `8`.

**Kyun ye example?** Bholu poore din neend me hai, to `base = 0` aur jawab sirf sabse acchi window hai. Windows 3, 4, 8 aur 5 bachaati hain. Pehle neend wale minute se shuru karne par sirf 3 milte hain.

**Example 3:** `n = 4, k = 2`, customers `2 3 1 5`, flags `0 0 0 0` → `11`.

**Kyun ye example?** Bholu poore din chust hai. Chai kisi ko nahi bachaati, to jawab bas total hai, 11. Jo program saare customers ki window jodta hai wo `11 + 6 = 17` print karta hai, jo stall par aaye customers se bhi zyada hai.

Chalo Example 1 par index 0 se shuru karte hain, 0-based minuton me, jaise code dekhta hai. Pehle base:

- `i = 0`: chust, base 4 ho gaya.
- `i = 1`, `i = 2`: neend me, chhodo.
- `i = 3`: chust, base 10 ho gaya.
- `i = 4`, `i = 5`: neend me, chhodo.
- `i = 6`: chust, base 15 ho gaya.
- `i = 7`: neend me, chhodo.

To `base = 15`. Ab helper list `g = c * t`:

```
i:    0  1  2  3  4  5  6  7
c:    4  2  1  6  4  3  5  5
t:    0  1  1  0  1  1  0  1
g:    0  2  1  0  4  3  0  5
```

3 ki 6 windows, haath se jodi hui:

- minute 0 se 2: `0 + 2 + 1 = 3`
- minute 1 se 3: `2 + 1 + 0 = 3`
- minute 2 se 4: `1 + 0 + 4 = 5`
- minute 3 se 5: `0 + 4 + 3 = 7`
- minute 4 se 6: `4 + 3 + 0 = 7`
- minute 5 se 7: `3 + 0 + 5 = 8`

Sabse badi 8 hai, to jawab `15 + 8 = 23` hai. Shabdon me yahi brute force hai.

Observations:

- **Base kabhi nahi badalta.** Use ek baar, 1 pass me gino.
- **Window ke liye sirf `g` maayne rakhta hai.** `g` me chust minute 0 hain, to wo window ke andar bina nuksaan ke baith sakte hain.
- **Har `g[i] ≥ 0`.** To sabse acchi window kam se kam 0 hai, aur chai peena kabhi ghaata nahi.
- **2 padosi windows `k - 1` minute share karti hain.** Minute 3 se 5 aur 4 se 6 minute 4 aur 5 share karti hain. Unhe phir se jodna bekaar mehnat hai.

### Brute force

Seedha tareeka har shuruaat aazmata hai aur window ko shuru se jodta hai.

```
base = sum of c[i] where t[i] = 0
best = 0
for s = 0 to n - k:
    gain = 0
    for j = s to s + k - 1:
        if t[j] == 1: gain = gain + c[j]
    best = max(best, gain)
print base + best
```

Ye saaf taur par sahi hai: har window check karta hai aur theek wahi customers jodta hai jo wo window bachaati hai.

Ye kitna dheema hai? Ye `k` kadam wali `n - k + 1` windows karta hai, yaani `(n - k + 1) · k` kadam. `k = 1` par ye `n` hai, aur `k = n` par bhi `n`. Sabse bura beech me hai, `k = n / 2` ke paas: lagbhag `n^2 / 4`. `n = 2 · 10^5` ke liye ye **10^10 kadam** hai. Tez C++ ko bhi iske liye kai second chahiye, aur limit 1 second hai. Hamare bade tests `k` ko `n / 2` ke paas rakhte hain, to ye sach me time out hota hai. Chhote tests par ye accha checker hai.

> **Note:** `(n - k + 1) · k` jaisi cost dono siron par chhoti aur beech me sabse badi hoti hai. Window brute force ka andaaza lagate waqt `k = n / 2` daalo, `k = 1` ya `k = n` nahi.

### Optimal

2 padosi windows dekho: minute `i - k` se `i - 1`, aur minute `i - k + 1` se `i`. Doosri window pehli wali hai **minus minute `i - k`** (wo baayein se nikalta hai) **plus minute `i`** (wo daayein se aata hai). Beech ka sab share hai. To kabhi poori window phir se jodne ki zaroorat nahi:

```
win = win + g[i] - g[i - k]
```

Har kadam 1 jod aur 1 ghataav, `k` jod ki jagah. Yahi slide hai: **ek andar, ek bahar**.

Index ka hisaab ek baar aur, kyunki bugs yahin rehte hain. 0-based code me `i` par khatam hone wali window `i - k + 1` se `i` tak hai. Pehli poori window `i = k - 1` par khatam hoti hai, to use `0..k-1` par seedhe loop se banate hain. Phir `i` `k` se `n - 1` tak chalta hai, aur har kadam 1 se slide karta hai. Isse `1 + (n - k) = n - k + 1` windows milti hain, jo hamari ginti se match karta hai.

Chalo Example 1 ko slide ke saath chalate hain. Pehli window `g[0] + g[1] + g[2] = 0 + 2 + 1 = 3` hai, to `best = 3`.

- `i = 3`: andar `g[3] = 0`, bahar `g[0] = 0`. `win = 3`. 3 se zyada nahi.
- `i = 4`: andar `g[4] = 4`, bahar `g[1] = 2`. `win = 5`. Best 5 ho gaya.
- `i = 5`: andar `g[5] = 3`, bahar `g[2] = 1`. `win = 7`. Best 7 ho gaya.
- `i = 6`: andar `g[6] = 0`, bahar `g[3] = 0`. `win = 7`. Zyada nahi.
- `i = 7`: andar `g[7] = 5`, bahar `g[4] = 4`. `win = 8`. Best 8 ho gaya.

Windows 3, 3, 5, 7, 7, 8 bilkul wahi hain jo humne haath se jodi thi, jo ek accha self-check hai. Hum `15 + 8 = 23` print karte hain.

**Ye sahi kyun hai?** Pehli window ke baad `win` me minute 0 se `k - 1` tak `g` ka jod hai. Har kadam nikalne wala minute hataata hai aur aane wala minute jodta hai, to `i` ke kadam ke baad `win` me theek `i - k + 1` se `i` tak ka jod hai. `n - k + 1` me se har window ek baar dikhti hai, aur `best` sabse badi rakhta hai. Kyunki `rescued` sirf window par nirbhar hai aur `base` nahi, `base + best` sabse accha mumkin din hai.

Hume `g` ko array ki tarah banane ki bhi zaroorat nahi. `c[i] * t[i]` hi `g[i]` hai, kyunki `t[i]` 0 ya 1 hai. To update hai `win += c[i] * t[i] - c[i - k] * t[i - k]`.

Ab lalchaane wale galat mod.

Pehla hai **window ko saare customers par slide karna**, `win += c[i] - c[i - k]`, aur `base + best` print karna. Ye natural lagta hai: "chai ki window in minuton ko khush karti hai, to inke customers jodo". Example 2 par ye chal bhi jaata hai, kyunki har minute neend wala hai. **Par ye galat jawab deta hai!** Example 3 par ye 17 print karta hai, aur Example 1 par `15 + 13 = 28`. Window ke andar ke chust customers pehle se `base` me hain, aur window unhe doosri baar jodti hai. Seekh: jab total ko hisson me baanto, to har cheez theek 1 hisse me jaani chahiye.

Doosra galat mod greedy hai: **pehle neend wale minute par chai pi lo.** "Samasya dikhte hi theek karo" samajhdaari lagti hai. Example 1 me pehla neend wala minute, minute 2 (1-based) hai, aur minute 2 se 4 ki window sirf `2 + 1 + 0 = 3` bachaati hai, to ye 18 print karta hai. Neend wale customers ki sabse badi bheed baad me aati hai. Seekh: "sabse pehla" "sabse bada" nahi hai. Jab samasya sabse acchi window maange, to sab ko compare karo.

Teesra galat mod hai **`int` total.** 10^9 customers ke 3 minuton ke saath sahi jawab 3 · 10^9 hai, par `int` lagbhag 2.1 · 10^9 par ruk jaata hai aur negative number par ghoom jaata hai. Java me ye chupchaap galat jawab hai.

> **Note:** 0-based code me length `k` ki fixed window ke liye: `i` par khatam hone wali window `[i - k + 1, i]` hai, pehli poori window `k - 1` par khatam hoti hai, `i` ke aane par nikalne wala element `i - k` hai, aur `n - k + 1` windows hain. Chaaron ko `k = n` se check karo: 1 window, kabhi kuch nahi nikalta.

**C++: base ek baar, phir bachaaye gaye counts par slide, `long long` me.**

```cpp
long long base = 0;
for (int i = 0; i < n; i++)
    if (t[i] == 0) base += c[i];
long long win = 0;
for (int i = 0; i < k; i++) win += c[i] * t[i];
long long best = win;
for (int i = k; i < n; i++) {
    win += c[i] * t[i] - c[i - k] * t[i - k];
    if (win > best) best = win;
}
cout << base + best << "\n";
```

`c` ko `vector<long long>` me rakho, taaki `c[i] * t[i]` 64-bit product ho. `k = n` par doosra loop kabhi nahi chalta, aur `best` pehli aur akeli window hai: har neend wala customer bach jaata hai.

**Java: yahi `long` ke saath.**

```java
long base = 0;
for (int i = 0; i < n; i++)
    if (t[i] == 0) base += c[i];
long win = 0;
for (int i = 0; i < k; i++) win += c[i] * t[i];
long best = win;
for (int i = k; i < n; i++) {
    win += c[i] * t[i] - c[i - k] * t[i - k];
    if (win > best) best = win;
}
System.out.println(base + best);
```

Yahan `c` ek `long[]` hai aur `t` ek `int[]`; `long` aur `int` ka product `long` hota hai, to kuch overflow nahi hota.

## Code likho

Agar base aur bachaaye gaye customers ka bantwara saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `base` sirf wahan `c[i]` ka jod hai jahan `t[i] = 0`?
- Kya window `c[i] * t[i]` jodti hai, kabhi seedha `c[i]` nahi?
- Kya pehli window `0..k-1` hai, aur kya slide `i = k` se shuru hoti hai?
- Kya nikalne wale minute ka index `i - k` hai?
- Kya `best` pehli window se shuru hota hai, aur kya har value 64-bit hai?

[[code-tabs]]

Saare 5 programs base ko 1 pass me ginte hain, pehli window banate hain, phir har minute 1 jod aur 1 ghataav se use slide karte hain. C++, Java aur C 64-bit integers use karte hain. JavaScript numbers 2^53 tak exact hain, lagbhag 9 · 10^15, to 2 · 10^14 ke total safe hain. Java input `In` reader se padhta hai, kyunki `Scanner` se 4 · 10^5 numbers dheeme honge.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur window ko slide hote dekhte hain.

[[visual:chai-window-dry-run]]

Base 15 hai. Pehli window 3 bachaati hai, aur phir slide 3, 5, 7, 7 aur 8 deti hai. Sabse acchi 8 hai, aur program 23 print karta hai.

**Time complexity:** O(n). Base ke liye 1 pass, pehli window ke liye `k` kadam, aur `n - k` slide ke kadam. `n = 2 · 10^5` ke liye ye 6 · 10^5 kadam se kam hai, jabki `k = n / 2` par brute force ke 10^10.

**Space complexity:** `c` aur `t` rakhne ke liye O(n). Window ko khud sirf 2 numbers chahiye, `win` aur `best`.

Dilchasp observations:

- **Jawab ko ek fixed hisse aur ek window hisse me baanto.** Chai sirf neend wale minuton ko chhooti hai, to sirf wahi window me jaate hain.
- **Window ki values banaayi ja sakti hain.** `c[i] * t[i]` do lists ko "bachaav values" ki ek list me badal deta hai, jahan kuch nahi badal sakta wahan 0.
- **Saari bachaav values kam se kam 0 hain.** To chai use karna kabhi nuksaan nahi, aur sabse acchi window kam se kam 0 hai.
- **`k = n` matlab 1 window.** Din ka har customer khush hai, aur jawab saare `c` ka jod hai.

Humne ise kaise test kiya:

- Brute force ne, jo har window ke liye poora din phir se ginta hai, har chhota test check kiya.
- Jin tests me chust minuton me bahut customers hain wo saare customers wali window ko pakadte hain.
- Jin tests me pehla neend wala minute jaldi hai aur badi neend wali bheed aakhir me hai wo greedy shuruaat ko pakadte hain.
- 2^31 se bade jawab wale tests `int` total ko pakadte hain.
- `n = 2 · 10^5` aur `k` lagbhag `n / 2` wale tests brute force se lagbhag 10^10 kadam karwaate hain.
- `k = 1`, `k = n`, koi neend wala minute nahi aur koi customer nahi wale chhote tests kone cover karte hain.

Aam galtiyan:

- Window me `c[i] * t[i]` ki jagah `c[i]` jodna, jo chust customers ko do baar ginta hai.
- Saari windows compare karne ki jagah pehle neend wale minute par chai shuru karna.
- Slide karte waqt `c[i - k]` ki jagah `c[i - k + 1]` hataana, jo ek aisa minute gira deta hai jo abhi andar hai.
- Totals ko `int` me rakhna.
- Har window phir se jodna, O(n · k).

Is chapter ki related problems: `vowel-rich-window` (yahi slide, customers ki jagah letters ginna), `k-hour-rain-average` (seedhi sabse acchi window, ek average se compare) aur `max-points-ends-k-cards` (jahan jo window tum slide karte ho wo hissa hai jo tum **nahi** lete).

Interview follow-ups:

- **Agar Bholu ke paas 2 alag windows ke liye 2 cup hon?** Har end point ke liye usse pehle khatam hone wali sabse acchi window rakho, aur use uske baad shuru hone wali sabse acchi window se jodo. Ye is chapter me aage `two-windows-max-total` hai.
- **Agar chai jitni der chahe chale, par har bachaaya gaya neend wala minute 1 rupaya leta ho aur uske paas `b` rupaye hon?** Tab window ki length badalti hai, aur tumhe variable-size window chahiye, jo agla chapter sikhaata hai.
- **Agar shuruaati minute bhi print karna ho?** Sabse acchi window ki shuruaat rakho, aur use sirf strictly bade total par badlo, taaki tie par sabse pehli shuruaat jeete.
- **Agar input ek stream ho aur tum use store na kar sako?** Aakhri `k` bachaav values size `k` ki queue me rakho, taaki nikalne wali value pata rahe.

**Revision card:** `base` = chust customers; `c[i] * t[i]` par `k` ki window slide karo; `win += g[i] - g[i - k]`; jawab `base + best`; O(n), 64-bit.

**Kuch bhi slide karne se pehle poochho ki window asal me kya badalti hai: sirf wahi window ke andar rakho, aur baaki sab ek baar bahar gino.**
