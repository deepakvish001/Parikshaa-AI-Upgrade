## Samasya

**Ek seedhi gali me positions `x[i]` par `n` ghar hain aur `k` light strings hain, sab ki lambai same `L`. `p` se `p + L` tak ki string beech ke ghar roshan karti hai, dono sire shaamil. Sabse chhota poora `L` print karo jisme `k` strings har ghar roshan kar sakein.**

```text
Input      Output
1          9
8 3
12 0 5 9 30 21 17 33
```

Sort karne par ghar `0 5 9 12 17 21 30 33` par khade hain. `L = 9` ke saath, 0 se 9, 12 se 21 aur 30 se 39 tak ki strings aathon ghar roshan karti hain. `L = 8` ke saath strings 0 se 8, 9 se 17, 21 se 29 aur 30 se 38 dhakti: chaar strings, ek zyada. To jawab 9 hai.

## Samasya samjho

Seedhe code par mat koodo. "Sabse chhoti value dhoondho jisse kuch sambhav ho" wala vaakya ek taakatwar trick chhupata hai, aur ek lubhaane wala galat shortcut bhi bulaata hai. Agar pehle ek system se problem samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me poochho: "agar tum mujhe ek ummeedwaar jawab do, to kya main use jaldi jaanch sakta hoon?" Jab jawab haan ho, aur bada ummeedwaar kabhi bura na ho, to tum jawab par binary search kar sakte ho. Yahi sawaal is problem ka dil hai.

Statement ko uske **key parts** me todte hain:

- Ghar ek **line** par khade hain, positions `x[i]` par. Positions **dohra** sakti hain aur **bina sort** aati hain.
- **`k` strings** hain, sab ki **ek lambai `L`**.
- `p` par lagi string har us ghar ko roshan karti hai jiska **`p ≤ x ≤ p + L`**. Dono sire ginte hain.
- Strings **kahin bhi** laga sakte hain; wo **ek doosre par chadh** sakti hain; sab use karna zaroori nahi.
- Hume **sabse chhota poora `L`** chahiye jo **har** ghar roshan kare.
- `t` galiyan, har ek alag.

Kisi bhi logic se pehle, us function ka dhaancha likhte hain jise hum bharenge:

```python
def shortest_string(pos, k):
    # pos[i]: the position of house i on the lane
    # k:      the number of strings, all of one length
    # return: the smallest whole length L such that k strings of length L light every house
    ...
```

Body abhi nahi pata. Par itna pata hai ki ise ek gali milti hai aur ye ek number lautata hai.

### Input ke baare me sawaal

- Kitne ghar? **1 se `10^5`**, aur poori file me `10^5`.
- Kitni strings? **1 se `n`**. Gharon se zyada strings kabhi nahi chahiye.
- Kya positions sorted hain? **Nahi.** Kya do barabar ho sakti hain? **Haan.**
- Positions kitni badi? **0 se `10^9`**.

### Dhakne ke baare me sawaal

- Kya string ko kabhi kisi ghar ke alawa kahin aur se shuru hona padta hai? **Nahi.** String ko daayein khiskaao jab tak uska baaya sira pehle roshan hone wale ghar ko na chhoo le: baayein kuch nahi khota (wahan roshan karne ko kuch nahi) aur daayein sirf mil sakta hai.
- Agar `L` chalta hai, to kya `L + 1` chalta hai? **Haan**: wahi shuruaatein rakho; lambi strings kam se kam wahi ghar roshan karti hain.
- Kya jawab hamesha hai? **Haan**: `L = max - min` ke saath ek string sab roshan karti hai.

### Tareeke ke baare me sawaal

- Kya strings lagane ka har tareeka aazma sakte hain? **Sahi, par anant**: string ek arab positions me se kahin bhi shuru ho sakti hai.
- Kya sort kar sakte hain? **Haan.** Positions bas line par points hain; unka input kram kuch nahi batata.
- Kya har lambai aazma sakte hain? **Sahi, par `10^9` tak lambaiyan**, har ek ko saare gharon par jaanch chahiye.
- Kya "pehli chalne wali lambai" dhoondhne ka tez tareeka hai? **Haan**, agar chalne wali lambaiyan upar ek bina toota block banayein: tab binary search pehli wali lagbhag 30 jaanchon me dhoondh leta hai.

