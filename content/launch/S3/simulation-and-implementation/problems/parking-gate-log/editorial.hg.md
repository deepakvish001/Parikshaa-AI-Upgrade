## Samasya

**Ek parking me `c` spaces hain. Ek register `q` events kram me likhta hai: `A t` (nayi car second `t` par aati hai) ya `L x t` (car `x` second `t` par chali jaati hai). Rules follow karo aur har car ke liye wo second print karo jab use space mili, ya `-1` agar kabhi nahi mili.**

```
Input:
2 9
A 1
A 2
A 2
A 3
L 1 5
A 5
L 3 6
L 2 8
L 4 9

Output:
1
2
5
6
8
```

Cars 1 aur 2 turant park hoti hain. Cars 3 aur 4 wait karti hain. Second 5 par car 1 jaati hai aur car 3 turant uski space le leti hai, isse pehle ki car 5 (jo usi second aati hai) le sake. Baad me car 4 second 6 par aur car 5 second 8 par park hoti hai.

## Samasya samjho

Kahaani: Pune me Tulsi Baug market ke peeche wali parking. Guard Ganesh har event register me likhta hai. Kaam hai us register ko dobara chalana aur batana ki har car ko space kab mili. Yahan koi chaalaak trick nahi hai. Poori mushkil ye hai ki statement jo kehta hai **theek wahi** karo, sahi kram me, kuch bhi bhoole bina.

Simulation problems aise hi dikhte hain. Statement lamba hota hai, aur har sentence ek rule hai. Agar tum 1 sentence chhod do, to tumhara program kisi test par galat hai, chahe baaki sab perfect ho. To pehla kaam hai statement ko checklist me badalna.

**Statement se checklist.** Hum statement sentence by sentence padhte hain aur har rule ko numbered step ki tarah likhte hain:

1. Cars ko unki `A` lines ke kram me 1, 2, 3, ... number milte hain. `L` lines ko number nahi milte.
2. `A t` par: agar koi space khaali hai, car second `t` par park hoti hai.
3. `A t` par: agar koi space khaali nahi, car waiting line ke **peeche** lag jaati hai.
4. **Parked** car ki `L x t` par: space turant, second `t` par, waiting line ke **aage** wali car ko jaati hai.
5. Parked car ki `L x t` par jab **koi wait nahi kar raha**: space khaali ho jaati hai.
6. **Waiting** car ki `L x t` par: car haar maan leti hai. Wo line chhod deti hai aur kabhi park nahi hoti. Koi space khaali nahi hoti, kyunki uske paas kabhi thi hi nahi.
7. Lines sakhti se register ke kram me handle hoti hain, 1 second ke andar bhi.
8. Jo car register khatam hone par bhi wait kar rahi hai, use kabhi space nahi mili: wo `-1` print karti hai.

Rules 6, 7 aur 8 wahi hain jo log bhool jaate hain. Inme se har ek ka ek galat solution hamare tests me hai.

**Tie rule, theek theek.** Rule 4 kehta hai "turant, usi second". Rule 7 kehta hai "register ke kram me". Dono milkar har tie tay kar dete hain. Maan lo car 1 second 5 par jaati hai aur car 5 second 5 par aati hai, aur `L` line pehle likhi hai. To `L` line pehle handle hoti hai: uski space turant waiting line ke aage wali car ko chali jaati hai. Jab `A` line aati hai, parking phir bhari hai, to car 5 wait karti hai. Agar `A` line pehle likhi hoti, to car 5 parking bhari paati aur line ke peeche lag jaati; phir `L` line space line ke aage wali car ko deti. Dono kram me, jo car pehle se wait kar rahi thi use nayi car se pehle space milti hai. Ye insaaf hai, aur ek asli guard bhi yahi karta.

**"-1" kya cover karta hai.** 2 tarah ki cars ko kabhi space nahi milti: jo car haar maan le (rule 6) aur jo car ant me bhi wait kar rahi ho (rule 8). Dono `-1` print karti hain. Statement ye 2 alag sentences me kehta hai, isliye inme se sirf 1 handle karna aasaan hai.

**Limits.** `q` zyaada se zyaada 6·10^4 hai aur seconds 10^9 tak jaate hain. Seconds 32-bit `int` me fit hote hain (10^9 < 2147483647), aur hum unhe kabhi jodte ya guna nahi karte, to yahan overflow ka khatra nahi. Hum bas register se ek second uthakar jawab me copy karte hain. Phir bhi hamara C++ aur Java code unhe `long long` aur `long` me rakhta hai, jiski koi keemat nahi.

