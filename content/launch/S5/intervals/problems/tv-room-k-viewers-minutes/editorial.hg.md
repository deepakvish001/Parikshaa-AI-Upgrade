## Samasya

**Har student `[l, r)` ke dauraan TV dekhta hai. Har shaam ke liye peak (ek minute par room me sabse zyada students) aur un minutes ki ginti print karo jinme room me kam se kam `k` students the.**

```text
Input        Output
2            3 30
3 2          1 20
0 30
10 40
20 50
2 1
0 10
10 20
```

Pehli shaam teeno students `[20, 30)` ke dauraan room me hain, to peak 3 hai. Kam se kam 2 students `[10, 40)` ke dauraan wahan hain: 30 minute. Doosri shaam ek student minute 10 par jaata hai theek jab doosra aata hai, to wo kabhi saath nahi hote: peak 1 hai, aur `k = 1` ke saath saare 20 minute ginte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har "ek saath kitne" wale sawaal me poochho: "agar ek insaan minute 10 par jaata hai aur doosra minute 10 par aata hai, kya wo saath hain?" Yahan jawab nahi hai. Ye ek hi minute ke events ka order tay karta hai, aur doosra sample isi par bana hai.

Chalo statement ko uske **key hisson** me todte hain:

- Har student ek half-open rukna **`[l, r)`** hai: minute `l` par andar, minute `r` par gaya.
- **Peak** ek minute par maujood students ki sabse badi ginti hai.
- Ek minute **crowded** hai agar **kam se kam `k`** students maujood hon: theek `k` bhi ginta hai.
- Har shaam ke liye hum **do numbers** print karte hain: pehle peak, phir crowded minutes.
- Agar kabhi bheed na ho, to doosra number **0** hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```python
def crowd_report(views, k):
    # views: a list of (l, r); the student is in the room during [l, r)
    # return: (peak, minutes with at least k students)
    ...
```

Andar ka hissa abhi nahi pata. Par ye pata hai ki ye ek shaam leta hai aur do numbers lautata hai.

### Input ke baare me sawaal

- Kya kisi shaam ek hi student ho sakta hai? **Haan**, `n ≥ 1`.
- Kya `k` zyada se zyada `n` hai? **Hamesha nahi.** `k` `n` se bada ho sakta hai; tab koi minute crowded nahi ho sakta aur jawab ka doosra number 0 hai.
- Kya hamesha `l < r` hai? **Haan.**
- Kya students sorted hain? **Nahi.**
- Kya do students ka rukna same ho sakta hai? **Haan.**
- Minute kitne bade hain? **0 se `10^6` tak.**
- Kitne students? **Saari shaamon me milakar `5 · 10^4` tak.**

### Events ke baare me sawaal

- Students ki ginti kab badalti hai? **Sirf** kisi `l` par (1 badhti hai) ya kisi `r` par (1 ghatti hai).
- Kya ek hi minute par kai events ho sakte hain? **Haan**: aana, jaana, ya dono.
- Kya minute 10 par jaane wala student minute 10 ke dauraan room me hai? **Nahi**: rukna `[l, r)` hai.
- Kya minute 10 par aane wala student minute 10 ke dauraan room me hai? **Haan.**

### Output ke baare me sawaal

- Kya peak 1 ho sakta hai? **Haan**, agar koi do rukne overlap na karein.
- Kya peak `n` ho sakta hai? **Haan**, agar saare rukne ek minute share karein.
- Kya crowded minutes 0 ho sakte hain? **Haan**, jab peak `k` se kam ho.
- Crowded minutes kitne bade ho sakte hain? **Zyada se zyada `10^6`**: wo `[0, 10^6)` ke andar ke minutes hain. `int` kaafi hai, par lengths ke jod ke liye `long long` surakshit aadat hai.

> **Note:** Peak aur crowded minutes jude hue hain: crowded minutes tabhi positive hain jab peak kam se kam `k` ho. Isse output ki ek muft sanity check milti hai: `peak < k` ke saath `0` hi aana chahiye.

Ab hume input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

```text
1 student: 3 8, k = 1          ->  1 5
```

**Kyun ye example?** Sabse chhota case. Ek student, 5 minute maujood, aur `k = 1` ka matlab un minutes me se har ek ginta hai.

```text
2 students: 0 10 | 10 20, k = 1 ->  1 20
```

