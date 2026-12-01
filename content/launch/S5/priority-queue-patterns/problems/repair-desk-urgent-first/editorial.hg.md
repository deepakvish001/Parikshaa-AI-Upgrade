## Samasya

**Ek technician phones repair karta hai. Phone `j` minute `a[j]` par aata hai, use `d[j]` minute kaam chahiye aur uski urgency `u[j]` hai. Wo hamesha us intezaar karte phone par kaam karta hai jo (zyada urgency, pehle aaya, chhota number) se pehle aata hai, aur jaise hi usse pehle aane wala phone aata hai, abhi ki repair pause karta hai. Finish order, kul waiting time aur pauses ki ginti print karo.**

```text
Input          Output
1              2 4 3 1 5
5              13 1
0 5 1
2 2 3
3 1 2
3 4 3
12 1 1
```

Phone 1 minute 0 par shuru hota hai. Minute 2 par zyada urgent phone 2 aata hai aur use pause karta hai. Phone 2 2 se 4 chalta hai; phone 4 3 par barabar urgency ke saath par baad me aata hai, to wo phone 2 ko pause nahi karta. Phir phone 4 4 se 8 chalta hai, phone 3 8 se 9, phone 1 apne aakhri 3 minute 9 se 12 poore karta hai, aur phone 5 12 se 13 chalta hai.

## Samasya samjho

Turant code par mat koodo. Scheduler bahut saare niyamon wali ek chhoti machine hai, aur har niyam galti ki ek jagah hai. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me un **palon** ke baare me poochho jab kuch badal sakta hai. Yahan: "kya technician minute ke beech me phone badal sakta hai, ya sirf phone aane par?" Jawab, sirf aane aur khatam hone par, hi tez hal mumkin banata hai.

Chalo statement ko uske **key hisson** me todte hain:

- Ek technician, table par ek waqt me ek phone.
- Phones ke beech kram **tay** hai: pehle zyada urgency, phir pehle aaya, phir chhota number. Phones ke intezaar ke dauraan ye kabhi nahi badalta.
- **Preemptive**: naya aaya phone jo table wale se pehle aata hai, turant uski jagah le leta hai. Pause hua phone apne **bache** minute rakhta hai.
- Jo phone repair khatam hone ke **theek usi minute** aata hai, wo use pause nahi karta: repair pehle khatam hoti hai.
- Agar koi intezaar me nahi, technician agle aane tak **khaali** baitha hai.
- Phone ka **waiting time** = finish − arrival − work.
- Output: finish order, phir kul waiting time aur pauses ki ginti.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```python
def run_desk(arrive, need, urg):
    # arrive[j], need[j], urg[j]: phone j + 1's arrival minute, work minutes, urgency
    # return: (phone numbers in finish order, total waiting minutes, number of pauses)
    ...
```

Andar ka hissa abhi nahi pata. Par ye pata hai ki ye ek din leta hai aur teen cheezein lautata hai.

### Input ke baare me sawaal

- Kya phones arrival se sorted hain? **Nahi.** Phone numbers input ke kram me hain, aur arrivals kisi bhi kram me ho sakte hain. Hume sort karna hai, aur output aur barabari ke liye asli numbers rakhne hain.
- Kya kai phones ek hi minute me aa sakte hain? **Haan.** Tab wo sab us minute se dukaan me hain.
- Numbers kitne bade hain? Arrivals **`10^9` tak**, kaam **`10^6` tak** minute, urgency **`10^6` tak**, aur **`10^5` tak** phones.

### Niyamon ke baare me sawaal

- Kya barabar urgent phone abhi wale ko pause kar sakta hai? **Nahi.** Barabar urgency par pehle aaya pehle hai, aur table wala phone pehle aaya tha (ya usi minute chhote number ke saath).
- Kya bina kisi arrival ke pause ho sakta hai? **Nahi.** Kram tay hai, to table wala phone kuch naya aane tak sabse achha rehta hai.
- Jab phone pause hota hai, kya uska kaam kho jaata hai? **Nahi.** Wo pehle kiya har minute rakhta hai.
- Agar phone abhi wale ke khatam hone ke minute par aaye, kya ye pause gina jaata hai? **Nahi.**

### Kaam ke kram ke baare me sawaal

- Kya abhi kya karna hai ye tay karne ke liye poora bhavishya jaanna zaroori hai? **Nahi.** Har pal ka faisla sirf aa chuke phones par nirbhar hai. Isiliye arrivals par time ke kram me ek pass kaafi hai.
- Kya intezaar karta phone bina kuch aaye table wale se behtar ban sakta hai? **Nahi.** Keys kabhi nahi badalti, to dukaan ke phones ka kram naya phone aane tak jama rehta hai.
- Kya din kuch share karte hain? **Nahi.** Har din minute 0 par khaali desk aur khaali heap se shuru hota hai. Hamari files me `3000` tak din hain, to bacha hua turant dikh jaata hai.

