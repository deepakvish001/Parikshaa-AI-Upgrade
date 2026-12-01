## Samasya

**`n` dino ki sale `a[1..n]` di hai (har din kam se kam 1), aur ek target `S`. Lagaatar dino ki sabse chhoti ginti dhoondho jinki total sale kam se kam `S` ho. Agar koi block `S` tak nahi pahunchta, to 0 print karo.**

```
Input:
8 15
2 5 1 8 3 4 9 1

Output:
3
```

Din 4 se 6 me `8 + 3 + 4 = 15` bikta hai, theek target, aur "kam se kam `S`" ise allow karta hai. Din 5 se 7 me 16 bikta hai, ye bhi 3 din. Koi 2 lagaatar din 15 tak nahi pahunchte, to jawab 3 hai.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki accha block kya hai aur hum kya print karte hain.

Hum **lagaatar dino ka ek block** chunte hain, din `l` se din `r` tak. Uska total `a[l] + ... + a[r]` hai. Block **accha** hai jab wo total kam se kam `S` ho. Saare acche blocks me hume **sabse chhota** chahiye, aur hum sirf uski length print karte hain, `r - l + 1`.

Ye pichhle problem, `budget-longest-stretch`, ki ulti tasveer hai. Wahan block tab valid tha jab uska total **kaafi chhota** tha, aur hume wo **lamba** chahiye tha. Yahan block tab accha hai jab uska total **kaafi bada** hai, aur hume wo **chhota** chahiye. Window ka template wahi hai; badalta ye hai ki hum kab shrink karte hain aur kab record.

Wo details jo output tay karti hain:

- **Har din kam se kam 1 bikta hai.** Koi din 0 nahi aur koi negative nahi. Din jodne se total hamesha badhta hai, hatane se hamesha ghat ta hai.
- **Barabar ginta hai.** Theek `S` ka total accha hai.
- **Jawab 0 ho sakta hai.** Agar saare `n` din milkar `S` se kam bechte hain, to koi block accha nahi. Tab hum 0 print karte hain, `n` nahi aur -1 nahi.
- **Jawab 1 ho sakta hai.** Agar ek din akela `S` ya usse zyada bechta hai, to koi block usse chhota nahi ho sakta.
- **Hum ek length print karte hain.** Us length ka kaunsa accha block mila, isse farak nahi padta.

Hal ka dhaancha, hal jaanne se pehle:

```
read a and S -> look at blocks of days -> keep the shortest one whose total >= S -> print its length, or 0
```

> **Note:** "Sabse chhota" wale problems ko ek aisi value chahiye jiska matlab ho "abhi tak kuch nahi mila". Agar best 0 se shuru karo, to har `min` 0 hi rakhega. Agar `n` se shuru karo, to "poori list" aur "kuch nahi" me farak nahi bata sakte. `n + 1` (ya koi bada number) use karo aur ant me use 0 bana do.

### Input ke baare me sawaal

- Kitne din? **1 se 2 · 10^5 tak.**
- Sale kitni badi? Har din **1 se 10^9 tak.**
- Target kitna bada? **1 se 10^15 tak.** Ye saari sale milakar bhi usse kahin zyada ho sakta hai.
- Ek total kitna bada ho sakta hai? **`2 · 10^5 · 10^9 = 2 · 10^14` tak.** Iske liye 64-bit type chahiye: C++ me `long long`, Java me `long`. 10^9 ke 3 din hi 3 · 10^9 banate hain, jo `int` se zyada hai.

### Output ke baare me sawaal

- Kya hamesha accha block hai? **Nahi.** Tab hum 0 print karte hain.
- Kya jawab `n` ho sakta hai? **Haan,** jab sirf poori list `S` tak pahunchti hai.
- Kya kai output sahi ho sakte hain? **Nahi.** Sabse chhoti length 1 number hai.

Har jawab code badalta hai: 64-bit total, "nahi mila" wali value, aur kuch na milne par aakhri `0`.

Ab hume kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se karte hain.

**Example 1:** `n = 8, S = 15`, sale `2 5 1 8 3 4 9 1` → `3`.

