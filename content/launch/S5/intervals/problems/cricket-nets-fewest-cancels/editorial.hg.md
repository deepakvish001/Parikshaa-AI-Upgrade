## Samasya

**Har booking net ko `[l, r)` ke dauraan use karti hai. Do bookings tab clash karti hain jab wo ek minute share karein; touch karna theek hai. Kam se kam bookings cancel karo taaki rakhi gayi koi do bookings clash na karein, aur wo number print karo.**

```text
Input        Output
2            3
6            1
0 30
20 50
30 60
10 20
50 90
60 70
3
0 10
10 20
5 15
```

Pehle din net 6 me se zyada se zyada 3 bookings rakh sakta hai, jaise `10 20`, `20 50` aur `60 70` (pehli do minute 20 par touch karti hain, jo allowed hai). To 3 bookings jaani hi hain. Doosre din `0 10` aur `10 20` saath fit hoti hain, aur sirf `5 15` clash karti hai: 1 cancellation.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do sawaal sab kuch tay karte hain: "kya touch karne wali bookings clash karti hain?" (nahi, ek batch tab shuru ho sakta hai jab doosra jaata hai) aur "kya mujhe batana hai kaunsi bookings cancel karni hain, ya sirf kitni?" (sirf kitni). Doosra jawab hume koi khaas set chunne se azaad karta hai; har best set ek hi ginti deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Ek booking **`[l, r)`** hai: minute `l` andar, minute `r` bahar.
- Do bookings **clash** karti hain jab wo kam se kam ek minute share karein: `max(l1, l2) < min(r1, r2)`.
- Touch karne wali bookings, jaise `10 20` aur `20 50`, clash **nahi** karti.
- Hum kuch bookings **cancel** karte hain; baaki aapas me bina clash ki honi chahiye.
- Hume **kam se kam cancellations** chahiye, jo **sabse zyada bookings rakhne** ke barabar hai.
- Har din ke liye ek number print karte hain; kuch clash na kare to `0`.

Aakhri baat ko equation me likhna faayde ka hai, kyunki ye sochne ka tareeka badal deta hai:

```text
fewest cancelled = n - (most bookings we can keep without a clash)
```

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```python
def fewest_cancels(bookings):
    # bookings: a list of (l, r), in any order, maybe with repeats
    # return: the fewest bookings to cancel so that no two kept ones share a minute
    ...
```

Andar ka hissa abhi nahi pata. Par ye pata hai ki ye ek din ki bookings leta hai aur ek ginti lautata hai.

### Input ke baare me sawaal

- Kya kisi din koi booking na ho, aisa ho sakta hai? **Nahi**, `n ≥ 1`.
- Kya hamesha `l < r` hai? **Haan**, har session kam se kam 1 minute ka hai.
- Kya bookings sorted hain? **Nahi.**
- Kya ek hi booking do baar aa sakti hai? **Haan**, aur dono copies aapas me clash karti hain.
- Minute kitne bade hain? **0 se `10^6` tak.**
- Kitni bookings? **Ek din me, aur saare dino me milakar, `5 · 10^4` tak.**

### Clash ke baare me sawaal

- Kya ek hi booking ki do copies clash karti hain? **Haan**: dono batches minute `l` par net me honge.
- Agar `a` `b` se clash karti hai aur `b` `c` se, to kya `a` `c` se clash karti hai? **Hamesha nahi.** `0 5` `4 7` se clash karti hai, aur `4 7` `6 11` se, par `0 5` aur `6 11` saath fit hoti hain. To "clash" bookings ko saaf groups me nahi baant-ta.
- Agar do bookings clash karti hain, to kya ek ko cancel karna zaroori hai? **Haan**, aur yahi akela niyam hai. Ek din kitni bookings rakh sakta hai, iski koi seema nahi.
- Kya farak padta hai ki do clash karne wali bookings me se kaunsi cancel karein? **Bahut**, jaisa neeche ke examples dikhate hain. Wahi chunaav poori samasya hai.