### Output ke baare me sawaal

- Finish order: `1..n` ka ek permutation.
- Kul waiting time: finishes lagbhag `10^9 + 10^5 · 10^6 ≈ 1.0 · 10^11` tak jaate hain. Total lagbhag `5 · 10^15` tak pahunch sakta hai. **64-bit.**
- Pauses ki ginti: har arrival par zyada se zyada ek, to zyada se zyada `n − 1`.

> **Note:** Sawaal chhote hain par zaroori; ek jawab badla to hal badal jaata hai. Agar finish minute par arrivals pehle gine jaate, to sample ka phone 5 phir bhi phone 1 ko pause nahi karta (wo kam urgent hai), par doosre tests me finish order badal jaata.

Ab input aur output samajh aa gaye. Chalo hal ki taraf chalte hain.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain.

```text
phones (5, 3, 2)                       ->  1      wait 0, pauses 0
```

**Kyun ye example?** Ek phone, koi muqabla nahi: wo kuch intezaar nahi karta. Jawab time 0 par nirbhar nahi hona chahiye: desk minute 5 tak khaali hai.

```text
phones (0, 3, 1) (3, 2, 5)             ->  1 2    wait 0, pauses 0
```

**Kyun ye example?** Urgent phone **theek** tab aata hai jab phone 1 minute 3 par khatam hota hai. Niyam se phone 1 pehle khatam hota hai, to koi pause nahi. Jo program arrival pehle sambhaalta hai, wo 0 minute bache phone ko "pause" karta.

```text
phones (0, 5, 2) (1, 1, 2)             ->  1 2    wait 4, pauses 0
```

**Kyun ye example?** Barabar urgency. Phone 2 baad me aata hai, to wo phone 1 ke 5 par khatam hone tak intezaar karta hai, 6 par khatam hota hai, aur 4 minute intezaar karta hai. Jo program "kam se kam utna urgent" par pause karta hai, use kram `2 1` milta hai.

```text
phones (0, 10, 1) (1, 10, 2) (2, 10, 3)  ->  3 2 1  wait 30, pauses 2
```

**Kyun ye example?** Pauses ki zanjeer: har naya phone zyada urgent hai, to phone 1 minute 1 par aur phone 2 minute 2 par pause hota hai. Phir pause hue phones sahi kram me phir chalte hain, phone 1 se pehle phone 2, kyunki pause hua phone intezaar ki line me apni purani jagah ke saath wapas jaata hai.

Haath se chalane ke liye hum pehla sample lenge: usme ek pause, ek barabar-urgency arrival jo pause nahi karna chahiye, ek minute me kai phones, pause hue phone ka lamba intezaar, aur finish ke theek minute par ek arrival hai.

Kuch observations:

- Do **events** (ek arrival, ya table wali repair ka ant) ke beech kuch nahi badalta: wahi phone repair hota rehta hai. To hume akele minute kabhi dekhne nahi padte.
- Table wala phone hamesha aa chuke aur adhoore phones me **sabse achha** hai. Har chunaav "sabse achha intezaar karta phone" hai: heap ka sawaal.
- Jab phone pause hota hai, wo **kam bache time** par **wahi key** ke saath intezaar karte phones me judta hai. Uski key kabhi nahi badalti, sirf bache minute.
- Zyada se zyada `n` arrivals aur `n` finishes hain, to zyada se zyada `2n` events.

### Brute force

Chalo index 0 se shuru karte hain, jaise koi dhyaan se kaagaz par karega, aur din ko minute by minute chalate hain. Har minute, aa chuke aur abhi kaam maangte phones me kram ka pehla lo aur uska ek minute kaam karo. Jab kaam wala phone badle jabki purane ko abhi kaam chahiye, ek pause gino.

```python
while len(done) < n:
    avail = [j for j in range(n) if arrive[j] <= now and rem[j] > 0]
    if not avail:
        now = min(arrive[j] for j in range(n) if rem[j] > 0)
        prev = -1
        continue
    best = min(avail, key=lambda j: (-urg[j], arrive[j], j))
    if prev != -1 and prev != best and rem[prev] > 0:
        pauses += 1
    rem[best] -= 1
    now += 1
    prev = best
    if rem[best] == 0:
        done.append(best + 1)
        wait += now - arrive[best] - need[best]
        prev = -1
```

Chalo ise pehle sample par pehle kuch minuton ke liye chalate hain:

```text
minute 0-1: arrived {1}          best 1    rem1 5 -> 4
minute 1-2: arrived {1}          best 1    rem1 4 -> 3
minute 2-3: arrived {1, 2}       best 2    pause of phone 1    rem2 2 -> 1
minute 3-4: arrived {1,2,3,4}    best 2    (4 is equal but later)  rem2 1 -> 0, done 2 at 4
minute 4-5 ... 7-8: best 4       done 4 at 8
minute 8-9: best 3               done 3 at 9
minute 9-12: best 1              done 1 at 12
minute 12-13: best 5             done 5 at 13
```

