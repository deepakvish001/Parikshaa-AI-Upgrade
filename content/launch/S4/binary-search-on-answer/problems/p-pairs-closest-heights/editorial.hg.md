## Samasya

**`n` altitudes aur ek number `p` diya hai jahan `2 · p ≤ n`. Satellites ki `p` jodiyaan chuno, har satellite zyada se zyada 1 jodi me, taaki jodi ke andar sabse bada farak jitna ho sake chhota ho. Wo sabse chhota mumkin sabse bada farak print karo.**

```
Input:
8 3
41 12 30 27 55 19 33 60

Output:
7
```

Sort karne par altitudes `12 19 27 30 33 41 55 60` hain. Jodiyon `12-19`, `27-30` aur `55-60` ki chadhaai 7, 3 aur 5 hai, to sabse badi chadhaai 7 hai. Koi chunaav isse behtar nahi: 6 ki had ke saath 12 wala satellite apne akele padosi se 7 door hai, 19 wala apne 2 padosiyon se 7 aur 8 door hai, 41 wala apne padosiyon se 8 aur 14 door hai, aur `27 30 33` me se sirf 1 jodi ban sakti hai, plus `55-60`. Ye sirf 2 jodiyaan hain.

## Samasya samjho

Seedhe code par mat koodo. Ye ek ⭐ stretch problem hai. Aakhri program lagbhag 20 lines ka hai, par uska check ek greedy hai, aur greedy utna hi achchha hai jitna uska proof. Hum 2 baatein saabit karenge jo chhote program ko sahi banati hain. Statement ko ek baar me 1 tukda padhte hain.

- **Theek `p` jodiyaan.** Na zyada, na kam. Par kyunki zyada jodiyaan cheezein sirf mushkil kar sakti hain, "theek `p`" aur "kam se kam `p`" same jawab dete hain.
- **Har satellite zyada se zyada 1 jodi me.** Ye zaroori hai: ek satellite do baar dock nahi kar sakta. Jo 2 jodiyaan ek satellite share karti hain wo 2 jodiyaan nahi hain.
- **Kuch satellites kisi test me nahi hote.** Hum `n` satellites me se `p` jodiyaan chunte hain, to `n − 2p` satellites bahar rehte hain. Kaun bahar rahe, ye chunna bhi problem ka hissa hai.
- **Jodi ki chadhaai 2 altitudes ka farak hai.** Farak nahi padta kaunsa satellite chadhta hai; sirf farak ginta hai. Barabar altitudes 0 ki chadhaai deti hain.
- **Hum sabse badi chadhaai ko minimise karte hain, aur sirf wo number print karte hain.** Chadhaai ka jod nahi, aur jodiyaan khud bhi nahi.

> **Note:** Interview me "zyada se zyada 1 jodi" wahi jagah hai jahan rukna aur poochhna chahiye. "Kya ek satellite 2 tests me ho sakta hai?" (nahi), "Kya har satellite ki jodi banni zaroori hai?" (nahi, sirf `p` jodiyaan), "Kya 2 satellites ki altitude same ho sakti hai?" (haan). Doosra jawab is problem aur us aasan problem ka farak hai jisme saare `n` satellites jode jaate hain: wahan sort karke bas padosiyon ko jodo, 1st ko 2nd se, 3rd ko 4th se. Yahan ye bhi tay karna hai ki kise bahar chhodna hai.

Program ka dhaancha:

```
read n, p and the altitudes
find the smallest x such that p separate pairs with climbs <= x exist
print x
```

### Plan kaisa dikhta hai

Altitudes ko ek line par banana madad karta hai. Ye raha sort ke baad Example 1, best plan ke saath:

```
12   19        27  30  33        41             55   60
[-----]        [-----]                          [-----]
  7               3     (out)    (out)            5
```

3 jodiyaan, chadhaai 7, 3 aur 5; 2 satellites bahar. Aise dekho to jodi line ka ek chhota tukda hai, aur sawaal ye hai ki `p` tukde kaise chunein jo koi end point share na karein, taaki unme sabse lamba jitna ho sake chhota ho. Dhyaan do ki picture ki har chuni jodi un 2 satellites ko jodti hai jo line par **ek doosre ke bagal me** hain. Ye sanyog nahi, aur hum saabit karenge ki best plan hamesha aise banaya ja sakta hai.

### Input ke baare me sawaal

- Kitne satellites? **2 se `10^5` tak.**
- Kitni jodiyaan? **Kam se kam 1, aur `2 · p ≤ n`.** To `p` jodiyaan hamesha ban sakti hain.
- Kya altitudes sorted hain? **Nahi, wo kisi bhi kram me aati hain.** Sort karna hamara kaam hai.
- Kya altitudes dohra sakti hain? **Haan.** Tab 0 ki chadhaai mumkin hai.
- Altitude kitni badi? **1 se `10^9` tak.** Farak zyada se zyada `10^9 − 1` hai, jo 32-bit `int` me aata hai.

### Output ke baare me sawaal