> **Note:** Doosra jawab hi wajah hai ki simple ideas fail hote hain. Agar clashes groups banate (doston ke doston jaise), to hum har group alag solve kar lete. Aisa nahi hai, to hume aisa niyam chahiye jo time ke order ko dekhe.

### Output ke baare me sawaal

- Kya jawab 0 ho sakta hai? **Haan**, jab koi do bookings clash nahi karti.
- Kya jawab `n - 1` ho sakta hai? **Haan**, jab har pair clash kare, jaise ek booking ki kai copies.
- Kya ye `n` ho sakta hai? **Nahi**: akeli booking kabhi clash nahi karti, to hum hamesha kam se kam ek rakh sakte hain.
- Kya cancel bookings ka set unique hai? **Nahi**, par ginti unique hai, aur hum wahi print karte hain.

> **Note:** `5 · 10^4` bookings hume chahiye speed ka mazboot ishaara hai. `n^2 / 2` lagbhag `1.25 · 10^9` hai: time limit me kisi bhi language me bahut dheema. To nishana `O(n log n)` hai: ek sort, phir lagbhag ek pass.

Ab hume input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

```text
1 booking:   0 10                 ->  0
```

**Kyun ye example?** Sabse chhota case. Ek booking kisi se clash nahi kar sakti, to kuch cancel nahi hota.

```text
4 bookings:  0 100 | 10 20 | 20 30 | 30 40    ->  1
```

**Kyun ye example?** Ek lambi booking teen chhoti bookings se clash karti hai, aur chhoti bookings aapas me sirf touch karti hain. Lambi ko cancel karne se 3 bachti hain; lambi ko rakhne se sirf 1. Ye dikhata hai ki **jaldi shuru hona** booking rakhne ki wajah nahi hai.

```text
3 bookings:  0 5 | 4 7 | 6 11     ->  1
```

**Kyun ye example?** Beech wali booking **sabse chhoti** hai, aur dono doosri se clash karti hai, jabki `0 5` aur `6 11` saath fit hoti hain. Sabse chhoti booking pehle rakhne se sirf 1 bachti aur 2 cancel hoti. Ye dikhata hai ki **chhota hona** bhi booking rakhne ki wajah nahi hai.

Haath se chalane ke liye hum pehla sample lenge. Usme ek lambi booking hai jo jaldi shuru hoti hai (`0 30`), touch karne wali bookings hain (`10 20` aur `20 50`), aur aakhir me ek lambi booking (`50 90`), to har lalchaane wala galat niyam jaancha jaata hai.

Kuch observations:

- Sirf **rakha gaya** set maayne rakhta hai, aur uske andar bookings ek saaf order me hain: har ek agli ke shuru hone tak khatam ho jaati hai.
- To rakha gaya set ek **chain** hai: ek booking ka `r` `≤` agli ka `l`.
- Sawaal ban jaata hai: bookings se sabse **lambi chain** kaunsi bana sakte hain?

### Brute force

Chalo index 0 se shuru karke sabse dheemi soch se sochte hain: bookings ka har subset aazmao, jaancho ki koi do clash na karein, aur sabse bada rakho.

Doosre sample, `0 10 | 10 20 | 5 15`, ke liye:

```text
keep {0 10, 10 20, 5 15}:  0 10 and 5 15 clash         -> no
keep {0 10, 10 20}:        max(0, 10) = 10, min(10, 20) = 10, 10 < 10? no clash -> ok, size 2
keep {0 10, 5 15}:         max = 5, min = 10, 5 < 10, clash -> no
keep {10 20, 5 15}:        max = 10, min = 15, clash -> no
best size 2, so cancel 3 - 2 = 1
```

```python
best = 0
for every subset S of the bookings:
    if no two bookings in S clash:
        best = max(best, len(S))
answer = n - best
```

Ye sahi hai, aur hum ise bahut chhote tests par checker ki tarah use karte hain. Par `2^n` subsets hain. `n = 30` par hi ye `10^9` subsets hain, aur hamare paas `n` `5 · 10^4` tak hai. Koi ummeed nahi.

### Better: a table over the sorted bookings