Finish order `2 4 3 1 5` hai, waits 0, 1, 5, 7 aur 0, total 13, aur 1 pause: expected output. Ye hamara `solutions/brute.py` hai.

Ye sahi hai, par har minute saare phones ka scan leta hai. Ek din lagbhag `10^11` minute chal sakta hai, to har minute ek kadam bhi bekaar hai. Hamare tests brute force ko sirf chhote din dete hain.

Ek samajhdaar brute force event se event par koodta hai, par har event par sabse achha phone dhoondhne ke liye poori intezaar ki line scan karta hai. Ye har event `O(n)` aur har din `O(n^2)` hai. Ek jhatke me aane wale 60000 phones ke saath lagbhag `2 · 10^9` comparisons: hamara `wrong-scan-waiting.cpp` anti tests par time se bahar ho jaata hai.

Chalo **complexity ke dabbe** dekhte hain:

- `O(n log n)`: arrival se sorting, aur har event par ek heap push aur pop.
- `O(n)`: ek pass, har event `O(1)`. Mumkin nahi: "sabse achha intezaar karta phone" har waqt badalta hai.
- `O(n^2)`: har event par line scan.
- `O(T · n)`: minute by minute.

> **Note:** Abhi mat socho kaunsa observation kaam aayega; sab dekho. Yahan sabse zaroori do hain "events ke beech kuch nahi badalta" aur "pause hua phone apni key rakhta hai".

### Optimal

Plan ek **event loop** hai, bilkul lesson ki print shop jaisa, ek naye tukde ke saath: table wala phone **beech me roka** ja sakta hai.

State:

- `order`: `(arrival, number)` se sorted phones, aur ek pointer `nxt` agle phone par jo abhi nahi aaya.
- `heap`: intezaar karte phones, `(−urgency, arrival, number)` key se. Sabse chhoti key statement ke kram me pehle aati hai. Minus sign zyada urgency ko chhota banata hai.
- `rem[j]`: phone `j` ko abhi kitne minute chahiye.
- `running`: table wala phone, ya koi nahi.
- `now`: abhi ka minute.

Loop:

1. Agar table khaali hai: agar koi intezaar me nahi, to `now` ko agle arrival par **koodao** (desk khaali tha). Har phone jiska arrival `≤ now` push karo. Sabse achha phone table par pop karo.
2. `end = now + rem[running]` lo, wo minute jab ye bina rukawat khatam hota.
3. Agar agla arrival nahi hai, ya `end ≤ next arrival`: phone `end` par **khatam** hota hai. Use likho, uska waiting time jodo, table khaali karo.
4. Warna agla arrival pehle aata hai, minute `t` par. `t` tak kaam karo: `rem[running] −= t − now`, `now = t`. `t` par aane wala har phone push karo. Agar heap ki sabse achhi key table wale phone ki key se **chhoti** hai, to **pause**: chalte phone ko (uske chhote `rem` ke saath) wapas push karo, pause gino, aur table khaali karo. Warna table wala phone chalta rehta hai.

Sirf heap ke **sabse achhe** ko table wale se compare karna sahi kyun hai? `t` se pehle intezaar karta har phone pehle hi table wale se bura tha (warna wo table par hota). To use sirf abhi aaye phones hara sakte hain, aur heap ka top saare intezaar karte phones me sabse achha hai, naye ya purane. Agar top chalte phone ko nahi harata, to koi nahi harata.

**Ek aur lubhaane wala idea: ek baar urgency se sort karo.** Saare phones ko `(−urgency, arrival, number)` se sort karke usi kram me repair kyun nahi? Kyunki phone aane se pehle repair nahi ho sakta. Sample me phone 2 din ka sabse urgent hai, par minute 0 par wo dukaan me nahi; technician ko phone 1 shuru karna padta hai. Jin phones me se wo chun sakta hai unka set time ke saath **badhta** hai, aur badhte set ka sabse achha heap ka sawaal hai, sort ka nahi.

**Galat raasta #1: koi pause nahi.** Lesson ki print shop ko jaise ka taisa use karna lubhaata hai: table free hone par sabse achha intezaar karta phone lo aur **ant tak** chalao. Ise zanjeer wale example `(0, 10, 1) (1, 10, 2) (2, 10, 3)` par chalao. Phone 1 0 se 10, phir phone 3 10 se 20, phir phone 2 20 se 30. **Lekin ye galat jawab hai!** Statement kehta hai urgent phone turant table leta hai. Sahi kram `3 2 1` hai. Auzaar ke thaile ke liye seekh: **non-preemptive aur preemptive scheduling code me ek jaisi dikhti hain; fark ek extra event ka hai, "arrival beech me rokta hai", aur wo har jawab badal deta hai.**

