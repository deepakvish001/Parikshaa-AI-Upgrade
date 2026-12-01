## Samasya

**Footfalls `f[1..n]` aur ek band `lo..hi` diye hain; lagaatar dinon ka har block dekho. Uska peak uska sabse bada footfall hai. Jin blocks ka peak band ke andar hai unhe gino, aur unke peaks jodo. `n` `10^5` tak ho sakta hai.**

```text
Input              Output
6 3 5              10 47
2 5 3 5 7 4
```

Das stretches ka peak `3..5` me hai: aath ka peak 5, ek ka peak 3 aur ek ka peak 4. Unke peaks ka jod `8 · 5 + 3 + 4 = 47` hai.

## Samasya samjho

Seedhe code par mat koodo. Pehle ek system se samasya samjhoge to baad me galtiyan kam hongi.

> **Note:** Interview me code likhne se pehle sawaal poochho. "Saare subarrays par" wali problems me key sawaal hain "kitne subarrays hain?", "agar do elements max ke liye barabar hon to?" aur "total kitna bada ho sakta hai?". Pehla dheema tareeka khaarij karta hai, doosra tulnaayein tay karta hai, teesra types.

Statement ko uske **key hisson** me todte hain:

- Stretch ek **lagaatar** block `l..r` hai. Aise `n(n + 1) / 2` hain, akele din bhi milakar.
- Stretch ka **peak** uska **maximum** footfall hai.
- Stretch **steady** hai jab `lo ≤ peak ≤ hi`. Band ke dono sire shaamil hain.
- Hum **do numbers** print karte hain: kitne steady stretches, aur **unke peaks ka jod**.
- **Barabari:** `5 3 5` jaise stretch me do din peak 5 wale hain. Phir bhi woh **ek** stretch hai, aur uska peak 5 **ek baar** judta hai.

Koi logic likhne se pehle, function ka dhaancha likhte hain jise hum bharenge:

```python
def steady_stretches(f, lo, hi):
    # f: footfall per day; lo..hi: the band
    # return: (number of stretches with lo <= max <= hi, sum of those maxima)
    ...
```

Andar kya hoga abhi nahi pata. Par size pata hai: `10^5` din lagbhag `5 · 10^9` stretches dete hain. Har stretch ko ek baar chhoona bhi bahut zyada hai.

### Input ke baare me sawaal

- Kitne din? **1 se `10^5` tak.**
- Footfall ki range kya hai? **1 se `10^6`.**
- Kya footfalls dohra sakte hain? **Haan.** Wahin barabari ka niyam maayne rakhta hai.
- Kya `lo ≤ hi`? **Haan**, hamesha, aur dono 1 aur `10^6` ke beech. Band ek hi value bhi ho sakta hai, jaise `2..2`.
- Kya band har din se chook sakta hai? **Haan**, tab kuch bhi steady nahi.

> **Note:** Sawaal chhote hain, par har jawab hal badal sakta hai. "Kya footfalls dohra sakte hain?" wahi hai jo hamare code ki do tulnaayein tay karta hai, ek `<` aur ek `<=`. Unhe badal do ya barabar kar do, aur jawab badal jaata hai.

### Tareeke ke baare me sawaal

- Kya har stretch jaanch sakte hain? **Sahi hai, par lagbhag `5 · 10^9` stretches.** Bahut dheema.
- Kya dinon ko sort kar sakte hain? **Nahi.** Stretch lagaatar dinon ka block hai; sorting blocks tod deti hai.
- Kya steady stretches ki list chahiye? **Nahi**, sirf kitne aur peaks ka jod. Yahi groups me ginne ka ishaara hai.

### Kaam ke kram ke baare me sawaal

- Kya stretches kisi kram me chahiye? **Nahi.** Hum sirf numbers jodte hain, aur jod ko kram ki parwah nahi. Isi aazaadi se hum stretches ko ek-ek karke chalne ki jagah unke maalik ke hisaab se group kar paate hain.
- Kya left borders right walon par nirbhar hain? **Nahi.** Woh do alag walks se aate hain, to dono arrays pehle bana kar aakhri loop me jod sakte hain.

