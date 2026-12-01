## Samasya

**`n` balances `b[1..n]` diye hain. Padosi dinon ke beech ke `n - 1` badlaav `b[i + 1] - b[i]` dekho. Wo badlaav print karo jo sabse zyada baar aata hai aur wo kitni baar aata hai. Tie par chhota badlaav print karo.**

```
Input:
7
10 13 11 14 12 15 20

Output:
3 3
```

6 badlaav hain `13 - 10 = 3`, `11 - 13 = -2`, `14 - 11 = 3`, `12 - 14 = -2`, `15 - 12 = 3` aur `20 - 15 = 5`. Badlaav 3 3 baar aata hai, -2 2 baar aur 5 ek baar. To hum `3 3` print karte hain.

## Samasya samjho

Turant code par mat koodo. Input balances ki list hai, par sawaal balances ke baare me bilkul nahi hai. Ye unke beech ke **badlaav** ke baare me hai. To pehla kadam hai dimaag me ek nayi, chhoti list banana.

`n` balances se hume theek **`n - 1` badlaav** milte hain: din 1 se din 2, din 2 se din 3, aur aise hi din `n - 1` se din `n` tak. Badlaav hai **baad wala minus pehle wala**, `b[i + 1] - b[i]`. Wo disha maayne rakhti hai:

- **Badhat** positive badlaav deti hai. 10 se 13 `+3` hai.
- **Girawat** negative badlaav deti hai. 13 se 11 `-2` hai.
- **Koi hilna nahi** 0 deta hai. 7 se 7 0 hai, aur 0 bhi baaki sab jaisa ek badlaav hai.

Ab sawaal: badlaav ki list me kaunsi value sabse zyada baar aati hai, aur kitni baar? Ye ek **frequency** ka sawaal hai. Jawab ek pair hai: badlaav aur uski ginti.

Tie ke niyam par dhyaan chahiye. "Chhota" ka matlab number ki tarah chhota, to **-5 2 se chhota hai**, aur -3 -1 se chhota hai. Iska matlab "size me chhota" nahi hai. Agar -3 aur 2 dono 2 baar aate hain aur koi zyada baar nahi aata, to jawab `-3 2` hai.

Chalo example ko table me rakhte hain:

| din | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| balance | 10 | 13 | 11 | 14 | 12 | 15 | 20 |
| agle tak badlaav | 3 | -2 | 3 | -2 | 3 | 5 | |