**Galat raasta #2: barabar urgency par pause.** Agar pause test sirf urgencies ko `≥` se compare kare, to example `(0, 5, 2) (1, 1, 2)` phone 2 ke liye phone 1 ko pause karta hai. **Lekin ye galat jawab hai!** Phone 1 pehle aaya, to wo pehle hai. Seekh: **poori keys compare karo, sirf pehla field nahi.** Tuple comparison `(−urg, arrival, number) < (−urg, arrival, number)` kram ke teeno kadam ek saath karta hai.

Barabar-urgency wala example sahi loop ke saath, poori key ka kaam dekhne ke liye:

```text
now 0   push 1 (key -2,0,1), table: 1 (rem 5); end 5 > next arrival 1
        work until 1: rem1 = 4; push 2 (key -2,1,2)
        top (-2,1,2) < key of 1 (-2,0,1)?  no: arrival 1 > 0, no pause
now 1   end 5, no phone left: FINISHES at 5, wait 0
now 5   pop 2 (rem 1): FINISHES at 6, wait 6 - 1 - 1 = 4
answer: 1 2, wait 4, pauses 0
```

Dono keys urgency par sehmat hain, aur doosra field, arrival, faisla karta hai. Sirf urgencies ka comparison kehta "barabar, to pause", jo galat raasta hai.

**Galat raasta #3: finishes se pehle arrivals.** Agar kadam 3 `≤` ki jagah `end < next arrival` use kare, to example `(0, 3, 1) (3, 2, 5)` kadam 4 par jaata hai: phone 1 minute 3 tak kaam karta hai, uska `rem` 0 ho jaata hai, phone 2 aata hai, aur wo behtar hai, to phone 1 0 minute bache "pause" hota hai. Phone 2 3 se 5 chalta hai, aur phone 1 minute 5 par "khatam" hota hai. **Lekin ye galat jawab hai!** Finish order `2 1` ban jaata hai, phone 1 ka waiting time 2 ho jaata hai, aur ek pause gina jaata hai jo kabhi hua hi nahi. Seekh: **jab do events ek minute share karein, unka kram statement tay karta hai, aur code ko theek wahi maanna chahiye.**

Aur wahi example galat `<` ke saath trace kiya:

```text
now 0   table: 1 (rem 3); end 3, next arrival 3: 3 < 3 is false -> go to the arrival
        work until 3: rem1 = 0; push 2 (key -5,3,2)
        top (-5,3,2) < key of 1 (-1,0,1): "PAUSE" 1 with rem 0
now 3   pop 2 (rem 2): FINISHES at 5, wait 0
now 5   pop 1 (rem 0): "FINISHES" at 5, wait 5 - 0 - 3 = 2
answer: 2 1, wait 2, pauses 1        (correct: 1 2, wait 0, pauses 0)
```

Ek character se teeno output numbers ab galat hain.

### Loop sahi kyun hai

Chalo wo invariant likhte hain jo loop rakhta hai, kyunki upar ka har niyam uska ek tukda hai. Loop ke har round ki shuruaat me:

1. Har phone jiska arrival `≤ now` hai ya to khatam hai, table par hai, ya heap me hai, aur har phone jiska arrival `> now` hai abhi push nahi hua.
2. Agar table par phone hai, to wo statement ke kram me heap ke har phone se pehle aata hai.
3. `rem[j]` wo kaam hai jo phone `j` ko minute `now` par abhi chahiye.

Pehla round minute 0 par khaali desk se shuru hota hai, to teeno sach hain. Ab ek round dekho.

- Agar table khaali hai, hum har aa chuka phone push karte hain aur sabse achha lete hain: sabse achha chunne se baat 2 sach hai.
- Agar table wala phone agle arrival se pehle ya usi par khatam hota hai, to beech me kuch aur nahi hota: koi naya phone pehle nahi aata, aur koi intezaar karta phone behtar nahi. To technician sach me `end` tak usi par kaam karta hai, jaisa statement kehta hai. Naye `now` par teeno baatein sach rehti hain.
- Agar arrival pehle aata hai, technician usi kaaran se us minute tak usi phone par kaam karta hai. Phir naye phones heap me judte hain. Table wale ko sirf naye hara sakte hain, aur heap ka top saare intezaar karte phones me sabse achha hai, to top se compare kaafi hai. Agar top behtar hai, statement kehta hai table wala phone turant pause hota hai, aur agla round top ko table par rakhta hai. Agar nahi, wahi phone rehta hai, aur baat 2 sach rehti hai.

To loop theek wahi karta hai jo technician karta hai, event dar event, aur finish order, waits aur pauses usi ke hain.

Ek **recap**:

1. Arrival se sort; `(−urgency, arrival, number)` key wala intezaar karte phones ka heap; bache minuton ka array.
2. Table khaali: khaali time par koodo, arrivals push karo, sabse achha pop karo.
3. "Finish" aur "next arrival" me jo pehle ho tab tak chalao; barabari par finishes jeetti hain.
4. Arrival par: naye phones push karo; pause sirf tab jab top ki key chalte phone ki key se chhoti ho.