### Output ke baare me sawaal

- Ginti kitni badi? Zyada se zyada `n(n + 1) / 2 = 5000050000`, `2147483647` se zyada. **64-bit.**
- Jod kitna bada? Zyada se zyada ginti guna `10^6`, lagbhag `5 · 10^15`. **64-bit.** Ye `2^53` se neeche bhi hai, to JavaScript numbers ise exact rakhte hain.
- Agar kuch steady na ho to? `0 0` print karo.
- Kya do numbers ek line me hain? **Haan**: pehle ginti, phir jod, beech me space.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
f = 5, band 3..5
stretch 5: peak 5, steady
answer 1 5
```

**Kyun ye example?** Sabse chhota input: ek din, ek stretch, aur peak band ke upar wale sire par baitha hai. Ye jaanchta hai ki band ke dono sire shaamil hain.

```text
f = 2 2 2 2, band 2..2
stretches: 4 of length 1, 3 of length 2, 2 of length 3, 1 of length 4 = 10
every peak is 2
answer 10 20
```

**Kyun ye example?** Saare din barabar hain, to **har** stretch me peak ke liye barabari hai. Jo tareeka stretch ko har peak din ke liye ek baar gine, woh ise galat karta hai. Ye doosra sample hai.

```text
f = 1 2 3 4 5, band 10..20
every peak is at most 5
answer 0 0
```

**Kyun ye example?** Koi stretch steady nahi. Jawab `0 0` hona chahiye, khaali line nahi.

```text
f = 2 5 3 5 7 4, band 3..5
steady: 1-2, 1-3, 1-4, 2-2, 2-3, 2-4, 3-4, 4-4 (peak 5), 3-3 (peak 3), 6-6 (peak 4)
answer 10 47
```

**Kyun ye example?** Ye pehla sample hai. Isme band ke neeche ka din (2), band ke upar ka din (7) jo apne aar-paar ke har stretch ko rokta hai, aur do barabar peaks (5) beech me neeche ke din ke saath, sab mile hain.

Jo dikha use likh lete hain:

- Har stretch ka ek peak hai, aur woh peak **uska ek din** hai. To har stretch kisi din ko "diya" ja sakta hai.
- `hi` se upar ka din apne har stretch ko **zehreela** kar deta hai: woh stretches kabhi steady nahi ho sakte.
- Agar har din `i` ke liye pata ho ki kitne stretches ka peak din `i` hai, to band ke andar ke dinon ke liye woh numbers jod sakte the. Peaks ka jod bhi waise hi aata: woh number guna `f[i]`.

### Brute force

Chalte maximum ke saath har stretch jaancho:

```python
def steady_stretches(f, lo, hi):
    cnt = total = 0
    for l in range(len(f)):
        top = 0
        for r in range(l, len(f)):
            top = max(top, f[r])
            if lo <= top <= hi:
                cnt += 1
                total += top
    return cnt, total
