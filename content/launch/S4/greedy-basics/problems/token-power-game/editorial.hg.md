## Samasya

**Arjun `E` energy aur 0 points ke saath shuru karta hai. `n` cards me se har ek, numbers `a[i]` ke saath, zyada se zyada ek baar use ho sakta hai: face up (`a[i]` energy do, 1 point pao) ya face down (1 point khoo, `a[i]` energy pao). Wo kabhi bhi ruk sakta hai. Rukte waqt uske zyada se zyada kitne points ho sakte hain, wo print karo.**

```
Input:
6 50
80 20 200 30 90 60

Output:
3
```

20 aur 30 face up khelo: energy 0, 2 points. 200 face down karo: energy 200, 1 point. 60 aur 80 face up khelo: energy 60, 3 points. Aakhri card, 90, bahut mehenga hai, aur use face down karna sirf ek point khoega, to Arjun 3 par ruk jaata hai.

## Samasya samjho

Turant code par mat koodo. Ye 2 tarah ki moves wala ek chhota game hai, to chalo bilkul theek se dekhte hain ki har move kya karti hai aur use kya chahiye.

- **Face up matlab point khareedna.** Isse kam se kam `a[i]` energy chahiye (barabar kaafi hai). Energy `a[i]` ghat-ti hai, points 1 badhte hain.
- **Face down matlab point bechna.** Isse kam se kam 1 point chahiye. Points 1 ghat-te hain, energy `a[i]` badhti hai.
- **Har card zyada se zyada ek baar use hota hai,** kisi bhi tareeke se, aur bahut se cards unused reh sakte hain.
- **Order hamara hai.** Hum cards ko input ke order me lene ke liye majboor nahi.
- **Hum kisi bhi pal ruk sakte hain,** to jawab points ki wo **sabse oonchi** ginti hai jo hum kabhi bhi rakh sakein, kisi tay ginti ki moves ke baad ke points nahi.

Akeli face-down move cheezein sirf bigaadti hai: ek point lagta hai. Ye sirf baad ki face-up moves ke liye energy laane ke tareeke ke roop me kaam ki hai. Yahi khinchaav, "abhi ek point khoo kar baad me zyada pao", poora problem hai.

