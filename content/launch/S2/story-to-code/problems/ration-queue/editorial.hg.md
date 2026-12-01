## Samasya

**Log ek hi ration counter par times `a_1 ≤ a_2 ≤ ... ≤ a_n` par pahunchte hain, aur har insaan `s` minute leta hai. Hume `finishTimes(arrive, s)` se har insaan ka finish time lautana hai, aur `longestWait(arrive, finish, s)` se sabse lamba intezaar (`finish − arrival − s`).**

```text
Input              Output
6 4                4 8 12 16 20 29
0 1 2 10 11 25     6
```

Pehle paanch log counter ko `20` tak bina ruke busy rakhte hain. Insaan 3 `2` par aaya par `8` par hi shuru hua, yaani `6` ka intezaar. Insaan 6 `25` par aata hai, jab counter pehle se khaali hai, isliye wo `25` par shuru karta hai, `20` par nahi.

## Samasya samjho

Turant code par mat koodo. Ye guzarte samay ki kahani hai, aur aisi kahaniyon me aasan dikhne wala rule ("har koi apne se pehle wale ka intezaar karta hai") sirf aadha sach hota hai. Agar hum pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- **Input:** `n` aur `s`, phir line ke kram me `n` aane ke times. Times **kabhi neeche nahi jaate**.
- **Output, line 1:** `n` finish times, har insaan ka ek, line ke kram me.
- **Output, line 2:** **ek** number, sabse lamba intezaar.
- **Rule 1:** ek counter, ek samay me ek insaan, line ke kram me.
- **Rule 2:** insaan tabhi shuru karta hai jab **dono** baatein sach hon: wo wahan hai, aur counter khaali hai. Ye zaroori hai: start time hamesha aane ka time nahi hota, aur hamesha pichhla finish time bhi nahi.
- **Rule 3:** agar koi wahan nahi hai to counter **khaali** baitha reh sakta hai.
- **Rule 4:** intezaar = `finish − arrival − s`, jo `start − arrival` ke barabar hai.

Gaon, gehun aur token machine sajaavat hain. Maths ye hai: times, ek server, aur tay service time.

Koi bhi logic likhne se pehle, code ka wo dhaancha likhte hain jise hum bharenge:

```cpp
vector<long long> finishTimes(const vector<long long>& arrive, long long s) {
    // for each person in order: when do they start? then finish = start + s
}

long long longestWait(const vector<long long>& arrive, const vector<long long>& finish, long long s) {
    // the biggest finish[i] - arrive[i] - s
}
```

Start time kaise nikaalna hai, ye abhi nahi pata. Par ye pata hai ki do kaam hain, pehla kaam ek array banata hai, aur doosra kaam use padhta hai.

### Logon ke baare me sawaal

- Kya line khaali ho sakti hai? **Nahi**. Kam se kam 1 insaan.
- Kitne log? **5 · 10^4 tak.**
- Kya do log ek hi minute par aa sakte hain? **Haan**. Unhe input ke kram me serve kiya jaata hai.
- Kya aane ke times sorted hain? **Haan**. Times kabhi neeche nahi jaate, isliye input ka kram hi line ka kram hai.

### Times ke baare me sawaal

- Kya aane ka time `0` ho sakta hai? **Haan**. Machine `0` se shuru hoti hai.
- Aane ka time kitna bada ho sakta hai? **10^9 tak.**
- `s` kitna bada ho sakta hai? **10^9 tak**, aur kam se kam `1`.
- Finish time kitna bada ho sakta hai? Agar saare `5 · 10^4` log `10^9` par aayein aur har ek `10^9` le, to aakhri wala `10^9 + 5 · 10^4 × 10^9` par, yaani lagbhag **`5 · 10^13`** par, khatam karega.

> **Note:** Input ka har ek number 32-bit `int` me aata hai. Sirf **jod** nahi aata. Ye sabse aam overflow jaal hai: input padhna chal jaata hai, code theek dikhta hai, aur numbers tabhi toot-te hain jab wo judte hain. Sirf ye mat dekho ki kya padhte ho; ye dekho ki kya compute karte ho.