### Output ke baare me sawaal

- Kam se kam 0 (jab ghar zyada se zyada `k` alag jagahon par hon), zyada se zyada `max - min ≤ 10^9`.
- String ka door wala sira, `p + L`, zyada se zyada `10^9 + 10^9 = 2 · 10^9` hai, jo ab bhi 32-bit `int` me aata hai (sabse bada `2147483647` hai). References phir bhi 64 bits lete hain.
- Har gali ek number.

> **Note:** Sawaal chhote hain par zaroori; ek jawab badla to hal badal jaata hai. "Agar `L` chalta hai, to `L + 1` chalta hai" hi wo jawab hai jo binary search ko sambhav banata hai.

Ab hum input aur output samajh gaye. Chalo hal ki taraf badhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
k = 1:  5 5 5            ->  0
```

**Kyun ye example?** Saare ghar ek jagah par hain. Ek akela bulb (lambai 0) sab roshan karta hai. Hamara search 0 jawab de paaye.

```text
k = 1:  0 1000000000     ->  1000000000
```

**Kyun ye example?** Sabse bada jawab: ek string ko poori gali paar pahunchna hai. Hamari search range me `max - min` hona chahiye.

```text
k = 2:  0 1 2 3 4 5 7    ->  3
```

**Kyun ye example?** Ye lubhaane wala shortcut "sabse bade gaps par kaato" todta hai. Sabse bada gap 5 aur 7 ke beech hai, to shortcut groups `0..5` aur `7` banata hai, lambai 5 chahiye. Par `0..3` aur `4..7` ko sirf lambai 3 chahiye.

```text
k = 2:  10 0 11 1        ->  1
```

**Kyun ye example?** Ghar input me sorted nahi hain. Sorted wo `0 1 10 11` hain, ek metre door wali do jodiyan: lambai 1. Jo jaanch gharon par input ke kram me chalti hai wo yahan uljh jaati hai.

Haath se chalane ke liye hum pehla sample lenge, `12 0 5 9 30 21 17 33` aur `k = 3`. Ye unsorted hai, jawab na 0 hai na poora faasla, aur binary search ise paanch kadam me karta hai, dono taraf chalte dekhne ke liye kaafi.

Kuch observations:

- Sirf **sorted** positions maayne rakhti hain. Pehle sort karo.
- String hamesha un gharon ka ek **block** roshan karti hai jo sorted kram me bagal-bagal hain. To problem hai: sorted line ko zyada se zyada `k` blocks me kaato, **sabse lamba block** (aakhri minus pehla) jitna ho sake chhota rakhte hue.
- Jawab **ek-taraf** hai: agar `L` chalta hai, to har bada `L` bhi chalta hai.
- Ek `L` jaanchna aasan lagta hai: sabse baayein ghar se shuru karo, jitna ho sake dhako, dohraao.

### Brute force

Index 0 se shuru karte hain, jaise kaagaz par. Seedha tareeka hai sorted line ko zyada se zyada `k` blocks me kaatne ka har tareeka aazmana. Ek chhoti table ye karti hai. Maan lo `best[g][i]` hai **jab pehle `i` ghar `g` strings se roshan hon to sabse lambe block ki sabse chhoti sambhav lambai**:

```python
for g in range(1, k + 1):
    for i in range(1, n + 1):
        for j in range(i):
            # houses j .. i-1 form the last block
            best[g][i] = min(best[g][i], max(best[g - 1][j], xs[i - 1] - xs[j]))