Chain wala observation kuch samajhdaar sujhaata hai. Bookings ko `r` se sort karo. `keep[i]` ko us sabse lambi chain ka size maano jo **booking `i` par khatam hoti hai**. Booking `i` har us booking `j` ke baad aa sakti hai jo `i` ke shuru hone tak khatam ho jaaye (`r[j] <= l[i]`). To:

```text
keep[i] = 1 + max(keep[j] for j before i with r[j] <= l[i]),   or 1 if there is no such j
answer  = n - max(keep)
```

Pehle sample ke liye, `r` se sort karke: `10 20 | 0 30 | 20 50 | 30 60 | 60 70 | 50 90`.

```text
i  booking  earlier j with r[j] <= l[i]      keep[i]
0  10 20    none                              1
1  0 30     none                              1
2  20 50    10 20 (keep 1)                    2
3  30 60    10 20 (1), 0 30 (1)               2
4  60 70    10 20, 0 30, 20 50 (2), 30 60 (2) 3
5  50 90    10 20, 0 30, 20 50 (2)            3
```

Sabse achhi chain ka size 3 hai, to jawab `6 - 3 = 3` hai. Sahi.

Ye asli sudhaar hai: `2^n` se `O(n^2)` tak. Par `5 · 10^4` bookings ke liye andar ka loop lagbhag `1.25 · 10^9` baar chalta hai. Python me ye kai minute hain; C++ me bhi ek second se kahin aage. Hamare tests me `5 · 10^4` bookings wale din isi table ko rokne ke liye hain.

> **Note:** Table ek baar likhna phir bhi faayde ka hai. Ye imaandaar "har sambhav pichhli booking aazmao" wala hal hai, aur neeche ka tez greedy wahi hai jo tab milta hai jab tum dekhte ho ki "pichhli" ke liye ek se zyada candidate ki kabhi zaroorat nahi.

Kaunse tez dabbe ka nishana le sakte hain?

- `O(n log n)`: **sort**, phir ek pass ya har booking ke liye ek binary search.
- Sort ke baad `O(n)`: greedy chunaav ke saath **ek pass**.

Table har pichhli booking dekhti hai. Kya hum har booking ka faisla **ek** number dekh kar kar sakte hain?

### Optimal

Chalo sawaal warden wale tareeke se poochhte hain: saari bookings me se kaunsi rakhi gayi chain me **pehli** honi chahiye?

Agar kisi ne na bataaya hota to tum ye kaise sochte? "Pehli" ke teen swabhavik candidates ko apne examples par aazmao. Jo booking sabse pehle **shuru** hoti hai wo `0 100 | 10 20 | 20 30 | 30 40` par fail hoti hai. **Sabse chhoti** booking `0 5 | 4 7 | 6 11` par fail hoti hai. Jo booking sabse pehle **khatam** hoti hai wo dono me bach jaati hai. Greedy niyam dhoondhte waqt yahi tareeka hai: saaf orders ki list banao (start se, end se, length se, clashes ki ginti se), aur har ek par chhote counterexamples phenko. Aksar sirf ek niyam bachta hai, aur phir tum uska proof dhoondhte ho.

Jo booking **sabse pehle khatam** hoti hai use lo; use `e` kaho. Daava: koi best chain `e` se shuru hoti hai.

Kyun? Koi bhi best chain lo, aur uski pehli booking `f` dekho. Kyunki `e` sabse pehle khatam hoti hai, `r[e] ≤ r[f]`. Ab `f` ko nikaal kar `e` daalo. Chain ki doosri booking `r[f]` par ya uske baad shuru hoti hai, jo `r[e]` par ya uske baad hai, to wo `e` se clash nahi karti. Aur `e` chain ki kisi aur booking se clash nahi kar sakti, kyunki baaki sab `r[f] ≥ r[e]` ke baad shuru hoti hain. To nayi chain abhi bhi bina clash ki hai aur uska size wahi hai: ye bhi ek best chain hai, aur `e` se shuru hoti hai. Ye **exchange argument** hai.