### Output ke baare me sawaal

- Kya sabse lamba intezaar `0` ho sakta hai? **Haan**, jab har insaan ko counter khaali mile.
- Kya intezaar negative ho sakta hai? **Nahi**. Koi aane se pehle shuru nahi karta. Agar hamara code kabhi negative intezaar banaye, to usme bug hai.

### Aur sawaal

- Kya counter kabhi jaldi band hota hai, ya kisi ko chhod deta hai? **Nahi**. Sabko serve kiya jaata hai.
- Kya `s` sabke liye ek hi hai? **Haan**. Poore din ke liye ek number.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har line ek insaan ka `arrival -> start -> finish` dikhati hai.

```text
s = 5, arrivals 10 10 10
  10 -> 10 -> 15
  10 -> 15 -> 20
  10 -> 20 -> 25      finish 15 20 25, longest wait 10
```

**Kyun ye example?** Sab ek saath aate hain, isliye line jitni lambi ho sakti hai utni hai. Har insaan tab shuru karta hai jab pehle wala khatam karta hai. Ye "pure queue" wala case hai.

```text
s = 5, arrivals 0 6 20
   0 ->  0 ->  5
   6 ->  6 -> 11
  20 -> 20 -> 25      finish 5 11 25, longest wait 0
```

**Kyun ye example?** Ulta case: har insaan counter khaali hone ke baad aata hai. Koi intezaar nahi karta, aur logon ke beech counter khaali rehta hai. Start hamesha aane ka time hai.

```text
s = 10, arrivals 0 1 50 51
   0 ->  0 -> 10
   1 -> 10 -> 20
  50 -> 50 -> 60
  51 -> 60 -> 70      finish 10 20 60 70, longest wait 9
```

**Kyun ye example?** Do jhund, aur unke beech khaali samay. Jhund ke andar log line me lagte hain; khaali samay ke baad counter ko agle insaan ka intezaar karna padta hai. Ek hi rule ko dono sambhaalne hain.

```text
s = 10, arrivals 0 0 0 100 105
waits 0 10 20 0 5      longest wait 20 (person 3, not the last)
```

**Kyun ye example?** Sabse lamba intezaar beech me hai. Jo hal sirf aakhri insaan, ya aakhri jhund, ko jaanchta hai wo galat ho jaata hai.

> **Note:** Samay wali kisi bhi kahani ke liye kaagaz par ek timeline banao: ghadi ke liye ek line, har aane par ek nishaan, aur counter par har insaan ke liye `s` lambai ki ek patti. Haath se likhna aur banana padhne se dheema hai, aur isi wajah se yaad rehta hai: khaali jagah aur overlap aankhon se dikhne lagte hain.

Haath se chalaane ke liye pehla sample lenge, `s = 4` aur aane ke times `0 1 2 10 11 25`. Isme ek line hai jo badhti hai, ek insaan jo der se line me judta hai (`10`, `11`), aur ek insaan jo khaali samay ke baad aata hai (`25`). Isme sirf chhe log hain, itne chhote ki dimaag me rakh sakein.

Kuch observations:

- Ek insaan ka start **do times me se jo baad me ho** wo hai: uske aane ka time, aur wo pal jab counter khaali hota hai.
- Counter tab khaali hota hai jab **pichhla** insaan khatam karta hai. Kyunki log kram se serve hote hain, koi pehle wala abhi bhi counter par nahi ho sakta.
- To insaan `i` ka start sirf `a[i]` aur `finish[i − 1]` par nirbhar hai. Hume kabhi aur peeche dekhne ki zaroorat nahi.
- Finish times hamesha badhte hain: har ek pichhle se kam se kam `s` zyaada hai.
- Jawab ko har aane ka time ek baar padhna hi hai, isliye hum `O(n)` se behtar nahi kar sakte.

### Brute force