**Kyun ye example?** Jawab wala block, din 4 se 6, theek `S` ka hai, to ye `≥` check karta hai. Window ko kai baar shrink karna padta hai, aur jo hal din hataane ke baad length record karta hai wo yahan 2 deta hai, jo galat hai.

**Example 2:** `n = 4, S = 100`, sale `10 20 30 5` → `0`.

**Kyun ye example?** Saare 4 din sirf 65 bechte hain. Koi block accha nahi, to jawab 0 hai. Jo hal best ko `n` se shuru karta hai aur kabhi kam nahi karta, wo 4 print karta hai, ek aisa block jo target tak nahi pahunchta.

**Example 3:** `n = 5, S = 7`, sale `3 7 2 9 1` → `1`.

**Kyun ye example?** Ek din akela target tak pahunchta hai. Window din 2 ko shaamil karne tak badhti hai aur phir use us akele din tak, aur usse bhi aage, shrink karna padta hai. Ye check karta hai ki code khaali hoti window sambhalta hai.

Example 1 par index 0 se shuru karte hain aur din 1 se shuru hone wale blocks aazmaate hain:

- Din 1 se 1: 2. Din 1 se 2: 7. Din 1 se 3: 8. Din 1 se 4: 16. Accha, length 4.

Kya din 1 se 5 aazmaayein? Nahi. Wo 4 se lamba hai aur hume chhote blocks chahiye, to din 1 se shuru hone wala 4 se lamba koi bhi accha block bekaar hai. **Jab ek block target tak pahunch jaata hai, to use right par lamba karna kabhi madad nahi karta.** Sirf ek kaam ki chaal hai: left se din hatao aur dekho ki wo ab bhi target tak pahunchta hai ya nahi.

Observations:

- **Lamba matlab bada.** Har din kam se kam 1 bikta hai, to din jodne se total badhta hai.
- **Agar `l..r` accha hai, to `l..r + 1` bhi accha hai par lamba:** "sabse chhote" ke liye kabhi kaam ka nahi.
- **Agar `l..r` accha nahi, to `l + 1..r` bhi accha nahi:** wo chhota hai. To jab window target se neeche hai, left se din hatana bekaar hai. Hume right par badhna hoga.
- **Best block kahin bhi ho sakta hai.** Hume har kaam ke block ko bina dobara check kiye dekhne ka tareeka chahiye.

### Brute force

Seedha tareeka har shuruaati din aazmata hai aur target tak pahunchne tak right chalta hai.

```
best = 0
for l = 1 to n:
    total = 0
    for r = l to n:
        total = total + a[r]
        if total >= S:
            if best == 0 or r - l + 1 < best: best = r - l + 1
            stop this walk
print best
```

"stop this walk" observation ka kaam hai: jab `l` wala block `S` tak pahunch jaata hai, to `l` se lambe blocks chhote nahi hain.

Ye saaf taur par sahi hai: har start ke liye ye us start wala sabse chhota accha block dhoondhta hai, aur unme sabse chhota jawab hai.

Ye kitna slow hai? Agar target jaldi mil jaata hai, to har walk chhoti hai. Par agar target bahut bada hai, jaise saari sale se bhi zyada, to koi walk jaldi nahi rukti: din 1 ki walk din `n` tak jaati hai, din 2 ki walk din `n` tak, aur aise hi. Ye lagbhag `n^2 / 2` jod hain, **`n = 2 · 10^5` ke liye 2 · 10^10**. Limit 1 second hai, aur C++ ko bhi iske liye kai seconds chahiye. Hamare tests me theek yahi case hai (aur wo case jahan sirf poori list `S` tak pahunchti hai), to slow version sach me fail hota hai.

> **Note:** Early `break` wale brute force ke liye sabse bura test wo hai jahan break kabhi nahi chalta. "Sabse chhote" problems me wo "impossible" input hai: kuch bhi target tak nahi pahunchta, to har walk ant tak chalti hai.

### Optimal