> **Note:** Simulation problem me statement hi specification hai. Ek baar kahaani ke liye padho, phir doosri baar pen lekar, aur har rule ko number do. Jab code taiyaar ho, list par neeche chalo aur har rule ke liye code ki wo line dikhao jo use karti hai.

Hal ka dhaancha:

```
read c, q -> for each register line: apply rule 2, 3, 4, 5 or 6 -> print got[x] for every car
```

## Hal tak pahuncho

**State.** Code likhne se pehle tay karo ki program ko 2 register lines ke beech kya yaad rakhna hai. Ye raha:

- `free`: abhi kitni spaces khaali hain.
- Har car ke liye `state[x]`: `WAITING`, `PARKED` ya `GONE`.
- Har car ke liye `got[x]`: wo second jab use space mili, ya `-1`.
- Waiting line, kram me, aage wali pehle.

Bas itna. Checklist ka har rule sirf in 4 cheezon ko padhta ya badalta hai. Agar tum state ka naam le sakte ho, to code lagbhag khud likh jaata hai.

Chalo is state ke saath samples haath se chalate hain.

**Example 1:** upar wala sample, `c = 2`.

**Kyun ye example?** Isme tie hai. Car 1 second 5 par jaati hai, aur car 5 second 5 par aati hai. Chalo state follow karte hain. Pehli 4 lines ke baad: cars 1 aur 2 parked hain, `free = 0`, line `[3, 4]` hai. Line `L 1 5`: car 1 parked hai, to rule 4 lagta hai. Line ke aage car 3 hai: wo 5 par park hoti hai, line `[4]` hai. Line `A 5`: koi space khaali nahi, to car 5 line me lagti hai: `[4, 5]`. Line `L 3 6`: car 4 6 par park hoti hai. Line `L 2 8`: car 5 8 par park hoti hai. Line `L 4 9`: line khaali hai, to `free` 1 ho jaata hai. Jawab `1 2 5 6 8` hain.

**Example 2:** `c = 1`, lines `A 4`, `A 4`, `A 6`, `L 2 7`, `A 7`, `L 1 9`, `A 10` → `4 -1 9 -1 -1`.

**Kyun ye example?** Isme dono tarah ke `-1` hain. Car 1 4 par park hoti hai. Cars 2 aur 3 wait karti hain. 7 par car 2 chali jaati hai jab wo abhi wait kar rahi hai: rule 6. Kuch khaali nahi hota; car 1 ke paas ab bhi akeli space hai. Car 4 7 par aati hai aur car 3 ke peeche wait karti hai. 9 par car 1 jaati hai aur car 3 park hoti hai. Car 5 10 par aati hai aur wait karti hai. Register khatam hota hai aur cars 4 aur 5 line me hain. Car 2 ne haar maani, cars 4 aur 5 ab bhi wait kar rahi thi: saari 3 `-1` print karti hain.

**Example 3:** `c = 1`, lines `A 3`, `A 3`, `L 1 3`, `L 2 3` → `3 3`.

**Kyun ye example?** Sab kuch 1 second me hota hai. Car 1 park hoti hai, car 2 wait karti hai, car 1 jaati hai aur car 2 ko space milti hai, aur phir car 2 chali jaati hai. Aakhri line `L 2 3` hai, aur us waqt car 2 **parked** hai, waiting nahi. Jo program sochta hai "second 3 me sab ek saath hota hai" wo yahan uljhta hai. Jo program ek waqt par 1 line handle karta hai use koi dikkat nahi.

**Corner cases**, kisi bhi code se pehle:

- `c` cars ki ginti se bada: koi kabhi wait nahi karta.
- `c = 1` aur bahut cars: lambi line, zyaadatar cars `-1` par khatam ho sakti hain.
- Line ke aage wali car space khaali hone se theek pehle haar maan leti hai: space **agli** waiting car ko jaani chahiye.
- Aage ki kai cars haar maan chuki hain: sabko skip karo.
- Ek car usi second park hoti hai aur jaati hai.
- Ek hi second me ek jaana aur ek aana jab koi wait kar raha ho (Example 1).
- Parking bhari hone par haar maanna: koi space nahi aati.

### Brute force