Aakhri din ka koi "agla" nahi hai, to neeche wali row me 1 box kam hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read b -> build the n - 1 changes -> count each change -> pick the largest count (smaller change on ties) -> print both
```

> **Note:** Jab sawaal **padosiyon ke beech ke fark** ke baare me ho, to pehle farkon ki list likho. Kai problems saadi ginti ban jaati hain jab tum pehli list ki jagah us doosri list ko dekhte ho.

### Input ke baare me sawaal

- Kitne balances? **2 se 2 · 10^5 tak.** 2 balances ke saath theek 1 badlaav hai, aur jawab wahi badlaav ginti 1 ke saath hai.
- Balance kitna bada? **-10^9 se 10^9 tak.** Negative ka matlab overdraft.
- Badlaav kitna bada ho sakta hai? **Size me `10^9 - (-10^9) = 2 · 10^9` tak.** Ye abhi bhi 32-bit `int` me fit hota hai (lagbhag `2.147 · 10^9` tak), par bas mushkil se. Hum balances aur badlaav waise bhi 64-bit types me rakhte hain, taaki kisi ko wo margin check na karna pade.
- Kya badlaav 0 ho sakta hai? **Haan,** jab 2 padosi balances barabar hon.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** `n ≥ 2`, to kam se kam 1 badlaav hai.
- Kya print hua badlaav negative ya 0 ho sakta hai? **Haan.** Use uske sign ke saath print karo.
- Kya jawab unique hai? **Haan.** Ginti tay hai, aur tie ka niyam badlaav tay karta hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `10 13 11 14 12 15 20` → `3 3`.

**Kyun ye example?** Isme 3 alag badlaav hain jinki 3 alag gintiyan hain, to saaf jeetne wala hai. Isme ek negative badlaav, -2, bhi hai jo aam hai par sabse aam nahi.

**Example 2:** `0 -3 -6 -4 -2` → `-3 2`.

**Kyun ye example?** Badlaav -3, -3, 2, 2 hain. Do badlaav ginti 2 par tie karte hain, aur tie ka niyam -3 chunta hai, chhota number. Balances khud 0 ya negative hain, jo allowed hai.

**Example 3:** `1 6 1 3 5 7 12 7` → `2 3`.

**Kyun ye example?** Badlaav 5, -5, 2, 2, 2, 5, -5 hain. 5 ki badhat aur 5 ki girawat milkar 4 baar hoti hain, 2 ki 3 badhaton se zyada. Par badhat aur girawat alag badlaav hain: 5 2 baar aata hai aur -5 2 baar. Asli jeetne wala 2 hai, 3 ke saath. Ye example us hal ko pakadne ke liye bana hai jo badlaav ka size ginta hai aur uska sign bhool jaata hai.

Chalo Example 1 par index 0 se shuru karte hain, jaise pencil se karoge. Balances ke neeche badlaav likho: 3, -2, 3, -2, 3, 5. Ab unka tally karo. 3 padho: tally "3: 1". -2 padho: "-2: 1". 3 padho: "3: 2". -2 padho: "-2: 2". 3 padho: "3: 3". 5 padho: "5: 1". Sabse bada tally 3 hai, badlaav 3 ke liye. `3 3` print karo.

Wo pencil tally pehle se hi optimal idea hai. Har value ki 1 row wali tally sheet theek ek **frequency map** hai. Par pehle sabse saada tareeka dekhte hain, taaki pata ho ki hum kya behtar kar rahe hain.

Observations:

- **Sirf `n - 1` badlaav hain,** aur har ek 2 padosiyon se O(1) me nikalta hai.
- **Badlaav bahut bade aur negative ho sakte hain** (`-2 · 10^9` se `2 · 10^9` tak), to badlaav se index hone wale count array ko 4 · 10^9 boxes chahiye. Ye namumkin hai. Map sirf wahi badlaav rakhta hai jo sach me aate hain, zyada se zyada `n - 1`.
- **Tie ke niyam ko asli value chahiye,** pehli baar dikhne ka order nahi. To jab hum jeetne wala chunte hain, pehle ginti compare karte hain aur phir value.

### Brute force

```
make the list d of the n - 1 changes
best = none, bestCount = 0
for each change x in d:
    c = number of positions j with d[j] == x      // scan the whole list
    if c > bestCount, or (c == bestCount and x < best):
        best = x, bestCount = c