Ye raha pseudocode:

```text
sort phones by (arrival, number); nxt = 0; now = 0; running = none
while fewer than n phones are done:
    if running is none:
        if heap is empty: now = max(now, arrival of order[nxt])
        push every phone with arrival <= now; running = pop best
    end = now + rem[running]
    if no phone left to arrive or end <= arrival of order[nxt]:
        now = end; record running as done; wait += now - arrive - need
        running = none
    else:
        t = arrival of order[nxt]; rem[running] -= t - now; now = t
        push every phone with arrival == t
        if key(top) < key(running):
            push running; pauses += 1; running = none
```

Chalo ise pehle sample par haath se chalate hain. Phones `(arrival, work, urgency)` ke roop me: 1 = `(0, 5, 1)`, 2 = `(2, 2, 3)`, 3 = `(3, 1, 2)`, 4 = `(3, 4, 3)`, 5 = `(12, 1, 1)`. Keys `(−urgency, arrival, number)` hain.

```text
now 0   table empty, heap empty: jump to 0; push 1; table: 1 (rem 5)
        end 5 > next arrival 2 -> work until 2: rem1 = 3, now 2
        push 2 (key -3,2,2); top 2 < key of 1 (-1,0,1): PAUSE 1, push 1 (rem 3)
now 2   table empty: pop 2 (rem 2)
        end 4 > next arrival 3 -> work until 3: rem2 = 1, now 3
        push 3 (-2,3,3) and 4 (-3,3,4); top is 4: (-3,3,4) > (-3,2,2), no pause
now 3   end 4 <= next arrival 12: phone 2 FINISHES at 4, wait 4 - 2 - 2 = 0
now 4   table empty: pop 4 (rem 4); end 8 <= 12: FINISHES at 8, wait 8 - 3 - 4 = 1
now 8   pop 3 (rem 1); end 9 <= 12: FINISHES at 9, wait 9 - 3 - 1 = 5
now 9   pop 1 (rem 3); end 12 <= 12: FINISHES at 12, wait 12 - 0 - 5 = 7
now 12  table empty, heap empty: jump to 12; push 5; pop 5
        end 13, no phone left: FINISHES at 13, wait 0
answer: 2 4 3 1 5, wait 13, pauses 1
```

Minute-by-minute brute force jaisa hi nateeja, 13 minuton ki jagah 7 events me, aur asli din par `10^11` minuton ki jagah `2n` events me.

Ye bhi dekho ki loop ne kya kabhi nahi kiya: jab phone 4 table par tha, usne minute 5, 6 aur 7 ek-ek karke kabhi nahi dekhe, aur phone 3 ko phone 1 se do baar kabhi compare nahi kiya. Har faisla ek baar hua, ek event par, heap ke top se.

Is run ke teen pal dekho. Minute 3 par phone 4 ki urgency phone 2 jitni **barabar** hai par arrival baad ka, to uski key badi hai aur phone 2 pause nahi hota. Minute 9 par phone 1 heap se **3** minute bache ke saath wapas aata hai, 5 nahi. Minute 12 par phone 1 theek tab khatam hota hai jab phone 5 aata hai; test `end ≤ 12` phone 1 ko pehle khatam hone deta hai.

Chalo zanjeer wala example bhi chalate hain, `(0, 10, 1) (1, 10, 2) (2, 10, 3)`:

```text
now 0   push 1, table: 1 (rem 10); end 10 > 1: work until 1, rem1 = 9
        push 2; (-2,1,2) < (-1,0,1): PAUSE 1
now 1   pop 2 (rem 10); end 11 > 2: work until 2, rem2 = 9
        push 3; (-3,2,3) < (-2,1,2): PAUSE 2
now 2   pop 3 (rem 10); end 12, no phone left: FINISHES at 12, wait 0
now 12  pop 2 (rem 9): FINISHES at 21, wait 21 - 1 - 10 = 10
now 21  pop 1 (rem 9): FINISHES at 30, wait 30 - 0 - 10 = 20
answer: 3 2 1, wait 30, pauses 2
```

Phone 3 khatam hone ke baad heap me phones 1 aur 2 apne bache minuton ke saath hain. Unki keys faisla karti hain: phone 2 zyada urgent hai, to wo pehle phir chalta hai, chahe phone 1 ne zyada intezaar kiya ho.

Aur doosre sample ka din 1, `(5, 2, 1) (0, 1, 1)`, jahan desk khaali rehta hai:

```text
now 0   table empty, heap empty: jump to 0 (phone 2 arrives at 0); push 2; pop 2
        end 1 <= next arrival 5: phone 2 FINISHES at 1, wait 0
now 1   table empty, heap empty: jump to 5; push 1; pop 1
        end 7, no phone left: FINISHES at 7, wait 0
answer: 2 1, wait 0, pauses 0
```