Brute force walks ke beech sab bhool jaata hai. Din 1 ki walk ne seekha ki din 1 se 4 ka total 16 hai. Din 2 ki walk din 2, 3, 4 phir se jodti hai. Par din 2 se 4 ka total `16 - 2 = 14` hai: hume sirf din 1 ghataana tha.

To hum ek **window** `l..r` aur uska total rakhte hain, 2 pointers ke saath jo sirf right jaate hain.

- **Grow:** `r` ko ek din right khiskao aur `a[r]` jodo.
- **Jab tak window acchi hai** (`total >= S`): wo ek candidate hai, to `r - l + 1` **record** karo. Phir **shrink**: `a[l]` ghataao, `l` ko right khiskao, aur phir check karo.
- Jab window acchi nahi rehti, to waapas grow par jao.

Ise longest problem se compare karo. Wahan hum **window tooti ho tab tak shrink** karte the aur loop ke baad record karte the. Yahan hum **window acchi ho tab tak shrink** karte hain aur loop ke andar, har hataane se **pehle**, record karte hain. Bas yahi poora farak hai, aur theek yahin log phisalte hain.

Ye kaafi kyun hai? Ek aakhri din `r` fix karo. `r` par khatam hone wala sabse chhota accha block us sabse bade `l` se shuru hota hai jo ab bhi `S` tak pahunchta hai. Hamara `while` left se din hatata rehta hai jab tak block accha hai, aur har ek record karta hai, to wo us sabse bade `l` wala block record karta hai (total `S` se neeche girne se pehle ka aakhri record). Aur `l` ko kabhi peeche nahi jaana padta: jab hum `r + 1` par jaate hain, to current `l` ke left ka koi bhi start ek aisa block deta hai jo pehle record kiye block se lamba hai, to wo chhota nahi ho sakta.

Example 1 ko `S = 15` ke saath chalte hain. Text me din 1-based hain.

- Din 1, 2, 3 judte hain: totals 2, 7, 8. Abhi accha nahi.
- Din 4 judta hai: total 16. Accha: length 4 record (din 1 se 4). Din 1 jaata hai: 14. Accha nahi.
- Din 5 judta hai: 17. Accha: 4 record (din 2 se 5). Din 2 jaata hai: 12. Accha nahi.
- Din 6 judta hai: 16. Accha: 4 record (din 3 se 6). Din 3 jaata hai: 15. **Ab bhi accha:** 3 record (din 4 se 6). Din 4 jaata hai: 7. Accha nahi.
- Din 7 judta hai: 16. Accha: 3 record (din 5 se 7). Din 5 jaata hai: 13. Accha nahi.
- Din 8 judta hai: 14. Accha nahi.

Sabse chhoti record ki gayi length 3 hai. Din 6 dekho: window ne ek hi `while` me do baar record kiya, ek baar 4 din ke saath aur ek baar 3 ke saath. `while` ki jagah ek akela `if` 4 record karta, din 3 hatata aur ruk jaata, aur din 4 se 6 kabhi nahi dekhta. **Sabse chhote problem me ek akela `if` sach me toot jaata hai**, longest problem ki tarah nahi.

Example 3 par (`S = 7`, sale `3 7 2 9 1`), jab din 2 judta hai to total 10 hai. Accha: 2 record. Din 1 jaata hai: 7. Ab bhi accha: 1 record. Din 2 jaata hai: 0. Ab `l = 2` aur `r = 1` (0-based), total 0 wali khaali window, aur `while` ruk jaata hai kyunki 0 `S` se kam hai. Kyunki `S ≥ 1`, loop zyada se zyada khaali window par ruk jaata hai, to `l` kabhi `r + 1` ke paar nahi jaata.

**Ye kitna kaam hai?** Har din ek baar judta hai, jab `r` us tak pahunchta hai, aur zyada se zyada ek baar jaata hai, jab `l` use paar karta hai. `l` kabhi peeche nahi jaata. To saare `while` loops milkar zyada se zyada `n` baar chalte hain, aur poora program zyada se zyada `2n` kadam karta hai: **amortised O(n)**.