`e` rakhne ke baad, har wo booking jo `r[e]` se pehle shuru hoti hai `e` se clash karti hai aur use jaana hai. Baaki wahi samasya hai un bookings par jo `r[e]` par ya baad me shuru hoti hain, aur wahi niyam phir lagta hai: unme se jo sabse pehle khatam ho use rakho.

Code me, `r` se sort karne ke baad, ye ek pass hai:

1. `free_at` rakho: aakhri rakhi booking ke baad net jis minute free hota hai (shuru me 0).
2. `r` ke order me har booking ke liye: agar `l >= free_at`, to use rakho aur `free_at = r` karo. Warna use cancel karo.

Sirf `free_at` se milaana kaafi kyun hai? Bookings `r` ke order me aati hain. Agar `l >= free_at`, to booking aakhri rakhi booking ke jaane ke baad shuru hoti hai, aur pehle rakhi bookings aur bhi pehle ja chuki. Agar `l < free_at`, to booking tab shuru hoti hai jab aakhri rakhi booking abhi net me hai, aur ye `free_at` se pehle khatam bhi nahi hoti (hum `r` ke order me chalte hain), to ye sach me usse ek minute share karti hai: clash karti hai.

Chalo pehle din par index 0 se haath se chalaate hain. `r` se sort karke: `10 20 | 0 30 | 20 50 | 30 60 | 60 70 | 50 90`.

```text
booking  test (l >= free_at?)   action    free_at  cancelled
10 20    10 >= 0   yes          keep      20       0
0 30     0 >= 20   no           cancel    20       1
20 50    20 >= 20  yes          keep      50       1
30 60    30 >= 50  no           cancel    50       2
60 70    60 >= 50  yes          keep      70       2
50 90    50 >= 70  no           cancel    70       3
```

Teen cancel, teen rakhi: `10 20`, `20 50`, `60 70`. Teesri row dekho: `20 >= 20` ek barabari hai, aur ye booking rakhta hai. Yahi ek sign me "touch karna theek hai" wala niyam hai.

Aur doosra din, `r` se sort karke: `0 10 | 5 15 | 10 20`.

```text
booking  test (l >= free_at?)   action    free_at  cancelled
0 10     0 >= 0    yes          keep      10       0
5 15     5 >= 10   no           cancel    10       1
10 20    10 >= 10  yes          keep      20       1
```

Ek cancel.

```python
def fewest_cancels(bookings):
    bookings.sort(key=lambda b: b[1])
    free_at = 0
    cancelled = 0
    for l, r in bookings:
        if l >= free_at:
            free_at = r
        else:
            cancelled += 1
    return cancelled
```

Ye dekhne ka ek doosra tareeka bhi hai ki greedy best kyun hai, aur ye kai greedy problems me kaam aata hai: greedy **aage rehta hai**. Maan lo greedy `g1, g2, g3, ...` rakhta hai (jis order me rakhta hai), aur koi bhi doosra bina clash ka plan `o1, o2, o3, ...` time ke order me rakhta hai. Daava: `k` bookings rakhne ke baad greedy ka net doosre plan se **der se nahi** free hota, `r[gk] ≤ r[ok]`.

- `k = 1` ke liye ye sahi hai, kyunki `g1` wo booking hai jo sabse pehle khatam hoti hai.
- Maan lo `k` ke liye sahi hai. Booking `o(k+1)` `r[ok]` par ya baad me shuru hoti hai, jo `r[gk]` par ya baad me hai. To jab greedy apne sorted pass me `o(k+1)` tak (ya pehle) pahunchta hai, net uske liye free hai. Greedy `r` ke order me wo pehli booking rakhta hai jo `r[gk]` par ya baad me shuru ho, to uski `(k+1)`-vi booking `o(k+1)` se der se khatam nahi hoti: `r[g(k+1)] ≤ r[o(k+1)]`.

To greedy ki bookings doosre plan se pehle kabhi khatam nahi hoti. Wo kam se kam utni rakhta hai, aur iska matlab wo sabse zyada mumkin rakhta hai.