Sabse seedha program waiting cars ko ek saadi list me rakhta hai. Jab koi car haar maanti hai, wo list me dhoondh kar use hatata hai. Jab space khaali hoti hai, wo pehla element hatata hai.

```
for each register line:
    if A: number the car; if parked count < c: park it now; else append it to waiting
    if L x:
        if x is in waiting: remove x from waiting          (rule 6)
        else: x leaves; if waiting is not empty:
                  y = waiting.pop(0); park y now           (rule 4)
```

Ye sahi hai: ye shabd-ba-shabd checklist hai. Iski keemat problem hai. `x in waiting` aur `waiting.remove(x)` har element dekhte hain, aur `pop(0)` har element ko baayen khiskata hai. 3·10^4 cars ki line aur 3·10^4 give-ups ke saath, worst case me ye lagbhag 10^9 chhote steps hain. C++ me beech se `vector::erase` ki bhi yahi keemat hai. Hamari limits par ye aksar bach jaata hai, kyunki ye moves tez memory copies hain, par ye rakhne layak aadat nahi. Hum ise sirf chhote tests ke checker ki tarah use karte hain.

### Optimal

2 chhote ideas har rule ko O(1) bana dete hain.

**Idea 1: head index wali line.** Ek array `line` rakho jisme har wo car ho jisne kabhi wait kiya, kram me, aur ek index `head`. Waiting line hai `line[head], line[head + 1], ...`. Car jodna hai `line.append(x)`. Aage wali lena hai `line[head]` aur phir `head += 1`. Kuch bhi kabhi khiskaya nahi jaata. C++ me `deque<int>` yahi kaam karta hai. Java me `head` aur `tail` ke saath `int[]` sabse tez hai.

**Idea 2: lazy removal.** Jab koi waiting car haar maanti hai, hum use line me **nahi** dhoondhte. Hum sirf `state[x] = GONE` set karte hain. Baad me, jab space khaali hoti hai aur hume line ki aage wali car chahiye, hum pehle aage ki har wo car skip karte hain jiski state `GONE` hai:

```
while head < len(line) and state[line[head]] == GONE:
    head += 1
```

Har car zyaada se zyaada ek baar skip hoti hai, kyunki `head` sirf aage chalta hai. To poore register me saari skipping milakar zyaada se zyaada O(`q`) leti hai.

Ab checklist ka har rule kuch lines ban jaata hai. Ye raha poora plan:

```
free = c, got = [], state = [], line = [], head = 0
for each register line:
    if A t:
        x = next car number; got[x] = -1
        if free > 0: free -= 1; park(x, t)            (rule 2)
        else: state[x] = WAITING; line.append(x)      (rule 3)
    if L x t:
        if state[x] == WAITING: state[x] = GONE       (rule 6)
        else:
            state[x] = GONE
            skip GONE cars at the front
            if line not empty: park(front, t)         (rule 4)
            else: free += 1                           (rule 5)
print got[1..m]
```

`park(x, t)` ek chhota helper hai: ye `state[x] = PARKED` aur `got[x] = t` set karta hai. Ise ek baar likhne ka matlab hai ki rule 2 aur rule 4 kabhi alag nahi ho sakte.

1 aur baat code ko chhota rakhti hai. **Jab tak `free > 0` hai, koi wait nahi kar raha.** Space sirf rule 5 me khaali hoti hai, aur rule 5 sirf tab chalta hai jab line khaali ho. Aur car line me sirf tab lagti hai jab `free = 0` ho. To `A` line par hume sirf `free` dekhna hai; line ko alag se check karne ki zaroorat kabhi nahi.

Rule 7, "sakhti se kram me", muft me kyun mil jaata hai? Kyunki loop 1 line padhta hai, us line ki wajah se hone wala sab kuch khatam karta hai (line ki aage wali car ko space dena bhi), aur tabhi agli line padhta hai. Hum kabhi aage nahi jhaankte aur kabhi second ke khatam hone ka intezaar nahi karte.

