## Samasya

**`C` seats wali ek bus khaali shuru hoti hai aur `n` stops kram se jaati hai. Stop `i` par pehle `d_i` passengers utarte hain, phir wahan intezaar kar rahe `u_i` log tab tak chadhte hain jab tak khaali seat ho; baaki agli bus ka intezaar karte hain. Har stop par kitne log nahi chadh paaye wo print karo, aur bus me kabhi bhi rahe sabse zyaada passengers.**

```
Input:
5 10
0 7
2 6
4 3
0 5
10 2

Output:
0 1 0 4 0
10
```

Stop 1: 7 chadhte hain, bus me 7. Stop 2: 2 utarte hain (5 andar), 6 me se 5 chadhte hain, 1 rukta hai. Stop 3: 4 utarte hain (6), saare 3 chadhte hain (9). Stop 4: koi nahi utarta, 5 me se sirf 1 aata hai, 4 rukte hain. Stop 5: saare 10 utarte hain, dono log chadhte hain. Stops 2 aur 4 ke baad bus bhari thi (10).

## Samasya samjho

**Statement padhna.** Ye chhota simulation hai, aur saari mushkil steps ko sahi kram me sahi numbers ke saath karna hai. Values badi hain: `C` aur har `u_i` 2·10^9 tak jaate hain, jo ab bhi 32-bit `int` me aata hai (uski sabse badi value 2147483647 hai), par aisi 2 values ka sum nahi aata.

Kahani: Lucknow ka route 47. Conductor har stop ke liye jaanna chahta hai ki kitne log sadak par chhoot gaye, aur bus kitni bhari. Kahani ke bina: ek counter `load` jo `d_i` se ghatta hai aur phir jitna aa sake utna badhta hai.

**Statement se checklist.** Rules ko numbered steps me likho:

1. Bus depot se 0 passengers ke saath shuru hoti hai.
2. Wo stops 1, 2, ..., `n` isi kram me jaati hai.
3. Stop `i` par **pehle** `d_i` passengers utarte hain. Input wada karta hai ki `d_i` andar baithe logon se zyaada nahi.
4. **Phir** intezaar kar rahe `u_i` log chadhte hain, jab tak khaali seat ho. Bus me kabhi bhi zyaada se zyaada `C` log hote hain.
5. Jo nahi aata wo stop par rehta hai. Yahi log stop `i` ka jawab hain. Wo is bus me baad me waapas nahi aate.
6. Peak kisi bhi pal bus me sabse zyaada log hai. Intezaar ke numbers 1 line par aur peak agli line par print karo.

Step 3 aur step 4 ka ek kram hai: utarna, phir chadhna. Step 4 me capacity hai. Step 6 peak maangta hai, jise program update karna bhool sakta hai.

**State.** Ek stop se doosre stop tak sirf 2 numbers aage jaate hain:

- `load`: abhi bus me kitne log hain;
- `peak`: ab tak dekha gaya sabse bada `load`.

Baaki sab (`d_i`, `u_i`, kitne chadhe, kitne ruke) 1 stop ke andar rehta hai.

> **Note:** Simulation code karne se pehle poochho "steps ke beech mujhe kya yaad rakhna hai?" Yahan 2 numbers. Jab state chhoti hai, code chhota hai, aur bugs ke chhupne ki jagah kam hai.

**`load` sabse bada kab hota hai?** Koi chadhne se pehle log utarte hain, to ek stop ke andar load pehle neeche aur phir upar jaata hai. Stop ka sabse ooncha point chadhne ke theek baad hai. To har stop ke chadhne wale step ke baad `peak` update karna kaafi hai. Agar koi kabhi nahi chadhta, peak 0 hai.

Hal ka dhaancha:

```
read n and C -> for each stop: get off, board, note who waits, update the peak -> print 2 lines
```

## Hal tak pahuncho

**Example 1:** upar wala sample, `C = 10`.