- Kya print hota hai? **1 integer: sabse chhoti mumkin sabse badi chadhaai.**
- Kya ye 0 ho sakta hai? **Haan,** jab barabar altitudes ki `p` jodiyaan hon (sample 2).
- Kya hamesha jawab hai? **Haan,** kyunki `2 · p ≤ n`.

Ab problem ki basic samajh hai. Hal ki taraf chalte hain.

## Hal tak pahuncho

Kuch examples lete hain, aur har ek ke liye poochhte hain ki wo kya sikhata hai.

**Example 1:** `8 3`, altitudes `41 12 30 27 55 19 33 60`. Jawab 7 hai.

**Kyun ye example?** Ye unsorted hai, to sort karna yaad dilata hai. Iske 2 sabse chhote gaps, `27-30` aur `30-33`, dono 3, 30 wala satellite share karte hain, to "seedhi" jodiyaan overlap karti hain. Aur 2 satellites, 33 aur 41, ko bahar rehna padta hai. Problem ka har jaal isme hai, aur ye itna chhota hai ki dimaag me rakha ja sake.

**Example 2:** `6 2`, altitudes `5 9 5 1 9 7`. Jawab 0 hai.

**Kyun ye example?** Dohrayi altitudes 0 ki chadhaai deti hain. Jo code maanta hai ki "chadhaai kam se kam 1 hai" wo galat hota hai. Ye ye bhi dikhata hai ki chuni jodiyon ka ek doosre ke paas hona zaroori nahi: `5-5` list ke neeche wale aadhe me hai aur `9-9` bilkul upar, beech me 7 bahar, aur neeche 1 bahar.

**Example 3:** `5 2`, altitudes `1 1000000000 3 999999990 999999999`. Jawab 2 hai.

**Kyun ye example?** Jise bahar rehna hai wo upar wale group ke beech me hai, kisi ant par nahi. 4 sabse oonche ya 4 sabse neeche wale jodna kahin bura jawab deta hai. Ye sabse badi altitudes, `10^9`, bhi use karta hai.

**Example 4:** `4 2`, altitudes `1 3 4 6`. Jawab 2 hai.

**Kyun ye example?** Iska sabse chhota gap, `3-4`, ek jaal hai: agar pehle use pakdo, to bachi jodi `1-6` hai, 5 ki chadhaai. Best plan, `1-3` aur `4-6`, sabse chhota gap use hi nahi karta.

Kuch observations:

- **Sirf farak maayne rakhte hain, to sort karo.** Sort ke baad "paas ki altitudes" ka matlab "paas ki positions" hai.
- **Jawab 2 altitudes ka farak hai,** to wo 0 aur `highest − lowest` ke beech hai.
- **Chhote gaps pakadna behtar jodiyaan rok sakta hai,** jaisa Example 4 dikhata hai. Hume "pehle sabse chhota gap lo" se zyada dhyaan wala tareeka chahiye.
- **Agar had `x` mumkin hai, to koi bhi badi had mumkin hai.** Binary search on answer ko yahi shakal chahiye.

### "Sabse chhoti sabse badi chadhaai" se "kya x ke saath ho sakta hai?" tak

Hume ek maximum ko minimise karna hai. Ye is chapter ka pehla pattern hai, "minimise the maximum", aur trick hamesha same hai: maximum fix karo aur poochho ki kya usko nibhaaya ja sakta hai.

**Faisle ka sawaal: kya hum `p` alag jodiyaan aise chun sakte hain ki har jodi ki chadhaai zyada se zyada `x` ho?**

Ise `can(x)` kaho. Problem ka jawab sabse chhota `x` hai jiske liye `can(x)` haan hai.

### Monotonicity saade shabdon me

**Agar zyada se zyada `x` chadhaai wali `p` jodiyaan hain, to unhi jodiyon ki chadhaai zyada se zyada `x + 1` bhi hai.** Jodiyon me kuch nahi badalta; sirf had dheeli hoti hai. To jaise hi `can(x)` haan hai, har bada `x` haan hai, aur jaise hi `can(x)` nahi hai, har chhota `x` nahi hai. Jawab `no, no, ..., no, yes, yes, ...` jaise dikhte hain, aur hume pehla haan chahiye: chapter ka "first true".

### Phir bhi search kyun chahiye

Jo chaal hum neeche banayenge wo batati hai "had `x` ke saath kitni alag jodiyaan ban sakti hain?" Us number ko `f(x)` kaho. Example 1 ke liye wo aise badhta hai:

```
x      0  1  2  3  4  5  6  7  8  9 ... 14
f(x)   0  0  0  1  1  2  2  3  4  4 ...  4
```

`x` badhne par `f` kabhi neeche nahi jaata: ye upar wali monotonicity hai, numbers me. Ye sirf padosi gaps (3, 5, 7, 8) par uchhalta hai aur `n / 2 = 4` par ruk jaata hai. Jawab pehla `x` hai jiska `f(x) ≥ p = 3`, yaani 7. To chaal hume ek baar me `x` ki 1 value ke liye `f(x)` deti hai, aur binary search har `x` aazmaane ke bajaay zyada se zyada 30 chaalon me dhoondh leti hai ki `f` pehli baar `p` tak kahan pahunchta hai.