**Kyun ye example?** Dono rukne minute 10 par touch karte hain. Wo kabhi saath nahi hote, to peak 1 hai, 2 nahi. Yahi wo jagah hai jahan ek minute ke events ka order maayne rakhta hai.

```text
4 students: 1 5 | 1 5 | 1 5 | 3 4, k = 2   ->  4 4
```

**Kyun ye example?** Teen barabar rukne aur ek unke andar. `[3, 4)` ke dauraan chaaron maujood hain: peak 4 hai. Kam se kam 2 students poore `[1, 5)` ke dauraan maujood hain: 4 minute. Barabar rukne har ek alag ginne chahiye.

`k` par ek aur nazar. `k = 1` ke liye crowded minutes bas wo minutes hain jab **koi bhi** dekh raha ho: rukno ka union, jaise `mess-stove-total-minutes` me. `k = n` ke liye wo minutes hain jab **sab** dekh rahe hon: saare rukno ka intersection, `max(l)` se `min(r)` tak agar wo khaali na ho. Hamari samasya in dono ke beech hai, aur sweep har `k` ko ek hi code se sambhaalta hai. Ye achha sanket hai ki is samasya ke liye sweep sahi star ki soch hai.

Haath se chalane ke liye hum pehla sample lenge. Uski pehli shaam me teen students ka asli overlap hai aur theek `k = 2` students wale minutes hain, aur doosri shaam me touch wala jaal hai.

Kuch observations:

- Room me students ki ginti sirf kisi `l` (koi aata hai) ya kisi `r` (koi jaata hai) par badalti hai.
- Do aise palon ke beech ginti same rehti hai.
- To poori shaam **events** ki ek list hai: har `l` par `+1`, har `r` par `-1`. Events ko time ke order me chalne se har pal ki ginti pata chalti hai.

### Brute force

Chalo index 0 se shuru karke seedhe tareeke se sochte hain. Time line ko har `l` aur `r` par kaato. Do padosi cut points ke beech ke har tukde me un students ko gino jinka rukna us tukde ko dhakta hai, sabko jaanch kar.

Pehli shaam ke cut points `0, 10, 20, 30, 40, 50` hain:

```text
piece      students present            count   >= 2?   minutes
[0, 10)    0 30                         1       no      -
[10, 20)   0 30, 10 40                  2       yes     10
[20, 30)   0 30, 10 40, 20 50           3       yes     10
[30, 40)   10 40, 20 50                 2       yes     10
[40, 50)   20 50                        1       no      -
```

Peak 3 hai aur crowded minutes `10 + 10 + 10 = 30`. Sahi.

```python
cuts = sorted(set(all l and all r))
for a, b in neighbouring pairs of cuts:
    c = number of (l, r) with l <= a and b <= r
    peak = max(peak, c)
    if c >= k: crowded += b - a
```

Doosri shaam brute force me bhi touch ka niyam dikhati hai. Uske cut points `0, 10, 20` hain. Tukda `[0, 10)` sirf `0 10` se dhaka hai, aur tukda `[10, 20)` sirf `10 20` se, kyunki `0 10` aur tukde `[10, 20)` ke liye test `l <= a and b <= r` `0 <= 10 and 20 <= 10` hai, jo galat hai. To har tukde me 1 student: peak 1, aur `k = 1` ke saath 20 crowded minutes. Brute force ko tie muft me sahi milta hai, kyunki wo kabhi akele palon ko nahi dekhta, sirf tukdon ko.

Ye sahi hai, aur chhote tests ke liye hamara checker hai. Par `2n = 10^5` tak cut points ho sakte hain, aur har tukda saare `5 · 10^4` students jaanchta hai: lagbhag `5 · 10^9` checks. Bahut zyada dheema, har language me. Hamare anti tests me `5 · 10^4` students ki ek shaam ise rokne ke liye hai.

Kaunse tez dabbe ka nishana le sakte hain?

- `O(n log n)`: events ko **sort**, phir ek **sweep**.
- `O(n + range)`: minutes par ek **difference array**, kyunki minutes zyada se zyada `10^6` hain.
- `O(n)`: jab tak minutes pehle se sorted na hon, mumkin nahi.

### Optimal

Har student ko do events me badlo: `(l, +1)` aur `(r, -1)`. Saare `2n` events ko time se sort karo. Phir teen numbers ke saath left se right sweep karo:

- `active`: abhi room me kitne students hain;
- `prev`: pichhle event ka time;
- `crowded` aur `peak`: ab tak ke jawab.

Har event `(x, d)` ke liye:

1. `prev` aur `x` ke beech poore time ginti `active` thi. Agar `active >= k`, to `x - prev` ko `crowded` me jodo.
2. `prev = x` karo aur event lagao: `active += d`.
3. Agar `active > peak`, to `peak` update karo.

**Ek hi minute ka order** akela nazuk hissa hai. Agar ek student 10 par jaata hai aur doosra 10 par aata hai, to pehle jaana lagana hoga, warna `active` thodi der dono ko ginega aur peak bahut bada aayega. Events ko `(x, d)` ki tarah rakhne par, jahan `d` `-1` ya `+1` hai, normal sort `(10, -1)` ko `(10, +1)` se pehle rakhta hai, theek jaisa chahiye.

Kya ek hi minute ka order crowded minutes badalta hai? Nahi. Ek hi `x` ke do events ke beech length `x - prev` 0 hai, to kuch nahi judta, `active` chahe jo ho. Sirf peak ko sahi order chahiye.

Chalo index 0 se haath se chalaate hain. Pehli shaam, `k = 2`. Sorted events: `(0,+1) (10,+1) (20,+1) (30,-1) (40,-1) (50,-1)`.

```text
event     active before   active >= 2?   crowded        active after   peak
(0,+1)    0               no             0              1              1
(10,+1)   1               no             0              2              2
(20,+1)   2               yes            0 + 10 = 10    3              3
(30,-1)   3               yes            10 + 10 = 20   2              3
(40,-1)   2               yes            20 + 10 = 30   1              3
(50,-1)   1               no             30             0              3
```

Peak 3, crowded 30. Ab doosri shaam, `k = 1`: events `(0,+1) (10,-1) (10,+1) (20,-1)`.

```text
event     active before   active >= 1?   crowded        active after   peak
(0,+1)    0               no             0              1              1
(10,-1)   1               yes            0 + 10 = 10    0              1
(10,+1)   0               no             10 + 0 = 10    1              1
(20,-1)   1               yes            10 + 10 = 20   0              1
```

Peak 1, crowded 20. Minute 10 ki do rows dekho: jaana pehle aata hai, `active` 0 par girta hai, aur phir aana use wapas 1 par laata hai. Ye kabhi 2 tak nahi pahunchta.

```python
def crowd_report(views, k):
    events = []
    for l, r in views:
        events.append((l, 1))
        events.append((r, -1))
    events.sort()
    active = peak = crowded = prev = 0
    for x, d in events:
        if active >= k:
            crowded += x - prev
        prev = x
        active += d
        peak = max(peak, active)
    return peak, crowded
```

> **Note:** Python me `(10, -1) < (10, 1)` hai kyunki tuples item-by-item milaaye jaate hain, to normal sort "pehle jaana" deta hai. C++ me `pair<int, int>` ke liye bhi yahi sach hai. Java aur JavaScript me ek badhiya trick hai event ko ek number me pack karna: jaane ke liye `2x` aur aane ke liye `2x + 1`. Numbers sort karne se time se sort hota hai, aur ek hi time par jaana pehle. Hamare Java aur JavaScript references yahi karte hain.

Sweep sahi kyun hai? Ise invariant ki tarah kaho. `x` ke event ko sambhaalne se theek pehle, variable `active` tukde `[prev, x)` ke dauraan maujood students ki ginti hai, kyunki humne theek `prev` tak ke events lagaaye hain, aur events ke beech kuch nahi badalta. To `active >= k` hone par `x - prev` jodna us tukde ke theek crowded minutes jodta hai, aur lagataar events ke beech ke tukde poori shaam ko bina overlap dhakte hain. Peak ke liye: ek minute `x` ke saare events lagne ke theek baad, `active` minute `x` ke dauraan maujood ginti hai. Pehle-jaana ke saath, ek hi minute ke andar `active` pehle sirf **neeche** aur phir **upar** jaata hai, to us minute par uski sabse badi value saare events ke baad wali value hai, asli ginti. Jo peak hum rakhte hain wo kabhi bahut bada nahi hota.

### Another fast way: a difference array

