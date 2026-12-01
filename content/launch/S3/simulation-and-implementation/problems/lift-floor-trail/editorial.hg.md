## Samasya

**Ek lift level `s` se upar jaate hue shuru hoti hai. Requests `b` batches me aati hain. Har batch me wo pehle apne level par rukti hai (agar maanga ho), phir jis disha me ja rahi hai us taraf ka har level serve karti hai, paas wala pehle, phir ek baar mudti hai aur baaki serve karti hai. Disha agle batch tak jaati hai. Kul doori aur saare stops kram me print karo.**

```
Input:
5 2
3
8 2 6
4
3 1 3 7

Output:
16
6 8 2 1 3 7
```

Level 5 se upar jaate hue lift 6 aur 8 par rukti hai, mudti hai, aur 2 par rukti hai: doori 9. Ab wo neeche ja rahi hai, to batch 2 me wo pehle neeche 1 tak jaati hai, mudti hai, aur 3 aur 7 par rukti hai: doori 7. Level 3 do baar maanga gaya par 1 stop hai. Kul 16.

## Samasya samjho

Kahaani: Meera Chennai me ek simulator par lift controller test karti hai. Shaft lamba hai (levels 10^9 tak) kyunki ye simulator hai, asli building nahi. Controller ka ek fixed rule hai, aur hamara kaam use dobara chalana aur batana hai ki lift ne kya kiya. Har simulation problem ki tarah, mushkil hissa koi algorithm nahi. Mushkil hai rule ke har sentence ko theek theek follow karna.

**Statement se checklist.** Hum statement padhte hain aur har rule ko numbered step ki tarah likhte hain:

1. Bilkul shuru me lift level `s` par hai aur uski disha **upar** hai.
2. Batches 1 ke baad 1 serve hote hain. Batch tabhi shuru hota hai jab pichhla 1 poora serve ho chuka ho.
3. Batch ke andar, agar lift ka apna level maanga gaya hai, wo **pehle** wahin rukti hai. Wo stop doori me 0 jodta hai par print hota hai.
4. Jab tak batch ka koi bina serve hua level chalne ki disha me hai, lift **sabse paas** wale aise level par jaati hai aur rukti hai.
5. Jab us taraf kuch bina serve hua nahi bachta, wo mud jaati hai, aur rule 4 nayi disha me chalta rehta hai.
6. 1 batch me kai baar maanga gaya level **1** stop leta hai.
7. Disha batches ke beech reset **nahi** hoti. Wo sirf rule 5 me badalti hai.
8. Doori saare moves ke level antar ka jod hai, aur ye 2^31 - 1 se aage ja sakti hai.

Sabse zaroori shabd hain rule 4 me "sabse paas", rule 7 me "apni disha 1 batch se agle tak rakhti hai", aur rule 6 me "sirf 1 stop". Inme se har ek hamare tests me ek galat solution chhupata hai.

**Batches ke beech kya rehta hai?** Sirf 2 cheezein: wo level jahan lift khadi hai, aur uski disha. Doori aur stops ki list badhti hai, par wo kabhi nahi badalti ki lift kaise chalti hai. To jab hum code likhte hain, simulation ki "state" bahut chhoti hai.

**1 batch kitna lamba ho sakta hai?** Rule 5 kehta hai "mud jaati hai", par kya lift 1 batch ke andar do baar mud sakti hai? Nahi. Mudne ke baad wo nayi disha me chalti hai, aur har bina serve hua level ab uske aage hai. Kyun? Purani taraf ke saare levels mudne se pehle serve ho chuke the, to sirf doosri taraf ke levels bache hain, aur purani taraf se door jaate hue lift unhe kabhi paar nahi karti. To 1 batch me lift **zyaada se zyaada ek baar** mudti hai. Ye chhoti si baat tez solution ki chaabi hai.

**Limits.** Saare `k` ka jod zyaada se zyaada 8·10^4 hai, aur levels 10^9 tak jaate hain. 1 move lagbhag 10^9 levels ka ho sakta hai. 8·10^4 stops ke saath kul doori lagbhag 8·10^4 · 10^9 = 8·10^13 ho sakti hai. 32-bit `int` 2147483647 par ruk jaata hai, lagbhag 2.1·10^9. To 3 lambe trips use overflow karne ke liye kaafi hain, aur hamara doosra sample theek yahi karta hai.

