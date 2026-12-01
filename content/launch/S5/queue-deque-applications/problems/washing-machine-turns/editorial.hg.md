## Samasya

**`n` students ek washing machine round robin me baant-ti hain: har baari zyada se zyada `s` minute ki hai, aur adhoori student peeche jaati hai. `s` aur har `p_i` `10^9` tak hone par, har baari khele bina batao ki har student kab khatam karti hai.**

```text
Input    Output
3 2      18
9 6 3    15
         11
```

2 minute ki baariyan students 1, 2, 3, 1, 2, 3, … ko jaati hain. Student 3 ko sirf 3 minute chahiye aur wo sabse pehle, minute 11 par, jaati hai. Student 1 ko sabse zyada chahiye aur wo aakhir me, minute 18 par, khatam karti hai, jo saari dhulai ka total hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Kisi bhi simulation ke liye poochho: "simulation kitne steps lega?" Yahan ek step ek baari hai, aur 1 minute ki baariyon aur har student ke `10^9` minute ke saath jawab kharabon me hai. Lesson ki aadat "time ko koodne do" yahan koi extra nahi; yahi poori samasya hai.

Chalo statement ko uske **key hisson** me todte hain:

- Line ek **queue** hai, aur machine **round robin** me chalti hai: front student `min(s, left)` minute dhoti hai, phir jaati hai ya peeche jaati hai.
- Sab minute **0** par line me hain, kram `1, …, n` me. Koi naya nahi aata.
- Dhulai poori hote **hi** baari khatam hoti hai; agli student usi minute shuru karti hai.
- Hum har student ka **finish minute** print karte hain, asli kram me.
- `2000` tak students, par `s` aur `p_i` `10^9` tak.

Koi logic likhne se pehle, chalo us function ka dhaancha likh lete hain jise hum bharenge:

```cpp
// p[i] = minutes student i needs, s = minutes per turn.
// Returns the minute when each student finishes.
vector<long long> finishTimes(const vector<long long>& p, long long s);
```

Har line abhi nahi pata. Par ye pata hai ki ek student ka jawab bas ek number hai, aur clock sirf aage badhti hai.

### Input ke baare me sawaal

- Kya `s` har `p_i` se bada ho sakta hai? **Haan.** Tab sab apni pehli baari me khatam karte hain, aur jawab chalte totals hain.
- Kya `p_i` `s` ka exact multiple ho sakta hai? **Haan.** Tab us student ki aakhri baari poori baari hai. Ye case yaad rakho.
- Kya saare `p_i` barabar ho sakte hain? **Haan.** Tab sab ek hi round me, ek baari ke fark se, khatam karte hain.

### Speed ke baare me sawaal

- Kitni baariyan ho sakti hain? `s = 1` par **lagbhag `2000 · 10^9 = 2 · 10^12` tak**.
- Ek round me kitne students khatam kar sakte hain? **0 se sab tak, kitne bhi.**
- Kitne rounds me kam se kam ek student khatam karta hai? **Zyada se zyada `n`**, kyunki har aisa round kam se kam ek student hataata hai.

### Rounds ke baare me sawaal

- **Round** kya hai? Har us student ke liye ek baari jo round shuru hone par line me hai. Jo student khatam karta hai wo round ke beech me jaata hai, aur round baaki ke saath chalta rehta hai.
- Kya students ke jaane ke alawa line ka kram kabhi badalta hai? **Nahi.** Jo rukta hai wo baari-baari peeche jaata hai, to poore round ke baad kram pehle jaisa hai.
- Kya machine kabhi khaali baithti hai? **Nahi.** Aakhri student ke khatam hone tak koi na koi hamesha dho raha hai.

### Output ke baare me sawaal