> **Note:** Interview me poochho "jawab end ka score hai, ya kisi bhi samay ka sabse achha score?" aur "kya mujhe har card use karna hai?". Yahan hum kabhi bhi ruk sakte hain aur cards unused chhod sakte hain, to jawab dekha gaya sabse achha score hai. Ise galat samajhna sahi algorithm ko galat jawab bana deta hai, jaisa neeche ki ek galti dikhati hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, E and the cards -> choose an order of moves -> print the best points seen
```

### Input ke sawaal

- Kitne cards? **1 se 2 · 10^5 tak.**
- Shuru me kitni energy? **0 se 10^9 tak.** 0 ho sakti hai: tab kuch bhi nahi ho sakta, kyunki hum 0 points se bhi shuru karte hain.
- Card kitna bada? **1 se 10^9 tak.** Cards repeat ho sakte hain.
- Kya input sorted hai? **Nahi.**

### Output ke sawaal

- Kya print hota hai? **1 integer, sabse zyada points.**
- Sabse chhota jawab kya hai? **0,** jab energy har card se kam ho.
- Sabse bada jawab kya hai? **`n`,** jab energy har card ka daam chuka de.
- Kya energy `int` ko overflow kar sakti hai? Dekho energy kab badhti hai: sirf face-down move se, aur wo hum sirf atakne par karenge, yaani jab energy bache hue sabse saste card se kam ho. Tab wo zyada se zyada `10^9` badhti hai, to lagbhag `2 · 10^9` se neeche rehti hai, `2^31 - 1 = 2,147,483,647` se theek neeche. Ye aaraam ke liye bahut paas hai, aur algorithm par depend karta hai, to reference solutions energy ko phir bhi **64 bits** me rakhte hain. Iska kuch kharcha nahi.

Ab hume task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch games haath se khelte hain.

**Example 1:** energy 50, cards `80 20 200 30 90 60` → `3`.

**Kyun ye example?** Sabse achhe score tak pahunchne ke liye isme face-down move chahiye: uske bina Arjun 2 points par atak jaata hai. Ye ek aise card par khatam hota hai jise **chhoona nahi** chahiye. 6 cards me poori kahani.

**Example 2:** energy 0, cards `5 10 15` → `0`.

**Kyun ye example?** Kuch nahi kiya ja sakta. Face-up move ke liye energy nahi, face-down move ke liye point nahi. Jawab 0 jaanchta hai ki hal bina points ke "bechta" nahi.

**Example 3:** energy 150, cards `200 100` → `1`.

**Kyun ye example?** 100 khelne ke baad Arjun 1 point aur 1 bache card ke saath atak jaata hai. Us card ko face down karna energy deta hai, par use kharchne ko kuch nahi bachta, aur score 0 par gir jaata hai. Jo hal apne loop ke end ka score print karta hai wo yahan 0 print karta hai.

**Example 4:** energy 1, cards `1 1000000000 1 1 1 1` → `4`.

**Kyun ye example?** 1 bahut bada card face down me face up se kahin zyada keemat ka hai. Ek 1 face up khelo (energy 0, 1 point), bada card face down karo (energy `10^9`, 0 points), aur phir baaki chaar 1 khelo: 4 points.

Chalo index 0 se shuru karte hain aur Example 1 haath se karte hain, pehle seedhi moves aazmaate hue.

- Input order me cards `80 20 200 30 90 60` hain. Energy 50 ke saath hum 80 nahi khel sakte. Par order chunne ke liye hum azaad hain, to sabse sasta card dhoondhte hain: 20. Use khelo: energy 30, 1 point.
- Agla sabse sasta 30 hai. Use khelo: energy 0, 2 points.
- Agla sabse sasta 60 hai, par energy 0 hai. Hum atak gaye. Hamare paas 2 points hain, to hum ek card face down kar sakte hain. Kaunsa? Jo sabse zyada energy de: 200. Energy 200, 1 point.
- 60 khelo: energy 140, 2 points. 80 khelo: energy 60, 3 points.
- Bacha: 90. Energy 60 kaafi nahi. 90 face down karna energy 150 aur 2 points dega, par tab khelne ko koi card nahi bachega. To hum ruk jaate hain. Sabse achha: 3.

Observations:

- **Input ka order maayne nahi rakhta; values rakhti hain.** Order hum chunte hain, to cards sort karna hume kuch nahi khota aur sab kuch bata deta hai.
- **Card face up khelne ke liye sabse sasta best hai.** Wo sabse kam energy leta hai aur wahi 1 point deta hai.
- **Card face down karne ke liye sabse mehenga best hai.** Wo khoye gaye usi 1 point ke badle sabse zyada energy deta hai.
- **Face-down move sirf atakne par samajh me aati hai,** aur sirf tab jab uske baad khelne ko card bache. Sabse mehenga card face down karne ke baad energy kam se kam us card ki value hai, jo sabse saste card ki value se kam nahi, to hum turant sabse sasta card khel sakte hain.
- **Jawab dekha gaya sabse achha score hai,** kyunki aakhri moves score ghata sakti hain.

### Ek lalchane wala greedy aur uska counter-example

**Lalchane wala greedy: "kabhi card face down mat karo."** Face-down move ek point khoti hai, aur hume points chahiye, to kabhi kyun karein? Cards sort karo aur jab tak energy chale sabse saste face up khelo.

Example 1 par: 20 aur 30 khelo (energy 0, 2 points), aur phir 60 pahunch se bahar. Ye 2 print karta hai. **Lekin ye galat jawab hai!** 200 ko face down karna 1 point khota hai aur 60 aur 80 ka daam chukata hai, jo 2 dilaate hain. Jawab 3 hai. **Seekh: jo move akele buri hai wo ek jodi ke hisse ke roop me achhi ho sakti hai. Kisi move ko khaarij karne se pehle poochho ki wo aage kya mumkin banati hai.** Yahan jodi hai "sabse mehenga down, phir sabse sasta up": points wahi rehte hain, aur energy `dearest - cheapest` badalti hai, jo kabhi negative nahi. Atakne par yahi jodi aage badhaati hai.

**Doosri galti: end ka score print karna.** Maano hum sahi moves likhte hain par "sirf agar card bache" wala hissa bhool jaate hain, aur loop rukne par points print karte hain. Example 3 par: 100 khelo (1 point), 200 par atke, 200 down karo (0 points), aur koi card nahi bacha. Ye 0 print karta hai. **Lekin ye galat jawab hai!** Hum 1 point par ruk sakte hain. **Seekh: jab kabhi bhi ruk sakte ho, jawab samay par maximum hai. Ek `best` variable rakho, ya saabit karo ki aakhri state sabse achhi hai.**

**Teesri: 0 points ke saath card face down karna.** Example 2 par ek laaparwaah loop 15 bech deta hai (points -1, energy 15), phir 5 aur 10 khelta hai aur 1 point tak pahunchta hai. **Wo move kabhi allowed thi hi nahi:** points 0 se neeche nahi ja sakte. Sahi jawab 0 hai.

### Brute force

Safe tareeka hai sab kuch aazmaana. Game ki state 2 sets se poori tarah bataayi jaati hai: pehle se face up khele gaye cards aur pehle se face down kiye gaye cards. Unse energy `E - (sum of face-up cards) + (sum of face-down cards)` hai aur points `(number face up) - (number face down)`. Ek state se, har unused card face up khela ja sakta hai (agar energy allow kare) ya face down kiya ja sakta hai (agar point ho). Saari pahunchne laayak states search karo aur dekhi gayi sabse badi points ginti rakho.

```
best = 0
search from (up = {}, down = {}):
    compute energy and points of this state; best = max(best, points)
    for each unused card i:
        if energy >= a[i]: go to (up + {i}, down)
        if points >= 1:    go to (up, down + {i})