**Galat mod 1: ek waqt par 1 second handle karna.** Ek lalchaane wala design: ek second ki saari lines padho, jaane waalon ko khaali spaces jodne do aur aane waalon ko khaali spaces lene do, aur waiting line ko second ke ant me serve karo. Ye saaf lagta hai, kyunki "sab to second 5 par hi ho raha hai". **Lekin ye galat jawab deta hai!** Example 1 par, second 5 par car 1 ka jaana ek khaali space jodta hai, aur usi second aane wali car 5 use turant le leti hai. Car 3, jo second 2 se wait kar rahi hai, sirf "second 5 ke ant me" serve hoti hai, jab koi space bachi nahi. Program `1 2 5 6 8` ki jagah `1 2 -1 8 5` print karta hai. Ye tie rule todta hai: nayi car line tod kar aage aa jaati hai. Example 3 par bhi ye galat jaata hai: jab car 2 ki apni `L` line aati hai tab wo abhi bhi "waiting" hai, to batch program sochta hai ki usne haar maani aur uske liye `-1` print karta hai.

**Galat mod 2: ant me wait karti cars ko bhool jaana.** Kai programs `got` ko zeros se bharte hain (C++ `vector` aur Java arrays ka default) aur `-1` sirf rule 6 me likhte hain, jab car haar maane. Tab ant me wait karti car apna 0 rakhti hai. Example 2 `4 -1 9 0 0` print karta hai. Fix aasaan hai: har jawab `-1` se shuru karo. Tab rule 8 ko koi code hi nahi chahiye; jo car kabhi park nahi hoti wo pehle se sahi hai.

**Galat mod 3: har `L` line ko parked car ka jaana maanna.** Agar tum rule 6 chhod do, to waiting car ki `L` line rule 4 ki tarah handle hoti hai: ek space "khaali" hoti hai aur line ke aage wali car ko jaati hai. Wo space hai hi nahi. Usse bura, line ke aage aksar wahi car hoti hai jisne haar maani. Example 2 me car 2 7 par haar maanti hai, aur ye program car 2 ko 7 par park kar deta hai. Ye `4 7 9 -1 -1` print karta hai. Kuch bhi khaali karne se pehle hamesha poochho "parked ya waiting?".

> **Note:** Upar ka har galat mod checklist ka theek 1 item chhodta hai: rule 7, rule 8 aur rule 6. Simulation bugs aise hi dikhte hain. Code "lagbhag sahi" nahi hota; wo 7 rules ke liye sahi hai aur 8th ke baare me chup hai.

**C++.** Type ko `char type; cin >> type;` se padho aur phir numbers. Line ke liye `deque<int>` use karo, ya `head` index ke saath `vector<int>`. `park` ko lambda ki tarah likho, `auto park = [&](int x, long long t) { ... };`, taaki wo `state` aur `got` dekh sake. Output 1 `string` me banao aur ek baar print karo.

**Java.** Letters aur numbers mili 6·10^4 lines ke liye `Scanner` bahut dheema hai. `DataInputStream` aur ek chhote `readLong` helper se bytes padho, ya `StringTokenizer` ke saath `BufferedReader` use karo. `state` aur line ke liye saade `int[]` arrays aur ek `static` helper `park` use karo. Jab `int[]` kaafi ho to tight loops me `ArrayDeque<Integer>` se bacho: ye har number ko box karta hai.

## Code likho

Type karne se pehle check karo:

- Kya car aane par `got` me `-1` bhara jaata hai, 0 nahi?
- Kya `L` line pehle check karti hai ki car waiting hai ya parked?
- Kya khaali space line ke aage wali car ko **usi loop step ke andar** jaati hai?
- Kya handover se pehle aage ki gone cars skip hoti hain?

[[code-tabs]]

Saare 5 versions ek hi checklist follow karte hain. `A` line car ko uska number deti hai aur ya to use park karti hai ya line me jodti hai. Waiting car ki `L` line use sirf gone mark karti hai. Parked car ki `L` line use gone mark karti hai, line ke aage ki gone cars skip karti hai, aur space pehli abhi bhi wait karti car ko deti hai, ya `free` me jodti hai. Ant me har car ki `got` value 1 hi baar me print hoti hai.

## Jaancho aur seekho

Chalo Python version ko 1 space wale ek chhote register par dekhte hain: `A 2`, `A 2`, `A 3`, `L 2 4`, `L 1 4`, `A 4`, `L 3 6`, `L 4 7`.

[[visual:parking-dry-run]]

