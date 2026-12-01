## Samasya

**`n` heights `h[1..n]` diye hain. Bagal-bagal ki jagahon ka sabse chhota block `l..r` dhoondho, aisa ki sirf us block ko sort karne se poori line non-decreasing ho jaaye. `l r` print karo, ya `0 0` agar line pehle se non-decreasing hai.**

```
Input:
10
125 135 140 142 128 150 165 152 158 170

Output:
2 9
```

Sorted, line `125 128 135 140 142 150 152 158 165 170` hoti. Jagah 1 (125) aur jagah 10 (170) par pehle se sahi heights hain. Jagah 2 se 9 tak har jagah par sorted line ki chahi height se alag height hai. To group jagah 2 se 9 hona chahiye, aur theek un 8 students ko aapas me lagaana line theek kar deta hai.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki "line theek karna" ka matlab kya hai, aur jawab unique kyun hai.

**Order me** matlab non-decreasing: har student apne peeche wale se zyada lamba nahi. Bagal me barabar heights theek hain. Group **lagaatar** hai, jagah `l` se `r` tak, aur andar ke students un jagahon me kisi bhi order me khade ho sakte hain. Unke liye sabse accha order beshak sorted hai, to "group aapas me jagah badal sakta hai" ka matlab wahi hai jo "block `h[l..r]` sort hota hai".

Ab wo details jo output tay karti hain:

- **Sabse chhota** matlab sabse kam students, `r - l + 1` jitna ho sake chhota.
- **Pehle se order me matlab `0 0`,** na `1 1` aur na `1 n`. Isme `n = 1` bhi shaamil hai.
- **Heights dohraati hain.** Jis student ki height pehle se sahi jagah par hai wo group ka hissa nahi, chahe wahi height group ke andar bhi ho.
- **Output me jagahein 1-based hain.**
- **Jawab hamesha hai,** kyunki poori line sort karna, `1 n`, hamesha chalta hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, h -> find the first and the last place that must change -> print l r (or 0 0)
```

> **Note:** "Sabse chhoti aisi window" kai windows me khoj jaisa lagta hai. Khojne se pehle poochho: kaun si jagahein window ke bahar kabhi nahi ho saktin? Agar wo jagahein aasani se mil jaayein, to khojne ko kuch nahi bachta.

### Input ke baare me sawaal

- Kitne students? **1 se 2 · 10^5 tak.**
- Kitne lambe? **1 se 300 cm tak.** Chhote numbers, to kai students ki height same hai.
- Kya heights dohra sakti hain? **Haan,** aksar.
- Kya line pehle se order me ho sakti hai? **Haan.** Tab jawab `0 0` hai.
- Kya wo poori ulti ho sakti hai? **Haan.** Tab group aam taur par poori line hai.

### Output ke baare me sawaal

- Kitne numbers? **Hamesha 2:** `l r`, ya `0 0`.
- Kya jawab unique hai? **Haan,** neeche dekhenge kyun.
- Kya `l = r` ho sakta hai? **Nahi.** 1 student ka group kuch nahi badal sakta, to agar line order me nahi hai to group me kam se kam 2 students hain.

Chhote sawaal, par ye `0 0` ka case, barabar heights ke liye strict comparisons aur 1-based output tay karte hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `125 135 140 142 128 150 165 152 158 170` → `2 9`.

**Kyun ye example?** Pehli jagah jahan line neeche jaati hai (142 phir 128) jagah 4 hai, aur aakhri (165 phir 152) jagah 7 se 8 hai. Par jawab dono taraf jagah 4 se 8 se chauda hai: aage ke 135 aur 140 128 se lambe hain, aur peeche ka 158 165 se chhota hai. Ye dikhata hai ki "jahan line neeche jaati hai" khoj ki sirf shuruaat hai.

**Example 2:** `120 120 131 140 140` → `0 0`.

**Kyun ye example?** Line pehle se order me hai, barabar heights ke saath. Jawab `0 0` hai, aur hal ko `1 1` print nahi karna chahiye ya aise step down ko dhoondhte hue crash nahi hona chahiye jo hai hi nahi.

**Example 3:** `110 120 120 130 120 150` → `4 5`.

**Kyun ye example?** Group ki seema par dohraayi heights. Sirf 130 aur uske peeche ka 120 galat jagah par hain. Jagah 2 aur 3 ke do 120 theek wahan khade hain jahan 120 aana chahiye, to wo group se bahar rehte hain. Jo hal barabar heights ke upar group badhata hai wo `2 5` print karta hai, jo zaroorat se lamba hai.

Chalo Example 1 par index 0 se shuru karte hain, aur line ko uski sorted copy se jagah-dar-jagah milaate hain:

```
place:   1   2   3   4   5   6   7   8   9  10
line:  125 135 140 142 128 150 165 152 158 170
sorted:125 128 135 140 142 150 152 158 165 170
```

- Jagah 1: 125 aur 125, same.
- Jagah 2: 135 aur 128, **alag.** Pehla fark.
- Jagah 3, 4, 5: alag. Jagah 6: 150 aur 150, same. Jagah 7, 8, 9: alag.
- Jagah 10: 170 aur 170, same.

Pehla fark jagah 2 par hai aur aakhri jagah 9 par. To jawab `2 9` hona chahiye, aur hai.

Observations:

- **Group ke bahar ka student kabhi nahi hilta.** To theek karne ke baad, group ke bahar ki har jagah par pehle se wahi height honi chahiye jo sorted line wahan chahti hai. Doosre shabdon me, **har wo jagah jahan line sorted line se alag hai, group ke andar honi chahiye.**
- **Pehle fark se aakhri fark tak ka group kaafi hai.** Uske bahar line sorted line ke barabar hai. To uske andar ki heights theek wahi heights hain jo sorted line me wahan hain, bas doosre order me. Unhe sort karna sorted line deta hai.
- **Saath me, ye 2 baatein jawab deti hain:** pehle se aakhri fark tak ka span sabse chhota group hai, aur unique hai. Bilkul fark na ho to `0 0` print karo.
- **Jagah 6 "same" hone par bhi group ke andar hai.** Group lagaatar hona chahiye, to 2 farkon ke beech ki milti jagah saath aa jaati hai.

### Brute force

Seedha tareeka har group try karta hai, sabse chhote pehle, aur check karta hai.

```
if h is non-decreasing: print 0 0
for length = 2 to n:
    for l = 1 to n - length + 1:
        b = h with h[l..l + length - 1] sorted
        if b is non-decreasing: print l, l + length - 1 and stop