```

Jawab `best[k][n]` hai (ya `g ≤ k` me sabse achha).

`0 1 2 3 4 5 7` aur `k = 2` ke liye iska thoda sa haath se bharte hain. Ek string ke saath, `best[1][i]` bas pehle `i` gharon ka faasla hai: `i = 1 .. 7` ke liye 0, 1, 2, 3, 4, 5 aur 7. Do strings aur saaton gharon ke saath, aakhri block kisi bhi ghar `j` se shuru ho sakta hai:

```text
last block 1..7:   max(best[1][1], 7 - 1) = max(0, 6) = 6
last block 2..7:   max(best[1][2], 7 - 2) = max(1, 5) = 5
last block 3..7:   max(best[1][3], 7 - 3) = max(2, 4) = 4
last block 4..7:   max(best[1][4], 7 - 4) = max(3, 3) = 3
last block 5..7:   max(best[1][5], 7 - 5) = max(4, 2) = 4
last block 7:      max(best[1][6], 7 - 7) = max(5, 0) = 5
best[2][7] = 3
```

Sabse achha bantwaara `0..3` aur `4..7` hai, lambai 3, asli jawab. Table ki row dekho: jaise aakhri block chhota hota hai, pehla block bada hota hai, aur sabse achha wahan hai jahan dono santulit hon. Yahi santulan "sabse bade gap par kaato" nazarandaaz karta hai.

Ye hamara `solutions/brute.py` hai. Sahi hai, aur kabhi koi greedy idea use nahi karta, jo ise nishpaksh judge banata hai. Par iski keemat `O(k · n^2)` hai: `n = 10^5` aur `k = 10^3` ke liye ye `10^13` kadam hain.

Ek aur dheema tareeka ek-taraf wala observation use karta hai: **`L = 0, 1, 2, ...` aazmao** aur har ek jaancho, pehle chalne wale par ruk jao. Agar jaanch tez hai, `O(n)`, to poora kaam `O(answer · n)` hai. Jab jawab chhota ho tab theek, aur jab `5 · 10^8` ho tab bekaar. Ye hamara TLE solution hai, `solutions/wrong-grow-by-one.py`.

Ab **complexity ke dabbe** dekhte hain:

- `O(n log n + n log X)`: sort, phir lambai par **binary search**, `X = max - min`, har baar `O(n)` jaanch ke saath. Lagbhag `30 · n` jaanch.
- Akela `O(n log n)`: sort ke baad seedha formula. Mushkil lagta hai: jawab is par nirbhar hai ki blocks kaise padte hain.
- `O(k · n^2)` aur `O(answer · n)`: jo abhi hamare paas hain.

> **Note:** Abhi mat socho kaunsa observation kaam aayega; sab dekho. "Ek-taraf" plus "tez jaanch" milkar jawab par binary search ka nuskha hain.

### Optimal

Pehle sabse natural shortcut aazmate hain.

**Galat raasta: "sorted line ko `k - 1` sabse bade gaps par kaato".** Bilkul sahi lagta hai: bade gaps wahi hain jahan strings khatam honi chahiye. Ise `0 1 2 3 4 5 7` par `k = 2` ke saath chalao: gaps `1 1 1 1 1 2` hain, sabse bada 5 aur 7 ke beech hai, to blocks `0..5` aur `7` hain, aur sabse lambe block ko lambai 5 chahiye. **Lekin ye galat jawab hai!** Jawab 3 hai. Sabse bade gaps par kaatna strings ki **kul** lambai ko sabse kam karta hai: yahan `5 + 0 = 5`, sabse achhe bantwaare ke `3 + 3 = 6` ke saamne. Par hume **sabse lambi** string chhoti chahiye, alag lakshya. Hamare auzaar ke thaile ke liye seekh: **jaancho ki kaunsi cheez kam karni hai: jod aur maximum ko alag tareeke chahiye.**

Sabse bade gaps wala niyam **kul** ke liye theek kyun sahi hai? Agar sorted line `min` se `max` tak chalti hai, to saare blocks ki kul lambai `(max - min)` minus wo gaps hai jahan hum kaat-te hain. Kul ko chhota karne ke liye **sabse bade** gaps par kaato: yahi niyam hai. **Sabse lambe** block ke liye, ek bada gap zyada madad nahi karta agar uski ek taraf ab bhi lamba block hai, jaise `0..5` dikhata hai. Dono lakshya alag dishaon me kheenchte hain, aur kisi bhi problem ka editorial pehle ye bataye ki use kaunsa chahiye.

To ise theek se karte hain, do hisson me: ek lambai ke liye **jaanch**, aur lambaiyon par **search**.

**Hissa 1: greedy jaanch.** Ek lambai `L` fix karo. Sorted gharon par chalo. Sabse baayein ghar ko kisi string se roshan hona hi hai. Wo string aise rakho ki wo **theek sabse baayein ghar se shuru** ho: wo `x[0] + L` tak sab roshan karti hai. Un gharon ko chhodo. Agla andhera ghar agli string shuru karta hai. Strings gino.

```text
count = 1, start = first house
for each house v, left to right:
    if v > start + L:
        count = count + 1
        start = v