### lo aur hi chunna

- **`lo = 0`.** Jab 2 altitudes barabar hon to chadhaai 0 ho sakti hai, to 0 asli ummeedwaar hai. 1 se shuru karna use chhod dega.
- **`hi = highest − lowest`.** Is had ke saath satellites ki har jodi allowed hai, aur `p` jodiyaan hain kyunki `2 · p ≤ n`. To `can(hi)` pakka haan hai, aur hum `ans = hi` se shuru kar sakte hain.
- **Yahan overflow ki chinta nahi.** Dono ends zyada se zyada `10^9 − 1` hain, to `lo + hi` bhi `2^31 − 1` se neeche rehta hai. Hum phir bhi `mid = lo + (hi − lo) / 2` likhte hain, chapter ka template, kyunki yahi aadat un problems me bachati hai jahan range zyada chaudi hai.

### Index 0 se shuru karo: check haath se

Ab asli sawaal: `can(x)` ka jawab kaise dein? Example 1 ko haath se `x = 7` ke saath aazmaate hain, sabse neeche wale satellite se shuru, sorted list `12 19 27 30 33 41 55 60` ka index 0.

- Index 0, altitude 12. Agla padosi 19 hai: `19 − 12 = 7 ≤ 7`. Jodi banao. Jodiyaan: 1. Index 2 par jao.
- Index 2, altitude 27. Agla 30 hai: `30 − 27 = 3 ≤ 7`. Jodi banao. Jodiyaan: 2. Index 4 par jao.
- Index 4, altitude 33. Agla 41 hai: `41 − 33 = 8 > 7`. 33 ki 41 se jodi nahi ban sakti. Kya upar kisi se ban sakti hai? Upar sab aur bhi door hain. Aur neeche sab pehle hi use ho chuke. To 33 bahar rehta hai. Index 5 par jao.
- Index 5, altitude 41. Agla 55 hai: `55 − 41 = 14 > 7`. 41 bahar. Index 6 par jao.
- Index 6, altitude 55. Agla 60 hai: `60 − 55 = 5 ≤ 7`. Jodi banao. Jodiyaan: 3.

3 jodiyaan, to `can(7)` haan hai. Ab `x = 6`:

- Index 0, 12: `19 − 12 = 7 > 6`. 12 bahar. Index 1.
- Index 1, 19: `27 − 19 = 8 > 6`. 19 bahar. Index 2.
- Index 2, 27: `30 − 27 = 3 ≤ 6`. Jodi. Index 4.
- Index 4, 33: `41 − 33 = 8 > 6`. Bahar. Index 5, 41: `55 − 41 = 14 > 6`. Bahar. Index 6, 55: `60 − 55 = 5 ≤ 6`. Jodi.

Sirf 2 jodiyaan, to `can(6)` nahi hai, aur jawab 7 hai.

Yahi chaal poora check hai:

```
can(x):
    sort h (once, outside)
    i = 0, pairs = 0
    while i + 1 < n:
        if h[i + 1] - h[i] <= x:
            pairs = pairs + 1     # pair i with i + 1
            i = i + 2
        else:
            i = i + 1             # i stays out
    return pairs >= p
```

Ye lagbhag bahut aasan lagta hai. Ye sirf sorted order ke **padosiyon** ko jodta hai, aur hamesha **jitna jaldi ho sake** jodta hai. Dono faislon ko proof chahiye; warna shayad hum behtar plans phenk rahe hon. Agle 2 hisse is ⭐ problem ka dil hain.

### Proof 1: ek best plan hai jo sirf sorted padosiyon ko jodta hai

Koi bhi plan lo jisme `p` jodiyaan hain, saari chadhaai zyada se zyada `x`. Hum use `p` jodiyon ke aise plan me badlenge, saari chadhaai ab bhi zyada se zyada `x`, jisme har jodi sorted list ke 2 padosi hai.

**Kadam 1: chune gaye satellites ko kram se jodo.** Plan jo `2p` satellites use karta hai unhe sorted `s1 ≤ s2 ≤ ... ≤ s(2p)` maano. Nayi jodiyaan `(s1, s2)`, `(s3, s4)`, aur aage banao. Kya har nayi chadhaai zyada se zyada `x` hai? Nayi jodi `(s(2j − 1), s(2j))` dekho. Satellites `s1, ..., s(2j − 1)` odd ginti me hain, `2j − 1`, to purana plan unhe sirf aapas me nahi jod sakta: unme se kam se kam 1 ki jodi `s(2j), ..., s(2p)` ke kisi satellite se hai. Us purani jodi ka neeche wala ant zyada se zyada `s(2j − 1)` aur upar wala kam se kam `s(2j)` hai, to uski chadhaai kam se kam `s(2j) − s(2j − 1)` hai. Aur uski chadhaai zyada se zyada `x` hai. To nayi chadhaai bhi zyada se zyada `x` hai.