- Finish time kitna bada ho sakta hai? **Saare `p_i` ke jod tak**, lagbhag `2 · 10^12`. `long long` / `long` lo.
- Kis kram me print karte hain? **Pehle student 1**, khatam hone ke kram me nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
s = 4, p = 1 2 3   ->  1, 3, 6
```

**Kyun ye example?** Har student ek baari me aa jaati hai. Jawab chalte totals `1`, `1 + 2`, `1 + 2 + 3` hain. Kisi bhi formula ke liye achcha pehla check.

```text
s = 2, p = 7 7 7 7 7   ->  31, 32, 33, 34, 35
```

**Kyun ye example?** Paanchon ko 4 baariyan chahiye: teen poori aur aakhri 1 minute ki. Pehle teen round `5 · 2 = 10` minute lete hain, to round 4 minute 30 par shuru hota hai, aur students 31, 32, 33, 34 aur 35 par khatam karti hain. Zyadatar samay koi khatam nahi karta, aur line ka kram kabhi nahi badalta.

```text
s = 5, p = 5 10 15 20   ->  5, 25, 40, 50
```

**Kyun ye example?** Har `p` `s` ka exact multiple hai. Student 2 ko theek 2 baariyan chahiye, aur dono poori. Round 1 me sab 5 minute dhote hain (student 1 5 par khatam karti hai); round 2 me students 2, 3, 4 har ek 5 dhote hain, to student 2 `20 + 5 = 25` par khatam karti hai. Exact multiples me hi jump ki off-by-one galtiyan chhupti hain.

Haath se chalane ke liye hum pehla sample lenge: usme ek chhodne layak round, ek round jisme ek student khatam karti hai, aur aakhri akeli student ke liye ek aakhri chhalaang hai.

Kuch observations:

- Jis round me **koi khatam nahi karta**, usme line ke `m` students me se har ek theek `s` minute dhota hai aur peeche jaata hai. Round `m · s` minute leta hai, aur uske baad line **usi kram** me hai.
- To aise kai lagataar round **ek saath** kiye ja sakte hain: clock me `k · s · m` jodo aur har student ke bache minuton me se `k · s` ghatao.
- Kitne round surakshit chhod sakte hain? `left` minute wali student agle `k` rounds me khatam nahi karti jab tak `left > k · s`, yaani `k ≤ (left - 1) / s` (integer division). Poori line ke liye `k = min over the line of (left - 1) / s`.
- `k` round chhodne ke baad kam se kam ek student (jisne minimum diya) ke paas `left ≤ s` hai, to wo **agle** round me khatam karti hai. Wo round hum queue ke saath baari-baari khelte hain.

### `(left - 1) // s` par kareeb se nazar

Ek student ke liye kitne poore round chhod sakte hain, ye hai "uski kitni baariyan poori hain aur aakhri **nahi** hain". Chalo `s = 2` ke saath jaanchein:

```text
left   turns needed   full turns that are not the last   (left - 1) // 2
1      1              0                                   0
2      1              0                                   0
3      2              1                                   1
4      2              1                                   1
5      3              2                                   2
```

`left = 2` ke saath student ko ek baari chahiye, poori, aur wahi aakhri hai: hum kuch nahi chhod sakte, aur `(2 - 1) // 2 = 0` sahmat hai. `left = 4` ke saath do poori baariyan, aur sirf pehli chhodi ja sakti hai: `(4 - 1) // 2 = 1`. Saada `left // 2` `left = 2` ke liye 1 aur `left = 4` ke liye 2 kehta, dono ek zyada, theek tab jab `left` `s` ka multiple ho. Neeche ke pehle galat mod ke peeche yahi off-by-one hai.

### Brute force

Sabse seedha idea har baari simulate karta hai:

```python
t = 0
while line:
    i, left = line.popleft()
    use = min(s, left)
    t += use
    if left == use:
        fin[i] = t
    else:
        line.append((i, left - use))
```

Ye theek statement ka niyam hai, aur sahi hai. Par baariyon ki ginti `ceil(p_i / s)` ka jod hai. `s = 1` aur 2000 students ke `p_i` `10^9` ke paas hon to ye lagbhag `2 · 10^12` baariyan hain, aur `s` 3 tak ho to bhi lagbhag `10^12`. Tez C++ loop ko bhi ghante chahiye. Hamare anti tests theek aise hain.

### Optimal

Queue ko time jumps ke saath milao. Jab tak line khaali nahi, dohraao:

1. `m` line me students ki ginti ho. Line par `k = min((left - 1) // s)` nikaalo.
2. **Jump**: `t += k · s · m`. Har student ne ab `k · s` minute aur use kar liye, aur kram wahi hai.
3. **Ek asli round khelo**: `m` me se har student ko ek baar pop karo. Unke `left` se `k · s` ghatao, `use = min(s, left)` dho, `use` ko `t` me jodo. Agar `left == use`, to student `t` par khatam karti hai; warna `(i, left - use)` peeche push karo.