> **Note:** Jab bahut saari values ka jod 2·10^9 se aage badh sakta ho, to shuru se C++ me `long long` aur Java me `long` use karo. "Zaroorat padegi ya nahi, dekhte hain" ka intezaar mat karo. Ek jaldi ka andaaza, terms ki ginti guna sabse badi term, tumhe ek bhi line likhne se pehle bata deta hai.

Hal ka dhaancha:

```
read s, b -> for each batch: order its stops by the rules, walk them -> print distance, stops
```

## Hal tak pahuncho

**State.** Kuch bhi likhne se pehle hum naam dete hain ki program kya rakhta hai:

- `pos`: wo level jahan lift abhi khadi hai.
- `direction`: upar ke liye `+1`, neeche ke liye `-1`.
- `dist`: ab tak ki kul doori, ek 64-bit number.
- `stops`: ab tak ke stops ki list, print karne ke liye.

1 batch ke andar hume batch ke levels bhi chahiye, par batch khatam hote hi wo bhula diye jaate hain.

Chalo examples haath se chalate hain.

**Example 1:** upar wala sample.

**Kyun ye example?** Ye disha ka aage jaana aur repeats test karta hai. Batch 1 5 se shuru hota hai, upar jaate hue. Rule 3: level 5 maanga nahi gaya. Rule 4: 5 ke upar 6 aur 8 hain; paas wala pehle, lift 6 par, phir 8 par rukti hai. Upar kuch nahi bacha, to rule 5 use modta hai. Phir rule 4, neeche jaate hue: level 2. Doori 1 + 2 + 6 = 9 hai. Batch khatam hota hai jab lift 2 par hai, **neeche jaate hue**. Batch 2 3, 1, 3 aur 7 maangta hai. Rule 6: ye 3 alag levels hain, 1, 3 aur 7. Lift neeche ja rahi hai, aur level 1 2 ke neeche hai, to wo pehle 1 par rukti hai. Phir wo mudti hai aur 3 aur 7 par rukti hai. Doori 1 + 2 + 4 = 7 hai. Kul 16. Agar lift apni disha "bhool" jaati aur batch 2 upar jaate hue shuru karti, to wo 2 → 3 → 7 → 1 jaati, doori 1 + 4 + 6 = 11, aur kul 20 hota.

**Example 2:** `s = 1`, batches `[1]`, `[1000000000]`, `[1]`, `[1000000000, 1000000000]` → doori `2999999997`, stops `1 1000000000 1 1000000000`.

**Kyun ye example?** Isme lift ke apne level par ek stop hai aur ek doori jo `int` me fit nahi hoti. Batch 1 level 1 maangta hai, jahan lift khadi hai: 0 doori wala stop (rule 3). Phir 999999999 levels ke 3 trips. 3 · 999999999 = 2999999997, jo 2147483647 se bada hai. `int` ghoom jaata aur -1294967299 print karta. Aakhri batch bhi 10^9 do baar maangta hai: phir bhi 1 stop.

**Example 3:** `s = 10`, batches `[12, 9, 15, 11]` aur `[20, 5]` → doori `30`, stops `11 12 15 9 5 20`.

**Kyun ye example?** Ye dono taraf "paas wala pehle" dikhata hai. 10 se upar jaate hue, upar ke levels 11, 12 aur 15 hain, isi kram me serve hote hain; phir lift mudti hai aur 9 serve karti hai. Doori 1 + 1 + 3 + 6 = 11. Lift batch 1 9 par khatam karti hai, neeche jaate hue. Batch 2 me 5 neeche aur 20 upar hai. Neeche jaate hue wo pehle 5 serve karti hai, phir 20 ke liye mudti hai: 4 + 15 = 19. Kul 30.

**Corner cases**, kisi bhi code se pehle:

- Batch jo sirf abhi ka level maangta hai: 1 stop, doori 0, disha wahi.
- Ek hi level kai batches me: **har batch me** 1 stop, kyunki har batch alag serve hota hai.
- Batch jo poora lift ke peeche hai: wo turant mudti hai, pehle move par.
- Batch jo poora aage hai: koi mudna nahi, disha wahi rehti hai.
- Level 10^9 par upar jaati lift: uske upar kuch ho hi nahi sakta, to pehle neeche wale move par mudti hai.
- Dono taraf repeats: stops plan karne se pehle unhe hatao.

### Brute force

Sabse shabdik program rules 3 se 5 ko 1 step ek baar me follow karta hai. Wo batch ke bina serve hue levels ek set me rakhta hai. Har step par wo check karta hai: kya abhi ka level set me hai? Agar haan, ruko. Warna har bina serve hue level ko dekho, aage wale rakho, aur sabse paas wale par jao. Agar aage koi nahi, mudo.

```
pending = set of the batch's levels
while pending is not empty:
    if pos in pending: stop at pos; remove it
    else:
        ahead = levels in pending in the direction of travel
        if ahead is empty: direction = -direction
        else: v = nearest in ahead; dist += |v - pos|; pos = v; stop; remove v
```

Ye sahi hai, kyunki ye shabd-ba-shabd checklist hai, aur set repeats sambhaal leta hai. Par har step poora set scan karta hai. `k` levels wala batch lagbhag `k^2 / 2` steps leta hai. 8·10^4 levels ke 1 batch ke liye ye lagbhag 3·10^9 steps hain, bahut dheema. Hum ise sirf chhote tests ke checker ki tarah rakhte hain.

### Optimal

Brute force jo stops ka kram banata hai use dekho. Humne dikhaya ki lift har batch me zyaada se zyaada ek baar mudti hai. To 1 batch ke stops hamesha 3 groups me aate hain:

1. Abhi ka level, agar maanga gaya ho.
2. Jis taraf lift ja rahi hai us taraf ka har maanga gaya level, **paas wala pehle**.
3. Doosri taraf ka har maanga gaya level, **paas wala pehle**.

Agar hum batch ke levels sort karein aur repeats hata dein, to saare 3 groups padhna aasaan hai. `direction = +1` ke saath group 2 `pos` ke upar ke levels badhte kram me hai, aur group 3 `pos` ke neeche ke levels ghatte kram me. `direction = -1` ke saath 2 groups jagah badal lete hain.

Phir hum stops is kram me chalte hain. Har stop `v` ke liye:

```
if (v - pos) * direction < 0: direction = -direction     # the 1 turn of rule 5
dist += |v - pos|
pos = v
stops.append(v)
```

Mudne ka test `(v - pos) * direction < 0` kyun hai? Product theek tab negative hai jab move abhi ki disha ke ulta jaata hai. Ye sirf group 3 ke pehle stop par hota hai, jo theek wahi pal hai jab rule 5 lift ko modta hai. Abhi ke level par stop me `v - pos = 0` hai, to product 0 hai aur kuch nahi mudta. Ye rule 3 se milta hai. Aur jab group 3 khaali ho, disha ko kabhi chhua nahi jaata, jo rule 7 se milta hai: lift usi taraf chalti rehti hai jidhar ja rahi thi.

Kya ye sach me brute force jaisa hi hai? Rule 4 kehta hai "aage ka sabse paas wala bina serve hua level". Jab lift aage ke sabse paas wale level par rukti hai, to aage ka agla sabse paas wala level sorted kram me agla 1 hai. To group 2 ko sorted kram me chalna theek "paas wala pehle, baar baar" hai. Mudne ke baad yahi tark group 3 par chalta hai.

**Galat mod 1: har batch upar jaate hue shuru karna.** Batch ko ek alag function ki tarah likhna lalchaata hai jo "naye sire se shuru" ho: upar `direction = 1`. Tab har batch poori problem ki chhoti copy lagta hai. **Lekin ye galat jawab deta hai!** Statement kehta hai disha aage jaati hai. Example 1 me lift batch 1 level 2 par neeche jaate hue khatam karti hai. Asli lift pehle neeche 1 tak jaati hai; galat program pehle upar 3 aur 7 tak jaata hai aur 1 par waapas aata hai. Ye 16 ki jagah 20 print karta hai. Fix hai `direction` ko batch loop ke bahar rakhna aur kabhi reset na karna.