Sabse seedhe tark se shuru karte hain. Insaan `i` ke liye poochho: "Counter kab tak busy hai?" Wo `i` se pehle ke sab logon ke sabse late finish time tak busy hai. To un sabko peeche mudkar dekho.

Hamare example par index 0 se shuru karte hain:

- Insaan 0: pehle koi nahi, isliye counter `0` par khaali hai. Start `max(0, 0) = 0`, finish `4`.
- Insaan 1: pehle ka sabse late finish `4` hai. Start `max(1, 4) = 4`, finish `8`.
- Insaan 2: `4, 8` me sabse late `8` hai. Start `max(2, 8) = 8`, finish `12`.
- Insaan 3: `4, 8, 12` me sabse late `12` hai. Start `12`, finish `16`.
- Insaan 4: sabse late `16`. Start `16`, finish `20`.
- Insaan 5: sabse late `20`. Start `max(25, 20) = 25`, finish `29`.

```python
for i in range(n):
    busy_until = 0
    for j in range(i):
        if finish[j] > busy_until:
            busy_until = finish[j]
    start = arrive[i] if arrive[i] > busy_until else busy_until
    finish.append(start + s)
```

Isse sahi jawab milta hai. Par har insaan ke liye ye usse pehle ke sabko padhta hai, isliye time `O(n^2)` hai. `n = 5 · 10^4` par ye lagbhag `1.25 · 10^9` kadam hain, jo ek second ki limit ke liye bahut dheema hai.

### Optimal

Lakshya kya hai? Lesson ki table kehti hai: lagbhag `10^5` tak ke `n` ke liye ek pass, `O(n)`, ka lakshya rakho. To kaunse dabbe madad kar sakte hain?

- `O(n log n)`: sorting. Par aane ke times pehle se kram me hain, aur sorting ye nahi batayegi ki counter kab khaali hai.
- `O(n)`: ek pass jahan har kadam `O(1)` ho. Iske liye ek chhoti si **state** chahiye jo hum ek insaan se agle tak le jaayein.

Hamare observations pehle hi us state ki taraf ishaara karte hain. Brute force "ab tak ka sabse late finish" dhoondhta tha, par finish times hamesha badhte hain, isliye sabse late wala bas **pichhla** wala hai. Chalo use ek variable `free` me rakhte hain: wo time jab counter agli baar khaali hoga.

To ek line me rule ek equation hai:

```text
start[i]  = max(a[i], free)
finish[i] = start[i] + s
free      = finish[i]
```

Chalo ise apne example par haath se chalaate hain, index 0 se, `free = 0` ke saath:

- `i = 0`: `a[0] = 0`, `free = 0`. `start = max(0, 0) = 0`, `finish[0] = 4`, ab `free = 4`. Intezaar `0`.
- `i = 1`: `a[1] = 1`, `free = 4`. `start = 4`, `finish[1] = 8`, `free = 8`. Intezaar `4 − 1 = 3`.
- `i = 2`: `a[2] = 2`, `free = 8`. `start = 8`, `finish[2] = 12`, `free = 12`. Intezaar `6`.
- `i = 3`: `a[3] = 10`, `free = 12`. `start = 12`, `finish[3] = 16`, `free = 16`. Intezaar `2`.
- `i = 4`: `a[4] = 11`, `free = 16`. `start = 16`, `finish[4] = 20`, `free = 20`. Intezaar `5`.
- `i = 5`: `a[5] = 25`, `free = 20`. `start = max(25, 20) = 25`, `finish[5] = 29`. Intezaar `0`.

Finish times `4 8 12 16 20 29`, aur sabse bada intezaar `6`. Ye expected output se milta hai.

`free` ko `0` se kyun shuru karein? Kyunki har aane ka time kam se kam `0` hai, `max(a[0], 0)` hamesha `a[0]` hai: pehla insaan kabhi intezaar nahi karta. Hum insaan 0 ko alag se bhi sambhaal sakte the, par ek shuruaati value loop ko sabke liye ek jaisa rakhti hai.