**Kadam 2: chhed band karo.** Ab har nayi jodi un 2 satellites ki hai jo chune huon me ek doosre ke bagal me hain, par poori list me unke beech bina chune satellites ho sakte hain. Maan lo ek jodi `(h[i], h[k])` hai jahan `k > i + 1`. Satellites `h[i + 1], ..., h[k − 1]` kisi jodi me use nahi hote (warna wo chune hue hote aur chune huon ke sorted order me `h[i]` aur `h[k]` ke beech hote). Jodi ko `(h[i], h[i + 1])` se badlo. Uski chadhaai `h[i + 1] − h[i] ≤ h[k] − h[i] ≤ x` hai, aur `h[i + 1]` khaali tha. Har jodi ke liye aisa karo.

Ab har jodi kisi `i` ke liye `(h[i], h[i + 1])` hai, jodiyaan ab bhi alag hain, ab bhi `p` hain, aur har chadhaai zyada se zyada `x` hai. To **`can(x)` theek tab haan hai jab hum gap zyada se zyada `x` wali `p` alag padosi jodiyaan chun sakein.**

Kadam 1 ko Example 4 par dekho. Plan `(1, 6)` aur `(3, 4)` ki chadhaai 5 aur 1 hai, sabse badi 5. Chune gaye satellites sorted `1 3 4 6` hain, to nayi jodiyaan `(1, 3)` aur `(4, 6)` hain, chadhaai 2 aur 2: kabhi bura nahi, aur yahan kahin behtar.

### Proof 2: jitna jaldi ho sake jodna kabhi galti nahi

Ab problem ye hai: row `h[0], h[1], ..., h[n − 1]` me kuch padosi jodiyaan `(i, i + 1)` **allowed** hain (gap zyada se zyada `x`). Jitni ho sakein utni alag allowed jodiyaan chuno. Alag ka matlab koi 2 chuni jodiyaan index share na karein, to hum `(i, i + 1)` aur `(i + 1, i + 2)` dono nahi le sakte.

Sabse neeche wala satellite, `h[0]`, dekho. Padosi plan me wo sirf jodi `(0, 1)` me ho sakta hai.

- **Case 1: gap `h[1] − h[0]` `x` se zyada hai.** Tab `h[0]` kisi jodi me nahi ho sakta: uski akeli mumkin jodi allowed nahi. Use chhodne se kuch nahi khota. Ye chaal ka "bahar rehta hai" kadam hai.
- **Case 2: gap zyada se zyada `x` hai.** Koi bhi best plan lo. Agar wo `(0, 1)` use karta hai, theek. Agar nahi, to `h[0]` khaali hai. Ya to `h[1]` bhi khaali hai, aur tab `(0, 1)` jodne se 1 jodi aur milti hai, to wo plan best nahi tha (namumkin); ya `h[1]` jodi `(1, 2)` me hai, aur tab `(1, 2)` ko `(0, 1)` se badalna jodiyon ki ginti same rakhta hai aur unhe alag rakhta hai, kyunki index 0 khaali tha. Dono tarah, koi best plan `(0, 1)` use karta hai. Ye "jodi banao" kadam hai.

Kisi bhi kadam ke baad jo bachta hai wo chhoti row par wahi problem hai: case 1 me index 1 se, case 2 me index 2 se. Chhoti row par yahi tark, aur aise hi ant tak, **chaal alag allowed jodiyon ki sabse badi ginti dhoondhti hai.** To `pairs ≥ p` theek `can(x)` hai.

> **Note:** Ye "pehle element ki best chaal surakshit hai" wala proof ek **exchange argument** hai, greedy algorithms saabit karne ka mukhya auzaar. Koi bhi best solution lo, use thoda badlo taaki wo greedy ke pehle chunaav se mel khaaye, aur dikhao ki wo ab bhi best hai. Tab greedy ka pehla chunaav surakshit hai, aur baaki par dohrao. Jab bhi binary search on answer ka check greedy ho, check ko aisa hi proof chahiye.

### Sabse neeche wale satellite se shuru kyun?

Chaal ek wajah se sabse neeche ki altitude se shuru hoti hai: sorted list ka ant wo satellite hai jiske baare me tay karna sabse aasan hai. Sabse neeche wale satellite ka sirf 1 padosi hai, to padosi plan me uski sirf 1 mumkin jodi hai, aur Proof 2 pakka bata sakta hai ki use lena hai ya nahi. Beech wale satellite ki 2 mumkin jodiyaan hain, left aur right, aur unke beech chunna theek wahi mushkil faisla hai jisse hum bachna chahte hain.

Chaal utni hi achchhi tarah sabse oonche satellite se shuru hokar neeche ja sakti thi: wahi proofs, ulte karke, dikhate hain ki wo jodiyon ki wahi ginti dhoondhti hai. Galat hota beech se shuru karna, ya sabse chhote gap se (neeche teesra galat mod dikhata hai kyun). **Sorted data par greedy algorithms aksar ek ant se shuru hote hain, jahan item ke paas sirf 1 chunaav hota hai.**