L works  <=>  count <= k
```

Sabse baayein andhere ghar se shuru karna kabhi bura kyun nahi? Ye ek exchange argument hai. Koi bhi dhakna lo jo sabse kam strings use kare. Uski wo string jo sabse baayein ghar `x[0]` ko roshan karti hai kisi `p ≤ x[0]` par shuru hoti hai, to wo sirf `p + L ≤ x[0] + L` tak pahunchti hai. Use daayein khiskaao taaki wo `x[0]` par shuru ho: uske baayein khone ko kuch nahi, aur ab wo `x[0] + L` tak pahunchti hai, pehle jitna ya aage. To dhakna utni hi strings ke saath sahi rehta hai, aur uski pehli string greedy ki pehli string hai. Uske roshan kiye ghar hatao aur baaki ke liye argument dohraao. To greedy ginti is `L` ke liye sabse kam sambhav ginti hai.

**Hissa 2: binary search.** Jawab `0` aur `max - min` ke beech hai. Kyunki lamba kabhi bura nahi, chalne wali lambaiyan ek block banati hain `answer, answer + 1, ..., max - min`. Binary search pehli dhoondhta hai:

```text
lo = 0, hi = max - min
while lo < hi:
    mid = (lo + hi) / 2
    if check(mid) needs <= k strings:  hi = mid
    else:                             lo = mid + 1