Ab doosra function. Har intezaar `finish[i] − a[i] − s` hai. Hum sabse bada rakhte hain, `0` se shuru karke (intezaar kabhi negative nahi hota, aur kam se kam ek insaan ke saath jawab kam se kam `0` hai).

```python
def finish_times(arrive, s):
    n = len(arrive)
    finish = [0] * n
    free = 0
    for i in range(n):
        start = max(arrive[i], free)
        finish[i] = start + s
        free = finish[i]
    return finish
```

Ab galat raaston ko dekhte hain. Teen hain, aur har ek ek asli pehli koshish hai.

**Galat raasta 1: aane ke time par shuru karna.** Bahut log pehla idea `finish[i] = a[i] + s` likhte hain. Hamare example par isse `4 5 6 14 15 29` aata hai. Insaan 2 `5` par "khatam" karta hai, par counter `4` tak insaan 1 ke saath aur phir `8` tak insaan 2 ke saath busy tha, to is insaan ko ek doosra counter serve kar raha hai jo hai hi nahi. Sabse lamba intezaar `0` aata hai. **Seekh: ek counter ka matlab hai log ek doosre par nirbhar hain; jo formula har insaan ko akela maanta hai usne ek rule kho diya.**

**Galat raasta 2: pichhle finish par shuru karna.** Agla sudhaar jo log aazmaate hain wo hai pehle ke baad sabke liye `start = finish[i − 1]`. Hamare example par ye insaan 1 se 4 tak chalta hai, aur phir insaan 5 ko `20` ka start deta hai. Par insaan 5 `25` par aata hai! Code unhe aane se paanch minute pehle serve kar deta hai. Finish times `4 8 12 16 20 24` aate hain. **Seekh: busy example par mila rule shaant example par bhi jaancho. "Dono sach hon" ka matlab `max` hai, sirf ek taraf nahi.**

**Galat raasta 3: sahi logic, `int` times.** `s = 10^9` aur `0` par teen logon ke saath finish times `10^9`, `2 × 10^9`, `3 × 10^9` hain. Pehle do `int` me aate hain; teesra Java me ghoomkar `−1294967296` ban jaata hai. Code kaagaz par sahi hai aur machine par galat. **Seekh: har compute ki gayi value ka size jaancho. Yahan har input aata hai, par `free` aur `finish` har insaan ke saath badhte hain.**

Chalo jo mila uska recap karte hain:

1. Insaan apne aane ke time aur counter khaali hone ke time me se jo baad me ho us par shuru karta hai.
2. Counter tab khaali hota hai jab pichhla insaan khatam karta hai, isliye ek variable `free` kaafi hai.
3. Har time variable 64-bit hai.

Ye raha plan pseudocode me:

```text
free = 0
for i = 0 .. n - 1:
    start = max(a[i], free)
    finish[i] = start + s
    free = finish[i]
best = 0
for i = 0 .. n - 1:
    best = max(best, finish[i] - a[i] - s)
```

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `free` loop ke andar `finish[i]` set hone ke **baad** update hota hai? Haan.
- Kya start `max` use karta hai, taaki "aa gaya" aur "khaali" dono sach hon? Haan.
- Kya `free`, `start`, `finish` aur intezaar sab 64-bit hain? Haan, C++ me `long long`, Java me `long`.
- Kya `best` `0` se shuru hota hai, pehle intezaar ya kisi bahut bade negative number se nahi? Haan. Dono chalte hain, par `0` zyaada saaf hai.
- Kya hum finish times ek line me aur intezaar agli line me print karte hain? Haan, harness ye karta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam wo ek rule dhoondhne me tha jo busy counter aur khaali counter dono ko sambhaale.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte hue dekhte hain: har insaan ke liye aane ka time, counter ke khaali hone ka time, start, intezaar aur finish dikhta hai.

[[visual:ration-queue-dry-run]]

### Time complexity kya hai?