```

Ye saaf sahi hai: ye groups ko lambai ke order me try karta hai, to jo pehla chalta hai wahi sabse chhota hai.

Ye kitna dheema hai? Lagbhag `n^2 / 2` groups hain, aur har check ek block sort karta hai aur line scan karta hai, O(n log n). Worst case me, ulti line par, ye `1 n` tak pahunchne se pehle lagbhag har group try karta hai. Ye lagbhag `n^3 log n / 2` hai, `n = 2 · 10^5` par lagbhag **10^17** kadam. Bekaar. 60 students par ye ek pal leta hai, aur chhote tests ke liye yahi hamara `brute.py` hai.

### Better

Observations ise 1 sort me badal dete hain:

```
s = sorted copy of h
l = first place with h[l] != s[l]
if there is none: print 0 0
r = last place with h[r] != s[r]
print l r
```

Ye sort ke liye O(n log n) aur 2 scans ke liye O(n) hai. `n = 2 · 10^5` par ye kuch million kadam hain, har bhasha me limit ke andar. **Ye paas hota hai.** Agar tumne ye likha, to tumne problem hal kar li.

> **Note:** "Sorted copy se milao" is chapter ki sabse kaam ki chaalon me se ek hai. Jab bhi sawaal "kaun se elements galat jagah par hain" ke baare me ho, sorted copy batati hai ki har element kahan ka hai, aur fark hi jawab hain.

### Optimal

Kya sort chhod sakte hain? Haan, 1 aur idea ke saath: group ko line se hi O(n) me dhoondho.

**Kadam 1: pehla step down.** Aage se chalo jab tak har student agle se zyada lamba na ho. Pehle `l` par ruko jahan `h[l] > h[l + 1]`. Agar ant tak pahunch gaye, to line order me hai: `0 0` print karo. `l` se aage ki har cheez (aur `l` khud) ek non-decreasing run hai.

**Kadam 2: aakhri step down.** Peeche se usi tarah chalo. Aakhri `r` par ruko jahan `h[r - 1] > h[r]`. `r` se ant tak ki har cheez ek non-decreasing run hai.

Jagah `l` se `r` ko pakka badalna hai: `h[l]` apne peeche ke ek student se lamba hai, aur `h[r]` apne aage ke ek student se chhota. Par jaisa Example 1 dikhata hai, group ko aur chauda hona pad sakta hai.

**Kadam 3: andar ka sabse chhota aur sabse lamba.** `lo` ko `h[l..r]` ki sabse chhoti height maano aur `hi` ko sabse badi. `h[l..r]` ka **poora** scan karo, sirf uske sire nahi.

**Kadam 4: badhao.** Aage, `lo` se lamba student galat jagah par hai: `lo` ko usse aage aana hai. To jab tak `h[l - 1] > lo`, `l` ko 1 jagah aage le jaao. Peeche, `hi` se chhota student galat jagah par hai: `hi` ko usse peeche aana hai. To jab tak `h[r + 1] < hi`, `r` ko 1 jagah peeche le jaao.

Ye theek farkon ka span kyun deta hai? Pehle step down se aage heights non-decreasing hain. Wahan `≤ lo` height wala student `l` se aage ke har student se zyada lamba nahi (andar sab `≥ lo` hai, aur peeche ka run `h[r] ≥ lo` se shuru hokar sirf badhta hai), aur apne aage ke students jitna to lamba hai, to wo pehle se wahan khada hai jahan sorted line use rakhti hai. Wahan `> lo` height wale student ke aage `lo` ko aana hai, to wo galat jagah par hai. Kyunki run non-decreasing hai, `> lo` wale students aage ke run ka theek ek suffix hain, aur loop dhoondhta hai ki wo suffix kahan shuru hota hai. Peeche ki taraf `hi` ke saath iski aaina-chhavi hai. Aur badhaane se `lo` aur `hi` nahi badalte: aage hum sirf `lo` se lambe aur zyada se zyada `h[l] ≤ hi` students jodte hain, aur peeche sirf `hi` se chhote aur kam se kam `h[r] ≥ lo` students.

Chalo Example 1 chalaate hain:

- Aage se: 125 ≤ 135 ≤ 140 ≤ 142, phir 142 > 128. To `l` = jagah 4.
- Peeche se: 170 ≥ 158 ≥ 152, phir 165 > 152. To `r` = jagah 8.
- Jagah 4 se 8 ke andar, `142 128 150 165 152`: `lo = 128`, `hi = 165`.
- Aage badhao: 140 > 128, to `l` = jagah 3; 135 > 128, to `l` = jagah 2; 125 > 128 galat, ruko.
- Peeche badhao: 158 < 165, to `r` = jagah 9; 170 < 165 galat, ruko.
- `2 9` print karo, sorted-copy tareeke jaisa hi.

Ab lalchaane wale galat raaste.

Pehla kadam 1 aur 2 ke baad ruk jaana hai. "Line pehli baar jagah 4 par aur aakhri baar jagah 8 par neeche jaati hai, to jagah 4 se 8 sort karo." Ye tab chalta hai jab steps down ke aas-paas fit hone wale students hon, aur kuch tests paas bhi kar leta hai. **Lekin ye galat jawab hai!** Example 1 par ye `4 8` print karta hai. Jagah 4 se 8 sort karna `125 135 140 128 142 150 152 165 158 170` deta hai, ab bhi 140 phir 128 par order se bahar. Seekh: step down batata hai *dikkat kahan shuru hoti hai*, ye nahi ki *kahan tak pahunchti hai*.

Doosra galat raasta badhaate waqt ka comparison hai. `>` ki jagah `>=` ke saath, aage ka wo student jiski height `lo` ke barabar hai andar kheench liya jaata hai. Example 3 par `l` jagah 4 se shuru hota hai (130 > 120), `lo = 120`, aur `>=` jagah 3 aur 2 ke do 120 ke upar badh kar `2 5` print karta hai. Wo 120 pehle se sahi jagah par the. Duplicates ke saath barabar ka matlab "order me" hai, to loops ko strict `>` aur `<` use karne chahiye.

Teesra galat raasta `lo` aur `hi` ko pehle group ke sirf 2 siron se lena hai, `min(h[l], h[r])` aur `max(h[l], h[r])`. Ye swabhaavik lagta hai, kyunki `h[l]` ek chotee hai aur `h[r]` ek gaddha. Par sabse chhota student beech me ho sakta hai. `120 150 100 130 125 160` par pehla group jagah 2 se 5 hai, `150 100 130 125`, uske sire `lo = 125` dete hain, aur aage ka 120 125 se lamba nahi, to group nahi badhta. Asli `lo` 100 hai, aur 120 > 100, to jawab `1 5` hai, `2 5` nahi.

**C++: O(n) scan.**

```cpp
int l = 0;
while (l + 1 < n && a[l] <= a[l + 1]) l++;
if (l == n - 1) { cout << "0 0\n"; return 0; }
int r = n - 1;
while (a[r - 1] <= a[r]) r--;
int lo = *min_element(a.begin() + l, a.begin() + r + 1);
int hi = *max_element(a.begin() + l, a.begin() + r + 1);
while (l > 0 && a[l - 1] > lo) l--;
while (r < n - 1 && a[r + 1] < hi) r++;
cout << l + 1 << " " << r + 1 << "\n";
```

`r` wale loop ko `r > 0` check nahi chahiye: hum wahan tabhi pahunchte hain jab ek step down hai, to wo zyada se zyada usi step par ruk jaata hai. Jawab 1-based print hota hai.

**Java: wahi, `lo` aur `hi` ke liye seedhe loops ke saath.**

```java
int lo = Integer.MAX_VALUE, hi = Integer.MIN_VALUE;
for (int i = l; i <= r; i++) {
    lo = Math.min(lo, a[i]);
    hi = Math.max(hi, a[i]);
}
while (l > 0 && a[l - 1] > lo) l--;
while (r < n - 1 && a[r + 1] < hi) r++;
System.out.println((l + 1) + " " + (r + 1));
```

`l` aur `r` ke scans C++ jaise hi hain. Input `In` reader se padho: 2 · 10^5 numbers `Scanner` se dheeme hote.

## Code likho

Agar example aur 4 kadam saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya pehle se order wali line, `n = 1` bhi, `0 0` print karti hai?
- Kya `lo` aur `hi` poore `h[l..r]` par liye gaye hain, sirf siron par nahi?
- Kya badhaane wale loops strict `>` aur `<` use karte hain?
- Kya loops line ke siron par rukte hain, `l > 0` aur `r < n - 1`?
- Kya output 1-based hai?

[[code-tabs]]

Saare 5 programs O(n) scan chalaate hain: aage se pehla step down, peeche se aakhri, beech ka sabse chhota aur sabse lamba, phir badhaane wale loops. "Better" wala sorted-copy tareeka inhe test karne ka accha tareeka hai, aur hamara brute force har chhote test par usi se sahmat hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur group bante dekhte hain.

[[visual:assembly-window-dry-run]]

Aage ka scan 3 order wale jode paar karke 142 phir 128 par rukta hai. Peeche ka scan 2 paar karke 165 phir 152 par rukta hai. Phir group 2 jagah aage aur 1 jagah peeche badhta hai.

**Time complexity:** O(n). 4 loops me se har ek apna index sirf 1 disha me le jaata hai, aur `lo` aur `hi` ka scan group par 1 pass hai. `n = 2 · 10^5` par ye 10^6 kadam se kam hai. Sorted-copy tareeka O(n log n) hai, aur brute force lagbhag `n^3 log n`.

**Space complexity:** input ke alawa O(1) extra. Sorted-copy tareeke ko copy ke liye O(n) chahiye.

Dilchasp observations:

- **Jawab un jagahon ka span hai jo sorted line se alag hain.** Isse saabit hota hai ki wo unique hai.
- **Step down batata hai dikkat kahan shuru hoti hai, ye nahi ki kahan tak pahunchti hai.** Andar ka sabse chhota aur sabse lamba pahunch tay karte hain.
- **Badhaana `lo` aur `hi` kabhi nahi badalta.** To pehle group ka 1 scan kaafi hai.
- **Barabar heights order me hain.** "Galat jagah" tay karne wala har comparison strict hai.
- **Sorted copy ek universal checker hai** galat jagah wale elements ke kisi bhi sawaal ke liye.

Humne kaise test kiya:

- Brute force, jo har group try karta hai, ne har chhota test check kiya, aur wo sorted-copy tareeke se sahmat hai.
- Jin tests me group ko dono taraf badhna hai, wo bina badhaane wala version pakadte hain.
- Group ke bagal me barabar heights ke lambe runs wale tests `>=` aur `<=` pakadte hain.
- Jin tests me sabse chhota ya sabse lamba student pehle group ke beech me hai, wo sirf siron se `lo` aur `hi` lena pakadte hain.
- Bilkul aage, bilkul peeche, poori line, aur order wali line wale group ke tests har sira check karte hain, `0 0` bhi.

Aam galtiyan:

- Group ko steps down ke paar na badhaana.
- Heights dohraane par `>=` ya `<=` se badhaana.
- `lo` aur `hi` sirf `h[l]` aur `h[r]` se lena.
- Order wali line ke liye `0 0` ki jagah `1 1` ya `1 n` print karna.
- 0-based jagahein print karna.

Is chapter ke related problems: `first-step-down-index` (pehli jagah jahan line neeche jaati hai, is hal ka kadam 1 akela), `nearly-sorted-roll-sheet` (aisi line sort karna jahan har element apni jagah ke paas hai) aur `register-after-k-insertions` (ek aur sawaal jiska jawab sorted hisse se milaakar milta hai).

Interview follow-ups:

- **Agar group ki lambai print karni ho?** Wo `r - l + 1` hai, ya order wali line ke liye 0.
- **Agar 2 alag groups aapas me lag sakein?** Tab alag jagahein 2 blocks se dhaki ja sakti hain jinke beech gap ho. Gap ki jagah tabhi ruk sakti hai jab uske aage sab uski height se zyada na ho aur peeche sab kam se kam utna ho; prefix maxima aur suffix minima har jagah ke liye ye O(n) me check karte hain.
- **Kam se kam kitne students ko hilna padega (block nahi)?** Wo `n` minus sabse lambi non-decreasing subsequence jo ruk sake, ek alag aur mushkil problem.
- **Agar sirf 2 students swap kar sakte, group nahi?** Tab line sorted line se theek 2 jagahon par (ya kahin nahi) alag honi chahiye, aur un 2 ko swap karna use theek karna chahiye.
- **Agar heights ek-ek karke aayein aur jawab hamesha taaza rakhna ho?** Aage se running maximum rakho: usse chhoti har nayi height `r` badhaati hai, aur order wale aage ke run par binary search naya `l` dhoondhta hai.

**Revision card:** sabse chhota group pehli se aakhri us jagah tak ka span hai jahan `h` `sorted(h)` se alag hai; O(n): pehla step down, aakhri step down, beech ki har cheez ka `lo`/`hi`, strict `>` / `<` se badhao; koi step down nahi → `0 0`.

**Jab sawaal poochhe ki kaun se elements galat jagah par hain, to pehle poochho ki har ek kahan ka hai: sorted copy iska jawab O(n log n) me deti hai, aur wahi span O(n) me dhoondhne wala scan sirf usi tasveer ki wajah se sahi hai.**