Minute 1 se 5 ki koi keemat nahi: ek assignment `now = 5` unhe chhod deta hai. Input ne phone 1 pehle likha, par phone 2 pehle aaya, isiliye hum loop se pehle sort karte hain.

**Bacha masla #1: khaali time ki chhalaang.** Jab table aur heap dono khaali hon, `now` ko agle arrival par koodna chahiye. Chhalaang ke bina loop khaali heap se pop karne ki koshish karta. `max(now, ...)` ke saath chhalaang kabhi peeche nahi jaati.

**Bacha masla #2: ek minute me kai arrivals.** Pause test se pehle minute `t` par aane wale **saare** phones push karo, taaki unka sabse achha table wale phone se compare ho. Ek-ek push karke har ek ke baad test karna bhi wahi jawab de sakta hai, par sirf tab jab dhyaan se har minute zyada se zyada ek pause gino; pehle sab push karna aasan aur surakshit hai.

**Bacha masla #3: overflow.** Finish minute lagbhag `10^11` tak aur kul wait lagbhag `5 · 10^15` tak pahunchte hain. Times aur totals ke liye 64-bit integers lo.

### Har language me key

Kram "zyada urgency, phir pehle aaya, phir chhota number" har language me ek baar likhna hai, aur har language ka apna jaal hai.

- **Python**: `heapq` tuples ka min-heap hai, to key `(-urg, arrive, j)` seedhe chalti hai: minus "zyada urgency pehle" ko "chhota pehle" banata hai, aur tuples field dar field compare hote hain.
- **C++**: `greater<>` ke saath `tuple<long long, long long, int>` wahi min-heap deta hai. Do keys ko `<` se compare karna teeno fields compare karta hai.
- **Java**: phone numbers ka `PriorityQueue<Integer>` ek comparator ke saath jo urgency par (ulta) `Long.compare`, phir arrival par, phir number par `Integer.compare` bulata hai. Ghatane wala comparator na zaroori hai na surakshit.
- **C aur JavaScript**: ek `before(a, b)` function wala haath se likha heap jo batata hai "kya phone `a` phone `b` se pehle aata hai?". Wahi function pause test me use hota hai, to heap aur test kabhi asehmat nahi ho sakte.

Heap aur pause test dono ke liye kram ki **ek** paribhasha use karna zaroori hissa hai. Agar wo do baar likhi jaati, to chhota sa fark, jaise ek me number bhoolna, code ko us phone ke liye pause karwata jise heap behtar nahi maanta.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya loop se pehle phones **(arrival, number) se sorted** hain? Haan.
- Kya heap **poori** key `(−urgency, arrival, number)` se hai? Haan; C++ me `tuple`, Python me tuple, Java me `Long.compare` aur `Integer.compare` wala comparator.
- Kya finish arrival ke saath barabari jeetta hai (**`end ≤ next arrival`**)? Haan.
- Kya pause test se pehle minute ke **saare** arrivals push karte hain? Haan.
- Kya pause hua phone apne **bache** minuton ke saath wapas jaata hai, aur push se pehle `rem` update hota hai? Haan.
- Kya khaali table aur khaali heap ke liye chhalaang hai? Haan.
- Kya times aur kul wait **64-bit** hain? Haan.
- C aur JavaScript me "before" function wala phone numbers ka chhota haath se likha heap hai.

[[code-tabs]]

> **Note:** Simulations ke liye achhi aadat: code se pehle har tarah ke event ki list banao aur, ek hi minute me ho sakne wale har jode ke liye, likho kaun pehle jaata hai. Yahan list chhoti hai (arrival, finish), aur ek niyam (finish pehle) tests ke poore group ka faisla karta hai. Aise niyam dimaag me rakhne ki jagah likhna galtiyon se bachne ka sabse sasta tareeka hai.

> **Note:** Dekho loop kitna chhota hai. Asli kaam ye dekhna tha ki sirf events maayne rakhte hain, aur koi code likhne se pehle finish aur arrival ki barabari ka theek niyam likhna.

## Jaancho aur seekho

Chalo code ko pehle sample par dekhte hain. Har kadam ek event hai: finish, ya arrival jo table wale phone ko pause karta hai.

[[visual:repair-desk-dry-run]]

### Time complexity kya hai?

Sorting ki cost `O(n log n)` hai. Har arrival ek phone push karta hai. Har pause ek phone wapas push karta hai, aur zyada se zyada `n − 1` pauses hain, kyunki pause ko arrival chahiye. Har finish us pop ke alawa kuch pop nahi karta jisne phone ko table par rakha. To zyada se zyada lagbhag `3n` heap kaam hain, har ek `O(log n)`. Time complexity har din `O(n log n)` hai, sabse badi file ke liye kuch million kadam.

### Events ginna