Car 1 second 2 par park hoti hai. Cars 2 aur 3 parking bhari paati hain aur wait karti hain, to `line` `[2, 3]` hai aur `head = 0`. Second 4 par car 2 haar maanti hai: sirf uski state badalti hai, aur line array waisa hi rehta hai. Phir car 1 second 4 par jaati hai. Line ke aage car 2 hai, jo gone hai, to `head` uske aage chala jaata hai. Agli car, car 3, ko second 4 par space milti hai. Car 4 usi second aati hai, jaane ke baad, to wo wait karti hai. Second 6 par car 3 jaati hai aur car 4 park hoti hai. Second 7 par car 4 jaati hai; koi wait nahi kar raha, to `free` 1 ho jaata hai. Output `2 -1 4 6` hai.

Corner cases haath se:

- 3 cars ke saath `c = 60000`: `free` kabhi 0 tak nahi pahunchta, har car apne aane ke second par park hoti hai.
- Aage ki 2 cars jo haar maanti hain: `while` loop dono ko skip karta hai, aur space teesri car ko jaati hai.
- Parking bhari hone par haar maanna: `free` 0 rehta hai, to agli aane wali car wait karti hai.

Phir chhote random registers par brute force ke khilaaf stress test. Hamara generator ek hi second me kai lines rakhta hai, to ties hamesha hote rehte hain:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Hamara solution saare 300 par match hua. "ek waqt par 1 second" wala version inme se 32 par alag tha, aur "har `L` space khaali karta hai" wala 85 par.

> **Note:** Stress test bug tabhi pakadta hai jab generator khatarnaak situation banaye. Yahan iska matlab hai ek hi second me kai lines aur kai give-ups. Agar saare seconds alag hon, to "ek waqt par 1 second" wala bug kabhi nahi dikhega.

**Time complexity:** O(`q`). Har register line O(1) kaam karti hai, plus line ke aage ki skipping, jo poore run me har car ke liye zyaada se zyaada 1 step hai.

**Space complexity:** `got`, `state` aur line ke liye O(`q`).

Dilchasp baatein:

- **Pehle state ka naam lo.** 4 cheezein, `free`, `state`, `got` aur line, har rule lagane ke liye kaafi hain.
- **Mark karo, dhoondho mat.** Line ke beech se hatana dheema aur jhanjhat wala hai. Car ko gone mark karna aur baad me skip karna O(1) hai aur galat karna bahut mushkil.
- **Aise defaults chuno jo pehle se sahi hon.** `got` ko `-1` se shuru karna har us car ko handle karta hai jo kabhi park nahi hoti, bina extra code ke.

Humne kaise test kiya:

- Brute force ne ek hi second ki bahut lines wale chhote registers check kiye.
- 1 second me pehle jaana phir aana batch version pakadta hai.
- Lambi line par khatam hone wale registers zero default pakadte hain.
- Kai give-ups "har `L` space khaali karta hai" pakadte hain.
- 6·10^4 lines ke registers speed check karte hain.

Aam galtiyan:

- Waiting line ko turant ki jagah second ke ant me serve karna.
- Ab bhi wait karti cars ko 0 par chhodna.
- Waiting car ke haar maanne par space khaali karna.
- Khaali space us car ko dena jo pehle hi haar maan chuki.
- Java me 6·10^4 lines par `Scanner` use karna.

Is chapter ke related problems: `ration-queue-rounds` (ek aur queue jahan log line me waapas aate hain) aur `festival-schedule-clash` (time ke kram me events aur ties ka ek sateek rule).

Interview follow-ups:

- **Agar waiting car sirf line ke aage se haar maan sake to?** Tab saadi queue kaafi hai aur lazy marks ki zaroorat nahi; upar ka general version phir bhi chalta hai.
- **Agar hume ye bhi chahiye ki har car ne kitna wait kiya?** Aane ka second store karo, aur park hui cars ke liye `got[x] - arrival[x]` print karo.
- **Agar register time se sorted na ho to?** Pehle lines ko second se sort karo, ek second ke andar original kram rakhte hue (stable sort), aur phir wahi loop chalao.
- **Agar kuch spaces electric cars ke liye reserved hon to?** 2 counters aur 2 lines rakho, har tarah ke liye 1, aur har ek par wahi checklist lagao.

**Revision card:** statement ko numbered checklist me badlo. State: `free`, har car ki state, `got` (`-1` se shuru) aur head index wali line. Jaane par gone cars skip karo aur space turant aage wali car ko do. Jaal: line ko second ke ant me serve karna, 0 par chhooti cars, space khaali karne wala give-up.

**Rules ko number do, state chhoti rakho, aur ek waqt par 1 line handle karo: simulation tab sahi hai jab har rule ki apni code line ho.**