```

Ye **`O(n^2)`** hai, `n = 10^5` par lagbhag `5 · 10^9` kadam. Har language me bahut dheema; hamare bade tests iska time khatam kar dete hain. Par chhote inputs ke liye ye sabse surakshit checker hai, kyunki ye paribhasha ko shabd-dar-shabd follow karta hai, barabari samet.

Isse tez kya ho sakta hai? Aam dabbe dekhte hain:

- Sorting ke saath `O(n log n)`: sort karne par lagaatar dinon ke blocks toot jaate hain. Nahi.
- **Sirf ginti ke liye ek trick** ke saath `O(n)`: peak `≤ x` wale stretches ginna aasan hai, kyunki aisa stretch `x` se upar ke har din se bachta hai, to woh `≤ x` wale dinon ki ek run ke andar rehta hai; lambai `L` ki run me `L(L + 1) / 2` stretches hain. Phir "peak `lo..hi` me" matlab "peak `≤ hi`" minus "peak `≤ lo − 1`". Ye **ginti** `O(n)` me deta hai, par **peaks ka jod** nahi. Ise check ki tarah rakho. Pehle sample par: `≤ 5` wale din runs `2 5 3 5` aur `4` banate hain (7 unhe todta hai), jo peak `≤ 5` wale `10 + 1 = 11` stretches dete hain. `≤ 2` wale din run `2` banate hain, peak `≤ 2` wala 1 stretch. To `11 − 1 = 10` stretches ka peak `3..5` me hai. Ginti sample se milti hai, bina kisi stack ke.
- **Stack** ke saath `O(n)`: lesson ki contribution technique har din ke liye woh stretches ginti hai jahan woh peak hai. Ye dono numbers ek saath deta hai.

> **Note:** Abhi tay mat karo kaunsa observation kaam aayega; sab likh lo. Run wali trick ginti ka ek achha doosra tareeka hai, aur ek hi number ke do alag tareeke hona test karne ka sabse achha tareeka hai.

### Optimal

Sawaal ulta karte hain: "har stretch ka peak kya hai?" ki jagah poochho **"har din `i` ke liye, kitne stretches me din `i` peak hai?"**. Is number ko `ways(i)` kahte hain. Tab

```text
count = sum of ways(i)        over days with lo <= f[i] <= hi
total = sum of ways(i) * f[i] over the same days
```

Stretch `l..r` ka peak din `i` hai agar `l ≤ i ≤ r` aur `l..r` ke har din ka footfall `≤ f[i]` ho. Barabari ke bina ye aasan hai: stretch left me sabse paas ke strictly zyada bheed wale din tak ja sakta hai, aur right me bhi waise hi. Agar `L` left ka woh din hai aur `R` right ka, to `l`, `L + 1, ..., i` me se koi bhi ho sakta hai (yaani `i − L` vikalp) aur `r`, `i, ..., R − 1` me se koi bhi (`R − i` vikalp), to `ways(i) = (i − L) · (R − i)`.

**Ab barabari.** `5 3 5` me dono 5 poore stretch me "maximum footfall wale din" hain. Agar dono daawa karein, stretch do baar gina jaata hai. Hamein aisa niyam chahiye jo har stretch ko uske peak dinon me se **theek ek** ko de. Saada niyam: **sabse left wala peak din stretch ka maalik hai.**

Din `i` ke `l..r` ka sabse left peak hone ke liye:

- `l..i − 1` ka har din `f[i]` se **strictly kam** hona chahiye (wahan ka barabar din aur left me peak hota);
- `i + 1..r` ka har din **zyada se zyada** `f[i]` hona chahiye (right ke barabar din theek hain, woh sabse left nahi).

To borders ye hain:

- `left[i]` = `i` se pehle ka sabse paas din jiska footfall **`≥ f[i]`** ho (left ka barabar din hamein rokta hai), ya `-1`;
- `right[i]` = `i` ke baad ka sabse paas din jiska footfall **`> f[i]`** ho (right ka barabar din hamein nahi rokta), ya `n`.

Aur `ways(i) = (i − left[i]) · (right[i] − i)`.

Har stretch **theek ek baar** kyun gina jaata hai? Koi bhi stretch lo aur maan lo `i` usme peak footfall wala sabse left din hai. Stretch me `i` se pehle ke din strictly chhote hain (warna `i` sabse left nahi hota), aur baad ke din zyada se zyada peak hain. To `l > left[i]` aur `r < right[i]`: stretch din `i` ke `ways(i)` me hai. Aur koi doosra din `j` use nahi ginta: agar `j` peak din nahi, to stretch me koi din bada hai, to stretch `j` ki borders paar karta hai; agar `j`, `i` ke right ka peak din hai, to `i` stretch me hai `f[i] = f[j]` ke saath, aur `left[j] ≥ i`, to stretch `j` ki left border paar karta hai.

> **Note:** "Ek taraf strict, doosri taraf nahi" har contribution count ka barabari niyam hai. `≥` kis taraf jaata hai farak nahi padta, bas dono taraf alag hon. Yahan hum left me barabar dinon par rukte hain aur right me unhe paar karte hain.

Dono borders lesson ke stacks se aati hain:

- `left`: left se chalo; `f[top] < f[i]` tak pop karo; jo top bacha woh `≥ f[i]` footfall wala pichhla din hai.
- `right`: right se chalo; `f[top] <= f[i]` tak pop karo; jo top bacha woh `> f[i]` footfall wala agla din hai.

`left` ke liye popping kyun kaam karta hai? Jab din `i` `f[j] < f[i]` wale din `j` ko pop karta hai, to din `j` kisi baad wale din `k` ke liye kabhi "`≥` kuch footfall wala pichhla din" nahi ban sakta: agar `f[j] ≥ f[k]`, to `f[i] > f[j] ≥ f[k]` bhi, aur `i`, `k` ke zyada paas hai. To `j` ab se bekaar hai. Jo din pop nahi hote woh rehte hain, aur stack, neeche se upar padha jaaye to, aise footfalls rakhta hai jo kabhi badhte nahi. `≤` ke saath yahi tark `right` ke liye kaam karta hai.

Ye rahe `2 5 3 5 7 4` par dono walks. Stacks neeche se upar `day(footfall)` ki tarah likhe hain, 0-based:

```text
left walk (pop while f[top] < f[i])          right walk (pop while f[top] <= f[i])
i  pops         stack after       left[i]    i  pops           stack after      right[i]
0  -            0(2)              -1         5  -              5(4)             6
1  0            1(5)              -1         4  5              4(7)             6
2  -            1(5) 2(3)         1          3  -              4(7) 3(5)        4
3  2            1(5) 3(5)         1          2  -              4(7) 3(5) 2(3)   3
4  3, 1         4(7)              -1         1  2, 3           4(7) 1(5)        4
5  -            4(7) 5(4)         4          0  -              4(7) 1(5) 0(2)   1
```

Left walk me din 3 (footfall 5) din 2 (footfall 3) ko pop karta hai par din 1 (footfall 5) ko **nahi**, kyunki `5 < 5` jhooth hai: barabar din rehta hai aur `left[3]` banta hai. Right walk me din 1 (footfall 5) din 3 (footfall 5) ko pop karta hai, kyunki `5 <= 5` sach hai: barabar din paar ho jaata hai, aur `right[1]` din 4 ka 7 banta hai.

Ye raha pehle sample par sab kuch, `2 5 3 5 7 4` band `3..5` ke saath (0-based din):

```text
i  f[i]  left[i] (prev >=)  right[i] (next >)  ways = (i-left)*(right-i)  in band?  adds
0  2     -1                 1                  1 * 1 = 1                  no        -
1  5     -1                 4                  2 * 3 = 6                  yes       6, 30
2  3     1                  3                  1 * 1 = 1                  yes       1, 3
3  5     1                  4                  2 * 1 = 2                  yes       2, 10
4  7     -1                 6                  5 * 2 = 10                 no        -
5  4     4                  6                  1 * 1 = 1                  yes       1, 4
count = 6 + 1 + 2 + 1 = 10, total = 30 + 3 + 10 + 4 = 47
```

Dono 5 dekho. Din 1 right me din 3 ke barabar 5 ko **paar** karta hai aur 7 par rukta hai: woh din 0 ya 1 se shuru aur din 1, 2 ya 3 par khatam hone wale stretches ka maalik hai, chhah. Din 3 ko left me din 1 ka barabar 5 **rokta** hai: woh sirf din 2 ya 3 se shuru aur din 3 par khatam stretches ka maalik hai, do. Stretch `5 3 5` (din 1 se 3) sirf din 1 ka hai. Ye bhi jaancho: saare `ways` milakar `1 + 6 + 1 + 2 + 10 + 1 = 21 = 6 · 7 / 2`, stretches ki kul ginti. Har stretch ka theek ek maalik hai.

Doosra sample, `2 2 2 2` band `2..2` ke saath, poori barabari par niyam dikhata hai. Har left walk theek pehle wale barabar din par rukta hai, to `left = [-1, 0, 1, 2]`. Har right walk saare barabar din paar karta hai, to `right = [4, 4, 4, 4]`. `ways` hain `1 · 4 = 4`, `1 · 3 = 3`, `1 · 2 = 2` aur `1 · 1 = 1`, jo milakar 10 hain, aur jod `10 · 2 = 20`. Din 0 din 0 se shuru hone wale har stretch ka maalik hai, din 1 din 1 se shuru hone wale har stretch ka, aur aise hi: barabar dinon ke stretch ka sabse left din uska pehla din hai.

Din 4, yaani 7, ka kya? Woh 10 stretches ka maalik hai, har us stretch ka jisme woh hai, kyunki usse zyada bheed kisi din nahi. Inme se koi steady nahi, kyunki 7 band ke upar hai, to hum uske `ways` chhod dete hain. Par 7 ne border ka kaam phir bhi kiya: usne dono 5 ke right walks ko din 4 par roka. Agar walks se pehle 7 hata diya jaata, to din 1 ka 5 right me aakhir tak chalta aur din 1 se 5 jaise stretches ka daawa karta, jinka asli peak 7 hai. Band tay karta hai **kaunse maalik jodne hain**, kabhi nahi ki **borders kahan hain**.

**Galat raasta 1: kisi taraf strict nahi.** Agar dono walks barabar dinon ko paar karein (`left` = pichhla **strictly** bada, `right` = agla strictly bada), to `2 2 2 2` par har din ki borders `-1` aur `4` hain, aur har din apne saare stretches ka daawa karta hai: 10 ki jagah `1 · 4 + 2 · 3 + 3 · 2 + 4 · 1 = 20`. **Seekh: agar do barabar values dono "jeet-ti" hain, to dono wala stretch do baar gina jaata hai.**

**Galat raasta 2: dono taraf strict.** Agar dono walks barabar dinon par rukein, to `2 2 2 2` par har din sirf akele din wale stretch ka maalik hai: 10 ki jagah 4. Stretch `2 2` kisi ka nahi. **Seekh: agar dono barabar values "haarti" hain, to stretch kho jaata hai. Theek ek ko jeetna chahiye, isliye dono tulnaayein alag honi chahiye.**

Dono galat raaste dohraaye footfalls ke bina har test paas karte hain. Isliye hamare tests chhoti footfall range (1 se 3) aur barabar dinon ki lambi runs use karte hain.

Pseudocode:

```text
left  = previous index with f >= f[i]   (stack from the left,  pop while f[top] <  f[i])
right = next index with f > f[i]        (stack from the right, pop while f[top] <= f[i])
cnt = total = 0
for i in 0 .. n - 1:
    ways = (i - left[i]) * (right[i] - i)
    if lo <= f[i] <= hi:
        cnt += ways
        total += ways * f[i]