**Kyun ye example?** Isme har tarah ka stop hai. Stop 2 zaroori hai: bus 7 ke saath aati hai, aur 6 log intezaar karte hain. Agar stop 2 par utarne wale 2 passengers pehle utre, to 5 seats khaali hain, to 5 chadhte hain aur 1 rukta hai. Jo program pehle chadhne deta hai use sirf 3 khaali seats dikhti hain aur wo 3 ko rok deta hai.

**Example 2:** `C = 4`, stops `(0, 4)`, `(4, 6)`, `(1, 0)`. Jawab `0 2 0`, peak 4.

**Kyun ye example?** Stop 1 par theek 4 log theek 4 khaali seats ka intezaar karte hain. Sab aa jaate hain, koi nahi rukta. Yahin "khaali seats" ka off-by-one dikhta hai: 1 seat zyaada gino aur peak 5 ban jaata hai, jo bus ki kshamata se zyaada hai. Stop 2 par poori bus khaali hoti hai aur 6 me se 4 chadhte hain. Stop 3 par koi intezaar hi nahi karta, to jawab 0 hai.

**Example 3:** `C = 2000000000`, stops `(0, 1500000000)` aur `(0, 1000000000)`. Jawab `0 500000000`, peak 2000000000.

**Kyun ye example?** Har number `int` me aata hai. Par stop 2 par sawaal "kya sab aa jaayenge?" agar `load + u ≤ C` likha jaaye to 1500000000 aur 1000000000 judte hain. Sum, 2.5·10^9, `int` me nahi aata. C++ aur Java me sum ghoomkar negative number ban jaata hai, check kehta hai "haan, sab aa jaayenge", aur bus ka load negative ho jaata hai.

### Brute force

Sabse shabdash tareeka: logon ko ek baar me 1 hilao. Har stop par `d_i` passengers ko 1-1 karke utaaro. Phir intezaar karne waalon ko 1-1 karke chadhao, jab tak `load < C`. Jo ab bhi intezaar me hai wahi us stop ka jawab hai.

```
for each stop:
    repeat d times: load = load - 1
    waiting = u
    while waiting > 0 and load < C:
        waiting = waiting - 1
        load = load + 1
        peak = max(peak, load)
    print waiting
```

Ye statement ko shabd-dar-shabd follow karta hai, to is par bharosa aasaan hai. Par ye har insaan par 1 step leta hai, aur ek akele stop par 2·10^9 log ho sakte hain. Yaani 1 stop ke liye arabon steps. Chhote tests ke liye theek, yahan bekaar.

### Optimal

Logon ko 1-1 karke hilaane ki zaroorat nahi. Hume pata hai kitni seats khaali hain: `C − load`. To chadhne waalon ki ginti seedhe

```
board = min(u, C - load)
```

hai, aur rukne waalon ki ginti `u − board`. Dono cases is 1 line ke andar hain. Agar sab aa jaate hain, `u ≤ C − load` aur `board = u`, to koi nahi rukta. Agar nahi, to theek khaali seats bharti hain, aur `u − (C − load)` log rukte hain.

Helper ke roop me (chapter ka style: saaf naam wale chhote functions):

```
freeSeats() = C - load

for each stop i:
    load = load - d_i                  // rule 3: off first
    board = min(u_i, freeSeats())      // rule 4: as many as fit
    wait_i = u_i - board               // rule 5
    load = load + board
    peak = max(peak, load)             // rule 6
```

Har stop O(1) leta hai, to poora route O(`n`).

**Ye sahi kyun hai?** 1-1 wala brute force `load < C` rehne tak logon ko chadhaata hai, to wo ya to tab rukta hai jab koi na bache (`board = u`) ya jab `load` `C` par pahunche (chadhna shuru hote waqt `board = C − load`). Ye theek `min(u, C − load)` hai. Formula sirf ginti chhod deta hai.