Ek hi baat ke do proof zyada lag sakte hain. Par har ek ek aadat sikhata hai. Exchange argument kehta hai "pehla chunaav surakshit hai". Aage-rehne wala argument kehta hai "har kadam ke baad hum kisi se bhi kam achhi jagah par nahi". Tum jo bhi greedy proof likhoge, zyaadatar inhi do shakalon me se ek hoga.

Chalo do "Kyun ye example?" cases bhi jaanch lein. `0 100 | 10 20 | 20 30 | 30 40` ke liye, `r` se sort karne par lambi booking aakhir me aati hai; teen chhoti rakhi jaati hain aur lambi `0 >= 40` me fail hoti hai. Jawab 1. `0 5 | 4 7 | 6 11` ke liye, `r` se sort karke ye `0 5 | 4 7 | 6 11` hai; `0 5` rakhi jaati hai, `4 7` `4 >= 5` me fail hoti hai, `6 11` `6 >= 5` paas karti hai. Jawab 1. Dono sahi.

`r` me **ties** ka kya, jab do bookings ek hi minute par khatam hon? Maan lo `5 10` aur `8 10`. Sort me jo pehle aati hai wo pehle jaanchi jaati hai. Agar wo rakhi gayi, to `free_at` 10 ban jaata hai, aur doosri `l >= 10` me fail hoti hai kyunki uska `l` 10 se kam hai. Dono tarah unme se theek ek rakhi jaati hai, aur net minute 10 se free hai. Unke beech ka chunaav aage kuch nahi badalta, kyunki aage sirf `free_at` dekha jaata hai. To hume tie ka niyam nahi chahiye. Ye **duplicates** ko bhi dhakta hai: booking ki doosri copy hamesha pehli ke saamne fail hoti hai.

Ab kuch galat raaste dekhte hain, kyunki har ek wo galti hai jo seekhne wale sach me karte hain.

**Galat raasta 1: `l` se sort karo aur jo fit ho rakh lo.** Ye phir se merge wali aadat hai. `0 100 | 10 20 | 20 30 | 30 40` par ye pehle `0 100` rakhta hai, aur phir har chhoti booking fail hoti hai. Ye 1 ki jagah 3 cancel karta hai. **Seekh: jo booking pehle shuru hoti hai wo sabse zyada jagah nahi chhodti; jo pehle khatam hoti hai wo chhodti hai.**

**Galat raasta 2: sabse chhoti bookings pehle rakho.** Ye samajhdaari lagti hai: "chhoti bookings kam raste me aati hain". `0 5 | 4 7 | 6 11` par ye `4 7` (length 3) rakhta hai, aur phir dono baaki usse clash karti hain. Ye 1 ki jagah 2 cancel karta hai. **Seekh: galat jagah ki chhoti booking do achhi bookings ko rok sakti hai. Length maayne nahi rakhti; end rakhta hai.**

**Galat raasta 3: sabse zyada clashes wali booking baar-baar cancel karo.** Ye swabhavik "sabse badi pareshani pehle theek karo" idea hai, aur hamare chhote examples par chal bhi jaata hai. Par ye dheema hai (har cancellation ke baad clashes dobara ginne padte hain, to `O(n^2)` ya usse bura), aur iske saath koi tark nahi ki sabse zyada clashes wali booking chhodna hamesha surakshit hai. **Seekh: greedy ko exchange argument chahiye; "sahi lagta hai" argument nahi hai.**

**Galat raasta 4: touch ko clash maano.** `l >= free_at` ki jagah `l > free_at` likhne se pehle din `20 50` cancel hoti hai aur jawab 4 aata hai. **Seekh: touch karne wali half-open bookings saath chal sakti hain; test `>=` hai.**

**Galat raasta 5: `free_at` ko `-1` se, ya pehli booking ke `r` se bina use rakhe, shuru karo.** `>=` ke saath `-1` se shuru karna yahan nuksaan nahi karta, par kisi booking ke end se shuru karna bina us booking ko rakhi gini, ek booking kho deta hai. 0 se shuru karna chalta hai kyunki har `l ≥ 0`.