**Galat mod 2: `int` doori.** Example 2 hi ise tod deta hai: 2999999997 fit nahi hota, aur `int` -1294967299 print karta hai. Level values khud `int` me fit hoti hain, isliye ye bug chhootna aasaan hai: har akela move theek hai, sirf jod overflow hota hai. C++ me `long long dist = 0;` aur `llabs(v - pos)`. Java me `long dist = 0;`. C++ me dhyaan do: agar `v` aur `pos` `int` hain, to `v - pos` `int` me banta hai. Yahan ye safe hai (antar 10^9 se kam hai), par levels ko bhi `long long` me rakhna rakhne layak aadat hai.

**Galat mod 3: har request ka stop.** Agar tum requests sort karo par rule 6 bhool jao, to do baar maanga gaya level 2 stops deta hai. Example 1 me output `6 8 2 1 3 3 7` ban jaata hai. Doori phir bhi sahi hai (3 par doosra stop 0 ka move hai), isliye ye bug chaalaak hai: sirf stops ki list galat hai. Sort karte hi repeats hatao: C++ me `unique` plus `erase`, Java me pichhle element se check, Python me `set`.

> **Note:** Har galat mod checklist ka theek 1 rule chhodta hai: rule 7, rule 8 aur rule 6. Simulation submit karne se pehle checklist phir padho aur har rule ke liye code ki wo line dikhao jo use sambhaalti hai. Jis rule ki koi code line nahi, wo bug hai.

**C++.** `ios::sync_with_stdio(false)` ke baad `cin` se padho. `sort` se sort karo, `levels.erase(unique(levels.begin(), levels.end()), levels.end())` se repeats hatao. 3 groups ko ek chhote lambda `add` se 1 vector me banao jo ek hissa jodta hai. Doori `long long` hai. Output 1 `string` me banao.

**Java.** `DataInputStream` aur `readLong` helper se bytes padho. `long[]` ko `Arrays.sort` se sort karo, jo primitives par tez hai. Copy karte waqt repeats skip karo: level naya hai jab wo apne padosi se alag ho. 2 static helpers, `addAbove` aur `addBelow`, use karo taaki 2 dishaayein ek-ek baar likhi jaayein. Doori `long` hai.

## Code likho

Type karne se pehle check karo:

- Kya `direction` batch loop se **pehle** ek baar upar set hota hai?
- Kya repeats har batch ke andar hatte hain, par batches ke **beech nahi**?
- Kya abhi ka level sabse pehle serve hota hai?
- Kya doori 64-bit variable hai?

[[code-tabs]]

Saare 5 versions har batch ke liye ek hi kaam karte hain: sort, repeats hatao, kram banao (yahin, phir aage wali taraf paas wale pehle, phir doosri taraf paas wale pehle), aur use chalo. Har step par disha palat jaati hai agar move uske ulta ho, doori badhti hai, aur stop record hota hai. Ant me doori aur stops print hote hain, stops 1 line par.

## Jaancho aur seekho

Chalo Python version ko sample 1 par dekhte hain.

[[visual:lift-dry-run]]

Batch 1 me kram `6, 8, 2` hai. 6 aur 8 ke stops upar jaate hain, disha ke saath. 2 ka move neeche jaata hai, to lift pehle mudti hai, aur `direction` -1 ban jaata hai. Batch 1 ke baad `pos = 2` aur `dist = 9`. Batch 2 me kram `1, 3, 7` hai: neeche wali taraf pehle, kyunki lift neeche ja rahi hai. 1 ke stop ko mudna nahi padta. 3 ka move upar jaata hai, to lift phir mudti hai. Aakhri doori 16 hai.

Corner cases haath se:

- Batch `5 5 5 5 5` ke saath `5 1`: kram sirf `5` hai, doori 0.
- Batches `[3]` aur `[2]` ke saath `7 2`: batch 1 3 tak pahunchne ke liye neeche mudta hai; batch 2 neeche 2 tak jaata rehta hai; doori 4 + 1 = 5, doosra mudna nahi.
- Batch `[1, 1000000000]` ke saath `1000000000 1`: pehle 10^9 par stop, phir mudo aur poora neeche jao: doori 999999999.