### Ek galat mod: har chhota gap gino

Ek swabhavik pehla check hai: "jo padosi gaps zyada se zyada `x` hain unhe gino; agar kam se kam `p` hain, to haan bolo". Ise Example 1 par `x = 5` ke saath chalao: gaps `27-30` (3), `30-33` (3) aur `55-60` (5) zyada se zyada 5 hain, to wo 3 ginta hai aur haan bolta hai. Search neeche 5 tak jaati hai aur program **5 print karta hai. Lekin ye galat jawab hai!** Jawab 7 hai: 3 wale 2 gaps 30 wala satellite share karte hain, to wo sirf 1 jodi hain.

**Seekh: "alag" check me hona chahiye.** Jab jodiyaan gino, to li gayi jodi ke dono ends chhodo. Yahi chaal ka `i = i + 2` hai.

### Doosra galat mod: p-th sabse chhota gap

Binary search ke bina ek shortcut: padosi gaps sort karo aur `p`-th sabse chhota print karo. Example 1 me sorted gaps `3 3 5 7 8 8 14` hain, to ye **5 print karta hai. Lekin ye galat jawab hai!** Jawab 7 hai. Ye pehle galat mod wali hi galti hai, ek sort ke andar chhupi: `p` sabse chhote gaps hamesha `p` alag jodiyaan nahi hote.

**Seekh: binary search on answer aksar taalne laayak lagti hai, jab tak tum ye na dekho ki check ko ek niyam (yahan, "koi shared satellite nahi") maanna hai jo seedha sort nahi dekh sakta.**

### Teesra galat mod: pehle sabse chhota gap lo

Ek aur greedy: khaali satellites me se baar-baar sabse chhoti chadhaai wali jodi lo. Example 4, `1 3 4 6` aur `p = 2` par, ye pehle `3-4` leta hai (chadhaai 1), aur bache satellites sirf 1 aur 6 hain, 5 ki chadhaai. Program **5 print karta hai. Lekin ye galat jawab hai!** Jawab 2 hai.

**Seekh: jo greedy local taur par best lagta hai wo global taur par bura ho sakta hai.** Hamari chaal bhi greedy hai, par wo jise humne saabit kiya. Jab tum greedy banao, to us par bharosa karne se pehle use 4 numbers par todne ki koshish karo.

### Chautha galat mod: lo = 1 se shuru

Kuch learners sochte hain "chadhaai ek farak hai, to kam se kam 1 hai" aur search `lo = 1` se shuru karte hain. Example 2 par search kabhi 0 nahi aazmaati, aur program **1 print karta hai. Lekin ye galat jawab hai!** Jawab 0 hai: `5-5` aur `9-9`.

**Seekh: `lo` ko data se saabit karo.** Barabar altitudes allowed hain, to 0 ek mumkin jawab hai, aur `lo` me wo shaamil hona chahiye.

### Paanchva galat mod: 1st ko 2nd se, 3rd ko 4th se jodo

Agar har satellite ko jodna hota, to jawab `h[1] − h[0]`, `h[3] − h[2]`, aur aage ka sabse bada hota. Yahan use sabse neeche wale `2p` satellites par lagao, to Example 3 jodiyaan `1-3` aur `999999990-999999999` deta hai, 9 ki chadhaai. Program **9 print karta hai. Lekin ye galat jawab hai!** Jawab 2 hai: 999999990 ko bahar chhodo aur 999999999 ko 1000000000 se jodo.

**Seekh: jab sirf kuch items use hote hain, to kaun bahar rahe ye chunna problem ka hissa hai.** Chaal ye chunaav ek-ek satellite par karti hai.

### Chhatha galat mod: sort bhool jao

Chaal `h[i + 1] − h[i]` ko `x` se compare karti hai. Example 1 ke unsorted input, `41 12 30 27 55 19 33 60`, par pehla farak `12 − 41 = −29` hai, jo kisi bhi `x` se "zyada se zyada" hai, 0 se bhi. `x = 0` ke saath chaal `41-12`, `30-27` aur `55-19` ko jodti hai (farak `−29`, `−3` aur `−36`), 3 jodiyaan paati hai, aur search 0 par khatam hoti hai. Program **0 print karta hai. Lekin ye galat jawab hai!** Jawab 7 hai.

**Seekh: chaal sirf sorted input par sahi hai, kyunki dono proofs sorted order ke padosiyon ki baat karte hain.** Jab check kram par tika ho, to pehle sort karo, aur ek baar sort karo, binary search ke bahar, har check ke andar nahi.

### Brute force

Hamara check use karne ka sabse seedha sahi tareeka hai 0 se upar har had aazmaana:

```
sort h
for x = 0, 1, 2, ...:
    if can(x):
        print x
        stop
```