Example 1 par jaancho. Stop 1: `load` 0, `board = min(7, 10) = 7`, ruke 0, `load` 7, peak 7. Stop 2: `load` 7 − 2 = 5, `board = min(6, 5) = 5`, ruka 1, `load` 10, peak 10. Stop 3: `load` 6, `board = min(3, 4) = 3`, ruke 0, `load` 9. Stop 4: `board = min(5, 1) = 1`, ruke 4, `load` 10. Stop 5: `load` 0, `board = min(2, 10) = 2`, ruke 0, `load` 2. Intezaar `0 1 0 4 0`, peak 10. Sahi.

Aur Example 2, `C = 4`. Stop 1: `load` 0, `board = min(4, 4) = 4`, koi nahi rukta, `load` 4, peak 4. Stop 2: saare 4 utarte hain, `load` 0, `board = min(6, 4) = 4`, 2 rukte hain, `load` 4. Stop 3: 1 utarta hai, `load` 3, `board = min(0, 1) = 0`, koi nahi rukta. Intezaar `0 2 0`, peak 4. Peak kabhi `C` se aage nahi jaata, jaisa hona chahiye.

Is formula ke saath ek muft self-check milta hai: har stop ke baad `0 ≤ load ≤ C` sach hona chahiye. Agar debug karte waqt `load` print karo aur negative number ya `C` se bada number dikhe, to neeche ke 3 galat modon me se ek tumhare code me hai.

> **Note:** "Khaali seats" `C − load` hai, `C − load + 1` nahi. Jab tum `a` se `b` tak ke numbers gino, dono shaamil, to `b − a + 1` milta hai. Par khaali seats wo hain jinke number `load + 1` se `C` tak hain, aur wo `C − (load + 1) + 1 = C − load` hai. Pakka na ho to ek chhota case try karo: 4 ki bus me 4 log hon to 0 khaali seats.

**Galat mod 1: pehle chadho, phir utro.** 2 steps ko galat kram me likhna aasaan hai, khaaskar jab input line `d` aur `u` ek saath deti hai. **Lekin ye galat jawab deta hai!** Example 1 me stop 2 par bus me abhi bhi 7 hain, to 6 me se sirf 3 chadhte hain aur 3 rukte hain. Statement ne kaha tha ki jaane wale 2 pehle jagah banate hain. Jawab `0 1 ...` ki jagah `0 3 ...` ban jaata hai.

**Galat mod 2: 1 seat zyaada.** `board = min(u, C − load + 1)` likhna range ke dono sire ginne se aata hai. Jab bheed chhoti ho to ye sahi hai, aur theek tab galat jab bus bhar jaati hai. Example 2 par ye 4 ki bus me 5 log ghusa deta hai. Is bug ka achcha nishaan: print hua peak `C` se bada hai, jo namumkin hai.

**Galat mod 3: `int` ka sum.** Check ko `int` variables ke saath `if (load + u <= C)` likhna. Har value `int` me aati hai, to code surakshit lagta hai, aur har chhota test paas karta hai. Example 3 par `load + u` 2.5·10^9 hai, jo C++ aur Java me ghoomkar negative ban jaata hai, to check paas hota hai, sab chadhte hain, aur load khud ghoom jaata hai. Hamare tests me aise stops hain jahan `load + u` lagbhag 4·10^9 tak jaata hai.

Asal me hota kya hai? 32-bit `int` sirf aakhri 32 binary digits rakhta hai, to nateeja 2^32, lagbhag 4.29·10^9, ke modulo liya jaata hai, aur 2147483647 se upar kuch bhi negative padha jaata hai. 2500000000 ban jaata hai 2500000000 − 4294967296 = −1794967296. Java ye har baar chupchaap karta hai. C++ me signed overflow aur bhi bura hai: ye undefined behaviour hai, to compiler maan sakta hai ki ye kabhi nahi hota aur koi bhi nateeja de sakta hai. Dono tarah program bina kisi error message ke kachra print karta hai.

2 saaf fixes hain. `load`, `C`, `u` aur nateeje ke liye 64-bit numbers (C++ me `long long`, Java me `long`) use karo. Ya sum se bacho: `u` ko `C − load` se milao, 2 non-negative values ka antar jo zyaada se zyaada `C` hai. Hamare references dono karte hain: 64-bit variables aur `min(u, C − load)` roop.