print best, bestCount
```

Ye saaf taur par sahi hai: ye har badlaav ko theek theek ginta hai, aur har candidate ko niyam "zyada baar jeetta hai, phir chhota jeetta hai" se compare karta hai. Jo badlaav 3 baar aata hai wo 3 baar check hota hai, jo kaam barbaad karta hai par result nahi badalta.

Ye kitna slow hai? `n - 1` badlaavon me se har ek ke liye ye saare `n - 1` badlaav scan karta hai. Ye lagbhag `(n - 1)^2` comparisons hain, `n = 2 · 10^5` ke liye lagbhag **4 · 10^10**. Second me lagbhag 10^9 simple steps par ye 40 second hain, 1 second ki limit ke against. Chhote tests par ye achha checker hai, aur yahi hamara `brute.py` hai.

Beech ka raasta hai badlaavon ko **sort** karna: barabar values padosi ban jaati hain, aur barabar values ka sabse lamba run jawab hai. Sort ka kharcha O(n log n) hai, aur kyunki runs badhte order me nikalte hain, run ko sirf tab lena jab uski ginti **strictly** badi ho, tie par chhota badlaav muft me rakhta hai. Hamara C reference theek yahi karta hai, kyunki C me built-in map nahi hai. Ye bilkul achha hal hai. Neeche ka map version O(n) hai aur wahi pattern hai jo ye chapter sikhata hai.

> **Note:** Values ki sorted list bhes badle hue frequency table hai: barabar values ka har run table ki 1 row hai. Jab language me hash map na ho, to sort karo aur runs gino.

### Optimal

Balances par ek baar chalo. Har padosi pair ke liye `d = b[i + 1] - b[i]` nikalo aur map me `cnt[d] += 1` karo. Chalne ke baad map me har alag badlaav apni ginti ke saath hai. Phir map par ek baar chalo aur sabse achhi entry is niyam se rakho:

```
c > bestCount, or (c == bestCount and d < best)
```

Chalo Example 1 ko phir se chalaate hain, is baar jaise code karta hai.

- `i = 0`: `d = 13 - 10 = 3`. `cnt = {3: 1}`.
- `i = 1`: `d = 11 - 13 = -2`. `cnt = {3: 1, -2: 1}`.
- `i = 2`: `d = 14 - 11 = 3`. `cnt = {3: 2, -2: 1}`.
- `i = 3`: `d = 12 - 14 = -2`. `cnt = {3: 2, -2: 2}`.
- `i = 4`: `d = 15 - 12 = 3`. `cnt = {3: 3, -2: 2}`.
- `i = 5`: `d = 20 - 15 = 5`. `cnt = {3: 3, -2: 2, 5: 1}`.

Ab chuno. `bestCount = 0` se shuru karo. Entry `3: 3` ki ginti 3 > 0 hai, to `best = 3, bestCount = 3`. Entry `-2: 2` ki ginti chhoti hai, chhodo. Entry `5: 1`, chhodo. `3 3` print karo.

Example 2 par map `{-3: 2, 2: 2}` par khatam hota hai. Agar map hume pehle `2: 2` deta hai, to wo best banta hai; phir `-3: 2` ki ginti same hai aur value chhoti, to wo use badal deta hai. Agar map pehle `-3: 2` deta hai, to `2: 2` ki ginti same hai par wo chhota nahi, to wo use nahi badalta. Dono tarah jawab `-3 2` hai. Tie ka niyam comparison me likhne ka yahi matlab hai: **jawab us order par depend nahi karna chahiye jisme map apni entries deta hai.** C++ `unordered_map` aur Java `HashMap` apni entries aise order me dete hain jiska tum andaaza nahi laga sakte.

**Ye sahi kyun hai?** Pehle loop ke baad, `cnt[d]` theek un padosi pairs ki ginti hai jinka badlaav `d` hai, kyunki har pair apne badlaav me 1 jodta hai aur kisi aur me nahi. Doosra loop har alag badlaav ko ek baar dekhta hai. Wo us entry ko rakhta hai jo niyam "pehle badi ginti, phir chhota badlaav" se best hai, aur wo niyam theek 1 entry chunta hai, wahi jo statement maangta hai.

**`best` kis se shuru ho?** Isse zyada fark nahi padta, kyunki `bestCount = 0` hai aur har asli entry ki ginti kam se kam 1 hai, to pehli entry hamesha shuruaat ko badal deti hai. Isi wajah se yahan `best` ko 0 se shuru karna safe hai. Agar hum pehle values compare karte to ye safe nahi hota.

Ab lalchane wale galat mod.

Pehla galat mod hai **"jo pehle top par pahunche wo jeete"**. Bahut log chunav sirf `if (c > bestCount)` likhte hain, aur map par us order me chalte hain jisme badlaav pehli baar dikhe (Python dicts wo order rakhti hain). Example 2 par ye sanyog se chal jaata hai: -3 pehle dikhta hai. Par balances `1 3 2 4 3` lo: badlaav 2, -1, 2, -1 hain. Dono 2 baar aate hain. Saada `>` 2 rakhta hai, kyunki 2 pehle dikha. **Par ye galat jawab deta hai!** Chhota badlaav -1 hai, to jawab `-1 2` hai. Seekh: values ke baare me tie ka niyam values ke comparison ki tarah likhna chahiye. Insertion order ek sanyog hai, niyam nahi.

Doosra galat mod hai **sign gira dena**. "5 ka badlaav 5 ka badlaav hai, upar ya neeche." Ye ek alag sawaal hai. Example 3 par ye 5 ko chaar baar ginta hai (2 badhat, 2 girawat) aur `5 4` print karta hai. Statement khud badlaav `b[i + 1] - b[i]` ke baare me poochhta hai, to badhat aur girawat alag values hain. Definition padho, phir theek wahi expression use karo.

Teesra galat mod hai **bahut chhota count array**. "Badlaav chhote hain, `cnt[d + 100000]` use karte hain." Ye tab chalta hai jab balances kuch rupaye hilte hain, aur jaise hi badlaav 10^6 hota hai crash ho jaata hai, kyunki index array se bahar chala jaata hai. Yahan badlaav size me 2 · 10^9 tak jaate hain, to koi array unhe nahi rakh sakta. Map sirf wahi badlaav rakhta hai jo aate hain.

> **Note:** Count array map ko sirf tab haraata hai jab keys chhoti, pehle se pata aur ghani hon, jaise letters ya digits. 10^9 tak ki values, ya bina pata seema wali negative values, map maangti hain.

**C++: `unordered_map` me gino, phir chuno.**

```cpp
unordered_map<long long, int> cnt;
cnt.reserve(2 * n + 1);
for (int i = 0; i + 1 < n; i++) {
    long long d = b[i + 1] - b[i];
    cnt[d]++;
}
long long best = 0;
int bestCnt = 0;
for (auto &[d, c] : cnt) {
    if (c > bestCnt || (c == bestCnt && d < best)) {
        best = d; bestCnt = c;
    }
}
cout << best << " " << bestCnt << "\n";
```

`cnt[d]++` gaayab key ko value 0 ke saath banata hai aur phir 1 jodta hai. Structured binding `auto &[d, c]` ko C++17 chahiye, jo judge use karta hai.

**Java: `merge` ginta hai, phir wahi chunav.**

```java
HashMap<Long, Integer> cnt = new HashMap<>(2 * n + 1);
for (int i = 0; i + 1 < n; i++) {
    long d = b[i + 1] - b[i];
    cnt.merge(d, 1, Integer::sum);
}
long best = 0;
int bestCnt = 0;
for (Map.Entry<Long, Integer> e : cnt.entrySet()) {
    long d = e.getKey();
    int c = e.getValue();
    if (c > bestCnt || (c == bestCnt && d < best)) {
        best = d; bestCnt = c;
    }
}
System.out.println(best + " " + bestCnt);
```

`merge(d, 1, Integer::sum)` ka matlab hai "agar `d` naya hai to 1 rakho, warna 1 jodo". Compare karne se pehle key ko `long d` me aur value ko `int c` me lena 2 boxed `Long` objects ko `==` se compare karne se bachata hai, jo Java ka ek classic jaal hai.

## Code likho

Poore programs se pehle sanity checks:

- Kya `n - 1` badlaav hain, aur har ek `b[i + 1] - b[i]` (baad wala minus pehle wala) hai?
- Kya sign rakha gaya?
- Kya badlaav map me gine gaye, chhote array me nahi?
- Kya chunav pehle ginti aur phir value compare karta hai, value par `<` ke saath?
- Kya `n = 2` 1 badlaav ginti 1 ke saath print karta hai?

[[code-tabs]]

Python, C++, Java aur JavaScript programs badlaav map me ginte hain aur phir 2-level niyam se sabse achhi entry chunte hain. C program ke paas map nahi hai, to wo badlaav sort karta hai aur sabse lambe length wala pehla run rakhta hai: runs badhte order me aate hain, to pehla sabse lamba run chhota badlaav hai. Java `In` reader se padhta hai, kyunki `Scanner` se 2 · 10^5 numbers slow honge.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur map ko bharte dekhte hain, phir chunav.

[[visual:step-dry-run]]

Map 6 steps me `{3: 3, -2: 2, 5: 1}` tak badhta hai. Chunav `3: 3` leta hai aur use koi nahi haraata, to `3 3` print hota hai.

**Time complexity:** average me O(n): `n - 1` map updates, phir zyada se zyada `n - 1` entries par 1 pass. `n = 2 · 10^5` ke liye ye lagbhag 4 · 10^5 map operations hain, brute force ke 4 · 10^10 comparisons ke against. Sort wala version O(n log n) hai.

**Space complexity:** balances aur map ke liye O(n).

Dilchasp observations:

- **Fark ek list ko nayi list me badal dete hain.** Padosiyon ka sawaal badlaavon ki list par frequency ka sawaal ban gaya.
- **Tie ka niyam comparison me rehta hai,** map ke order me nahi. Hash maps keys aise order me dete hain jis par kabhi bharosa nahi karna chahiye.
- **Sign jaankari hai.** 5 ki badhat aur 5 ki girawat alag badlaav hain.
- **Count array ko chhoti, pata keys chahiye.** Size me 2 · 10^9 tak ke badlaav ko map chahiye, ya sort.
- **Sort tie ka niyam muft me deta hai** jab runs badhte order me dekhe jaayein aur sirf strictly lamba run best ko badle.

Humne kaise test kiya:

- Har badlaav ko scan karke ginne wale brute force ne har chhota test check kiya.
- Wo tests jahan top 2 badlaav tie karte hain aur bada pehle dikhta hai "jo pehle top par pahunche wo jeete" ko pakadte hain.
- Same size ki kai badhat aur girawat wale tests sign girane wale hal ko pakadte hain.
- Size me 2 · 10^9 ke paas ke badlaav wale tests fixed offset wale count array ko pakadte hain.
- Saare balances barabar (har badlaav 0), lagaatar badhat, lagaatar girawat aur `n = 2` wale tests kinaare cover karte hain.
- `n = 2 · 10^5` wale tests speed check karte hain.

Aam galtiyan:

- `n - 1` ki jagah `n` badlaav nikaalna, aur list ke ant ke baad padhna.
- `b[i] - b[i + 1]` (pehla minus baad wala) use karna, jo har sign ulat deta hai.
- Badlaav ki absolute value use karna.
- Tie pehli baar dikhne se todna, ya bade badlaav se.
- Bahut bade ho sakne wale badlaavon ke liye offset wala count array use karna.
- Java me 2 `Long` objects ko `==` se compare karna.

Is chapter ki related problems: `matching-jersey-pairs` (values ka frequency map), `shortest-span-max-frequency` (sabse badi frequency, phir ek span), aur `poster-words-from-clippings` (words par frequency maps).

Interview follow-ups:

- **Agar din guzarne ke saath sirf pichhle `k` dinon ka sabse aam badlaav chahiye?** Window ke liye map rakho: naya badlaav jodo, jaane wala badlaav hatao. Tab top ginti dhoondhne ke liye ek doosra structure chahiye, jaise ginti se "kitne badlaavon ki ye ginti hai" wala map.
- **Agar sirf padosi nahi, kinhi bhi 2 dinon ke beech ka sabse aam fark chahiye?** Usme `n · (n - 1) / 2` fark hain, to bade `n` ke liye alag idea chahiye, jaise convolution se ginna.
- **Agar balances sirf 0 se 100 tak hon?** Tab badlaav -100 se 100 tak hain, aur 100 ke offset ke saath 201 boxes ka count array map se saada aur tez hai.
- **Agar top ginti share karne wale saare badlaav print karne hon?** Top ginti dhoondhne ke liye 1 pass karo, phir us ginti wale har badlaav ko ikattha karne ke liye doosra pass, aur unhe sort karo.
- **Agar data ek stream ki tarah aaye jo memory me fit na ho?** Tumhe sirf pichhla balance aur map chahiye, to ek baar me 1 balance padho.

**Revision card:** badlaav `d = b[i + 1] - b[i]` (`n - 1`, sign rakho); map me `cnt[d] += 1`; `c > bestCount or (c == bestCount and d < best)` se chuno; O(n); map na ho to sort-and-runs.

**Jab sawaal padosiyon ke baare me ho, to pehle farkon ki list banao, use map se gino, aur tie ka niyam comparison me likho, map ke order me kabhi nahi.**