Ye sahi hai, kyunki `can(x)` theek jawab par nahi se haan me badalta hai. Par ye kitni hadein aazmata hai? Khud jawab plus 1. Agar jawab `10^9` ke paas ho, jo tab hota hai jab satellites ke 2 group bahut door hon aur kisi jodi ko gap paar karna pade, to ye `7 · 10^4` kadam tak ke `10^9` checks hain: lagbhag `7 · 10^13` kadam. `2 · 10^5` jaisa chhota jawab bhi, jo random altitudes me aam hai jab lagbhag sabko jodna ho, `2 · 10^5 · 7 · 10^4 = 1.4 · 10^10` kadam deta hai, 1 second ke liye bahut dheema.

Ek alag brute force bhi hai jo hamare proofs par bilkul bharosa nahi karta: `p` alag jodiyaan chunne ka har tareeka aazmao aur best lo. Ye sabse chhote number wale khaali satellite ko dekhta hai aur 2 cheezein aazmata hai: wo bahar rahe, ya baari-baari baaki har khaali satellite se jude; phir baaki ko isi tarah hal karta hai aur khaali satellites ke har set ka nateeja yaad rakhta hai. `n` satellites ke saath ye exponential hai, `n = 12` ke liye theek, `10^5` ke liye bekaar. Hum theek yahi program tez wale ko chhote inputs par test karne ke liye use karte hain: agar Proof 1 ya Proof 2 me chhed hota, to 2 programs alag jawab dete.

### Optimal

Ek baar sort karo, phir template se pehla `x` binary search karo jiska `can(x)` haan hai, "first true":

```
sort h
lo = 0, hi = h[n - 1] - h[0], ans = hi
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if can(mid):
        ans = mid          # mid works; try a smaller limit
        hi = mid - 1
    else:
        lo = mid + 1       # mid fails; so does every smaller limit
print ans
```

Andar `can(mid)` chaal hai. `p` jodiyaan milte hi wo jaldi ruk bhi jaati hai, kyunki zyada jodiyaan jawab nahi badaltin: ye chapter ki salaah hai ki check me cap lagao. Loop ki shart `i + 1 < n` pakka karti hai ki `h[i + 1]` maujood hai; jab sirf 1 satellite bacha ho, wo jodi nahi bana sakta, aur chaal khatam hoti hai.

Ye raha C++ aur Java me, chaal inline likh kar taaki poori search 1 jagah ho:

```cpp
sort(h.begin(), h.end());
int lo = 0, hi = h[n - 1] - h[0], ans = h[n - 1] - h[0];
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int cnt = 0;
    int i = 0;
    while (i + 1 < n && cnt < p) {
        if (h[i + 1] - h[i] <= mid) {
            cnt++;
            i += 2;
        } else {
            i++;
        }
    }
    if (cnt >= p) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
```

```java
Arrays.sort(h);
int lo = 0, hi = h[n - 1] - h[0], ans = h[n - 1] - h[0];
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int cnt = 0;
    int i = 0;
    while (i + 1 < n && cnt < p) {
        if (h[i + 1] - h[i] <= mid) {
            cnt++;
            i += 2;
        } else {
            i++;
        }
    }
    if (cnt >= p) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
```

**Time complexity.** Sorting `O(n log n)` hai. Range `0..hi` me zyada se zyada `10^9` values hain, to search zyada se zyada `floor(log2(10^9)) + 1 = 30` checks karti hai, aur har check `O(n)` ki 1 chaal hai. Chapter ke shabdon me: **log(range) × check** = `O(n · log(range))`, limits par lagbhag `30 · 10^5 = 3 · 10^6` kadam, plus sort. **Space:** altitudes ke liye `O(n)`.

### Example 3 par dono proofs kaam me

Dekhte hain 2 proofs Example 3 par kaise chalte hain, sorted `1 3 999999990 999999999 1000000000`, `p = 2`, had `x = 9`. Maan lo ek dost plan `(1, 3)` aur `(999999990, 999999999)` deta hai, chadhaai 2 aur 9. Ye `x = 9` maanta hai. Chaal `(1, 3)` leti hai, phir `999999990` ko dekhti hai: uska agla padosi `999999999` 9 door hai, zyada se zyada 9, to chaal unhe bhi jodti hai, aur dost se mel khaati hai.

Ab `x = 2` lo. Dost ka plan had todta hai, par kya koi aur hai? Chaal: `(1, 3)` allowed hai (gap 2), jodi. Aage, `999999990` aur `999999999` 9 door hain: `999999990` bahar. Phir `999999999` aur `1000000000` 1 door hain: jodi. 2 jodiyaan, to `can(2)` haan hai. `x = 1` ke saath: `1` aur `3` 2 door hain, to `1` bahar; `3` aur `999999990` bahut door, to `3` bahar; `999999990` bahar; `999999999-1000000000` jodi. Sirf 1 jodi, to `can(1)` nahi hai, aur jawab 2 hai.

Dekho `x = 2` wali chaal me Proof 2 ne kya vaada kiya: jab chaal `999999990` par pahunchi, uski akeli mumkin jodi `(999999990, 999999999)` allowed nahi thi, to `999999990` ko chhodne se kuch nahi khoya (Case 1); phir jodi `(999999999, 1000000000)` allowed thi, to use lena surakshit tha (Case 2). Chaal ka har kadam proof ka 1 case hai.