return lo
```

Jab `mid` chalta hai, jawab `mid` ya usse chhota hai, to `hi = mid` (`mid - 1` nahi: `mid` khud jawab ho sakta hai). Jab `mid` fail hota hai, jawab bada hai, to `lo = mid + 1`. Loop tab khatam hota hai jab `lo = hi`, aur wahi jawab hai.

Loop theek sahi jagah kyun khatam hota hai? Ye yaad rakho: **jawab hamesha `[lo, hi]` ke andar hai**. Shuru me hai, kyunki `hi = max - min` chalta hai aur `lo = 0` sabse chhota sambhav hai. Jab `mid` chalta hai, jawab zyada se zyada `mid` hai, to `[lo, mid]` ab bhi use rakhta hai. Jab `mid` fail hota hai, `mid` tak ki har lambai bhi fail hoti hai (ek-taraf), to jawab kam se kam `mid + 1` hai. Har kadam range chhoti karta hai aur jawab andar rakhta hai; jab range me ek value bache, wahi jawab hai.

Ab jawab ki khud ki jaanch, `L = 9`, ko sorted sample `0 5 9 12 17 21 30 33` par dhyaan se dekhte hain:

```text
house 0:   first string starts at 0, reaches 9
house 5:   5 <= 9, lit
house 9:   9 <= 9, lit (the far end counts)
house 12:  12 > 9, second string starts at 12, reaches 21
house 17:  lit
house 21:  21 <= 21, lit
house 30:  30 > 21, third string starts at 30, reaches 39
house 33:  lit
strings: 3
```

Do ghar, 9 aur 21, theek door wale sire par baithe hain. Jaanch me `>` ki jagah `>=` hota, to har ek nayi string shuru karta, aur lambai 9 bahut chhoti lagti.

Ek **recap**:

1. Positions sort karo.
2. `L` ko `[0, max - min]` me binary search karo.
3. Har `L` ke liye strings greedy se gino: `start + L` ke baad wale pehle ghar par nayi string shuru karo.
4. `L` chalta hai agar ginti zyada se zyada `k` ho.

Pehle sample par haath se chalate hain, shuru se. Sorted: `0 5 9 12 17 21 30 33`, `k = 3`, to `lo = 0` aur `hi = 33`.

```text
lo 0,  hi 33:  mid 16   strings 0..16, 17..33            -> 2 <= 3, works:  hi = 16
lo 0,  hi 16:  mid 8    strings 0..8, 9..17, 21..29, 30..38  -> 4 > 3, fails:  lo = 9
lo 9,  hi 16:  mid 12   strings 0..12, 17..29, 30..42    -> 3 <= 3, works:  hi = 12
lo 9,  hi 12:  mid 10   strings 0..10, 12..22, 30..40    -> 3 <= 3, works:  hi = 10
lo 9,  hi 10:  mid 9    strings 0..9, 12..21, 30..39     -> 3 <= 3, works:  hi = 9
lo 9,  hi 9:   stop
answer: 9
```

Ye 9 hai, expected output. `mid = 8` ki jaanch ko dhyaan se dekho: pehli string 0 par shuru hokar 8 tak pahunchti hai, to 9 wala ghar andhera hai aur doosri string shuru karta hai, jo 17 tak pahunchti hai aur 12 aur 17 roshan karti hai. 21 wala ghar teesri string shuru karta hai, 29 tak. 30 wala ghar phir andhera hai: chauthi string. Bahut zyada.

Ab jaal `0 1 2 3 4 5 7` aur `k = 2`: `lo = 0`, `hi = 7`.

```text
lo 0, hi 7:   mid 3   strings 0..3, 4..7     -> 2, works:  hi = 3
lo 0, hi 3:   mid 1   strings 0..1, 2..3, 4..5, 7..8  -> 4, fails:  lo = 2
lo 2, hi 3:   mid 2   strings 0..2, 3..5, 7..9  -> 3, fails:  lo = 3
answer: 3
```

Aur `5 5 5`, `k = 1` ke saath: turant `lo = hi = 0`, to loop nahi chalta aur jawab 0 hai. Jo search `lo = 1` se shuru hota wo yahan 1 print karta.

Ek aur run, `4 4 9 9 4 9` aur `k = 2`, jahan jawab 0 hai. Sorted: `4 4 4 9 9 9`, to `lo = 0` aur `hi = 5`.

```text
lo 0, hi 5:   mid 2   strings 4..6, 9..11   -> 2, works:  hi = 2
lo 0, hi 2:   mid 1   strings 4..5, 9..10   -> 2, works:  hi = 1
lo 0, hi 1:   mid 0   strings 4..4, 9..9    -> 2, works:  hi = 0
answer: 0
```

Do bulb, har jagah ke upar ek. Yahan har lambai chalti hai, to search `hi` ko neeche khiskaata rehta hai jab tak wo 0 tak na pahunche.

**Bacha masla #1: pehle sort.** Greedy jaanch gharon par baayein se daayein chalti hai. Unsorted input par, jaise `10 0 11 1`, wo galat jagahon par strings shuru karti hai: `L = 0` ke saath wo 10 par shuru karti hai, 0 ko "pehle se roshan" maanti hai (0, 10 ke baad nahi), aur aise hi. Hamesha sort karo.

**Bacha masla #2: search ki seemayein.** `lo` **0** se shuru hota hai, kyunki 0 jawab ho sakta hai. `hi` `max - min` se shuru hota hai, jo hamesha chalta hai.

**Bacha masla #3: `hi = mid`, `mid - 1` nahi.** Chalne wali lambai theek jawab ho sakti hai. Use phenkne se search bahut chhoti lambai par khatam ho sakta hai.

Dekho `hi = mid - 1` pehle sample ke saath kya karta hai. 16 chalne ke baad ye `hi = 15` rakhta hai; 7 fail, `lo = 8`; 11 chalta hai, `hi = 10`; 9 chalta hai, `hi = 8`; ab `lo = hi = 8`, aur ye 8 lautata hai, ek lambai jise chaar strings chahiye. Jawab 9 jaancha gaya, chalta paaya gaya, aur phenk diya gaya.

**Bacha masla #4: jaanch me `>`.** Theek `start + L` par khada ghar roshan hai (dono sire ginte hain), to nayi string sirf tab shuru hoti hai jab `v > start + L`.

**Bacha masla #5: beech ki value.** `mid = (lo + hi) / 2` neeche round karta hai, isi se `lo = mid + 1` aur `hi = mid` range ko hamesha chhota karte hain. Yahan `lo + hi` zyada se zyada `2 · 10^9` hai, jo `int` me aata hai, par badi ranges wali doosri problems me surakshit rehne ke liye `lo + (hi - lo) / 2` likho.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum pehle positions **sort** karte hain? Haan.
- Kya search **`lo = 0`** aur **`hi = max - min`** se shuru hota hai? Haan.
- Kya `mid` chalne par **`hi = mid`** aur fail hone par **`lo = mid + 1`** hai? Haan.
- Kya jaanch nayi string sirf **`v > start + L`** par shuru karti hai? Haan.
- Kya jaanch pehle ghar par **ek** string se shuru hoti hai? Haan.
- Kya ek ghar chalta hai? Haan: `hi = 0`, loop nahi chalta, jawab 0.

[[code-tabs]]

> **Note:** Dekho har hissa kitna chhota hai: ek loop jo ginta hai aur ek loop jo aadha karta hai. Asli kaam ye dekhna tha ki "sabse chhota `L`" wala sawaal "kya ye `L` chalta hai?" me badla ja sakta hai, aur us sawaal ka jawab `L` badhne par sirf ek baar palatta hai, na se haan.

> **Note:** Sabse bade gaps wala idea classic galat raasta hai kyunki wo paas ki ek problem ke liye sahi hai. Jab bhi shortcut bahut aasan lage, use chhoti random galiyon par chhoti table se test karo. Wo seconds me fail hota hai, aur fail hone wala case dikhata hai ki wo galat cheez optimise karta hai.

## Jaancho aur seekho

Chalo pehle sample par binary search dekhte hain. Har kadam beech ki lambai aazmata hai, use chahiye strings ginta hai, aur wo aadha rakhta hai jisme jawab hona hi chahiye.

[[visual:light-strings-dry-run]]

### Time complexity kya hai?

Sort `O(n log n)` leta hai. Binary search lagbhag `log2(10^9) ≈ 30` kadam leta hai, har ek `O(n)` jaanch ke saath. Time complexity har gali `O(n log n + n log X)` hai, jahan `X = max - min ≤ 10^9`: sabse badi gali ke liye lagbhag `30 · 10^5 = 3 · 10^6` kadam. Iski jagah har lambai aazmane me `10^9 · 10^5` kadam lag sakte the.

Sirf farakon `x[j] - x[i]` me smart search kyun nahi? Wo `n^2 / 2` tak hain, `10^5` gharon ke liye lagbhag `5 · 10^9`: unki list banana hi bahut dheema hai. Numbers `0 .. max - min` par seedhe binary search ko koi list nahi chahiye, aur 30 jaanch saste hain.

### Space complexity kya hai?

Positions ki sorted copy: `O(n)`. Search teen numbers rakhta hai.

### Dilchasp observations

- Yahan greedy haan/na sawaal ka jawab deta hai, aur binary search haan/na jawabon ko sabse achhe me badalta hai. Ye "binary search ke andar greedy" jodi lesson ki sabse chhoti press speed jaisi hai.
- Jaanch khud ek exchange argument hai: pehli string ko hamesha daayein khiskaaya ja sakta hai jab tak wo pehle ghar par shuru na ho. Proof ka ek vaakya, aur poori jaanch nikal aati hai.
- **Sabse bade** block ko kam karna aur **kul** lambai ko kam karna alag problems hain, alag auzaaron ke saath. Kul ke liye sabse bade gaps par kaatna bilkul sahi hai.
- Binary search ko farak nahi padta ki kitni sambhav lambaiyan hain: ek arab values sirf lagbhag 30 kadam leti hain, kyunki har kadam range aadhi karta hai.
- Asli jawab hamesha kisi farak `x[j] - x[i]` me se ek hai. Ek zyada chaalaak search sirf unhe aazma sakta tha, par seedha binary search pehle hi kaafi tez aur bahut aasan hai.
- Binary search aur greedy jaanch alag tukde hain. Wahi search kisi bhi ek-taraf jaanch ke saath chalta hai, aur wahi jaanch akele "is lambai ke liye kitni strings?" ka jawab deti hai. Unhe do chhote functions rakhna, jaise references me hai, har ek ko test karna aasan banata hai.
- Pehle sample par search ne 16, 8, 12, 10 aur 9 aazmaaye. Usne kabhi 11 ya 13 nahi aazmaaya, aur zaroorat bhi nahi thi: har jawab ne bachi lambaiyon ka aadha ek saath khatam kar diya.
- Barabar positions wale gharon ka kram maayne nahi rakhta: unki jagah tak pahunchne wali koi bhi string unhe saath roshan karti hai.

**Is pattern ko nayi problem me kaise pehchaano.** Teen nishaan ek saath: sawaal kisi cheez ki **sabse chhoti** (ya sabse badi) value poochhta hai; ek **fixed** value ke liye "kya ye kaafi hai?" jaanchna sabse achhi value dhoondhne se bahut aasan hai; aur jawab **ek-taraf** hai, to ek baar koi value kaafi ho, to har badi bhi. Jab teeno dikhein, pehle jaanch likho, kuch values par haath se test karo, aur phir hi uske chaaron taraf binary search lagao.

### Aam galtiyan

- **Sabse bade gaps par kaatna.** Hamare `even` tests barabar doori ke ghar aur ek thoda bada gap lete hain.
- **Sort bhoolna.** Hamara edge test `10 0 11 1` aur shuffle kiye gharon wala har random test ise pakadta hai.
- **Search 1 se shuru karna.** Hamare `dup` tests me aksar jawab 0 hota hai.
- **Kaamyaabi ke baad `hi = mid - 1`.** Ye theek jawab ko chhod sakta hai; pehla sample hi ye dikha deta hai.
- **Jaanch me `>=`.** Theek door wale sire par khada ghar roshan hai; uske liye nayi string shuru karna zyada ginta hai.
- **`lo = mid + 1` ki jagah `lo = mid`.** `mid = (lo + hi) / 2` ke saath, range `[lo, lo + 1]` baar-baar `mid = lo` deti hai: kabhi na khatam hone wala loop.
- **Har lambai aazmana.** Sahi, par hamare `big` tests ke jawab karodon me hain.

### Hamare tests kaunse edge cases dekhte hain

Ek ghar, ek ya do strings ke saath do ghar, saare ghar ek jagah, jitne ghar utni strings, `10^9` ka poora faasla jawab, `10^9` ke paas ghar aur ek 0 par, sabse bade gap ka jaal, unsorted input, do door ke jhund, kai dohraav, aur ek file me `5000` chhoti galiyan.

### Interview follow-ups

- "Batao har string kahan tangni hai." Jawab ke saath jaanch ek baar chalao aur har `start` likho.
- "Strings ki lambai alag ho sakti hai, aur hume sabse kam kul lambai chahiye." Tab `k - 1` sabse bade gaps par kaato: theek wahi tareeka jo yahan galat tha.
- "Gali ek gol ghera hai (ring road)." Ek aasan tareeka hai har gap ko wo jagah maan kar aazmana jahan ghera khulta hai aur wahi search chalana; ye bade `n` ke liye dheema hai, aur kuch tez dhoondhna achha charcha ka sawaal hai.
- "Positions real numbers hain, aur hume `L` 6 decimal tak chahiye." Real numbers par fixed kadamon tak binary search; jaanch wahi rehti hai.
- "Lambai `L` fixed hai, aur hume sabse kam strings chahiye." Ye bina kisi search ke bas greedy jaanch hai: ek sort aur ek pass.
- "Har string zyada se zyada `L` lambi ho sakti hai, aur chhoti allowed hain." Wahi problem: chhoti string kabhi madad nahi karti, to saari strings ki lambai `L` hi ho sakti hai.
- "Ghar ek-ek karke aate hain, aur har ek ke baad naya jawab chahiye." Jawab sirf badhta hai; ek smart structure use update kar sakta hai, par har query par naya binary search achha pehla jawab hai.

**Reflection naye idea ko purane se jodta hai: jab sawaal "sabse chhoti value jisse kuch sambhav ho" ho aur badi values kabhi nuksaan na karein, to value par binary search karo aur har "kya ye kaafi hai?" ka jawab greedy se do; ye lesson ka press-speed wala idea hai, deadline jaanch ki jagah dhakne ki jaanch ke saath.**