Ab lalchaane wale galat mod.

Pehla hai `while` ke andar ka order. "Pehle shrink, phir dekho" natural lagta hai: din `l` hatao, phir `r - l + 1` record karo. Example 1 par jab din 4 judta hai, ye din 1 hatata hai (total 14) aur din 2 se 4 ke liye 3 record karta hai, ek block jo sirf 14 bechta hai. **Par ye galat jawab deta hai!** Ye ant me 2 print karta hai. Seekh: tum sirf wahi window record kar sakte ho jise tumne **abhi** accha check kiya ho. `while` ke andar wo hataane se pehle hai.

Doosra galat mod shuruaati value hai. `best = n` likhna safe lagta hai, kyunki koi block `n` se lamba nahi. Example 1 par ye phir bhi 3 print karta hai. Par Example 2 par kuch accha nahi, `best` 4 hi rehta hai, aur program 4 print karta hai. Statement 0 chahta hai. Aisi value use karo jo asli jawab na ho sake, `n + 1`, aur agar ant me wahi ho to 0 print karo.

Teesra galat mod type hai. Java me `int` total 2^31 - 1 ke baad ghoom jaata hai. 10^9 ke 3 din aur `S = 3 · 10^9` ke saath, 3 dino ka total negative number ban jaata hai, to window kabhi target tak nahi pahunchti aur program 3 ki jagah 0 print karta hai. `long` use karo, aur `S` ko `nextLong()` se padho.

**C++: record, phir shrink.**

```cpp
const int NONE = n + 1;
int best = NONE, l = 0;
long long total = 0;
for (int r = 0; r < n; r++) {
    total += a[r];
    while (total >= S) {
        best = min(best, r - l + 1);
        total -= a[l];
        l++;
    }
}
cout << (best == NONE ? 0 : best) << "\n";
```

Yahan `min` 2 `int` values par `std::min` hai, to dono taraf same type hai. Total aur `S` dono `long long` hain, to comparison `total >= S` 64 bits me hota hai.

**Java: wahi `long` ke saath.**

```java
final int NONE = n + 1;
int best = NONE, l = 0;
long total = 0;
for (int r = 0; r < n; r++) {
    total += a[r];
    while (total >= S) {
        best = Math.min(best, r - l + 1);
        total -= a[l];
        l++;
    }
}
System.out.println(best == NONE ? 0 : best);
```

Sale ko `long[]` me rakho taaki `total` me har jod 64 bits me ho.

## Code likho

Agar Example 1 ka walk saaf hai, to code chhota hai. Pehle sanity checks:

- Kya total 64-bit hai, aur kya `S` 64-bit number ki tarah padha gaya?
- Kya shrink ek `while` hai, condition `total >= S` ke saath?
- `while` ke andar, kya length din `l` hataane se **pehle** record hoti hai?
- Kya `best` ek "none" value se shuru hota hai, aur kya wo ab bhi "none" ho to 0 print hota hai?
- Kya `l` sirf right jaata hai, taaki program O(n) ho?

[[code-tabs]]

Saare 5 programs window ko 1 din badhaate hain, phir jab tak total kam se kam `S` hai record aur shrink karte hain. C++, Java aur C total ko 64 bits me rakhte hain. JavaScript numbers 2^53 tak exact hain, to 2 · 10^14 tak ke totals aur 10^15 tak ke targets safe hain. Java input `In` reader se padhta hai, kyunki 2 · 10^5 numbers par `Scanner` slow hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur har acchi window ko record hote aur phir chhatte hue dekhte hain.

[[visual:mithai-window-dry-run]]

Pehli acchi window din 1 se 4 hai. Din 2 se 5 aur din 3 se 6 bhi acchi hain, ab bhi 4 din. Phir din 3 hatane par total theek 15 rehta hai, aur din 4 se 6 se 3 milta hai. Din 5 se 7 bhi 3 dete hain. Isse chhota kuch nahi aata.