Samples ke baare me ek chetavni. Galat raasta 1, "`l` se sort", pehle sample par chalao: start se sort karke ye `0 30 | 10 20 | 20 50 | 30 60 | 50 90 | 60 70` hai. Ye `0 30` rakhta hai, `10 20` aur `20 50` cancel karta hai, `30 60` rakhta hai, `50 90` cancel karta hai, `60 70` rakhta hai. Ye 3 cancel hain, sanyog se sahi jawab. Doosre din bhi ye 1 deta hai. To ye galat hal dono dikhne wale samples paas karta hai aur sirf un chhupe tests par fail hota hai jinme lambi jaldi wali booking hai. **Samples paas karna bahut kam saabit karta hai; un cases ko test karo jinme tumhara idea sabse zyada galat ho sakta hai.**

Table ka ek tez roop bhi hai, jaanne layak kyunki ye tab bhi bachta hai jab greedy nahi bachta (jaise jab bookings ki value ho). Bookings ko `r` se sorted rakho, aur `bestUpTo[i]` = sirf pehli `i + 1` bookings se sabse lambi chain rakho. Booking `i` ke liye **binary search** se wo aakhri booking `j` dhoondho jiska `r[j] <= l[i]`; phir `bestUpTo[i] = max(bestUpTo[i - 1], 1 + bestUpTo[j])`. Har kadam `O(log n)` hai, to poori table `O(n log n)`. Hamari samasya ke liye ye greedy jaisa hi jawab deta hai, zyada code ke saath. Follow-ups wale weighted roop ke liye, dono me se yahi akela abhi bhi sahi hai.

Chalo jo mila uska recap karte hain:

1. Kam se kam cancel `= n -` sabse zyada rakhi, aur rakha gaya set time se ordered chain hai.
2. Jo booking sabse pehle khatam hoti hai wo hamesha best chain shuru kar sakti hai (exchange argument).
3. `r` se sort; agar `l >= free_at` to booking rakho, phir `free_at = r`; warna cancel. `O(n log n)`.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum **end** `r` se sort karte hain? **Haan.**
- Kya rakhne ka test `l >= free_at` hai, taaki touch karne wali dono bookings rahein? **Haan.**
- Kya `free_at` 0 se shuru hota hai, har `l` ke barabar ya neeche? **Haan.**
- Kya hum **cancel** wali ginte hain, rakhi wali nahi (ya `n - kept` print karte hain)? **Haan.**
- Kya duplicates chalte hain? `1 2` ki do copies: pehli rakhi jaati hai, `free_at = 2`, doosri `1 >= 2` me fail hokar cancel hoti hai. **Haan.**
- Kya `int` kaafi hai? **Haan**, minutes zyada se zyada `10^6` aur ginti zyada se zyada `5 · 10^4`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte hue dekhte hain. Har frame apne end ke order me ek booking hai: agar wo `free_at` par ya baad me shuru hoti hai to rakhi jaati hai, warna cancel.

[[visual:nets-dry-run]]

### Time complexity kya hai?

Sort `O(n log n)` hai aur pass `O(n)`. To Time complexity har din ke liye `O(n log n)` hai, aur poore input par `O(N log N)`, `N ≤ 5 · 10^4`. Iski tulna table ke lagbhag `1.25 · 10^9` kadmon aur brute force ke `2^n` se karo.

### Space complexity kya hai?

List ke alawa do counters: `O(1)` extra space (sort andar zyada use kar sakta hai). Table ko `keep` ke liye `O(n)` chahiye tha.

### Dilchasp observations

- Ye `warden-fewest-rounds` wala warden ka greedy hai naye kapdon me. Wahan round shuru karne wale students jode-jode disjoint the aur unki ginti jawab thi. Yahan rakhi gayi bookings theek waisa hi jode-jode disjoint set hain. Dono samasyaon ka number same hai: sabse zyada jode-jode disjoint intervals = sabko chhoone wale kam se kam points.
- Table (`keep[i]`) ek chain order par longest-path ka hisaab hai. Greedy chalta hai kyunki is order me "sabse pehle khatam" hamesha surakshit pehla chunaav hai. Zyaadatar longest-path problems me aisa shortcut nahi hota; is me hai.
- End se sort karna hi faisla hai. Uske baad poori state ek number hai, `free_at`.
- Agar har booking ki ek **value** hoti (paise dene wale batches), to greedy toot jaata: sabse pehle khatam hone wali booking rakhne se ek keemti booking kho sakti thi. Tab binary search se tez ki gayi table sahi auzaar hai.
- Greedy kabhi peeche nahi dekhta. Ek baar cancel hui booking cancel hi rehti hai, aur ek baar rakhi gayi rakhi hi rehti hai. Isi se ye ek pass hai; table iske ulat har vikalp aakhir tak khula rakhti hai aur iski keemat time se chukaati hai.