```python
def finish_times(p, s):
    n = len(p)
    fin = [0] * n
    line = deque((i, p[i]) for i in range(n))
    t = 0
    while line:
        m = len(line)
        k = min((left - 1) // s for _, left in line)
        t += k * s * m
        for _ in range(m):
            i, left = line.popleft()
            left -= k * s
            use = min(s, left)
            t += use
            if left == use:
                fin[i] = t
            else:
                line.append((i, left - use))
    return fin
```

Hum `k · s` alag loop ki jagah pop karte waqt ghatate hain, kyunki asli round me har student waise bhi theek ek baar pop hoti hai.

Chalo pehle sample par haath se chalate hain, `s = 2`, `p = 9 6 3`, index 0 se:

```text
line (student, left)        m  k = min((left-1)//2)       jump: t += k*2*m   real round                              t after
(1,9) (2,6) (3,3)           3  min(4, 2, 1) = 1           t = 6              1: left 7, use 2, t=8, back (1,5)
                                                                             2: left 4, use 2, t=10, back (2,2)
                                                                             3: left 1, use 1, t=11, FINISH 11       11
(1,5) (2,2)                 2  min(2, 0) = 0              t = 11             1: left 5, use 2, t=13, back (1,3)
                                                                             2: left 2, use 2, t=15, FINISH 15       15
(1,3)                       1  min(1) = 1                 t = 17             1: left 1, use 1, t=18, FINISH 18       18
```

`while` ke teen loops, har ek kam se kam ek student ke khatam hone par khatam. Chhode gaye rounds pehla round (minute 0 se 6) aur minute 15 se 17 tak student 1 ki baari hain. Ise baari-baari khelo to wahi numbers milte hain: `18`, `15`, `11`.

> **Note:** Chhalaang line ka kram kabhi nahi badalti, kyunki poore round me har koi baari-baari peeche jaata hai. Isiliye hum queue ko bilkul chhue bina rounds chhod sakte hain, aur sirf wo round khelte hain jisme kuch badalta hai.

Ab doosra sample: `s = 1`, teen students jinme har ek ko `10^9` minute chahiye. `k = (10^9 - 1) // 1 = 999999999`, to pehli chhalaang `999999999 · 1 · 3 = 2999999997` minute jodti hai. Asli round me har student ke paas 1 minute bacha hai: wo 2999999998, 2999999999 aur 3000000000 par khatam karti hain. Teen arab baariyon ki jagah ek chhalaang aur ek round.

Tulna ke liye, yahan usi sample ki pehli baariyan ek-ek karke kheli gayi hain:

```text
turn  student  left before  washes  clock after
1     1        9            2       2
2     2        6            2       4
3     3        3            2       6      <- end of round 1: nobody finished
4     1        7            2       8
5     2        4            2       10
6     3        1            1       11     <- student 3 finishes
7     1        5            2       13
8     2        2            2       15     <- student 2 finishes
9     1        3            2       17
10    1        1            1       18     <- student 1 finishes
```

Baariyan 1 se 3 theek wo round hain jise hamari pehli chhalaang chhodti hai, aur baari 9 wo ek baari ka round hai jise aakhri chhalaang chhodti hai. Baaki sab asli round hai. Bade numbers ke saath lagbhag saari baariyan 1 se 3 jaisi dikhti hain, aur chhalaangein un sabko hata deti hain.

**Chhalaang surakshit kyun hai?** Line ki har student ke liye `k ≤ (left - 1) // s`, to `k · s ≤ left - 1 < left`: `k` poore rounds ke baad har student ke paas kam se kam 1 minute bacha hai. To chhode gaye rounds me koi khatam nahi karta, unme har baari poore `s` minute ki hai, aur kram nahi badalta. Asli round phir theek usi state se shuru hota hai jahan baari-baari khelne se pahunchte.

**Loop jaldi kyun khatam hota hai?** `j` wo student ho jiska `(left - 1) // s` sabse chhota hai. Chhalaang ke baad `j` ke paas `left - k · s` minute bache hain, aur kyunki `k = (left - 1) // s`, ye 1 aur `s` ke beech hai. To `j` asli round me khatam karti hai. Har loop kam se kam ek student hataata hai, to zyada se zyada `n` loops hain, aur loop number `r` ka kharch `O(m) ≤ O(n - r + 1)` hai. Kul milakar zyada se zyada `n + (n - 1) + … + 1 = n(n + 1) / 2`, `n = 2000` ke liye lagbhag `2 · 10^6` steps.