Loop ke rounds theek-theek ginna kaam ka hai, kyunki "shayad" wale kadamon ka loop dheema case chhupa sakta hai. Har round do me se ek tarah khatam hota hai: finish, ya arrival minute (pause ke saath ya bina). Theek `n` finishes hain. Zyada se zyada `n` alag arrival minute hain. To loop zyada se zyada `2n` rounds chalta hai. Round ke andar kaam ek comparison aur kuch heap kaam hain, plus aane wale phones ke pushes, aur poore din me har phone arrival par zyada se zyada ek baar aur har pause par zyada se zyada ek baar push hota hai. Koi round bina pragati ke loop nahi kar sakta, kyunki har round ya to phone khatam karta hai ya `now` ko naye arrival par aage le jaata hai.

### Space complexity kya hai?

Heap, kram aur bache minute `O(n)` lete hain, aur output bhi.

### Jawab haath se jaanchna

Do jaldi jaanch scheduler ki kai galtiyan bina doosra program chalaye pakad leti hain.

- **Aakhri finish minute.** Phone intezaar me ho to technician kabhi khaali nahi baithta, to aakhri finish kul kaam plus khaali minuton ke barabar hai. Pehle sample me kul kaam `5 + 2 + 1 + 4 + 1 = 13` hai, koi khaali minute nahi, aur aakhri finish 13 hai. Zanjeer wale example me kul kaam 30 hai, aur aakhri finish 30. Agar tumhara simulation bina khaali time ke baad ka aakhri finish deta hai, to wo kahin minute kho raha hai, jaise pause se pehle kiya kaam na rakhna.
- **Kul wait.** Saare phones ka "finish − arrival" jodo aur kul kaam ghatao. Pehle sample me: `(4 − 2) + (8 − 3) + (9 − 3) + (12 − 0) + (13 − 12) = 26`, aur `26 − 13 = 13`, expected total.

Ye jaanch saabit nahi karti ki kram sahi hai, par jaldi dikha deti hai ki koi minute khoya ya koi phone do baar khatam hua.

### Dilchasp observations

- **Events, minute nahi.** Time par simulation ko sirf un palon ki zaroorat hai jab kuch badal sakta hai. Yahan wo arrivals aur finishes hain, zyada se zyada `2n`. Unke beech ka time ek ghatav me chhoot jaata hai. Yahi idea traffic simulations, bank queues aur operating system schedulers chalata hai: ek ghadi rakho, agle event par koodo, aur wahan jo ho use sambhaalo.
- **Pauses arrivals se seemit hain.** Har pause ek arrival minute par hota hai, aur har arrival minute zyada se zyada ek pause karta hai. To pauses phones se kam hain, aur pauses ka extra heap kaam arrivals ke kaam se kabhi zyada nahi hota.
- **Pause hua job apni key rakhta hai.** Uski priority, arrival aur number kabhi nahi badalte; sirf bacha kaam badalta hai. To use heap me wapas daalna use theek sahi jagah rakhta hai, aur heap ke kisi aur hisse ko sudhaarna nahi padta.
- **Sirf arrivals pause karwa sakte hain.** Tay kram ke saath table wala job sirf kuch naya aane par apni jagah kho sakta hai. Isse "har waqt kram dekho" ban jaata hai "har arrival minute par ek baar jaancho".
- **Events ke beech barabari samasya ka hissa hai.** Ek minute me finish aur arrival statement ke kram me sambhaale jaane chahiye. Ek `≤` banaam `<` ka chunaav hamare kai test outputs tay karta hai.
- **Ek baar sort karna phir bhi zaroori hai.** Heap intezaar karte phones ko kram deta hai; sorted arrival list batati hai ki agla phone kab aata hai. Do kram, do auzaar.
- **Heap intezaar ki line rakhta hai, array kaam rakhta hai.** Jo kabhi nahi badalta (key) use jo badalta hai (bache minute) se alag karna hi ek heap ko poore din chalne deta hai. Jab dono badlein, lazy deletion ya alag structure chahiye.
- **Khaali time ki koi keemat nahi.** Chhalaang `now = max(now, next arrival)` koi bhi gap ek kadam me chhod deti hai, chahe kitna lamba ho. Minute-by-minute loop har khaali minute ki keemat deta hai.
- Lesson ki print shop se milao: wahi heap, wahi khaali-time chhalaang, wahi "printer free hone par sabse achha pop". Ek naya idea extra event hai "arrival beech me rok sakta hai".

### Aam galtiyan