Kyunki minutes zyada se zyada `10^6` hain, prefix-sum chapter se ek doosra tez tareeka hai. `10^6 + 1` size ka ek array `diff` banao. Har student ke liye `diff[l] += 1` aur `diff[r] -= 1` karo. Phir array par chalta jod har minute `x` me maujood students ki ginti deta hai: `count[x] = diff[0] + ... + diff[x]`. Peak sabse bada `count[x]` hai, aur crowded minutes un `x` ki ginti hai jinke liye `count[x] >= k`.

Touch ka niyam yahan apne aap hai: 10 par jaane wala student index 10 par ghatata hai, to minute 10 use pehle se nahi ginta.

Chalo ise pehli shaam par chalaate hain. Likhne wale kadam `diff[0] += 1`, `diff[30] -= 1`, `diff[10] += 1`, `diff[40] -= 1`, `diff[20] += 1`, `diff[50] -= 1` hain. Chalta jod minute 0 se 9 tak 1, 10 se 19 tak 2, 20 se 29 tak 3, 30 se 39 tak 2, 40 se 49 tak 1 aur uske baad 0 hai. Sabse badi value 3 hai, aur kam se kam 2 value wale minutes 10 se 39 hain: 30 minute. Wahi jawab.

Ye `O(n + R)` hai, jahan `R = 10^6` range hai. Hamari limits ke liye tez hai. Sweep tab behtar hai jab range bahut badi ho (jaise `10^9`) aur `n` chhota, kyunki wo sirf `2n` event times dekhta hai. Dono jaanne layak hain; sweep wo hai jo hamesha chalta hai.

Dono me se kaise chunein? Range aur `n` dekho. Agar range chhoti hai (maan lo kuch million tak) aur tumhe simple loops pasand hain, to difference array chhota hai aur galti karna mushkil. Agar range bahut badi hai, ya rukne `10^9` ya `10^18` jaise times ke saath aate hain, to sirf sweep memory me fit hota hai. Interview me dono ka zikr karo aur batao ki kaunsa chunte ho aur kyun: wo ek vaakya hi dikhata hai ki tum trade-off samajhte ho.

Ab kuch galat raaste dekhte hain, kyunki har ek wo galti hai jo seekhne wale sach me karte hain.

**Galat raasta 1: ek hi minute par jaane se pehle aana.** Agar code aise sort kare ki `+1` pehle aaye (jaise aane ko "pehle process karne" ke liye `-1` ki tarah rakh kar), to doosri shaam `0 → 1 → 2 → 1 → 0` chalti hai, aur peak 2 ho jaata hai. Crowded minutes phir bhi 20 hain, to aadha jawab sahi dikhta hai. **Seekh: half-open rukno me ek hi minute par jaana pehle aata hai.**

**Galat raasta 2: `active >= k` ki jagah `active > k`.** "Kam se kam `k`" me theek `k` bhi shaamil hai. Pehli shaam `k = 2` ke saath ye sirf `[20, 30)` ginta hai, 30 ki jagah 10 minute. **Seekh: "kam se kam" ko `>=` aur "se zyada" ko `>` me, shabd-dar-shabd badlo.**

**Galat raasta 3: event lagaane ke baad minutes jodna.** Agar code pehle `active += d` kare aur phir `if active >= k: crowded += x - prev`, to wo **pichhle** tukde ke liye **agle** tukde ki ginti use karta hai. Pehli shaam ye `[0, 10)` ginta hai, jahan sirf 1 student tha, aur `[30, 40)` chhod deta hai, jahan 2 the. Sanyog se total phir bhi 30 hai. Rukne `0 10 | 0 5` aur `k = 2` par ye 5 ki jagah 0 print karta hai. **Seekh: `prev` aur `x` ke beech ka tukda `x` ke event se pehle ki ginti ka hai.**

**Galat raasta 4: tukdon par brute force.** Ye sahi hai, par `5 · 10^4` students par lagbhag `5 · 10^9` checks karta hai. **Seekh: agar tum baar-baar "is point ko kitne intervals dhakte hain" gin rahe ho, to tum wahi dobara nikaal rahe ho jo sweep ek variable me rakhta hai.**

**Galat raasta 5: overlap karne wale pairs gino.** Kuch seekhne wale koshish karte hain "har students ke pair ke liye unke common minutes jodo". Ye 3 students wale minutes ko teen baar ginta hai (har pair ke liye ek baar), aur waise bhi `O(n^2)` hai. **Seekh: "ek saath kitne" wale sawaalon ko har pal ki ginti chahiye, pairs nahi.**