### Ek aur nazariya: seedha formula

Bina simulate kiye wahi jawab paane ka ek doosra raasta hai. Student `i` ko `r_i = ceil(p_i / s)` baariyan chahiye aur wo round `r_i` me khatam karti hai. Jis pal `i` khatam karti hai:

- line me `i` par ya usse pehle ki har student `j` ki `r_i` baariyan ho chuki (ya wo pehle khatam kar chuki), to usne `min(p_j, r_i · s)` minute use kiye;
- `i` ke baad ki har student `j` ki `r_i - 1` baariyan hui, to usne `min(p_j, (r_i - 1) · s)` minute use kiye.

Finish time in sabka jod hai. Pehle sample par student 3 ka `r = 2`: `min(9, 4) + min(6, 4) + min(3, 4) = 4 + 4 + 3 = 11`. Student 2 ka `r = 3`: students 1 aur 2 ne `min(9, 6) + min(6, 6) = 12` use kiye, aur student 3, line me student 2 ke baad, ne `min(3, 4) = 3`, to 15. Student 1 ka `r = 5` hai aur wo line me pehli hai, to students 2 aur 3 uske baad aati hain aur unhone `min(6, 8) + min(3, 8) = 9` use kiye, aur student 1 ne khud `min(9, 10) = 9`: 18. Ye formula ek badhiya check hai, aur hamara brute force ise use karta hai. Ye sorting aur prefix sums ke saath `O(n log n)` hal tak bhi le jaata hai, par `n ≤ 2000` ke liye jumps wali queue sahi karna zyada aasaan hai.

**Hamesha formula kyun nahi?** Wo chhota hai, par process chhupata hai: us par bharosa karne ke liye tumhe "jis pal `i` khatam karti hai" wale do daavon ko maanna hoga, aur wahi daave queue simulation dikhata hai. Interview me jumps wali queue step by step samjhana aasaan hai, aur formula ek mazboot doosra jawab, ya check, hai, jaise hum use karte hain. Jab `n` bahut bada ho, maano `2 · 10^5`, to sorting wala formula hi raasta hai: students ko `r_i` se sort karo, aur chhote `r` wale students par `p` ke prefix sums, plus baaki ki ginti, use karo. Ye baad ka topic hai.

### Galat mod

Ek galat mod jo dekhne layak hai: `- 1` ke bina `min(left // s)` round chhodna.

```python
k = min(left // s for _, left in line)   # wrong here
```

`s = 5` aur `p = 5 10 15 20` lo. Har `left // s` kam se kam 1 hai, to `k = 1`, aur chhalaang `1 · 5 · 4 = 20` minute jodti hai. Par student 1 ko theek 5 minute chahiye the: wo minute 5 par, chhode gaye round ke **andar**, khatam kar chuki thi. Chhalaang ke baad uske paas `left = 0` hai, aur code use asli round me minute 20 par likhta hai, jab uski 0 minute ki "baari" aati hai. Sahi jawab 5 hai. **Seekh: `k` har student ke paas kam se kam ek minute chhode, taaki koi chhode gaye round me khatam na kare. `(left - 1) // s` hai "poori baariyon ki ginti jo aakhri nahi hain".**

Doosra galat mod: `k` sirf front wali student se lena. Agar front student ko bahut baariyan chahiye par peeche wali ko kam, to chhalaang us student ke khatam hone ke paar kood jaati hai, uska `left` negative ho jaata hai, aur clock galat ho jaati hai. Minimum **poori** line par hona chahiye.

Teesra: `int` clock. Doosra sample hi 3000000000 par khatam hota hai, `2147483647` se aage. Java me ghoomi hui clock negative ho jaati hai aur baad ka har jawab galat hai, jabki C aur C++ me signed overflow undefined behaviour hai; dono tarah, shuru se 64 bits lo.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `k` line ki **har** student par `(left - 1) // s` ka minimum hai? Haan.
- Kya chhalaang `k · s · m` jodti hai, jahan `m` **abhi** line me students ki ginti hai? Haan.
- Kya asli round me har student theek ek baar pop hoti hai, pehle `k · s` ghata kar? Haan, `m` steps ka `for` loop.
- Kya student tab khatam karti hai jab `left == use`, yaani `left ≤ s`? Haan.
- Kya sab kuch 64-bit hai? Haan. `k · s < 10^9` aur `m ≤ 2000`, to `k · s · m < 2 · 10^12`, aur `t` saare `p_i` ke jod se neeche rehta hai.