print best
```

Ye sahi hai, kyunki ye sach me har move ka har order aazmaata hai. Par har card 3 me se 1 haalat me hai (unused, up, down), to `3^n` tak states hain. 10 cards ke liye ye lagbhag 59,000 states hain, theek. 20 cards ke liye lagbhag `3.5 · 10^9`, aur `2 · 10^5` cards ke liye sochna bhi mushkil. Ye sirf chhote tests ka checker hai.

Sahi idea ka ek slow version bhi hai: neeche wali greedy moves karo, par har move se pehle saare cards scan karke sabse sasta aur sabse mehenga unused card dhoondho. Ye `n` moves tak, har ek `n` steps ki, yaani `2 · 10^5` cards ke liye `4 · 10^10` steps, 1 second ki limit se bahut upar. Ilaaj wahi hai jo bahut se greedy problems me: **ek baar sort karo, phir sabse sasta aur sabse mehenga 2 siron par hain.**

### Optimal

Cards sort karo. 2 pointers rakho: `lo` sabse saste unused card par, `hi` sabse mehenge unused card par. `score` aur `best` rakho.

1. Agar `energy >= a[lo]`: `a[lo]` face up khelo. Energy `a[lo]` ghat-ti hai, `lo` daayein jaata hai, `score` 1 badhta hai, aur `best = max(best, score)`.
2. Warna, agar `score > 0` aur `lo < hi`: `a[hi]` face down karo. Energy `a[hi]` badhti hai, `hi` baayein jaata hai, `score` 1 ghat-ta hai.
3. Warna: ruko.

Jab tak `lo <= hi` dohraao, phir `best` print karo.

Step 2 me `lo < hi` kyun? Agar `lo == hi`, to bacha akela card wahi hai jiska daam hum nahi de sakte. Use face down karna khelne ko koi card nahi chhodega, to wo sirf score ghata sakta hai. `lo < hi` ke saath, `a[hi]` face down karne ke baad energy kam se kam `a[hi] ≥ a[lo]` hai, to step 1 turant `a[lo]` khelega.

Chalo ise Example 1 par chalaate hain, sort hokar `20 30 60 80 90 200`, energy 50:

| move | lo | hi | card | energy | score | best |
|---|---|---|---|---|---|---|
| up | 0 | 5 | 20 | 30 | 1 | 1 |
| up | 1 | 5 | 30 | 0 | 2 | 2 |
| down | 2 | 5 | 200 | 200 | 1 | 2 |
| up | 2 | 4 | 60 | 140 | 2 | 2 |
| up | 3 | 4 | 80 | 60 | 3 | 3 |
| ruko | 4 | 4 | 90 > 60, aur lo = hi | | | 3 |

Jawab 3 hai. Example 3, energy 150 ke saath `100 200` par: up 100 (energy 50, score 1), phir 200 bahut mehenga hai aur `lo == hi`, to hum rukte hain: 1. Example 2 par, energy 0 5 se kam hai aur score 0 hai, to hum turant rukte hain: 0. Example 4 par, energy 1 ke saath sorted `1 1 1 1 1 1000000000`: up 1 (energy 0, score 1), down `10^9` (energy `10^9`, score 0), phir chaar baar up: 4.

**Ye sahi kyun hai? Hissa 1: sabse sasta card khelo.** Koi bhi plan lo, aur wo pal dekho jab wo card `x` face up khelta hai jabki ek sasta card `y` (`a[y] ≤ a[x]`) abhi unused hai. Us pal se **`x` aur `y` ke roles exchange karo**: abhi `y` khelo, aur baad me `x` ke saath wahi karo jo plan ne `y` ke saath kiya.

- Abhi: hum `a[y] ≤ a[x]` dete hain, to energy kam se kam plan jitni oonchi hai.
- Agar plan baad me `y` face up khelta hai, hum tab `x` face up khelte hain. Hum `a[y]` ki jagah `a[x]` dete hain, theek utna lautaate hue jitna bachaaya tha. Us pal se energy plan jaisi hi hai, aur usse pehle zyada thi.
- Agar plan baad me `y` face down karta hai, hum tab `x` face down karte hain. Hume `a[x] ≥ a[y]` milta hai, to energy sirf badhti hai.
- Agar plan kabhi `y` use nahi karta, hum bas kabhi `x` use nahi karte.

Har pal points wahi hain, aur energy kabhi kam nahi, to naye plan ki har move ab bhi allowed hai. **To koi na koi sabse achha plan hamesha sabse sasta unused card face up khelta hai.**

**Hissa 2: sabse mehenga card face down karo.** Wahi exchange, ulti taraf se: agar plan `x` face down karta hai jabki ek mehenga card `y` unused hai, to uski jagah `y` face down karo aur `x` ko `y` ka role do. Hume abhi zyada energy milti hai; agar plan baad me `y` face up khelta hai, hum sasta `x` khelte hain; agar wo baad me `y` face down karta hai, hum `x` face down karte hain aur totals mil jaate hain. Points kabhi nahi badalte aur energy kabhi kam nahi. **To koi na koi sabse achha plan hamesha sabse mehenga unused card face down karta hai.**

**Hissa 3: card sirf atakne par face down karo.** Maano plan ek card face down karta hai jabki wo sabse sasta card face up khel sakta tha. 2 moves swap karo: pehle up khelo, phir down karo. Pehle up khelna allowed hai (daam de sakte the), aur baad me down karna allowed hai (ab kam se kam 1 point hai). Dono moves ke baad state wahi hai, aur beech me score 1 kam ki jagah 1 zyada tha, to sabse achha score gir nahi sakta. Aise swaps dohraane se hume aisa plan milta hai jo cards sirf atakne par face down karta hai.

Sab milakar: ek sabse achha plan hai jo theek greedy wali moves karta hai, bas wo pehle ruk sakta hai, ya end me kuch bekaar moves kar sakta hai. Aur greedy raaste me sabse achha score record karta hai, to pehle rukna `best` se cover ho jaata hai. **To greedy ka `best` hi jawab hai.**

**"Aage hi rehta hai" wala nazariya.** Greedy ko rounds ke sequence ki tarah dekho: har face-down move ke turant baad ek face-up move aati hai. Aisi jodi score rakhti hai aur energy `a[hi] - a[lo] ≥ 0` badalti hai. To greedy sirf tab trade karta hai jab trade use ameer banaye, aur jab bhi khel sake card khelta hai. Har points ginti par, uske paas bache cards ke saath kisi bhi plan ki sabse zyada energy hai. Isi matlab me wo aage hi rehta hai.

**Moves ginna.** Greedy ki har face-down move ke turant baad ek face-up move aati hai, kyunki uske baad energy kam se kam `a[hi] ≥ a[lo]` hai aur ek card abhi bacha hai. To moves sirf 2 shakalon me aati hain: ek akela "up" (+1 point) ya ek "down, up" jodi (0 points, zyada energy). Har shakal ke baad score pehle se kabhi kam nahi. Iska ek saaf nateeja hai: **`lo < hi` guard ke saath, loop rukne par score pehle se hi sabse achha score hai**, aur `best` sirf ek safety net hai. Guard ke bina, loop ek akele "down" par khatam ho sakta hai, aur tab final score best se 1 kam hai, jo theek upar ki doosri galti ka bug hai. Ye ye bhi dikhata hai ki face-down moves zyada se zyada lagbhag `n / 2` hain, kyunki har ek apne saathi ke saath 2 cards khatam karti hai.

> **Note:** "Kaunsa item" (Hisse 1 aur 2) aur "kab" (Hissa 3) ke exchange arguments alag hain. Pehla 2 items swap karta hai; doosra 2 padosi moves swap karta hai. Bahut se greedy proofs ko dono kism chahiye. Jab apna likho, batao ki kaunsa use kar rahe ho.

**Complexity ke dabbe.** Search exponential hai; scan karne wala greedy O(n^2) hai. Behtar kya ho sakta hai? O(n log n) matlab sorting, aur sorting hi "sabse sasta aur sabse mehenga unused card dhoondho" ko 2 pointers padhne me badal deti hai. Sort ke baad har card zyada se zyada ek baar use hota hai, to loop zyada se zyada `n` baar chalta hai, har baar O(1) kaam ke saath. Kul O(n log n); input padhna pehle hi O(n) hai, aur sorting hi ek extra hai.

## Code likho

Agar table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya cards ascending sorted hain, `lo = 0` aur `hi = n - 1` ke saath?
- Kya face-up test `>=` use karta hai? Card ke theek barabar energy kaafi hai.
- Kya face-down branch ko `score > 0` aur `lo < hi` **dono** chahiye?
- Kya har face-up move ke baad `best` update hota hai, aur kya `best` print hota hai, `score` nahi?
- Kya loop tab rukta hai jab koi move mumkin nahi? `else break` ke bina wo hamesha ghoomta rahega.
- Kya energy 64-bit hai? In limits ke saath ye safe hai, par kinaare ke paas rehne ki koi wajah nahi.

**C++.**

```cpp
sort(a.begin(), a.end());
int lo = 0, hi = n - 1;   // the cheapest and the dearest card not used yet
int score = 0, best = 0;
while (lo <= hi) {
    if (power >= a[lo]) {
        power -= a[lo];
        lo++;
        score++;
        best = max(best, score);
    } else if (score > 0 && lo < hi) {
        power += a[hi];
        hi--;
        score--;
    } else {
        break;
    }
}
cout << best << "\n";
```

`power` aur cards `long long` hain. Score aur `best` zyada se zyada `n` hain, to unke liye `int` theek hai.

**Java.**

```java
Arrays.sort(a);
int lo = 0, hi = n - 1;   // the cheapest and the dearest card not used yet
int score = 0, best = 0;
while (lo <= hi) {
    if (power >= a[lo]) {
        power -= a[lo];
        lo++;
        score++;
        best = Math.max(best, score);
    } else if (score > 0 && lo < hi) {
        power += a[hi];
        hi--;
        score--;
    } else {
        break;
    }
}
System.out.println(best);
```

`a` ek `long[]` hai aur `power` ek `long`. Primitive array par `Arrays.sort` tez hai; comparator ki zaroorat nahi, kyunki hume ascending order hi chahiye.

**Brute force ke khilaaf test karo.** State search exact hai, to use 7 cards tak, 12 tak ki values aur 15 tak ki energy wale random games par greedy se compare karo. Chhoti values se ties aur "bas kaafi energy" wale cases aam ho jaate hain. Kabhi-na-becho greedy aur end-score bug dono pehle kuch darjan games me fail hote hain.

[[code-tabs]]

C version `qsort` aur ek comparison function se sort karta hai jo `(a > b) - (a < b)` lautata hai, jo kabhi overflow nahi hota. JavaScript version ek `Float64Array` sort karta hai, jo numbers ko value se compare karta hai; bina comparator ke plain array ka `sort()` unhe text ki tarah compare karega.

## Jaancho aur seekho

Chalo code ko Sample 1, energy 50 aur cards `80 20 200 30 90 60` par chalaate hain. Hum 2 pointers, energy, score aur best score dekhte hain.

[[visual:energy-cards-dry-run]]

Sorted cards 20, 30, 60, 80, 90, 200 hain. Moves hain: up 20, up 30, down 200, up 60, up 80. Phir 90 bachi 60 energy se mehenga hai, aur wo aakhri card hai, to loop rukta hai. Program 3 print karta hai.

**Time complexity:** sort ke liye O(n log n) aur loop ke liye O(n), kyunki har move 1 card khatam karti hai. `n = 2 · 10^5` ke liye ye kuch million steps hain, scan wale version ke `4 · 10^10` ke saamne.

**Space complexity:** cards ke liye O(n), aur O(1) extra.

Dilchasp observations:

- **Order chunna taakat hai.** Jab problem tumhe order chunne de, pehle sort karo aur poochho ki har move sorted list ka kaunsa sira use kare.
- **Buri move achhi jodi ka aadha hissa ho sakti hai.** "Sabse mehenga down, sabse sasta up" score rakhti hai aur kabhi energy nahi khoti. Jodiyon me sochna hi kabhi-na-becho idea ko todta hai.
- **Sorted array ke 2 sire 2 alag moves ke kaam aate hain.** Ye pairing problems wali wahi 2-pointer shakal hai: ek pointer "sabse sasta" ke liye, ek "sabse mehenga" ke liye, aur har step unme se theek ek ko hilata hai.
- **Samay par maximum ko `best` variable chahiye.** Jo loop buri move par khatam ho sakta hai use sabse achha pal yaad rakhna chahiye.
- **Guard conditions edge cases uthaati hain.** `score > 0` "bechne ko kuch nahi" sambhaalta hai; `lo < hi` "baad me khareedne ko kuch nahi" sambhaalta hai. Har guard ek sample se milta hai.

Humne kaise test kiya:

- Poore state search ne har chhota test jaancha (10 cards tak).
- Bahut se saste cards ke beech kuch bahut mehenge cards kabhi-na-becho greedy ko pakadte hain.
- 1 na-khareedne-laayak card par khatam hone wale games end ka score print karne ko pakadte hain.
- Bina energy aur ek mehenge card wala game (`0` energy, cards `1 1 10`) bina points ke bechna pakadta hai.
- Card ke theek barabar energy `>` ke khilaaf `>=` jaanchti hai.
- `2 · 10^5` cards scan wale version ko time limit se bahut aage chala dete hain.

Aam galtiyan:

- Kabhi card face down na karna.
- Sabse sasta card down karna, ya sabse mehenga card up khelna.
- Aakhri card down karna (`lo < hi` chhootna), aur phir uske baad ka score print karna.
- 0 points ke saath card down karna.
- Cards ko sorted order ki jagah input order me khelna.

Is chapter ke related problems: `kabaddi-lineup-most-wins` (dono taraf sort karo aur 2 pointers se tay karo kaunsa item kisse milta hai), `two-centre-exam-allotment` (ek sort jo tay karta hai kaunse items kis taraf jaayein, exchange se saabit) aur `chai-stall-change` (ek greedy jahan guard "kya main abhi ye chuka sakta hoon?" jawab tay karta hai).

Interview follow-ups:

- **Agar face-down move `a[i]` energy de par 2 points le to?** Tab down-up jodi ek point khoti hai. Ye tabhi faayda deti hai jab zyada face-up moves khole; seedha greedy waisa ka waisa kaam nahi karta, aur tumhe plans ko is se compare karna padta hai ki ek bikri kitne saste cards khareedti hai.
- **Agar har card ki alag up aur down values hon to?** Tab "sabse sasta" aur "sabse mehenga" same order nahi rehte, aur ek value se sort karna dono moves tay nahi karta. Isse alag idea chahiye.
- **Sirf score nahi, moves print karo.** Loop me har move record karo, aur list ko us pal par kaato jab `best` aakhri baar pahuncha.
- **Same cards aur alag shuru ki energies wale bahut se games ka jawab do.** Ek baar sort karo. Har game 2 pointers ke saath ab bhi O(n) hai; sorted cards ke prefix sums ke saath tum binary search se face-up moves ke lambe runs par kood sakte ho.
- **Agar pehli move ke baad score kam se kam 1 rehna chahiye to?** Tab down move ko `score >= 2` chahiye. Guard badlo; exchange arguments ab bhi chalte hain.

**Revision card:** sort; `lo` sabse sasta, `hi` sabse mehenga; agar `energy >= a[lo]` to up (`best` update), warna agar `score > 0` aur `lo < hi` to `a[hi]` down, warna ruko; `best` print karo; O(n log n); exchange: sabse sasta up, sabse mehenga down, down sirf atakne par.

**Jab koi move akele buri lage, use us move ke saath jodo jo wo mumkin banati hai; jo greedy sirf tab trade karta hai jab jodi use ameer chhode, wo trade se inkaar karne wale ko hara sakta hai.**