**Galat raasta 6: minimum rooms jaisa end times ka heap.** Lesson ka heap tareeka peak sahi dhoondhta hai: start se sort, naye start tak `<=` wale ends nikaalo, naya end daalo, aur heap ka size ginti hai. Par crowded minutes ko har ginti par time ki length chahiye, jo heap seedhe nahi deta. Ise chalaya ja sakta hai, par sweep dono sawaalon ka jawab ek pass me deta hai. **Seekh: wo auzaar chuno jo tumhe chahiye har number de.**

Ye raha pehli shaam par heap, kyunki ye dikhata hai ki wo kya kar sakta hai aur kya nahi. Start se sort: `0 30 | 10 40 | 20 50`. 30 daalo: heap `{30}`, size 1. Agla start 10: 10 tak kuch khatam nahi; 40 daalo: `{30, 40}`, size 2. Agla start 20: 20 tak kuch khatam nahi; 50 daalo: `{30, 40, 50}`, size 3. Sabse bada size, 3, peak hai. Par ye jaanne ke liye ki room me kitni der kam se kam 2 students rahe, hume ye bhi jaanna hoga ki size 2 se 1 kab hua, jo minute 40 par hota hai, aakhri start ke baad. Heap sirf un palon ko dekhta hai jab koi aata hai, to aakhri aane ke baad ke hisse use dikhte hi nahi.

**Galat raasta 7: sirf start times aur sirf end times ko alag-alag sort karke two pointers se chalna.** Ye peak ke liye aam trick hai (ye bina heap ka minimum rooms tareeka hai), aur theek hai agar tie ko `end <= start` matlab "pehle jaana" se sambhaala jaaye. Crowded minutes ke liye bhi ye chalta hai, par code me do pointers, do arrays aur ek merge step aa jaate hain, jo off-by-one ki teen jagah hain. **Seekh: `(time, change)` pairs ki ek list sweep ka sabse simple roop hai; do-array trick tabhi use karo jab memory bachaani ho.**

> **Note:** Har sweep ke teen hi sawaal hain. Events kya hain? Ek hi time ke events kis order me jaate hain? Events ke **beech** kya jodna hai, aur event **par** kya update karna hai? Code se pehle teeno jawab likho, aur zyaadatar sweep bugs hote hi nahi.

Chalo jo mila uska recap karte hain:

1. Ginti sirf events par badalti hai: `l` par `+1`, `r` par `-1`.
2. Events ko time se sort karo, ek hi time par pehle jaana; events ke beech ginti constant hai.
3. `x` par event lagaane se pehle, `active >= k` ho to `x - prev` jodo; lagaane ke baad peak update karo. `O(n log n)`. Difference array `O(n + R)` deta hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya har student ke do events banate hain, `l` par `+1` aur `r` par `-1`? **Haan.**
- Kya ek hi minute par jaana aane se pehle sort hota hai? **Haan.**
- Kya event lagaane se **pehle** `x - prev` jodte hain? **Haan.**
- Kya test `active >= k` hai? **Haan.**
- Kya `prev` surakshit value se shuru hota hai? **Haan**: pehle event se pehle `active` 0 hai, to pehla `x - prev` kabhi nahi judta.
- Kya pehle peak, phir crowded minutes print karte hain? **Haan.**

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte hue dekhte hain. Frames wo pal dikhate hain jo maayne rakhte hain: jab kam se kam `k` students wala hissa crowded minutes me judta hai, aur jab peak badhta hai.

[[visual:tv-room-dry-run]]

### Time complexity kya hai?

`2n` events sort karna `O(n log n)` hai aur sweep `O(n)`. To Time complexity har shaam ke liye `O(n log n)` hai, poore input par `O(N log N)`, `N ≤ 5 · 10^4` students ke saath. Difference array `R = 10^6` ke saath `O(n + R)` hai. Brute force lagbhag `O(n^2)` hai.

Numbers me: `10^5` events C++ me kuch milliseconds me aur Python me ek second se kahin kam me sort hote hain, jabki brute force ko C++ me bhi minutes lagenge. Yahi fark, exact constant nahi, time complexity hume bata rahi hai.

### Space complexity kya hai?

Events ke liye `O(n)`. Difference array ko `O(R)` chahiye.

### Dilchasp observations