**Time complexity:** O(n). Har din ek baar judta hai aur zyada se zyada ek baar jaata hai, to sabse bade input ke liye lagbhag 4 · 10^5 kadam, jabki kuch bhi target tak na pahunche to brute force ke 2 · 10^10.

**Space complexity:** sale rakhne ke liye O(n); window ko sirf `l`, `r` aur total chahiye.

Dilchasp observations:

- **Longest aur shortest same do pointers use karte hain,** bas loop ki condition ulti. Longest: toota ho tab tak shrink, baad me record. Shortest: accha ho tab tak shrink, har hataane se pehle record.
- **`while` ke andar ka order jawab tay karta hai.** Window ko sirf tab record karo jab tumne abhi check kiya ho ki wo acchi hai.
- **Yahan ek akela `if` kaafi nahi.** Sabse chhota accha block dhoondhne ke liye window ko ek kadam me kai din chhodne pad sakte hain.
- **Positive values hi iski wajah hain.** 0 ya negative dino ke saath window ka logic toot jaata hai; sirf positive dino ke saath ye bilkul sahi hai.

Humne ise kaise test kiya:

- Brute force ne, har block ko shuru se jodkar, har chhota test check kiya.
- Jin tests me kuch bhi target tak nahi pahunchta, wo `best = n` pakadte hain aur jawab 0 check karte hain.
- Jin tests me sirf poori list `S` tak pahunchti hai, wo jawab `n` check karte hain.
- Jin tests me 1 din akela kaafi hai, wo jawab 1 aur khaali window check karte hain.
- `S = 9` ke saath `4 1 1 1 1 5` jaise tests din hataane ke baad record karna pakadte hain.
- 10^9 ke din aur `S = 3 · 10^9` wale tests 32-bit total pakadte hain.
- `n = 2 · 10^5` wale tests jahan kuch nahi (ya sirf poori list) target tak pahunchta hai, brute force se lagbhag 2 · 10^10 jod karwaate hain.

Aam galtiyan:

- Din `l` hataane ke baad `r - l + 1` record karna.
- `best` ko `n` ya 0 se shuru karna, aur bina check print karna.
- Shrink ke liye `while` ki jagah `if`.
- `total > S` use karna aur theek `S` total wale blocks chhod dena.
- Total ko `int` me rakhna.

Is chapter ke related problems: `budget-longest-stretch` (ulti tasveer: sabse lamba block jiska total ek budget se zyada na ho), `shortest-with-all-kinds` (sabse chhoti window jisme har kind ho, count map ke saath wahi record-then-shrink loop), aur `shortest-k-ones-window` (kam se kam `k` ones wali sabse chhoti window).

Interview follow-ups:

- **Agar kuch dino ki sale negative ho sakti hai to?** Tab din hatane se total badh sakta hai, aur window galat hai. Standard fix prefix sums aur monotonic deque use karta hai; wo is chapter me aage ka ⭐ problem `shortest-sum-at-least-with-negatives` hai.
- **Agar aisa pehla block print karna ho to?** Jab bhi `best` strictly behtar ho, `l + 1` record karo; kyunki `r` left se right chalta hai, sabse chhoti length ka pehla block pehle milta hai.
- **Agar kai targets hon to?** Har target ek nayi O(n) window hai. Prefix sums aur binary search se tum har target ko bina window ke O(n log n) me bhi de sakte ho.
- **Agar acche blocks ki ginti chahiye to?** Har `r` ke liye sabse bade acche `l` tak har start kaam karta hai. "Kam se kam" trick se gino: har `r` ke liye acche starts ki ginti `while` ke baad ka `l` (0-based) hai, jo 64-bit counter me judta hai.

**Revision card:** har `r` ke liye `a[r]` jodo; jab tak `total >= S`, `r - l + 1` record karo, phir `a[l]` hatao aur `l` khiskao. `best` `n + 1` se shuru; na badle to 0 print. 64-bit total. O(n).

**Sabse chhoti acchi window ke liye, window ko pehle saabit karna hoga ki wo acchi hai, tabhi uski length par bharosa karo: check karo, record karo, phir shrink karo, aur jab tak baat bani rahe shrink karte raho.**