**C++.** `C`, `d` aur `u` ko `long long` me padho. Hamara helper ek lambda hai jo maujooda state padhta hai: `auto freeSeats = [&]() { return cap - load; };`. Reference se capture karo (`[&]`), taaki wo har stop par naya `load` dekhe; value se capture karne wala lambda (`[=]`) banne ke pal ka load rakh leta. Jawab 1 `string` me ikattha karo aur ek baar print karo.

**Java.** `load` aur `cap` ko static `long` fields banao, aur `static long freeSeats()` unhe padhta hai. 2 numbers ki 4·10^4 lines tak chhota input hai, phir bhi hum tez padhte hain: hamara reference ek chhote `readLong` helper se khud bytes padhta hai. `StringTokenizer` ke saath `BufferedReader` bhi utna hi achcha hai. `Scanner` kabhi nahi.

**Python aur JavaScript.** Python integers overflow nahi hote. JavaScript me yahan har value 2^53 se neeche hai, to saadhe numbers exact hain.

**Output format.** Intezaar ke numbers 1 line par ek-ek space ke saath, aur peak apni line par. Line ko string me banao aur sirf numbers ke beech space jodo, ya list ko `" "` se join karo. Zyaadatar judges line ke aakhir ki space maaf karte hain, par 2 chipke numbers, ya pehli line par peak, wrong answers hain.

**Corner cases.**

- Kisi stop par koi intezaar nahi karta: `u_i = 0`, jawab 0.
- Theek utne log jitni khaali seats: sab chadhte hain, bus ab bhari hai.
- Sab utar jaate hain: `d_i` load ke barabar, chadhne se pehle bus khaali.
- `C = 1`: bus ek baar me 1 insaan rakhti hai.
- Koi kabhi nahi chadhta: peak 0.
- Sabse badi values: `C = 2·10^9`, 2·10^9 ki bheed, 4·10^9 ke paas ke sums.

## Code likho

Type karne se pehle checklist se milao:

- Kya `load` 0 se shuru hota hai?
- Kya `d_i` chadhne se **pehle** ghataaya gaya?
- Kya khaali seats `C − load` hain, bina `+ 1` ke?
- Kya peak har stop par chadhne ke baad update hota hai?
- Kya har variable jo kisi sum se mil sakta hai 64-bit hai?

[[code-tabs]]

Saare 5 versions har stop par wahi 5 lines chalaate hain: `d_i` ghatao, `board = min(u_i, C − load)` nikaalo, `u_i − board` likho, `board` ko `load` me jodo, aur peak update karo. Intezaar ke numbers 1 line par spaces ke saath jaate hain, aur peak agli line par.

## Jaancho aur seekho

Chalo Python version ko sample 1 par dekhte hain.

[[visual:bus-dry-run]]

Har stop par pehla frame logon ke utarne ke baad ki bus dikhata hai, aur doosra dikhata hai kaun chadha aur kaun chhoot gaya. Stop 2 par chadhne se pehle load 7 se 5 par girta hai, isiliye 6 me se 5 chadhte hain. Stop 4 par sirf 1 seat khaali hai, to 4 log rukte hain. Peak stop 2 par 10 tak pahunchta hai aur wahin rehta hai.

Corner cases haath se:

- `C = 1`, 1 stop `(0, 0)`: koi nahi chadhta, intezaar `0`, peak 0.
- `C = 1`, 1 stop `(0, 5)`: 1 chadhta hai, 4 rukte hain, peak 1.
- `C = 5`, stops `(0, 5)`, `(5, 5)`, `(5, 5)`: har baar sab aa jaate hain, intezaar `0 0 0`, peak 5.
- `C = 2000000000`, `(0, 2000000000)`: sab aa jaate hain, peak 2000000000.