Phir brute force ke khilaaf stress test:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Chhote tests 1 se 12 tak ke levels use karte hain, to repeats aur abhi ke level ki requests aksar hoti hain. Hamara solution saare 300 par match hua. "Upar reset" version inme se 65 par alag tha aur "har request ka stop" version 156 par. `int` version har chhote test par match karta hai; sirf 10^9 ke paas levels wale bade tests use pakadte hain.

> **Note:** Chhote numbers wala stress test overflow nahi pakad sakta. Jaan boojh kar kam se kam 1 bada test jodo, jahan jawab saaf 2^31 se upar ho: yahan, ek lift jo level 1 aur level 10^9 ke beech baar baar chalti hai.

**Time complexity:** O(sum of `k log k`). Har batch ek baar sort hota hai, aur har stop ek baar chala jaata hai.

**Space complexity:** jo stops hum print karte hain unke liye O(sum of `k`).

Dilchasp baatein:

- **Code se pehle shape saabit karo.** "Lift har batch me zyaada se zyaada ek baar mudti hai" ne step by step search ko 3 sorted groups me badal diya.
- **State 2 numbers hai.** Batches ke beech sirf level aur disha jaate hain. Ye dekh lena rule 7 ko bhoolna mushkil bana deta hai.
- **Sign test cases se saaf hai.** `(v - pos) * direction < 0` upar jaana, neeche jaana aur khade rehna 1 line me cover karta hai.

Humne kaise test kiya:

- Brute force ne bahut repeats wale chhote batches check kiye.
- Lift ke peeche shuru hone wale batches "upar reset" bug pakadte hain.
- Level 1 aur level 10^9 ke beech zigzag `int` doori pakadta hai.
- Repeats se bhare batches "har request ka stop" bug pakadte hain.
- 1 level ke 8·10^4 batches, aur 8·10^4 levels ka 1 batch, speed check karte hain.

Aam galtiyan:

- Har batch ki shuruaat me disha reset karna.
- Doori `int` me jodna.
- Har level ki jagah har request ka 1 stop print karna.
- Lift ke apne level ka stop chhod dena.
- Doosri taraf ko paas wale pehle ki jagah door wale pehle serve karna.

Is chapter ke related problems: `parking-gate-log` (events ke sakht kram se chalne wala ek aur simulation) aur `bus-route-load` (ek gaadi jo line par chalti hai aur running total rakhti hai).

Interview follow-ups:

- **Agar lift chalte waqt nayi requests aa sakti hon to?** Tab batches kaafi nahi; 2 sorted sets rakho (lift ke upar aur neeche) aur har stop ke baad aage ka sabse paas wala level chuno. C++ me `set` ya Java me `TreeSet` ye O(`log n`) me deta hai.
- **Agar lift sakhti se aane ke kram me serve kare to?** Tab sort ki zaroorat nahi; requests jaise di hain waise chalo aur dooriyan jodo. Ye aasaan hai aur aam taur par bahut lamba.
- **Agar hume time bhi chahiye, har level ke liye 1 second aur har stop ke liye 5 seconds?** Usi 64-bit total me har stop ke liye `5` jodo; stops ka kram nahi badalta.
- **Agar 2 lifts hon to?** Tab ek rule batana hoga ki har request kaun si lift legi, jaise "uski taraf aati sabse paas wali lift", aur hum dono lifts ko unki apni state ke saath simulate karte hain.

**Revision card:** batches ke beech state: level aur disha (upar se shuru). Har batch: sort, repeats hatao, phir yahin, aage wali taraf paas wale pehle, doosri taraf paas wale pehle. Ulta move par disha palto; har move ko 64-bit doori me jodo. Jaal: disha reset karna, `int` doori, har request ka 1 stop.

**Dhoondho ki rounds ke beech kya aage jaata hai, use loop ke bahar rakho, aur 64-bit total ko moves jodne do.**