return cnt, total
```

Har walk har index ko zyada se zyada ek baar push aur pop karta hai, to poora tareeka **`O(n)`** hai.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya left walk `<` se aur right walk `<=` se pop karta hai? Haan: ek strict, ek nahi.
- Kya khaali stack ki borders left me `-1` aur right me `n` hain? Haan.
- Kya `ways` 64 bits me nikalta hai? Haan. `(i − left)` aur `(right − i)` dono `int` me aate hain, par unka product lagbhag `2.5 · 10^9` ho sakta hai. Java aur C++ me guna se pehle ek factor ko `long` / `long long` me cast karte hain.
- Kya `cnt` aur `total` 64-bit hain? Haan.
- Kya band ke dono sire shaamil hain, `lo <= f[i] <= hi`? Haan.
- Kya band ke bahar ke din bhi stacks se guzarte hain? Haan. `hi` se upar ka din aas-paas ke dinon ke liye border hona hi chahiye; hum sirf uske apne `ways` nahi jodte.

Aakhri check chhootna aasan hai. Agar stacks banane se pehle band ke bahar ke din hata dete, to 7 apne aas-paas ke 5 ko nahi rokta, aur peak 7 wale stretches aise gine jaate jaise unka peak 5 ho.

[[code-tabs]]

Code do stack walks aur ek loop hai. Sochne ka kaam barabari ke niyam me tha aur "har din ke hisaab se gino, har stretch ke hisaab se nahi" me.

> **Note:** Kisi bhi contribution count ka achha check: band ko chhod kar **saare** dinon ke `ways(i)` jodo. Nateeja theek `n(n + 1) / 2` hona chahiye. Bada ho to barabariyan do baar gini gayi; chhota ho to kuch stretches kho gaye.

## Jaancho aur seekho

Pehle sample par aakhri loop ko chalta dekho: har din kitne stretches ka maalik hai, aur band ke andar ke dinon ki chalti ginti aur jod.

[[visual:peak-band-dry-run]]

### Time complexity kya hai?

Do stack walks, har ek har index ko zyada se zyada ek baar push aur pop karta hai, aur dinon par ek loop. Time complexity **`O(n)`** hai, `n = 10^5` par kuch laakh kadam.

```text
method                     n = 10^5
every stretch              about 5 * 10^9 steps
runs trick (count only)    about 2 * 10^5 steps, no sum of peaks
contribution with stacks   about 5 * 10^5 steps, count and sum
```

### Space complexity kya hai?

`O(n)`: arrays `left` aur `right` aur stack.

### Dilchasp observations

- Contribution `n^2` stretches ke jod ko `n` dinon ke jod me badal deta hai. Keemat hai ek saaf niyam ki stretch ka maalik kaun.
- Barabari ka niyam is problem ke baare me nahi; ginti ke baare me hai. Jab bhi cheezon ke set ko maalikon me baantein, pakka karo ki har cheez ka theek ek maalik ho. `n(n + 1) / 2` wala check theek yahi jaanchta hai.
- Band filter borders ke **baad** hota hai. Borders saare dinon par nirbhar hain, filter sirf maalik par. In dono ko milana is problem ka sabse swabhavik bug hai.
- Sirf ginti ka stack ke bina tareeka hai (`≤ x` dinon ki runs). Peaks ke jod ka nahi, kyunki run me peaks phir bhi alag hote hain. Jab problem dono maange, contribution tareeka dono ek saath karta hai.
- Wahi do stack walks unhi dinon ke kai aur sawaalon ka jawab dete hain: har din kitne stretches par raaj karta hai, saare peaks ka jod, diye peak wale stretches. `left` aur `right` ek baar banana data ka chhota index banane jaisa hai.
- Beech me bahut bade footfall wala din lagbhag `n^2 / 4` stretches ka maalik hai: `10^5` dinon par lagbhag `2.5 · 10^9`. Akela ek `ways` hi `2^31` paar kar jaata hai.

### Aam galtiyan

- Dono taraf ek hi tulna: dono strict barabar peaks wale stretches kho deta hai (`2 2 2 2` 4 deta hai), dono non-strict unhe do baar ginta hai (20).
- `ways` ko `int` me nikaalna: `10^5` chhote dinon ke beech ka peak din lagbhag `2.5 · 10^9` stretches ka maalik hai.
- Stacks banane se pehle band ke bahar ke din hata dena: bheed wale din border ka kaam karna band kar dete hain.
- Akele din wale stretches bhool jaana: `ways` unhe pehle se shaamil karta hai (`l = r = i`), to kuch khaas nahi chahiye, par `(i − left − 1) · (right − i − 1)` jaisa haath se bana formula unhe kho deta hai.
- Band ka ek sira chhod dena (`lo < f[i]` ya `f[i] < hi`).
- Har stretch jaanchna: sahi, par `O(n^2)`.
- Jod me `ways(i) · f[i]` ki jagah `ways(i)` jodna. Tab doosra number phir se ginti hi hai. Peaks ka jod hai "kitne stretches" guna "har ek kitna jodta hai", aur har ek `f[i]` jodta hai.
- 0-based aur 1-based borders milana, jaise stack par kuch na ho to `-1` ki jagah `left = 0` lena. Tab din 0 apne saare stretches kho deta hai.

Kitna bharosa kar sakte hain? Ek **stress test**: 12 tak dinon ke hazaaron random inputs, footfalls 1 se 3 aur bands `1..3` ke andar, brute force se milao. Itni chhoti values me lagbhag har stretch me barabari hoti hai, to dono galat barabari niyam turant fail hote hain. Doosra check ginti ke liye run wali trick hai, jo stacks ke saath koi code share nahi karti.

Bade tests har galti pakadne ke liye kaise bane hain? Barabari ke niyam ke liye, `10^5` dinon par footfalls sirf 1 se 3, to lagbhag har stretch me kai barabar peaks hain. `int` overflow ke liye, beech me footfall `10^6` ka ek din aur baaki har jagah chhote din: woh ek din lagbhag `2.5 · 10^9` stretches ka maalik hai. Dheeme tareeke ke liye, `10^5` dinon ka koi bhi input. Jo test ek galti ko nishaana banaye aur baaki ko paas hone de, woh theek batata hai ki galat hal ka kaunsa hissa toota hai.

### Hamare tests kaunse edge cases jaanchte hain

Band ke andar aur neeche ek din, do barabar din, har peak band ke neeche ya upar, beech me neeche ke din wale barabar peaks, bheed wale din ke paas teen barabar peaks, barabar siron wali ghaati, zyada bheed wale din se tooti barabar runs, band ke dono siron par peaks, saare din barabar (`5000050000` stretches), `10^5` dinon ke beech ek bheed wala din (lagbhag `2.5 · 10^9` ka ek `ways`), barabar dinon ki runs, kabhi-kabhi bahut bade spikes, aur aise inputs jahan har stretch jaanchne me time khatam ho jaata hai.

### Interview follow-ups

- "Jin stretches ka **minimum** band me hai unhe gino." Tulnaayein ulti karo: sabse left minimum stretch ka maalik hai, `left` `≤ f[i]` footfall wala pichhla din, `right` `< f[i]` footfall wala agla din.
- "Jin stretches ka peak **theek** `k` hai unhe gino." Band `k..k`. Doosra sample aisa hi case hai.
- "Unhi dinon ke liye kai bands ka jawab do." `ways(i)` ek baar nikaalo. Dinon ko footfall se sort karo aur `ways` aur `ways · f` ke prefix sums banao; har band phir do binary searches hai, har sawaal `O(log n)`.
- "Jin stretches ka peak kam se kam `x` hai unhe gino." Ye saare stretches minus peak `≤ x − 1` wale hain, jo run trick seedha deti hai, stack ki zaroorat nahi.
- "Steady stretches par (peak − sabse kam) ka jod." Isme minimum wali taraf bhi chahiye aur dhyan se baantna: steady test sirf peak par nirbhar hai, to stretch ki sabse kam value tabhi ginni chahiye jab uska peak band me ho. Ye bahut mushkil ho jaata hai; poochho ki kya band hata sakte hain.
- "Jin stretches me peak theek ek baar aata hai unhe gino." Tab do barabar peaks wala stretch bilkul nahi chahiye. **Dono** walks ko barabar dinon par roko: `left` pichhla `≥ f[i]` din, `right` agla `≥ f[i]` din. Ab din `i` theek un stretches ka maalik hai jinme woh akela peak hai, aur "galat raasta 2" ki ginti is naye sawaal ka sahi jawab ban jaati hai.

**Reflection naye idea ko purane se jodta hai: lesson ne har element se poochh kar ki woh kitne subarrays par raaj karta hai, saare subarrays ke maximum jode the, aur wahi ginti, band sirf maalik par laga kar aur barabari ke liye sabse-left-peak niyam ke saath, batati hai ki kitne stretches steady hain aur unke peaks milakar kitne hain.**