### Aam galtiyan

- Start se, ya length se sort karna.
- `l > free_at`: touch karne wali bookings galat clash karti hain.
- Rakhi bookings gin kar `n - kept` ki jagah wahi print karna.
- Sochna ki duplicates net share kar sakti hain: booking ki do copies clash karti hain.
- `O(n^2)` table likh kar ummeed karna ki wo `5 · 10^4` bookings paas karegi.
- Bhool jaana ki bookings kisi bhi order me aa sakti hain: bina sort ke input order par pass koi random jawab deta hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek booking; sirf touch karne wali bookings (jawab 0); ek hi booking ki kai copies; kai chhoti touch karne wali bookings ke upar ek lambi booking (start se sort fail hota hai); chhoti beech wali bookings jo do compatible padosiyon se clash karti hain (shortest-first fail hota hai); bilkul kinaron ki bookings, minute 0 aur minute `10^6`; aur `5 · 10^4` bookings wale din jinhe `O(n^2)` table khatam nahi kar sakti.

> **Note:** Jab ek greedy aur ek dheema sahi tareeka dono maujood hon, to chhote inputs ke liye dono likho aur greedy par bharosa karne se pehle bahut saare random tests par milao. Yahi tareeka in tests ko banaate waqt hamare brute force aur table ke saath use hua.

Hamare tests table ko kaise rokte hain? Anti tests me ek din `5 · 10^4` bookings ka hai. Tab table ka andar ka loop `n(n - 1) / 2 ≈ 1.25 · 10^9` baar chalta hai. Hamara galat hal `wrong-dp-quadratic.py` theek wahi table hai, aur uska time khatam ho jaata hai; greedy wahi input kuch milliseconds me khatam karta hai. Jab kisi aisi samasya me `5 · 10^4` jaisi limit dekho jisme ek swabhavik `O(n^2)` idea hai, to ise aise padho ki samasya keh rahi hai ki `O(n^2)` idea brute force hai, jawab nahi.

### Interview follow-ups

- "Kaunsi bookings rakhni hain, ye print karo." Pass ke dauraan har rakhi booking ko ek list me rakho.
- "Har booking `p` rupaye deti hai; rakhi bookings ke paise maximum karo." Weighted roop: `r` se sort, `best[i] = max(best[i-1], p[i] + best[last booking ending at or before l[i]])`, us aakhri booking ke liye binary search ke saath. `O(n log n)`.
- "Do nets hain." Ab booking kisi bhi net me ja sakti hai. Nets ke free times ka ek sorted set rakho; `r` ke order me har booking ke liye use wo net do jo sabse der se free hua par phir bhi `l` par ya pehle. Ye ek jaana-maana greedy hai aur iska apna proof chahiye.
- "Bookings ek-ek karke aati hain aur har ek ke baad jawab dena hai." Tab rakhi bookings ka ordered map aur badalne ka tareeka chahiye; kahin zyada mushkil.
- Is chapter ke related problems: `warden-fewest-rounds` (end se wahi sort, points ginna), `mithai-oven-turned-away` (kai ovens, aane ke order me bookings) aur `tv-room-k-viewers-minutes` (ek saath kitne intervals chalu hain).

**Reflection nayi seekh ko purane idea se jodta hai: "jo pehle khatam ho use rakho" wahi surakshit chunaav hai jo "jo student pehle jaaye uska sign karo" tha; dono kisi bhi best jawab ka pehla chunaav badal kar saabit hote hain.**