### Theek kitne checks?

Range `lo..hi` me `hi + 1` values hain. "First true" template ka har kadam abhi ki range ka zyada se zyada aadha rakhta hai: agar range me `w` values hain, to left hissa `lo..mid − 1` me `(w − 1) / 2` aur right hissa `mid + 1..hi` me `w / 2`, dono neeche round. To `k` kadamon ke baad zyada se zyada `w / 2^k` values bachti hain, aur search zyada se zyada `floor(log2 w) + 1` checks me khatam hoti hai. `w = 49` (Example 1) ke liye ye `5 + 1 = 6` hai, theek utna jitna neeche haath wali chaal use karti hai. `w = 10^9` ke liye ye `29 + 1 = 30` hai.

### Optimal search ko haath se chalao

Example 1: sorted `12 19 27 30 33 41 55 60`, `p = 3`, to `lo = 0`, `hi = 60 − 12 = 48`, `ans = 48`.

- `mid = 0 + (48 − 0) / 2 = 24`. Chaal `12-19`, `27-30` aur `33-41` jodti hai, aur 3 jodiyon par rukti hai. Haan: `ans = 24`, `hi = 23`.
- `mid = 11`. Phir `12-19`, `27-30`, phir `33-41` (8): 3 jodiyaan. Haan: `ans = 11`, `hi = 10`.
- `mid = 5`. Sirf `27-30` aur `55-60`: 2 jodiyaan. Nahi: `lo = 6`.
- `mid = 6 + (10 − 6) / 2 = 8`. `12-19`, `27-30`, `33-41`: 3 jodiyaan. Haan: `ans = 8`, `hi = 7`.
- `mid = 6`. 2 jodiyaan, jaise haath wali chaal me. Nahi: `lo = 7`.
- `mid = 7`. `12-19`, `27-30`, `55-60`: 3 jodiyaan. Haan: `ans = 7`, `hi = 6`.
- `lo = 7 > hi = 6`: ruko. 7 print karo.

49 values ki range ke liye 6 checks. `10^9` ki range ke liye zyada se zyada 30.

## Code likho

Program ke 3 hisse hain:

1. `n`, `p` aur altitudes padho, aur unhe sort karo.
2. `x` par `0..h[n − 1] − h[0]` me "first true" search chalao, `ans` range ke upar se shuru.
3. Andar chaal: jab `i` aur `i + 1` ka gap zyada se zyada `mid` ho to unhe jodo aur 2 kudo, warna 1 kudo; jab `p` jodiyaan mil jaayein ya list khatam ho, ruko.

2 chhoti baatein ek-ek line ke laayak hain. Pehli, `ans` `hi` se shuru hota hai, `-1` jaisi kisi "namumkin" value se nahi: humne saabit kiya ki `can(hi)` hamesha haan hai, to `hi` shuru se hi sahi jawab hai, aur search ke har pal `ans` me ek chalne wali had hoti hai. Doosri, chaal `cnt` ke `p` tak pahunchte hi rukti hai. Bade test par jahan zyada hadein kai jodiyaan allow karti hain, ye cap aksar chaal ko `10^5` ke bajaay kuch hazaar kadamon me khatam kar deta hai, aur iski koi keemat nahi: `p` jodiyaan milte hi `can(mid)` ka jawab pata hai.

Kuch language notes:

- **Python** list ek baar sort karta hai; chaal ek saada `while` loop hai. `10^5` altitudes par 30 chaalein ek second se kaafi kam me chalti hain.
- **C++** aur **Java** har jagah `int` use karte hain: altitudes aur farak `10^9` se neeche hain. Java version `int[]` ko `Arrays.sort` se sort karta hai, jo primitive arrays ke liye tez hai.
- **C** `qsort` se sort karta hai; uska comparator `(x > y) - (x < y)` lautata hai, kyunki doosre problems me `±10^9` ke paas ki values ke liye `x - y` overflow ho sakta hai.
- **JavaScript** ek `Int32Array` sort karta hai. Bina comparator ke saade array ka `sort()` numbers ko **text ki tarah** sort karta hai, to `100` `20` se pehle aa jaata; typed array value se sort karta hai.

[[code-tabs]]

Saare 5 versions ek baar sort karte hain aur phir same greedy chaal ke saath same search chalate hain.

## Jaancho aur seekho

Example 1 par search dekho: 6 checks, har ek me chaal ki jodiyon ki ginti.

[[visual:docking-pairs-dry-run]]

Kisi bhi jawab ke liye **sanity checks**:

- Agar `p = n / 2` aur `n` even hai, to har satellite jodta hai, aur jawab `h[1] − h[0]`, `h[3] − h[2]`, ... ka sabse bada hai: hamari search us formula se mel khaani chahiye.
- Agar `p = 1`, to jawab sabse chhota padosi gap hai.
- Jawab hamesha 0 ya padosi gaps `h[i + 1] − h[i]` me se ek hai (Proof 1 se, best plan sirf padosi jodiyaan use karta hai).
- `p` bada karna jawab ko kabhi chhota nahi kar sakta.