`finishTimes` ek pass karta hai, aur har kadam ek `max`, ek jod aur do store hai, isliye ye `O(n)` hai. `longestWait` ek aur pass hai, wo bhi `O(n)`. Milkar Time complexity `O(n)` hai, brute force ke `O(n^2)` ke muqable.

### Space complexity kya hai?

Lautaye jaane wale finish times ke array ke liye `O(n)`. Uske alawa sirf kuch variables: `free`, `start`, `best`.

### Kisi bhi output par jaldi jaanch

Kisi output par bharosa karne se pehle, kuch jaanch zyaadatar bugs pakad leti hain, sahi jawab jaane bina bhi:

- `finish[0]` `a[0] + s` hona chahiye, kyunki pehla insaan kabhi intezaar nahi karta.
- Har finish time pichhle se **kam se kam `s` zyaada** hona chahiye, kyunki counter ek samay me ek insaan ka kaam karta hai.
- Har finish time **kam se kam `a[i] + s`** hona chahiye, kyunki koi aane se pehle shuru nahi karta.
- Agar do aane ke times ke beech ka farq hamesha `s` ya zyaada hai, to har intezaar `0` hona chahiye.
- Agar sab ek hi minute par aate hain, to sabse lamba intezaar `(n − 1) × s` hona chahiye.

Doosra galat raasta teesri jaanch todta hai, aur pehla galat raasta doosri. Aisi jaanch sasti hai, aur random inputs par apna code test karne ka bhi achha tareeka hai.

### Dilchasp observations

- Brute force "ab tak ka sabse late finish" dhoondhta tha. Kyunki finish times sirf badhte hain, wo sabse late wala hamesha pichhla wala hai. **Data me ek kram ek search ko ek variable me badal sakta hai.**
- `max(a, b)` code ka tareeka hai ye kehne ka ki "jab tak dono taiyaar na hon, ruko". Yahi shakal timing ke kai problems me aati hai.
- Intezaar pehle loop ke andar `start − a[i]` ki tarah bhi nikal sakta tha. Humne do functions rakhe taaki har ek ek kaam kare, aur kyunki kahani intezaar ko `finish − arrival − s` ki tarah define karti hai.
- Counter ka khaali samay usi sikke ka doosra pehlu hai: insaan `i` se pehle wo `max(0, a[i] − free)` hai.

### Aam galtiyan

- Har insaan ko uske aane ke time par shuru karna (line nahi).
- Har insaan ko pichhle finish par shuru karna (khaali samay nahi).
- Times ko `int` me rakhna.
- `start` nikaalne se pehle `free` update kar dena, jisse har start galat value use karta hai.
- Sirf aakhri insaan ka intezaar jaanchna.

### Hamare tests kaunse edge cases jaanchte hain

Ek insaan; ek hi minute par do log; sab ek hi minute par; log jo theek tab aate hain jab counter khaali hota hai; har insaan se pehle khaali samay; beech me khaali samay ke saath do jhund; line ke beech me sabse lamba intezaar; `s = 10^9` jisme finish times `2^31 − 1` se kaafi aage; aur `5 · 10^4` log.

### Related problems

Is chapter me, `parking-fee` bhi aise times ke saath kaam karta hai jinhe kisi bhi maths se pehle ek number me badla jaata hai, aur `phone-plan-choice` type chunne se pehle sabse badi values ka guna karne ki wahi aadat use karta hai.

### Interview follow-ups

- "Har insaan ko alag time `s_i` chahiye." Wahi loop `finish[i] = start + s[i]` ke saath chalta hai.
- "Do counters hain." Ab agla khaali counter wo hai jo pehle khaali hota hai, isliye do `free` values rakho aur har baar chhoti wali chuno.
- "Counter ka kul khaali samay print karo." Har start se pehle `max(0, a[i] − free)` jodo.

**Reflection naye idea ko purane se jodta hai: pichhle chapters ka chalta maximum yahan chalta "kab khaali" time ban jaata hai, aur ek variable jo beete samay ko yaad rakhta hai us loop ki jagah le leta hai jo use baar-baar dhoondhta tha.**