- Sweep `n` rukno ko `2n` points aur ek chalte counter me badal deta hai. Is chapter ka har "ek saath kitne" sawaal kisi na kisi roop me yahi idea hai: minimum rooms, peak load, crowded minutes.
- Ek hi minute ka tie niyam peak ko badalta hai par minutes ko nahi. Do outputs, do alag jaal: samasya dono kyun maangti hai, iski achhi wajah.
- Sweep events ke beech ke minutes kabhi nahi dekhta. Isiliye wo `10^6` tak ke times ya `10^18` tak ke times ke liye ek jaisa chalta hai.
- Difference array aur sweep ek hi idea hain: difference array events ko unke index par rakhta hai, aur prefix sum hi sweep hai.
- `k = 1` ke liye jawab union ki length hai aur `k = n` ke liye common hisse ki length. In do chhoron ko haath se jaanchna sweep test karne ka jaldi tareeka hai.

### Aam galtiyan

- Ek hi minute par jaane se pehle aana: peak bahut bada.
- `active > k`: theek `k` students wale minutes kho jaate hain.
- `x - prev` event lagaane ke pehle ki jagah baad me jodna.
- Bhoolna ki barabar rukne har ek `+1` jodte hain.
- Har tukde ke liye `O(n^2)` ginti.
- Java me packing trick `2x + 1` ke saath `int` events: `x ≤ 10^6` ke liye theek, par bade times ke liye packed number ko `long` chahiye.

### Hamare tests kaunse edge cases jaanchte hain

Ek student; touch karne wale rukne (peak unhe saath nahi gine); ek hi rukne ki kai copies; aise groups jahan theek `k` students overlap karte hain; `k = 1` (dekha gaya har minute ginta hai) aur `k = n`; bilkul kinaron ke rukne, minute 0 aur minute `10^6`; aur `5 · 10^4` students ki ek shaam, jahan har tukde ki ginti ko lagbhag `5 · 10^9` checks chahiye.

> **Note:** Jab samasya do numbers maange, to har number ko sirf usi ke liye bane case se test karo. Yahan touch wala case peak ko nishana banata hai, aur theek-`k` wala case minutes ko. Unhe milaane se bugs chhup jaate hain, kyunki ek sahi number output ko aadha sahi dikhata hai.

Hamara anti test tukde-dar-tukde ginti ko kaise rokta hai? `5 · 10^4` students wali ek shaam me lagbhag `10^5` cut points hain. Har tukde ke liye brute force saare students jaanchta hai, jo lagbhag `5 · 10^9` checks hain. Hamara galat hal `wrong-slow-pieces.py` theek yahi karta hai aur uska time khatam ho jaata hai, jabki sweep `10^5` events sort karke ek baar chalta hai.

### Interview follow-ups

- "Wo pehla minute print karo jab peak pahuncha." Jab `peak` badhe tab `x` rakho; pehle-jaana ke saath, `active` jab pehli baar peak tak pahunchta hai wahi pehla minute hai jab wo bana rehta hai.
- "Lagataar crowded minutes ka sabse lamba hissa print karo." Sweep ke dauraan current crowded run rakho.
- "Students ek-ek karke aate hain aur har ek ke baad jawab dena hai." Tab events har waqt badalte hain; time se `+1`/`-1` ginti ka ordered map, ya minutes par segment tree chahiye.
- "Rukne closed `[l, r]` hain." Tab ek hi minute par aana jaane se **pehle** aana chahiye, aur lengths `r - l + 1` ho jaati hain.
- "Har student ka ek weight hai (kuch dost laate hain); room tab crowded hai jab kul weight kam se kam `k` ho." `+1` aur `-1` ki jagah `+w` aur `-w` use karo; aur kuch nahi badalta.
- "Ginti nahi, minute ranges dhoondho." `active >= k` wala har tukda `[prev, x)` rakho, aur padosi tukde jodo.
- Is chapter ke related problems: `mithai-oven-turned-away` (ovens ki tay ginti, sab busy hon to orders lautaaye jaate hain), `teachers-common-free-gaps` (wo minutes jab koi busy nahi: `k = 1` ka case, ulta karke) aur `mess-stove-total-minutes` (kam se kam ek rukne se dhake minutes).

**Reflection nayi seekh ko purane idea se jodta hai: sweep events par prefix sum hai; sorted events par chalte hue jo chalti ginti tum rakhte ho, wahi chalta jod hai jo tumne difference array par rakha tha.**