**Time complexity:** sort ke liye `O(n log n)` plus zyada se zyada 30 chaalon ke liye `O(n · log(range))`. **Space:** `O(n)`.

**Yaad rakhne laayak observations:**

- "Sabse badi chadhaai minimise karo" "minimise the maximum" pattern hai: maximum `x` fix karo, use check karo, aur pehla chalne wala `x` dhoondho.
- Sorting "paas ki values" ko "paas ki positions" bana deti hai, aur tab best jodiyaan padosi hain. Proof 1 ek auzaar hai jo tum phir use karoge: **chune gaye items ka odd block kam se kam 1 jodi apne kinaare ke paar bhejta hai**.
- Greedy check ko apna proof chahiye. Proof 2 ka exchange argument aam tareeka hai.
- 2 proofs kaam baant'te hain: Proof 1 un plans ka set chhota karta hai jo hume dekhne hain (sirf padosi jodiyaan), aur Proof 2 dikhata hai ki ek saada niyam us chhote set me best plan dhoondhta hai. Kai greedy proofs ki yahi 2-kadam wali shakal hai.
- Jawab hamesha padosi gaps me se ek hai, to tum gaps ki sorted list par bhi binary search kar sakte ho: 30 ke bajaay lagbhag 17 checks. Wahi idea, alag range.

**Aam galtiyaan:**

- Overlap karne wale gaps gin'na (Example 1 5 deta hai).
- `p`-th sabse chhota gap print karna (yahan bhi 5).
- Pehle sabse chhota gap lena (Example 4 5 deta hai).
- `lo = 1` se shuru karna (Example 2 1 deta hai).
- Sabse neeche wale `2p` satellites ko kram se jodna, bina ye chune ki kaun bahar rahe (Example 3 9 deta hai).
- Sort bhoolna: unsorted altitudes par chaal door ke satellites jod deti hai.

**Tests har galti kaise pakadte hain:** sample 1 me 2 chhote gaps ek satellite share karte hain, to overlap wale gaps gin'na aur `p`-th sabse chhota gap print karna dono 5 dete hain; sample 2 me dohrayi altitudes hain, to `lo = 1` 1 deta hai; sample 3 me beech ke satellite ko bahar rehna hai; ek edge test Example 4 hai, jahan pehle sabse chhota gap lena fail hota hai; aur 2 door groups wale bade tests ke jawab `10^9` ke paas hain, to 0 se har `x` aazmaana kabhi khatam nahi hota.

**Tests jo edge cases dhakte hain:** 2 satellites (jawab unka farak, `999999999` tak); saari altitudes barabar; bahut dohraav; girte kram me input; sabse neeche, sabse oonche ya beech wale satellite ka bahar rehna; `p = 1` aur `p = n / 2`; odd size ke 2 door groups, jahan ek jodi ko gap paar karna padta hai aur jawab `10^9` ke paas hai; aur `7 · 10^4` se `10^5` altitudes wale bade tests.

**Ek self-test jo tum chala sakte ho:** upar wala exhaustive brute force likho, kuch sau chhote random inputs banao (`n` 12 tak, altitudes 50 tak, taaki dohraav aam ho), aur 2 programs compare karo. Chhoti altitudes maayne rakhti hain: `10^9` tak ki values ke saath random tests me lagbhag kabhi barabar altitudes nahi hoti, aur `lo = 1` wali galti un sab me pass ho jaati.

**Interview follow-ups:**

- *Jodiyaan bhi print karo.* `x = ans` ke saath chaal ek baar aur chalao aur har li gayi `(i, i + 1)` note karo.
- *Sabse badi ke bajaay chadhaai ka jod minimise karo.* Tab binary search kaam nahi aati; sorted list par DP chalta hai: `best[i][j]` = pehle `i` satellites aur `j` jodiyon se sabse chhota jod, jahan aakhri satellite ya to bahar rehta hai ya apne padosi se judta hai.
- *Jodiyon ke bajaay 3 ki teams.* Sort ke baad ab bhi 3 lagaataar satellites ke groups use karna kaafi hai (proof Proof 1 se thoda lamba hai), aur chaal `h[i + 2] − h[i] ≤ x` check karti hai, 3 kudti hai.
- *`x` diya ho, to kitne tests chal sakte hain?* Ye theek hamara check hai, chaal, bina uske charon taraf ki binary search ke.
- *Same satellites ke liye `p` ki kai alag values?* Ek baar sort karo aur har `p` ke liye alag binary search chalao; har ek `O(n · log(range))` ki hai. `p` badhne par jawab kabhi neeche nahi jaate, jo output par ek achchha sanity check hai.

**Seekh: maximum ko minimise karna ho to maximum fix karo aur use check karo; aur jab check greedy ho, to us par bharosa karne se pehle use exchange argument se saabit karo.**