- **Bilkul pause nahi.** Ye non-preemptive scheduler hai. Hamare zanjeer tests ise pakadte hain.
- **Barabar urgency par pause.** Poori key faisla karti hai; pehle aaya phone table rakhta hai.
- **Finish par `≤` ki jagah `<`.** Finish minute par arrival 0 minute bache phone ko pause nahi karna chahiye.
- **Pause hue phone ko push karne se pehle `rem` update karna bhoolna.** Wo apne poore kaam ke saath wapas aata aur der se khatam hota.
- **Python me minus sign bhoolna.** `-urg` ke bina `heapq` **sabse kam** urgent phone pehle pop karta; har pause test bhi ulta hota.
- **Khaali-time chhalaang bhoolna.** Tab loop khaali heap se pop karta hai.
- **Minute ke saare arrivals ki jagah har akele arrival ke baad pause test.** Ye ek minute me do pauses gin sakta hai.
- **Arrivals sort na karna.** Phones input ke kram me aate hain, time ke kram me nahi; pointer `nxt` sirf sorted list par chalta hai. Hamare `burst` aur `ties` tests shuffle kiye gaye hain.
- **Key me phone number kho dena.** Uske bina barabar urgency aur barabar arrival wale do phones ki keys barabar hain, aur alag heaps unhe alag kram me pop kar sakte hain. Statement kram tay karta hai; key ko bhi karna chahiye.
- **Kul wait ke liye `int`.** Hamare `long` tests use `2147483647` se kai guna aage le jaate hain.
- **Sabse achhe phone ke liye intezaar ki list scan karna.** Sahi hai, par `O(n^2)`; hamare burst tests ise time se bahar kar dete hain. Lagbhag 2000 minuton me aane wale 60000 phones ke saath intezaar ki line din ke zyadatar hisse me hazaaron phones rakhti hai, aur har chunaav un sabko scan karta hai.

### Tests kaise bane

Chhote random din minute-by-minute brute force se jaanche gaye. Khaas shakalein har galti ko nishana banati hain: `climb` (har naya phone pichhle se zyada urgent, to pauses ki zanjeer), `ties` (do urgency values aur teen arrival minute, to poori key maayne rakhti hai), `edge` (har phone theek tab aata hai jab pichhla khatam hota, aadhe zyada urgent), `idle` (gaps jab desk khaali hai), `burst` (chhoti window me hazaaron phones: scan ka anti test) aur `long` (minute 0 se lambi repairs: 32-bit totals ka anti test).

### Edge cases jo hamare tests jaanchte hain

Ek phone, ek minute me do barabar phones, pehle minute me pause, sabse aakhri arrival aur sabse lambi repair, line me teen sabse lambi repairs, sabse lambi repair ke ant se ek minute pehle pause, theek finish minute par urgent arrival, barabar urgent baad ka arrival, ek minute me teen arrivals, do baar pause hua phone, number se tay barabar phones, naye phone se pehle phir chalta pause hua phone, khaali gaps, input kram se bahar arrivals, aur numbers ka ulta finish order.

### Interview follow-ups

- "Har phone ka finish minute print karo." Phone khatam hone par use ek array me rakho. Finish minute har phone ka waiting time bhi seedhe dete hain.
- "Pause ke baad phone wapas aane par setup ka ek extra minute lagta hai." Phone pause hone par `rem` me 1 jodo; loop wahi rehta hai.
- "Desk kul kitni der khaali raha?" Minute 0 se gin kar, ye aakhri finish minute minus kul kaam hai, kyunki phone intezaar me ho to technician kabhi khaali nahi rehta; ya loop ke andar chhalaangein `next arrival − now` jodo.
- "Do technicians hain." Tab do phones tables par ho sakte hain; event loop ko dono tables ke end minute chahiye, aur pause do chalte phones me bure wale ko leta hai. Intezaar karte phones ka heap wahi rehta hai.
- "Urgency ki jagah shortest remaining time first." Key bache minute ban jaati hai, jo chalte phone ke liye **badalti** hai, par sirf uske liye: kyunki intezaar karte phones ke bache time nahi badalte, wahi loop push ke waqt nikali key `(rem, arrival, number)` ke saath chalta hai.
- "Kisi ek phone ka sabse lamba intezaar batao." Total ke saath `now − arrive − need` ka maximum rakho.
- "Phones intezaar ke dauraan cancel ho sakte hain." Phone ko cancelled mark karo; jab wo heap ke top par aaye, chhod do. Ye lesson ka lazy deletion hai, aur ye is loop me bina kisi aur badlaav ke fit hota hai.
- "Ek ghante se zyada intezaar kar chuka phone ek level zyada urgent ho jaata hai." Ab intezaar ke dauraan keys badalti hain, to heap ka kram purana pad jaata hai. Ek jawab hai har aise promotion ke liye event jodna aur phone ko nayi key ke saath phir push karna, purani entry lazily chhodte hue; doosra, agar interviewer maane, samasya ko tay keys par badalna. Ye samjhana ki simple loop ab kyun nahi chalta, mukhya baat hai.
- "Round robin: har phone ko zyada se zyada `q` minute milte hain, phir wo peeche jaata hai." Ye queue hai, heap nahi, aur is course me alag samasya hai.

**Reflection se seekh purane idea se judti hai: lesson ka heap wala event loop har job ko ant tak chalata tha; ek aur event jodo, "arrival beech me rok sakta hai", roke gaye job ko uske bache minuton ke saath wapas push karo, aur wahi loop preemptive scheduler ban jaata hai.**