Phir chhoti buses par 1-1 wale version ke khilaaf stress test:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Chhoti buses me 1 se 10 seats aur 12 tak ki bheed hai, to wo baar-baar bharti hain. Hamara solution saare 300 par mila. Pehle-chadho version unme se 235 par alag nikla aur extra-seat version 260 par. `int` version saare 300 par mila: uske bug ko 2·10^9 ke paas ke numbers chahiye, jahan chhote tests kabhi nahi pahunchte. Isiliye hum use bade tests par bhi chalaate hain. Hamare bundle ka `brute.py` logon ko 1-1 karke hilaane ki jagah wahi rules `if` aur `else` aur Python ke asimit integers se likhta hai, to wo badi bheed wale samples bhi jaanch sakta hai.

> **Note:** Chhote numbers wala stress test kabhi overflow nahi dhoondh sakta. Kam se kam 1 haath se bana test rakho jisme constraints ki sabse badi values hon, aur pakka karo ki usme koi sum ya product 2^31 se aage jaaye.

**Time complexity:** O(`n`): har stop par fixed kaam.

**Space complexity:** O(`n`) output line ke liye; state khud 2 numbers hai.

Dilchasp baatein:

- **Step ke andar kram.** Chadhne se pehle utarna har us stop par jawab badalta hai jahan bus bhari hai.
- **Loop ki jagah formula.** `min(u, C − load)` "jagah rehne tak 1-1 karke chadhao" ki jagah leta hai.
- **Surakshit values, asurakshit sums.** Har input `int` me aata hai; mushkil tab shuru hoti hai jab unme se 2 jodte hain.

Humne kaise test kiya:

- 1-1 wale brute force ne chhoti buses jaanchi.
- Jahan bus bhari ho aur log utren, wo stops "pehle chadho" ko pakadte hain.
- Khaali seats ke barabar bheed extra seat ko pakadti hai.
- 2·10^9 ke paas ki capacities aur bheed `int` sum ko pakadti hain.

Aam galtiyan:

- Utarne se pehle chadhna.
- `C − load + 1` khaali seats ginna.
- 2·10^9 ke paas ki 2 values ko `int` me jodna.
- Peak bhoolna, ya chadhne se pehle update karna.
- Peak ko intezaar ke numbers wali line par print karna.

Is chapter ke related problems: `lift-floor-trail` (ek aur gaadi jo stops ki fixed list follow karti hai) aur `tank-fill-schedule` (ek level jo seema ke saath upar-neeche hota hai).

Interview follow-ups:

- **Agar bus me `C` seats aur `S` khade hone ki jagah ho, aur log jab ho sake seat lete hon to?** 2 counters rakho, baithe aur khade. Chadhna pehle khaali seats bharta hai, phir khaali khade hone ki jagah. Utarne ke liye statement ko batana hoga kaun jaata hai: baithe ya khade passengers. Simulation utna hi exact hai jitne uske rules, to ye pehla sawaal hai jo poochhna chahiye.
- **Agar 1 ke baad doosri `k` buses ek hi route par hon to?** Har bus ke liye ek baar simulation chalao; stop `i` par rukne wale log agli bus ke liye `u_i` ban jaate hain. Ye O(`n · k`) hai.
- **Agar poore route par chhoote logon ki kul ginti chahiye to?** Intezaar ke numbers jodo. 4·10^4 stops aur har ek par 2·10^9 tak rukne wale logon ke saath kul 8·10^13 tak pahunch sakta hai, `int` se bahut aage. To sum ko bhi `long long` ya `long` chahiye, us program me bhi jahan har akeli value `int` me aati hai.
- **Agar wo stop bhi chahiye jahan peak pehli baar hua?** Index tab yaad rakho jab `load` `peak` se strictly bada ho; usi load wala baad ka stop use nahi badalta.

**Revision card:** state `load` aur `peak` hai. Har stop par: `load −= d`, `board = min(u, C − load)`, intezaar `u − board`, `load += board`, `peak = max(peak, load)`. O(`n`). Jaal: utarne se pehle chadhna, `C − load + 1`, `load + u` ka `int` overflow.

**Rules ka kram likho, sirf zaroori state rakho, aur jaise hi 2 badi values milen, 64-bit numbers use karo.**