Languages par kuch notes:

- **C++**: `queue<pair<int, long long>>`. `k` nikaalne ke liye hum har element ek baar pop aur push karte hain, jo queue ko waisa hi chhodta hai; uspar loop wala `deque` bhi chalta hai.
- **Java aur C**: `n + 1` slots ki do parallel ring arrays, `who` aur `left`, `head` aur `size` ke saath. Minimum `head` se `size` slots par loop hai.
- **JavaScript**: har round ke liye do saade arrays, agle round ke liye dobara bane; saare numbers `2^53` se neeche rehte hain, to exact hain.
- **Python**: tuples ka `deque`, upar ke code jaisa.

C, C++ aur Java me chhalaang par ek chhoti baat: pehle `k * s` nikaalo, jo `10^9` se neeche hai, aur phir `m` se guna karo. Teeno 64-bit hain, to kisi bhi tarah overflow nahi, par har step chhota rakhna achchi aadat hai. JavaScript me `k * s * m` `2 · 10^12` se neeche hai, jise double exact rakhta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha: ye dekhne me ki poora round clock ke alawa kuch nahi badalta, aur chhodne ke liye surakshit rounds ki exact ginti dhoondhne me.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har loop pehle un rounds ko koodta hai jinme koi khatam nahi kar sakta, phir queue par ek asli round khelta hai.

[[visual:washing-turns-dry-run]]

### Time complexity kya hai?

Zyada se zyada `n` loops, aur har ek minimum ke liye `O(m)` aur asli round ke liye `O(m)` leta hai, jahan `m ≤ n` line ka size hai. To Time complexity worst case me `O(n^2)` hai, `n = 2000` ke liye lagbhag `4 · 10^6` saade steps. Ye `s` ya `p_i` ke size par bilkul nirbhar **nahi**.

| version | kis par nirbhar | sabse bura test |
|---|---|---|
| har baari | baariyon ki ginti, `sum of ceil(p_i / s)` | lagbhag `2 · 10^12` baariyan |
| jumps wali queue | students ki ginti | lagbhag `4 · 10^6` steps |
| seedha formula | students ki ginti | lagbhag `4 · 10^6` steps |

Jumps ka sabse bura case tab hai jab har student ko alag ginti ki baariyan chahiye: tab har loop me theek ek student khatam karti hai. Hamare tests me wo case bhi hai.

Chalo baari-baari wale idea ke liye anti test gino: 2000 students, `s` 1 se 3 ke beech, har `p` `5 · 10^8` aur `10^9` ke beech. Ye kam se kam `2000 · 5 · 10^8 / 3 ≈ 3 · 10^11` baariyan hain, aur `1.5 · 10^12` tak. Lagbhag `10^9` saade steps prati second par ye kam se kam kai minute hain. Jumps wali queue ko zyada se zyada 2000 loops aur kuch million steps chahiye, numbers kuch bhi hon.

### Space complexity kya hai?

Queue zyada se zyada `n` students rakhti hai, aur jawab ke array me `n` numbers: `O(n)`.

### Dilchasp observations

- Aakhir me khatam karne wali student hamesha `p_1 + p_2 + … + p_n` par khatam karti hai, kyunki machine kabhi khaali nahi baithti. Ye har test par muft check hai: pehle sample me `9 + 6 + 3 = 18`, aur doosre me `3 · 10^9`.
- Sabse pehle khatam karne wali wo hai jise sabse kam baariyan chahiye, aur unme se jo front ke sabse paas hai. Uska finish time bhi aasaan hai: aakhri round me usse pehle sabki baariyan, plus usse pehle ke saare poore rounds.
- Jinhe barabar baariyan chahiye wo ek hi round me, line ke kram me, ek ke baad ek khatam karti hain.
- Chhalaang lesson ki "time ko koodne do" aadat hai, zyada mazboot roop me: agle aane wale tak koodne ki jagah hum agle us round tak koodte hain jisme kuch badalta hai.
- Jab bhi line me kisi ko zyada se zyada `s` minute chahiye, `k` 0 hai. Tab "chhalaang" kuch nahi jodti, aur loop ek saada round hai. Code ko iske liye special case nahi chahiye.
- Jawab student number se sorted nahi hain. Line me peeche wali student student 1 se bahut pehle khatam kar sakti hai, jaise pehle sample me student 3. Sirf barabar baariyon wali students aapas me line ka kram rakhti hain.

### Apna code kaise jaancho

Submit karne se pehle ye chhote cases haath se try karo:

- `s = 4`, `p = 1 2 3`: `1, 3, 6` print hona chahiye.
- `s = 5`, `p = 5 10 15 20`: `5, 25, 40, 50` print hona chahiye.
- `s = 2`, `p = 7 7 7 7 7`: `31, 32, 33, 34, 35` print hona chahiye.
- `s = 1`, `p = 1000000000 1000000000`: `1999999999` aur `2000000000` print hona chahiye.

### Ye asli duniya me kahan dikhta hai

Operating system ek processor ko bahut se programs me theek aise hi baant-ta hai: har program chhoti time slice ke liye chalta hai aur ready queue ke peeche jaata hai. Jab scheduler andaaza lagana chahta hai ki lambe jobs ka set kab khatam hoga, to wo har slice dobara nahi chalata; wo rounds me sochta hai, hamari chhalaang ki tarah. Yahi soch "mera download kab khatam hoga" ka jawab deti hai jab network link kai downloads me barabar banta ho: har chalta download barabar hissa paata hai jab tak sabse chhota poora na ho, aur phir baaki tez ho jaate hain.

### Aam galtiyan

- Har baari khelna: sahi par bade `p` ke liye bekaar.
- Chhalaang me `(left - 1) // s` ki jagah `left // s`.
- Line par minimum ki jagah ek student se `k` lena.
- Asli round me students se `k · s` ghatana bhoolna.
- Abhi line me students ki ginti ki jagah shuruaat ki ginti use karna.
- `int` clock, ya `k · s · m` ke liye `int`.
- Jawab student ke kram ki jagah khatam hone ke kram me print karna.
- Ek `while` loop jo `k` to nikaalta hai par phir ek asli round ki jagah har student ki har bachi baari khelta hai: phir sahi, aur phir dheema.

### Hamare tests kaunse edge cases jaanchte hain

Ek student, har `p` se badi slot, `s` ke barabar `p`, har `p` `s` ka multiple, saari students barabar, do lambe kaamon ke beech chhota kaam, ek round ke baad badi chhalaang, har round me ek student ka jaana, sabse bade `s` aur `p`, aur 2000 students ke liye 1 se 3 ke `s` aur `10^9` ke paas `p` wale anti tests.

### Loop ko kahani ki tarah padho

Loop ko saade shabdon me kehna madad karta hai, jaise hostel ki kisi dost ko batate: "Line me sabko dekho. Wo dhoondho jo rounds me gin kar sabse pehle khatam karegi. Usse pehle ka har round boring hai: sab `s` minute dhote hain aur peeche jaate hain, to wo minute ek saath jod do. Phir ek round dhyaan se, baari-baari dekho, kyunki usme kam se kam ek insaan jaata hai. Jo bhi line me bacha hai uske saath dohraao." Agar tum ise aise bata sakte ho, to likh bhi sakte ho, aur ye bhi dekh sakte ho ki ye khatam kyun hota hai: line har baar chhoti hoti hai.

### Interview follow-ups

- "Students alag-alag samay par aati hain, lesson ki print shop ki tarah." Tab chhalaang ko agle aane par bhi rukna hoga: `k` is se seemit hai ki usse pehle kitne poore round aate hain.
- "Har student ki apni slot ki lambai hai." Chhalaang phir bhi chalti hai, `k = min((left_j - 1) // s_j)` ke saath aur round saari slots ka jod leta hai.
- "Machine kul kitni baariyan chalti hai?" Bina khele gino: student `i` `ceil(p_i / s)` baariyan leti hai, to total unka jod hai, jo tum loop chalte hue jod sakte ho.
- "Students ke khatam hone ka kram print karo." Asli rounds me har finish ko hote hi likho; wo list pehle se khatam hone ka kram hai.

**Seekh: round robin ek queue hai, par baariyon ki queue behad lambi ho sakti hai. Chaal ye dekhna hai ki kab kuch nahi badalta, ek poora round jisme koi khatam nahi karta, aur aise saare rounds ek saath kood jaana; phir sirf wo rounds khele jaate hain jinme koi jaata hai, aur wo zyada se zyada `n` hain.**
