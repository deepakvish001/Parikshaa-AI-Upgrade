## Samasya

**`n` shifts me se har `g l r` guard `g` ko `[l, r)` ke dauraan room me rakhti hai. Ek guard ki apni shifts kabhi overlap nahi karti, par chhoo sakti hain. Solo duty wo samay hai jab room me theek ek guard ho. Kul solo samay print karo, phir sabse zyada solo samay wala guard (tie par sabse chhota number, aur koi na ho to `-1 0`) uske samay ke saath, aur wo sabse lamba bina toota stretch jisme ek hi guard akela ho. Shifts `3 · 10^4` tak, times `10^6` tak, aur guard numbers `10^5` tak ho sakte hain.**

```text
Input        Output
4            24 1 14 10
1 0 10
2 5 20
1 20 30
3 25 26
```

Guard 1 minute 0 se 5 tak akela hai. 5 se 10 tak guards 1 aur 2 saath hain. Guard 2 10 se 20 tak akela hai, yani 10 minute ka stretch. Minute 20 par guard 2 jaata hai aur guard 1 wapas aata hai, to guard 1 20 se 25 tak akela hai. Phir guard 3 ek minute ke liye judta hai. Phir guard 1 26 se 30 tak dobara akela hai. Kul `5 + 10 + 5 + 4 = 24` hai. Guard 1 ke `5 + 5 + 4 = 14` solo minutes hain aur guard 2 ke 10, to guard 1 best hai. Sabse lamba bina toota stretch guard 2 ke 10 minutes ka hai.

## Samasya samjho

Seedhe code par mat koodo. Achhi aadat ye hai ki pehle ek chhote system se samasya samjho. Tab galtiyon ke chhupne ki jagah kam hoti hai.

"Theek ek" sunne me "room me kitne guards hain" wale sawaal se chhota badlaav lagta hai. Par ye do naye sawaal le aata hai. Pehla: wo ek guard **kaun** hai. Doosra: ek guard ka akela samay kab **chalta rehta** hai aur kab **toot-ta** hai. Is samasya ke zyadatar galat jawab in do sawaalon se aate hain, sweep se nahi.

> **Note:** Interview me "theek ek interval se cover hone wale samay" jaisi kisi bhi samasya me kuch likhne se pehle chaar cheezen poochho. Kul chahiye, maalik chahiye, ya sabse lamba tukda? Agar ek hi insaan ke do intervals chhooein, to kya wo ek tukda hai? Agar koi kabhi akela na ho to kya print karna hai? Kya ek insaan ke intervals ek doosre ko overlap kar sakte hain? Yahan jawab ye hain: teeno chahiye, haan, best guard ke liye `-1 0` print karo, aur nahi.

Statement ko uske **key parts** me todte hain:

- Shift **half-open** hai, `[l, r)`. Guard minute `l` par room me hai, aur jab minute `r` shuru hota hai tab wo jaa chuka hota hai. To shift `[0, 10)` 10 minute cover karti hai, aur shift `[10, 15)` uske baad bina overlap ke aa sakti hai.
- **Solo duty** wo samay hai jab room me **theek ek guard** ho. Zero guards ginti me nahi aate. Do ya zyada guards bhi nahi ginte.
- Ek guard ki apni shifts **kabhi overlap nahi** karti. To kisi bhi pal duty par jitni shifts hain, utne hi guards hain.
- **Teen jawab** hain: kul, best guard uske samay ke saath, aur sabse lamba solo stretch.
- Best guard ke tie par **sabse chhota number** jeet-ta hai. Agar bilkul solo samay na ho, to best guard **`-1`** hai aur samay **`0`**.
- Solo stretch minute `x` ke paar **chalta rehta** hai agar wahi guard ek shift khatam karke usi minute agli shuru karta hai. Wo **toot-ta** hai jab koi doosra guard akela ho, ya room khaali ho, ya doosra guard jud jaaye.

Kisi bhi logic se pehle, wo function ka shape likhte hain jise hum bharenge:

```python
def solo_duty(shifts):
    # shifts: list of (g, l, r); guard g is in the room during [l, r)
    #         one guard's shifts never overlap (they may touch)
    # return: (total, best_guard, best, longest)
    #   total:      minutes with exactly one guard in the room
    #   best_guard: guard with the most such minutes, smallest number on a tie, -1 if none
    #   best:       that guard's solo minutes (0 if none)
    #   longest:    the longest unbroken stretch of one and the same guard alone
    ...
```

Andar kya jaayega ye abhi nahi pata. Par input, output aur data ka size pata hai. Algorithm ka andaaza bhi laga sakte hain: wo shifts padhega, kisi order me time par chalega, aur kuch numbers sambhaal kar rakhega.

### Input ke baare me sawaal

- Kitni shifts? **1 se `3 · 10^4` tak.** Sort ke liye ye kaafi chhota hai, aur har shift ko har doosre tukde se milaane wale tareeke ke liye bahut bada.
- Kaunse times? **0 se `10^6` tak**, aur hamesha `l < r`. Shift kabhi khaali nahi hoti.
- Kaunse guard numbers? **1 se `10^5` tak.** Saare numbers use nahi hote, aur ek number kai shifts me aa sakta hai.
- Kya ek hi guard ki do shifts overlap kar sakti hain? **Nahi.** Wo chhoo sakti hain.
- Kya do alag guards ki bilkul ek jaisi shift ho sakti hai? **Haan.** Tab us dauraan unme se koi akela nahi hota.
- Kya shifts sorted hain? **Nahi.** Register unhe kisi bhi order me likh sakta hai.

### Tareeke ke baare me sawaal

- Kya har minute dekh sakte hain? **Haan, ye sahi hai.** Zyada se zyada `10^6` minutes hain. Har minute ke liye ye jaanna hai ki room me kaun hai. Is idea par hum wapas aayenge.
- Kya sirf un times ko dekh sakte hain jahan kuch hota hai? **Haan.** Do padosi starts ya ends ke beech room ke guards ka set nahi badalta. Aise har stretch ko hum **tukda** (piece) kahenge.
- Har tukde ke liye kya duty par guards ki poori list chahiye? **Nahi.** Bas ye jaanna hai ki theek ek hai ya nahi, aur agar hai to kaun.

### Output ke baare me sawaal

- Kul kitna bada ho sakta hai? **Zyada se zyada `10^6`**, yani poora din. Ye `int` me aa jaata hai.
- Ek guard ka samay ya sabse lamba stretch kitna bada ho sakta hai? Wo bhi zyada se zyada `10^6`.
- Kya best guard hamesha hota hai? **Nahi.** Agar do guards hamesha saath kaam karein, ya room kabhi sirf ek guard ke bharose na ho, to koi solo samay nahi hota. Tab best guard `-1` hai.
- Kya sabse lamba stretch kabhi kul se bada ho sakta hai? **Nahi.** Ek stretch kul ka hissa hai. Solo samay na ho to wo 0 hai.
- Kya sabse lamba stretch kabhi best guard ke samay se bada ho sakta hai? **Nahi.** Stretch ek guard ka hota hai, to wo us guard ke solo samay ka hissa hai. Wo bahut chhota ho sakta hai, jaisa hum aage dekhenge.

### Kaam ke order ke baare me sawaal

- Agar tukdon par baayen se daayen chalein, to kya teeno jawab chalte-chalte update ho sakte hain? **Haan.** Kul aur har guard ka samay bas judte jaate hain. Sabse lambe stretch ko ek aur number chahiye: abhi ka stretch kitna lamba hai, aur kiska hai.
- Abhi ka stretch kab khatam hota hai? **Pehle us tukde par jo usi guard ke liye solo nahi hai.** Wo tukda ya to bilkul solo nahi hai, ya kisi doosre guard ke liye solo hai.
- Kya tukde ki lambai zero ho sakti hai? **Nahi, agar ek minute ke saare events saath sambhaalein.** Yahi "wahi guard chalta rehta hai" wale niyam ki chaabi hai. Wajah thodi der me dekhenge.

> **Note:** Ye sawaal chhote hain, par har jawab solution badal deta hai. "Kya ek guard ki shifts overlap kar sakti hain?" ye tay karta hai ki hum guard numbers jod sakte hain ya nahi. "Kya chhoone wali shifts jud jaati hain?" ye tay karta hai ki events kaise kaatein. Inhe zor se poochho, chaahe statement saaf lage.

### Kahani ko numbers me badlo

Pehle sample ko time line par banate hain. Har row ek shift hai. Sabse neeche ki row batati hai ki room me kitne guards hain, aur jab sirf ek ho to kaun:

```text
minute     0    5    10   15   20   25   30
g1 [0,10)  [---------)
g2 [5,20)       [--------------)
g1 [20,30)                     [---------)
g3 [25,26)                          [)
on duty    1(g1) 2   1(g2)     1(g1)21
                                    ^^ minute 25: two guards; from minute 26: guard 1 alone
```

Minute 20 dekho. Guard 2 usi pal jaata hai jab guard 1 aata hai. Agar hum in do events ke "beech" room dekhein, to jis event ko pehle sambhaalein uske hisaab se room khaali dikhega ya do guards dikhenge. Par asli duniya me us pal na room khaali hai, na wahan do guards hain. 20 ke baad har pal guard 1 akela hai. Isi liye ek minute ke saare events room dekhne se pehle saath lagne chahiye.

Minute 25 se 26 bhi dekho. Guard 3 sirf ek minute ke liye aata hai. Us minute room me do guards hain, to wo solo nahi hai. Wo guard 1 ki dopahar ko do stretches me kaat deta hai, `[20, 25)` aur `[26, 30)`. Guard 1 ke kul me dono judte hain, 5 aur 4. Par sabse lamba stretch unhe jod nahi sakta. Aise chhote daure hi "guard ka kul" aur "sabse lamba stretch" ko alag numbers banate hain. Hamare tests me aise bahut hain.

### Do shabd jo hum use karenge

- **Tukda** (piece) do padosi event times ke beech ka samay hai. Ek tukde ke andar room ke guards ka set tay rehta hai.
- **Stretch** ek hi guard ke ek ya zyada padosi solo tukdon ki run hai. Stretch wahi hai jo accounts office naapna chahta hai.

Tukde data ke baare me hain. Stretch jawab ke baare me hain. In do shabdon ko alag rakhna aage proof me madad karega.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain. Har ek ko is liye chuna gaya hai ki wo ek galat idea pakde. Har example ke baad hum batayenge ki use kyun chuna.

```text
shifts 2 [0,5), 2 [5,9), 7 [9,14), 4 [16,18), 7 [18,22)   ->  20 2 9 9
```

**Kyun ye example?** Ye doosra sample hai. Guard 2 do chhoone wali shifts karta hai, to guard 2 0 se 9 tak bina toote akela hai, yani 9 ka ek stretch. Minute 9 par guard 2 duty guard 7 ko saunpta hai, to naya stretch shuru hota hai. Guards 2 aur 7 dono ke 9 solo minutes bante hain, aur chhota number, 2, print hota hai. Jo solution minute 5 par stretch todta hai wo sabse lamba stretch 5 print karta hai. Jo solution tie par bada number rakhta hai wo guard 7 print karta hai. Is example me ek gap bhi hai, `[14, 16)`, jahan room me koi nahi.

```text
shifts 1 [0,10), 2 [5,20), 3 [8,12)   ->  13 2 8 8
```

**Kyun ye example?** Jo guard sabse baad me aata hai wo purane guard se pehle chala jaata hai. Minute 10 par guard 1 jaata hai. Minute 12 par guard 3 jaata hai, jabki guard 3 guard 2 ke baad aaya tha. 12 se 20 tak guard 2 akela hai. Jo solution "sabse baad me aane wala guard" yaad rakhta hai wo minute 12 ke baad guard 3 ko akela maanta hai, jabki guard 3 jaa chuka hai. Akela guard ye dekh kar dhoondhna hai ki abhi kaun wahan hai, aane ke order se nahi.

```text
shifts 3 [0,5), 4 [0,5)   ->  0 -1 0 0
```

**Kyun ye example?** Do guards hamesha saath hain. Bilkul solo samay nahi hai. Best guard `-1` print hona chahiye, guard 0 nahi aur guard 3 bhi nahi.

```text
shifts 8 [0,100), 9 [40,60)   ->  80 8 80 40
```

**Kyun ye example?** Guard 8 do baar akela hai, `[0, 40)` me aur `[60, 100)` me, aur beech me guard 9 hai. Guard 8 ka kul 80 hai, par sabse lamba bina toota stretch sirf 40 ka hai. Guard ka kul aur sabse lamba stretch alag sawaal hain, aur ye input ise sabse chhote numbers me dikhata hai.

```text
shifts 1 [0,6), 2 [3,6), 2 [6,12)   ->  9 2 6 6
```

**Kyun ye example?** Ye tricky edge case hai. Minute 6 par teen cheezen hoti hain: guard 2 jaata hai, guard 1 jaata hai, aur guard 2 phir se aata hai. Hum jis bhi order me lein, teeno events ke beech ek pal aisa aata hai jab ginti galat hoti hai. Minute 6 ka asli room me ek guard hai, guard 2. Ye bhi dekho ki guard 2 6 se 12 tak akela hai, par stretch 6 ka hai, 9 ka nahi: 3 se 6 tak guards 1 aur 2 saath the, to guard 2 ka akela samay us se jud nahi sakta. Solo kul `3 + 6 = 9` hai: guard 1 3 minute akela aur guard 2 6 minute akela.

Ab hamare paas paanch examples hain. Solution banane ke liye kaunsa use karein? Hume aisa chahiye jo na bahut chhota ho na bahut bada, taaki dimaag me aa jaaye. Usme alag-alag samay par alag guard akela ho, ek overlap ho, ek handover ho, aur ek chhota daura ho. Pehle sample me ye sab hai: do guards jo overlap karte hain, minute 20 par guard 2 se guard 1 ka theek handover, aur guard 3 ka ek minute ka daura. Is me ek aisa jawab bhi hai jahan best guard aur sabse lamba stretch alag guards ke hain. Isse hum ideas ko chalayenge, aur baaki examples se unhe test karenge.

Jo dikha use likh lete hain:

- Do padosi event times ke beech room ke guards nahi badalte. Din **tukdon** me bat jaata hai.
- Har tukde me hume do numbers chahiye: room me **kitne** guards hain, aur agar ek hai to **kaun** sa.
- "Kitne" lesson ka sweep hai: har start par `+1`, har end par `−1`, aur ek running sum.

Ab "kaun". Pehla idea jo dimaag me aata hai: jab count ek par aaye, to akela guard wo hai jo sabse baad me aaya. Ise doosre example `1 [0,10), 2 [5,20), 3 [8,12)` par try karte hain. Guard 1 minute 10 par jaata hai aur guard 3 minute 12 par, to 12 se 20 tak room me sirf guard 2 hai. Par sabse baad me guard 3 aaya tha, to ye idea wo 8 minutes guard 3 ko deta hai aur `13 3 8 8` print karta hai.

**Lekin ye galat jawab hai!** Sahi jawab `13 2 8 8` hai. "Jo sabse baad me aaya" wo guard ho sakta hai jo ghar ja chuka hai. Hume aisa number chahiye jo har aane **aur** har jaane par badle.

- "Kaun" ek doosre running number se mil sakta hai: room ke guards ke **numbers ka jod**. Guard `g` aaye to `g` jodo, aur guard `g` jaaye to `g` ghatao. Jab room me theek ek guard ho, ye jod usi guard ka number hai.
- Hume saari `n` shifts padhni hain, to `O(n)` neeche ki seema hai. Events ko time ke order me chahiye, aur sort karne se `O(n log n)` milta hai.

Ye jod ek chhoti chaal hai, aur ise achhe se samajhna chahiye. Hum room me kaun hai iski list nahi rakhte. Hum sirf do numbers rakhte hain, `count` aur `idsum`. Jab `count = 1` ho, room me ek guard hai, aur ek sadasya wale set ka jod wahi sadasya hai. Jab `count` 2 ya zyada ho, to `idsum` koi aisa number hai jiska koi matlab nahi, par tab hum use padhte hi nahi. Ye isliye chalta hai ki ek guard ki apni shifts kabhi overlap nahi karti, to wahi guard ek saath do baar nahi ginta. Agar shifts overlap kar sakti hotin, to `count` guards ki jagah shifts gintata.

### Size humse kya kehta hai?

Constraints ka use karte hain. Hamare paas `n ≤ 3 · 10^4` shifts hain aur times `10^6` tak.

- `O(n^2)` sirf shifts ke liye `9 · 10^8` hai. Tukdon ke saath ye aur zyada hai, lagbhag `1.8 · 10^9`. Ye bahut dheema hai, khaaskar Python me.
- `O(n log n)` shifts ke liye lagbhag `3 · 10^4 × 15 = 4.5 · 10^5` kadam hai, aur `6 · 10^4` events ke liye lagbhag `10^6`. Ye bahut tez hai.
- `T = 10^6` ke saath `O(T)` ek million kadam hai. Ye bhi tez hai, par ye time axis ke size par nirbhar hai, `n` par nahi.
- Guard number par **hash map ya array** har update par `O(1)` hai, aur guard numbers `10^5` tak hain, to `10^5 + 1` numbers ka array chhota hai.

Kaunsa dabba chunein? Events ka `O(n log n)` sort, ya minutes par `O(T)` walk? Abhi tay nahi karte. Pehle ideas try karte hain.

> **Note:** Jab tak saare observations na dekh lo, tay mat karo ki kaunsa madad karega. Seema se match hone wale har complexity dabbe ko likh lo. Ek samasya ke aksar do achhe jawab hote hain, aur doosra code me aasaan ho sakta hai.

### Brute force

Pehla sahi idea din ko har start aur har end par kaat-ta hai. Har tukde ke liye wo har shift se poochta hai ki kya wo us tukde ko cover karti hai:

```python
def solo_duty(shifts):
    xs = sorted(set(x for g, l, r in shifts for x in (l, r)))
    solo = {}
    total = longest = run_len = 0
    run_g = None
    for j in range(len(xs) - 1):
        a, b = xs[j], xs[j + 1]                     # one piece [a, b)
        on = set(g for g, l, r in shifts if l <= a and b <= r)
        if len(on) == 1:
            (w,) = on
            total += b - a
            solo[w] = solo.get(w, 0) + b - a
            run_len = run_len + (b - a) if run_g == w else b - a
            run_g = w
            longest = max(longest, run_len)
        else:
            run_g, run_len = None, 0
    if total == 0:
        return 0, -1, 0, 0
    best = max(solo.values())
    return total, min(w for w in solo if solo[w] == best), best, longest
```

Hamara `brute.py` bilkul yahi karta hai. Ise pehle sample par index 0 se haath se chalate hain. Alag times `0, 5, 10, 20, 25, 26, 30` hain, to chhe tukde hain:

- `[0, 5)`: use cover karne wali shift: `1 [0,10)`. Ek guard, guard 1. Kul 5 ho jaata hai, `solo[1] = 5`, run `(1, 5)` hai.
- `[5, 10)`: `1 [0,10)` aur `2 [5,20)`. Do guards. Run reset ho jaata hai.
- `[10, 20)`: sirf `2 [5,20)`. Guard 2. Kul 15 ho jaata hai, `solo[2] = 10`, run `(2, 10)` hai, aur `longest = 10`.
- `[20, 25)`: sirf `1 [20,30)`. Guard 1. Kul 20 ho jaata hai, `solo[1] = 10`, naya run `(1, 5)`.
- `[25, 26)`: `1 [20,30)` aur `3 [25,26)`. Do guards. Run reset ho jaata hai.
- `[26, 30)`: sirf `1 [20,30)`. Guard 1. Kul 24 ho jaata hai, `solo[1] = 14`, naya run `(1, 4)`.

Natija `24 1 14 10` hai, jaisa umeed thi.

Dekho brute force kya achhe se karta hai. Usme zero lambai ka tukda kabhi nahi aata, kyunki `xs` me koi time do baar nahi hai. Ek guard ki chhoone wali shifts do padosi tukde banati hain jinme wahi akela guard hai, aur stretch chalta rehta hai. Saare nazuk niyam mufat me sahi hain, kyunki list `xs` set se bani thi.

Par har tukda har shift ko dekhta hai. Zyada se zyada `2n − 1 = 59999` tukde hain aur `3 · 10^4` shifts. Ye lagbhag `1.8 · 10^9` checks hain. Ye kaam shifts ke varg ke hisaab se badhta hai: har baar shifts double karne par samay lagbhag chaar guna ho jaata hai. Hamara dheema program `wrong-scan-shifts.py` yahi loop hai, aur `3 · 10^4` shifts par ye bahut dheema hai, khaas kar Python me.

Kya bekaar ja raha hai? Ek tukde se agle tukde tak sirf wahi shifts badalti hain jo seema par shuru ya khatam hoti hain. Baaki sab shifts "kya tum is tukde ko cover karti ho?" ka wahi jawab deti hain jo pehle diya tha. Brute force phir bhi unse dobara poochta hai.

### Better

Bekaar kaam se agla idea milta hai. Har tukde ke liye har shift se nahi poochna chahiye. Balki har shift ko ek baar start par aur ek baar end par khud batane dena chahiye. Iska sasta tareeka hai time par ek **difference array**.

Times `10^6` tak hain, to har minute ke liye ek cell rakh sakte hain. Hum `10^6 + 2` size ke do arrays rakhte hain:

- `cnt[m]`: start minute `l` par 1 jodo aur end minute `r` par 1 ghatao.
- `sm[m]`: `l` par `g` jodo aur `r` par `g` ghatao.

Phir hum minutes 0 se `10^6 − 1` tak running sums `c` aur `s` ke saath chalte hain. Minute `m` par `cnt[m]` ko `c` me aur `sm[m]` ko `s` me jodte hain. Ab `c` minute `m` ke dauraan room ke guards ki ginti hai, aur `s` unke numbers ka jod. Agar `c == 1` hai, to guard `s` hai, aur ye minute guard `s` ke liye solo duty ka ek minute hai. Stretch ka logic aasaan hai: agar pichhla minute usi guard ke liye solo tha, to run 1 se badhta hai. Warna wo 1 se phir shuru hota hai. Jo minute solo nahi hai wo run reset kar deta hai.

```text
cnt, sm = arrays of size 10^6 + 2, all zeros
for each shift (g, l, r): cnt[l] += 1; cnt[r] -= 1; sm[l] += g; sm[r] -= g
c = 0, s = 0, total = 0, longest = 0, run_g = -1, run_len = 0
for m in 0 .. 10^6 - 1:
    c += cnt[m]; s += sm[m]
    if c == 1:
        total += 1; solo[s] += 1
        if run_g == s: run_len += 1 else: run_g = s; run_len = 1
        longest = max(longest, run_len)
    else:
        run_g = -1; run_len = 0
```

Yahan koi tukda nahi hai, to zero lambai ke tukde bhi nahi hain. Har minute ek ikai hai, aur ek minute ya to kisi guard ke liye solo hai ya nahi. Isi liye ye idea itna surakshit hai. Ek guard ki chhoone wali shifts `cnt[m]` aur `sm[m]` me bas ek doosre ko kaat deti hain.

Humne ye Python me likha aur reference se milaaya. Samples par aur 30000 shifts wale boundary relay test par jawab wahi aaya, dono ne `991932 33456 36616 435` print kiya. Python me ise lagbhag 0.3 second laga, kyunki walk ek million minutes par saada loop hai.

Costs `O(n + T + G)` samay hain, `T = 10^6` aur `G = 10^5` ke saath, aur lagbhag `2 × 10^6` numbers ki memory. Array `sm` ko 64-bit values chahiye, kyunki bahut saare guard numbers ka jod `2^31` paar kar sakta hai. To C++ me arrays lagbhag 4 MB (`cnt`) aur 8 MB (`sm`) lete hain. Ye chhota hai.

Phir yahin kyun na ruk jaayein? Do wajah hain. Pehli ye ki walk ek million kadam chalti hai chaahe register me sirf teen shifts hon. Pehle sample par saade sweep ko 8 events (7 alag times) chahiye, aur isko ek million minutes. Doosri wajah ye ki ye time axis ke size ka use karta hai. Agar kal ka register seconds use kare, to `T` `10^9` ho jaata hai, aur arrays fit nahi hote. Events par sweep ko isse farak nahi padta: uska kharch `n` par nirbhar hai. Wo wahi kaam karta hai aur sirf un times par jaata hai jahan kuch hota hai.

> **Note:** Jab coordinates chhote hon to difference array ek achha "better" kadam hai. Intervals ke kai interview problems jaanbujh kar chhote times dete hain, ya bade times dete hain taaki tum events sort karo. Bade coordinates dikhein to "coordinate compression" socho: sirf wahi times rakho jahan kuch badalta hai. Wahi agla kadam hai.

### Optimal

Har shift ko do **events** me badlo: `(l, +g)` aur `(r, −g)`. Events ko time se sort karo. Unpar chalo, `count` aur `idsum` rakhte hue. Jis tukde ko dekhna hai wo jahan shuru hota hai, us se pehle **ek hi time ke saare events saath** lagao:

```text
events = for each shift (g, l, r): (l, +g) and (r, -g); sort by time
count = 0, idsum = 0, total = 0, longest = 0, run_g = -1, run_len = 0
i = 0
while i < number of events:
    t = time of event i
    while event i has time t:            # apply EVERY event at time t
        count += 1 if it is an arrival else -1
        idsum += its signed guard number
        i += 1
    if no events are left: stop
    length = time of event i - t          # the piece [t, next time)
    if count == 1:
        who = idsum
        total += length; solo[who] += length
        if run_g == who: run_len += length
        else:            run_g = who; run_len = length
        longest = max(longest, run_len)
    else:
        run_g = -1; run_len = 0
best guard = smallest g with the largest solo[g] > 0, or -1 if every solo[g] is 0
```

Ek hi time ke saare events pehle kyun lagane hain? Tabhi har `length` positive hota hai, aur hum jo bhi tukda dekhte hain wo samay ka asli stretch hota hai. Isi idea ka ek galat version hum jaldi dekhenge, aur ginenge ki kya bigadta hai.

Iska matlab ye bhi hai ki ek time ke **andar** events ka order maayne nahi rakhta. Minute `t` ke aane aur jaane sab tukde `[t, next)` padhne se pehle lag jaate hain. Lesson ka end-before-start niyam **peaks** ke liye zaroori tha, kyunki wahan code har event ke baad running sum padhta tha. Yahan hum use ek time par ek baar padhte hain, to time ke andar kisi niyam ki zaroorat nahi.

Best guard "sabse badon me sabse chhota number" kyun chuna jaata hai? Hum guard numbers 1 se upar scan karte hain aur sirf tab update karte hain jab `solo[g]` ab tak ke best se **sakhti se** bada ho. Sabse badi value tak pahunchne wala pehla guard use rakhta hai, aur wo sabse chhota number hai. Best ko `−1` aur samay 0 se shuru karte hain aur sirf positive samay par update karte hain. To jab bilkul solo samay na ho, jawab `−1 0` hi rehta hai.

Pehle sample par ise index 0 se haath se chalate hain. Sorted events ye hain:

```text
time   0    5    10   20         25   26   30
event  +1   +2   -1   -2, +1     +3   -3   -1
```

```text
time  apply        count  idsum  piece      length  solo?     who  total  run (who, len)  longest
0     +1           1      1      [0, 5)     5       yes       1    5      (1, 5)          5
5     +2           2      3      [5, 10)    5       no        -    5      (-, 0)          5
10    -1           1      2      [10, 20)   10      yes       2    15     (2, 10)         10
20    -2, +1       1      1      [20, 25)   5       yes       1    20     (1, 5)          10
25    +3           2      4      [25, 26)   1       no        -    20     (-, 0)          10
26    -3           1      1      [26, 30)   4       yes       1    24     (1, 4)          10
30    -1           0      0      (no more events)
```

Time 20 par dono events tukda padhne se pehle lag jaate hain. `count` `1 → 0 → 1` jaata hai, par hum sirf aakhri 1 dekhte hain. `idsum` `2 → 0 → 1` jaata hai, to akela guard 1 hai. Stretch ka maalik guard 2 se guard 1 ho jaata hai, to wo phir se lambai 5 se shuru hota hai. Time 26 par guard 3 jaata hai aur guard 1 phir akela hai, par stretch naya hai, kyunki do-guard wale tukde `[25, 26)` ne use tod diya tha.

Har guard ke samay `solo[1] = 5 + 5 + 4 = 14` aur `solo[2] = 10` hain. Best guard 14 ke saath 1 hai. Output `24 1 14 10` hai, jaisa umeed thi.

Ab doosra sample:

```text
time  apply        count  idsum  piece      length  solo?  who  run (who, len)  longest
0     +2           1      2      [0, 5)     5       yes    2    (2, 5)          5
5     -2, +2       1      2      [5, 9)     4       yes    2    (2, 9)          9
9     -2, +7       1      7      [9, 14)    5       yes    7    (7, 5)          9
14    -7           0      0      [14, 16)   2       no     -    (-, 0)          9
16    +4           1      4      [16, 18)   2       yes    4    (4, 2)          9
18    -4, +7       1      7      [18, 22)   4       yes    7    (7, 4)          9
22    -7           0      0      (no more events)
```

Time 5 par guard 2 ki do shifts chhooti hain. Stretch chalta rehta hai aur 9 tak badh jaata hai. Time 9 par room me ek guard hi rehta hai, par guard 2 se 7 ho jaata hai, to naya stretch shuru hota hai. Kul samay `solo[2] = 9`, `solo[4] = 2` aur `solo[7] = 5 + 4 = 9` hain. Guards 2 aur 7 9 par barabar hain, aur guard 2 jeet-ta hai. Kul `9 + 5 + 2 + 4 = 20` hai. Output `20 2 9 9` hai.

Ab tricky edge case, jahan teen events minute 6 baant-te hain:

```text
time  apply          count  idsum  piece      length  solo?  who  total  run (who, len)  longest
0     +1             1      1      [0, 3)     3       yes    1    3      (1, 3)          3
3     +2             2      3      [3, 6)     3       no     -    3      (-, 0)          3
6     -2, -1, +2     1      2      [6, 12)    6       yes    2    9      (2, 6)          6
12    -2             0      0      (no more events)
```

Minute 6 par events `-2, -1, +2` order me lagte hain. Pehle ke baad `count` 1 aur `idsum` 1 hai. Doosre ke baad `count` 0 hai. Teesre ke baad `count` 1 aur `idsum` 2 hai. Sirf aakhri halat hi asli room hai. Agar hum pehle event ke baad room padhte, to socha jaata ki guard 1 akela hai. Ye ek jhootha room hota, zero lambai ke tukde ke saath. Yahan galat beech ki halatein kuch bigaadti nahi, kyunki guard 2 minute 6 se pehle akela nahi tha, to todne ke liye koi stretch tha hi nahi. Doosre sample par ye bigaadti hain (Galat tareeka 1). Aam taur par, ek stretch sirf aise minute se guzar sakta hai jisme ek hi guard ke do events hon, teen events wale minute se kabhi nahi: teesre guard ka jaana batata hai ki akela guard pehle akela nahi tha, aur teesre ka aana batata hai ki wo baad me akela nahi hai. Teeno events saath lagane se hume sirf asli room dikhta hai: guard 2. Solo kul `solo[1] = 3` aur `solo[2] = 6` hain, best guard 2 hai, aur output `9 2 6 6` hai.

Ek aur run, guards 8 aur 9 wale example par, kyunki ye do "longest" ideas ko alag karta hai:

```text
time  apply   count  idsum  piece        length  solo?  who  run (who, len)  longest  solo[8]
0     +8      1      8      [0, 40)      40      yes    8    (8, 40)         40       40
40    +9      2      17     [40, 60)     20      no     -    (-, 0)          40       40
60    -9      1      8      [60, 100)    40      yes    8    (8, 40)         40       80
100   -8      0      0      (no more events)
```

Guard 8 ke 80 solo minutes jama hote hain, par 40 ke do stretches me, kyunki beech me guard 9 ka daura run ko reset kar deta hai. Output `80 8 80 40` hai. Jo solution run ko non-solo tukde ke paar chalne deta hai, "kyunki wahi guard wapas aata hai", wo sabse lamba stretch 80 print karta hai. Ye galat hai, kyunki bees minute guard 8 akela nahi tha.

Aur sabse chhota case, do guards bina solo samay ke: minute 0 par events `+3, +4` aur minute 5 par `-3, -4`. Minute 0 ke baad `count = 2` hai, to tukda `[0, 5)` solo nahi hai. Minute 5 ke baad koi event nahi bachta. `total` 0 rehta hai, har `solo[g]` 0 rehta hai, aur aakhri scan `0 -1 0 0` print karta hai.

### Ek lamba din, shuru se ant tak

Samples chhote hain. Ek vyast din bhi chalate hain, taaki saare niyam saath kaam karte dikhein. Register me chhe shifts hain:

```text
shifts  4 [0,8), 9 [3,6), 4 [8,11), 2 [11,15), 9 [13,18), 5 [15,18)
```

Yahan teen theek handovers hain: guard 4 khatam karke minute 8 par phir shuru karta hai, guard 4 minute 11 par guard 2 ko duty saunpta hai, aur guard 2 minute 15 par guard 5 ko saunpta hai jabki guard 9 abhi room me hai. Sweep chalate hain:

```text
time  apply        count  idsum  piece      length  solo?  who  total  run (who, len)  longest
0     +4           1      4      [0, 3)     3       yes    4    3      (4, 3)          3
3     +9           2      13     [3, 6)     3       no     -    3      (-, 0)          3
6     -9           1      4      [6, 8)     2       yes    4    5      (4, 2)          3
8     -4, +4       1      4      [8, 11)    3       yes    4    8      (4, 5)          5
11    -4, +2       1      2      [11, 13)   2       yes    2    10     (2, 2)          5
13    +9           2      11     [13, 15)   2       no     -    10     (-, 0)          5
15    -2, +5       2      14     [15, 18)   3       no     -    10     (-, 0)          5
18    -9, -5       0      0      (no more events)
```

Har guard ke samay `solo[4] = 3 + 2 + 3 = 8` aur `solo[2] = 2` hain. Kul 10 hai, best guard 4 hai 8 ke saath, aur sabse lamba stretch 5 hai: guard 4 ka `[6, 8)` aur `[8, 11)` jude hue, kyunki guard 4 ki apni shifts minute 8 par chhooti hain. Output `10 4 8 5` hai, aur brute force aur reference dono sehmat hain.

Dekho teen galat programs is din par kya print karte hain. Last-arrived program `10 4 6 3` print karta hai: tukde `[8, 11)` par aakhri aane wala phir guard 4 hai, to wahan theek hai, par `[6, 8)` par aakhri aane wala guard 9 hai, jo jaa chuka hai, aur guard 4 ke 2 solo minutes kat jaate hain. Event-by-event program `10 4 8 3` print karta hai: kul aur best guard sahi hain, par minute 8 ka chhoona guard 4 ke 5 ke stretch ko 2 aur 3 me kaat deta hai. Tie wala program `10 4 8 5` print karta hai, jo sahi jawab hai, kyunki is din koi tie nahi. Ek din bug chhupa sakta hai. Isi liye test set ko bahut se alag din chahiye, aur hum chhote examples rakhte hain jo har ek ek hi bug ko nishana banate hain.

### Ye sahi kyun hai? Ek proof

Walk examples par sahi lagti hai, par examples proof nahi hain. Yahan paanch chhote kadamon me ek proof hai. Ye ek **invariant** use karta hai, ek aisa tathya jo loop ke har check par sach rehta hai. Phir ye tukdon par induction use karta hai.

Maano `t_1 < t_2 < ... < t_k` alag event times hain. Ek "asli" guard `g` **minute `m` par room me hai** agar uski kisi shift ke liye `l ≤ m < r` ho.

**Claim 1. Tukde ke andar room tay rehta hai.** Tukda `[t_j, t_{j+1})` lo. Is ke theek andar koi shift shuru ya khatam nahi hoti, kyunki har start aur end kisi `t` par hai. `l ≤ t_j` aur `t_{j+1} ≤ r` wali shift poore tukde ko cover karti hai. `r ≤ t_j` ya `l ≥ t_{j+1}` wali shift usme se kuch bhi cover nahi karti. Teesra prakaar nahi hai, kyunki `l` aur `r` event times hain. To tukde ke har minute par guards ka set wahi hai.

**Claim 2. Invariant.** Jab inner loop `t_j` time ke saare events laga chuka ho, tab `count` `[t_j, t_{j+1})` ke dauraan room ke guards ki ginti hai, aur `idsum` unke numbers ka jod hai.

*`j` par induction se proof.* Kisi bhi event se pehle `count = 0` aur `idsum = 0` hain, aur room khaali hai (ye base hai: kuch shuru nahi hua). Maano claim `t_{j-1}` ke baad sahi hai, to dono numbers `[t_{j-1}, t_j)` ka room batate hain. Us room se `[t_j, t_{j+1})` ke room tak jaane me badlaav theek time `t_j` par hota hai. Jo shift `t_j` par shuru hoti hai wo apna guard jodti hai, aur jo shift `t_j` par khatam hoti hai wo apna guard hatati hai. Jo shift `t_j` par khatam hoti hai wo `[t_{j-1}, t_j)` ko cover kar rahi thi, to uska guard purane room me tha, aur `g` ghatana sahi hai. Jo shift `t_j` par shuru hoti hai wo purane tukde ko cover nahi kar rahi thi, to use jodna sahi hai. Kyunki ek guard ki apni shifts kabhi overlap nahi karti, ek guard bina hataye kabhi do baar nahi jodta, to room ek set hai aur `count` guards ginta hai, shifts nahi. Loop `t_j` par har start ke liye `+1, +g` aur har end ke liye `−1, −g` lagata hai, aur kuch nahi. To naye `count` aur `idsum` naye room ko batate hain. ∎

Ek baat aur: `t_j` ke events kis order me lagte hain isse farak nahi padta. Jod me order se farak nahi padta, to aakhri values wahi rehti hain. Sirf aakhri values padhi jaati hain.

**Claim 3. Jab `count = 1` ho, `idsum` wahi guard hai.** Claim 2 se `idsum` room ke guards ke numbers ka jod hai, aur room me theek ek guard hai. Ek number ka jod wahi number hai.

**Claim 4. Teeno jawab sahi hain.**

- *Kul* un minutes ki ginti hai jinme room me theek ek guard ho. Claim 1 aur Claim 2 har tukde ko ek count dete hain, to kul `count = 1` wale tukdon ki lambaiyon ka jod hai. Loop yahi jodta hai. `[t_1, t_k)` ke bahar ke minutes me room me koi nahi, to wo solo nahi hain.
- *Guard `g` ka samay* un tukdon ki lambaiyon ka jod hai jinka akela guard Claim 3 ke hisaab se `g` hai. Loop yahi `solo[g]` me jodta hai.
- *Sabse lamba stretch.* Stretch ek hi akele guard wale padosi solo tukdon ki maximal run hai. Do padosi tukde `[t_{j-1}, t_j)` aur `[t_j, t_{j+1})` ke beech koi gap nahi, kyunki pehla wahin khatam hota hai jahan doosra shuru hota hai, aur har tukde ki lambai positive hai (times `t` alag hain). To dono tukdon me poore samay wahi guard akela hai, aur stretch sach me bina toota hai. Ab guard `w` ke solo tukde ke baad agle tukde ke teen cases dekhte hain: wo `w` ke liye solo hai (run badhta hai), wo kisi doosre guard ke liye solo hai (naya run shuru hota hai, aur `w` ka run khatam), ya wo solo nahi hai (run khatam). Loop me bilkul yahi cases hain. Tukdon par induction se, har tukde ke baad `run_len` us tukde me khatam hone wale stretch ki lambai hai, aur `longest` un sab ka maximum hai. ∎

**Claim 5. Best guard sahi hai.** Aakhri scan guard numbers ko badhte order me dekhta hai aur best tabhi badalta hai jab `solo[g]` sakhti se bada ho. To ant me best value saare `solo[g]` ka maximum hai. Rakha gaya guard use pehle paane wala hai, yani us value wala sabse chhota number. Agar maximum 0 hai to kuch badla nahi gaya, aur jawab `−1 0` hai.

Proof ye bhi dikhata hai ki bug sirf kin jagahon par aa sakta hai: ek time ke saare events lagne se pehle room padhna (Claim 2 ka "`t_j` ke baad ka room" toot-ta hai), `count ≠ 1` par `idsum` padhna (Claim 3 toot-ta hai), teen cases me se kisi me stretch ko galat sambhaalna (Claim 4 toot-ta hai), aur best guard ko galat chunna (Claim 5 toot-ta hai). Hamare har galat-jawab wale program ne bilkul ek claim todi hai; dheema wala koi claim nahi todta, wo bas dheema hai. Dekhte hain.

### Teen galat tareeke

Achhe learners galat ideas ki list rakhte hain aur ye bhi ki wo kyun fail hote hain. Ye teen hain, har ek ke saath us program ka asli output jo humne chalaya.

**Galat tareeka 1: har event ke baad room dekho.** Sweep me ye sabse swabhaavik badlaav hai. Ye har time ke baad nahi, har event ke baad halat dekhta hai. Code `wrong-event-by-event.cpp` yahi karta hai. Doosre sample par ye `20 2 9 5` print karta hai. Sahi jawab `20 2 9 9` hai. Kul aur best guard sahi hain, par sabse lamba stretch 5 hai. Kya hua? Minute 5 par guard 2 ki pehli shift khatam hoti hai aur doosri shuru hoti hai. Galat code pehle `-2` sambhaalta hai. Count 0 par aa jaata hai aur agle event tak ke tukde ki lambai 0 hai. Count 0 hai, isliye ye (0 lambai ka) tukda solo nahi hai, aur run reset ho jaata hai. Phir `+2` aata hai, aur naya run 4 se shuru hota hai. Is tarah guard 2 ka stretch do hisson me kat jaata hai: 5 aur 4. Wahi bug `4 [0,3), 4 [3,6), 4 [6,9)` par (ek guard ki teen chhoone wali shifts) `9 4 9 9` ki jagah `9 4 9 3` print karta hai.

Seekh Claim 2 me hai: room tabhi tay hota hai jab ek time ke **saare** events lag chuke hon. Ek hi minute ke do events ke beech koi asli room nahi hota.

**Galat tareeka 2: akela guard wahi hai jo sabse baad me aaya.** Ye idea hum upar ke safar me mil chuke hain, jahan isne `13 2 8 8` ki jagah `13 3 8 8` print kiya tha. `wrong-last-arrived.py` yahi idea code me hai. Pehle sample par ye `24 1 14 10` ki jagah `24 1 10 10` print karta hai: aakhri tukde `[26, 30)` me guard 3 abhi gaya hai aur guard 1 akela hai, par sabse baad me guard 3 aaya tha, to galat code wo 4 minutes us guard ko deta hai jo jaa chuka hai, aur guard 1 ko sirf `5 + 5 = 10` milta hai. Ye idea tab sach hai jab guards aane ke ulte order me jaayein, stack ki pletton ki tarah, aur aam taur par galat hai. Seekh Claim 3 me hai: jo number sirf sabse naye aane wale ko yaad rakhta hai wo kisi ke jaane ke baad nahi jaan sakta ki kaun bacha. Jo number har aane **aur** har jaane par badalta hai, jaise jod, wo jaan sakta hai.

**Galat tareeka 3: `idsum` ko 32 bits me rakho.** Room me guard numbers ka jod bada ho sakta hai. Room me `3 · 10^4` guards aur `10^5` tak numbers ke saath ye lagbhag `3 · 10^9` tak pahunch sakta hai, jo `2^31 − 1 = 2147483647` se zyada hai. Humne ek test banaya: guards 70001 se 99999 `[0, 10)` me kaam karte hain aur guard 100000 `[0, 20)` me. Ye 30000 shifts hain. Minute 0 par `idsum` `2550015000` hai. Sahi jawab `10 100000 10 10` hai. Humne reference ko `int idsum` ke saath compile kiya aur compiler ke undefined behaviour checker ke saath chalaya. Wo ye kehkar ruk gaya: `signed integer overflow: 95891 + 2147458995 cannot be represented in type 'int'`. Checker ke bina wahi program hamari machine par sahi jawab `10 100000 10 10` print karta raha. Number wrap ho jaata hai, aur wrap sangat hota hai, to room ek guard par simatne par jod chhote value par wapas aa jaata hai. Par bhasha iska vaada nahi karti. Compiler maan sakta hai ki overflow kabhi nahi hoga, aur tab kuch bhi ho sakta hai. To `idsum` ko 64 bits me rakho: C aur C++ me `long long`, Java me `long`. Python integers ki koi seema nahi, aur JavaScript numbers `2^53` tak exact hain, jo `3 · 10^9` se bahut upar hai.

> **Note:** Har bug galat jawab nahi dikhata. Kuch bug sirf "kismat" hote hain. Jo overflow aaj sahi wrap ho raha hai wo bhi bug hai, aur agla compiler ya flag use asli failure bana sakta hai. Agar constraints ke hisaab se koi number `2^31` paar kar sakta hai, to use pehli line se 64-bit likho.

Do aur galat ideas chhote hain, par humare tests ne unhe pakda. Pehla tie ka niyam hai: best guard `>` ki jagah `>=` se lo, to tie bade number ko milta hai. `wrong-tie-largest-id.java` yahi karta hai. Doosre sample par ye `20 2 9 9` ki jagah `20 7 9 9` print karta hai. Doosra khaali case hai: best guard ko `−1` ki jagah 0 se shuru karo. `wrong-no-solo-zero.cpp` yahi karta hai. Ek hi shift wale do guards par ye `0 -1 0 0` ki jagah `0 0 0 0` print karta hai, ek aisa guard bata kar jo hai hi nahi.

Ek aur galat mod ke baare me sochna hai. Jab bhi koi **shift** khatam ho, stretch khatam karna lalchata hai, kyunki event wahin hai. Par shift ka khatam hona guard ka jaana nahi hai: wahi guard usi minute agli shift shuru kar sakta hai. Stretch tabhi khatam hona chahiye jab **akela guard badle** ya room **solo na rahe**. Events ko time se group karna aur `who` ko `run_g` se milaana tod ko theek sahi jagahon par rakhta hai, aur kahin nahi.

### Doosra nazariya: solo tukde merge karo

Jawab ko dekhne ka ek aur tareeka hai. Pehle din ko tukdon me kaato, aur sirf solo tukde rakho, har ek par uske guard ka label ke saath. Pehle sample ke solo tukde `(1, [0,5))`, `(2, [10,20))`, `(1, [20,25))` aur `(1, [26,30))` hain. Ab ek tukde ko pichhle me **merge** karo jab dono ka guard wahi ho aur pichhla theek wahin khatam ho jahan ye shuru hota hai. Pehle do merge nahi hote (alag guards). Doosra aur teesra merge nahi hote (alag guards). Teesra aur chautha merge nahi hote (beech me ek minute ka gap hai). To stretches `5`, `10`, `5` aur `4` hain, aur sabse lamba 10 hai.

Ye "chhoone wale intervals ko merge karo" ka classic kadam hai, jo guard label wale solo tukdon par laga hai. Hamara sweep ye saath-saath kar leta hai: `run_g` pichhle tukde ka label hai, aur "pichhla tukda theek yahin khatam hota hai" ki shart ki jagah "pichhla tukda solo tha" hai, kyunki sweep har non-solo tukde ke baad `run_g = -1` kar deta hai. Dono nazariye saath dekhne se madad milti hai. Sweep tukde dhoondhta hai, aur merge ka niyam stretches dhoondhta hai. Dono kaam alag hain, aur har ek ka apna invariant hai.

### Akela guard batane ke aur tareeke

Jod akela tareeka nahi hai. Room ke guards ka **hash set** bhi chalta hai: aane par jodo, jaane par hatao, aur jab uska size 1 ho to akela sadasya padho. Ye har event par `O(1)` hai, aur thodi zyada memory aur code chahiye. Har guard ka **counter** bhi isi tarah chalta hai. Aur **XOR** bhi chalta hai: har guard number ko andar aur bahar XOR karo. Ek number ka khud se XOR zero hai, to har aana apne jaane se ulat jaata hai, aur ek guard bache to XOR us guard ka number hai. `2^17` se chhote numbers ka XOR hamesha `2^17` se chhota rehta hai, aur guard numbers `10^5 < 131072` tak hain, isliye wo overflow nahi karta.

Jod ki chaal har us operation par chalti hai jahan har value ko "undo" kiya ja sake, jaise jod aur XOR. Ye `max` par nahi chalti, kyunki jaane wala maximum ko undo nahi kar sakta. Chaal kyun chalti hai ye jaanna aapko bilkul bata deta hai ki wo kab rukegi.

### Bhaari auzaar jo bhi chalte hain

Kuch aur auzaar is samasya ko hal karte hain, par zaroorat se bhaari hain. Time axis par "range me jodo" wala **segment tree** har minute par guards ki ginti rakh sakta hai, aur baad me queries ka jawab de sakta hai. Iska kharch bahut code ke saath `O(n log T)` hai, aur yahan kuch extra nahi deta, kyunki hume sirf baayen se daayen ek pass chahiye. Room ke abhi ke guards ka **ordered multiset**, aane par insert aur jaane par erase ke saath, bhi chalta hai: jab uska size 1 ho, uska akela sadasya padho. Iska kharch har event par `O(log n)` hai aur barabar values par dhyaan chahiye. Aur end time par **priority queue** "room me kaun hai" ke liye chalti hai, par saadi queue kisi guard ko order se bahar jaane par nahi hata sakti, jab tak lazy deletion na jodo.

Jab saada running sum kaafi ho, use use karo. Interview ka sabse achha jawab wo hai jo sabse saada ho aur jise tum prove kar sako.

### Saar

Insights ikatthe karte hain, taaki solution yaad se wapas bana sako:

1. Din tukdon me bat-ta hai. Har tukde me room tay hai.
2. Har tukde ke liye `count` batata hai ki room me kitne guards hain, aur `idsum` batata hai ki kaun, jab count 1 ho.
3. Tukda padhne se pehle ek time ke **saare** events lagao.
4. Usi guard ka solo tukda stretch badhata hai, doosre guard ka solo tukda naya shuru karta hai, aur non-solo tukda use khatam karta hai.
5. `idsum` ko 64 bits me rakho. Guards ko badhte order me strict `>` se scan karo, `−1` se shuru karke.

Equations me: `count(t) = #starts(≤ t) − #ends(≤ t)`, `idsum(t) = Σ g over starts(≤ t) − Σ g over ends(≤ t)`, aur jab `count = 1` ho to akela guard `who = idsum` hai.

## Code likho

Agar examples aur pseudocode taiyaar hain, to code chhota hai. Likhne se pehle kuch sanity checks:

- Kya wahan shuru hone wala tukda padhne se pehle **ek time ke saare events** lagte hain? Haan. Zero lambai ka koi tukda kabhi nahi dekha jaata.
- Kya akela guard **`idsum`** hai, sirf `count == 1` hone par padha? Haan.
- Kya C, C++ aur Java me `idsum` **64-bit** number hai? Haan.
- Kya **usi** guard ka solo tukda stretch badhata hai, aur **doosre** guard ka solo tukda naya shuru karta hai? Haan.
- Kya **non-solo** tukda (zero guards ya do ya zyada) stretch reset karta hai? Haan.
- Kya best guard numbers ko **upar** ki taraf **strict** `>` ke saath scan karke milta hai, `−1` aur 0 se shuru karke? Haan.
- Kya loop events khatam hone par rukta hai, aakhri event ke baad koi tukda padhe bina? Haan.
- Kya guard samay ke array me guard number `10^5` ke liye jagah hai? Haan, usme `10^5 + 1` cells hain.

Har guard ke samay `10^5 + 1` size ke array me rehte hain, guard number se indexed. C++ me hum `(time, signed guard)` ka `vector<pair<int, int>>` sort karte hain. Java me objects sort karne se bachne ke liye har event ek `long` me pack hota hai: upar ke bits me time aur neeche ke 20 bits me `g + 2^19`, to `long` array sort karna time se sort karta hai, aur unpack karna signed guard wapas deta hai. C chhote struct par `qsort` use karta hai. JavaScript time par compare function ke saath jodiyon ke arrays sort karta hai.

Java packing kyun chalti hai? Time zyada se zyada `10^6` hai, jise 20 bits chahiye. Value `g + 2^19` `2^19 − 10^5` aur `2^19 + 10^5` ke beech hai, jo positive aur `2^20` se chhoti hai. To `time · 2^20 + (g + 2^19)` time ko upar ke bits me aur signed guard number ko, positive banane ke liye khiskaa kar, neeche ke 20 bits me rakhta hai. Do packed values compare karna pehle times compare karta hai, aur barabar times par hi guard hisse, jo sort ko bas chahiye. Unpack karne ke liye `>> 20` time deta hai, aur `(value & (2^20 − 1)) − 2^19` signed guard wapas deta hai. Do chhote numbers ko ek `long` me pack karna objects banaye bina jodiyan sort karne ki aam Java chaal hai.

Bhashaon ke baare me kuch baatein. C++ me `pair<int, int>` sort karna pehle time se aur phir signed guard number se sort karta hai. Isse jaane wale (negative numbers) usi time ke aane walon se pehle aate hain. JavaScript me default `sort()` numbers ko text ki tarah compare karta hai, to `[10, 9, 100].sort()` `[10, 100, 9]` deta hai. Hamesha compare function do, jaisa reference karta hai. C me `qsort` ko aisa compare function chahiye jo `int` lautaye: bade values ke liye `a - b` mat lautao, kyunki ghatav overflow kar sakta hai. Python me saara input `sys.stdin.buffer.read().split()` se padhna line-by-line padhne se tez hai.

[[code-tabs]]

### Code ko line-by-line padhna

Reference ko ek baar naksha ki tarah padhte hain. Function me chaar hisse hain.

1. **Events banao.** Har shift do events deti hai, `(l, +g)` aur `(r, −g)`. Hum sign ko guard number me rakhte hain. Guard numbers kam se kam 1 hain, to `+g` aur `−g` kabhi ek doosre se nahi ulajhte.
2. **Unhe sort karo.** Sort key time hai. Aur kuch maayne nahi rakhta.
3. **Events par groups me chalo.** Bahar ka loop agle event ka time `t` leta hai. Andar ka loop us time ke har event ko `count` aur `idsum` me lagata hai. Phir wo poochta hai ki events bache hain ya nahi. Agar nahi, to walk khatam: aakhri event ke baad room khaali hai, to padhne ko koi tukda nahi. Warna `length` agle time tak ki doori hai. Phir `if count == 1` block aata hai jisme teen updates hain (kul, `solo[who]`, run) aur `else` shaakha jo run reset karti hai.
4. **Best guard dhoondho.** Guard numbers par 1 se `10^5` tak ek loop, strict `>` ke saath.

Agar tum ye chaar hisse yaad se bol sakte ho, to poora solution kisi bhi bhasha me kuch minutes me dobara likh sakte ho.

`main` hissa `n` aur phir `n` shifts padhta hai, function ek baar call karta hai, aur chaar numbers ek line me print karta hai. Chaaron numbers ek hi walk se aate hain. Shifts par koi doosra pass nahi, sirf end me guard numbers par scan.

Code kitna chhota hai, ye tumhe hairaan karna chahiye. Mehnat sochne me thi: tukde kya hain, do running numbers ka matlab kya hai, aur ek minute ke events saath kyun jaate hain. Jab ye saaf ho jaaye, to loop kuch lines ka hai.

## Jaancho aur seekho

Pehla sample ek baar aur dekhte hain. Ye samay ka har tukda hai, solo ya nahi, aur stretch ka badhna aur tootna:

[[visual:solo-guard-dry-run]]

Slider se tukde-tukde chalo. Tukde `[20, 25)` par dekho ki `count` aur `idsum` dono 1 hain, jabki minute 20 ke events `-2` aur `+1` the. `[25, 26)` par dekho ki `run_len` wapas 0 ho gaya.

### Time complexity kya hai?

Events banana `O(n)` hai, unhe sort karna `O(n log n)` hai, aur walk `O(n)` hai: har event ek baar lagta hai aur har tukda ek baar padha jaata hai. Guard numbers par aakhri scan `G = 10^5` ke saath `O(G)` hai. Time complexity (samay) **`O(n log n + G)`** hai.

Constants dekhte hain. `2n = 6 · 10^4` events hain. Sort ko lagbhag `2n × log2(2n)` chahiye, yani `6 · 10^4 × 16 ≈ 10^6` comparisons. Walk har event ek baar padhta hai, to ye `6 · 10^4` kadam hain aur zyada se zyada `6 · 10^4` tukde. Scan `10^5` kadam hai. Kul lagbhag `1.2 · 10^6` saade kadam hain. Ye input padhne ke kharch se bhi kam hai. `30000` shifts wale relay din par humare run me Python reference ko lagbhag 0.1 second laga, aur C++ ko lagbhag 0.02 second.

```text
method                                n = 3 * 10^4 shifts
check every shift for every piece     about 1.8 * 10^9 checks
difference array over minutes         about 10^6 steps (and 12 MB)
sort events + one sweep               about 1.2 * 10^6 steps
```

Is size par difference array aur event sweep ke kadam lagbhag barabar hain, kyunki din me `10^6` minutes hain aur register me `6 · 10^4` events.

### Space complexity kya hai?

`O(n + G)`: events, aur har sambhav guard number ke liye ek counter. Numbers me, `6 · 10^4` events (C++ pairs me lagbhag aadha megabyte, ya packed Java `long`s ki tarah har ek `8` bytes) aur 8 bytes ke `10^5 + 1` counters (800 KB). Ye 256 MB seema se bahut neeche hai.

### Jawab haath se kaise jaanchein

Shifts ko bars ki tarah banao. Time line ke neeche har tukde ke liye guards ki ginti likho aur, jab ek ho, guard ka number, jaisa humari pehli tasveer me. Kul ek-guard wale tukdon ki lambaiyon ka jod hai. Best guard ke liye har guard ke solo tukde jodo. Sabse lambe stretch ke liye ek hi guard wale padosi solo tukde jodo, aur sabse lambi judi run lo.

Do jaldi wale checks ko koi drawing nahi chahiye. Kul kabhi saari shifts ke union ki lambai (kam se kam ek guard wala samay) se zyada nahi ho sakta. Aur sabse lamba stretch kabhi best guard ke samay se zyada nahi ho sakta, kyunki stretch ek guard ka hai aur us guard ke solo samay ka hissa hai. Agar tumhara output koi bhi seema todta hai, to bug tukde padhne me hai, aakhri scan me nahi.

### Hum kitne pakke ho sakte hain?

Humne ek **stress test** chalaya. Humne 2000 random chhote din banaye, jinme 10 tak shifts aur 2 se 5 guards the, 8 se 40 minute ke din par, bahut saari chhoone wali shifts ke saath, aur reference ko brute force se milaya. Koi farak nahi mila. Humne galat-jawab wale programs ko bhi aise dinon par chalaya, aur har ek kisi na kisi din par fail hua. Best guard ko 0 se shuru karne wala program sabse kam baar fail hua, kyunki jab guards kam aur shifts lambi hon to bilkul solo samay na hone wala din kam milta hai. Isi liye test set me iske liye haath se banaya case bhi hai. Kam guards aur chhote din events ko takraate hain, aur takraate events me hi bug rehte hain.

### Tests kaise bane hain

Hamare tests me groups hain, aur har group ki ek wajah hai. **Samples** upar ke do examples hain. **Minimal** group me ek shift hai, do guards jo hamesha saath hain, aur ek handover. **Boundary** group me sabse bada guard number, 0 se `10^6` tak ka poora din, aur poore din me chhoone wali shifts wala ek guard hai. **Edge** group me wo cases hain jinke naam humne examples me liye: jo guard sabse baad me aaye aur sabse pehle jaaye, beech ka ek daura, ek guard ki teen chhoone wali shifts, baar-baar handover, ek guard jo doosre ke saath kaam karke phir akela ho, aur gaps jab room me koi nahi.

Phir generated groups hain. Generator me modes hain. `relay` mode me har shift wahan shuru hoti hai jahan doosri khatam hoti hai, to theek handovers har jagah hain, aur kabhi-kabhi do guards ek ya do minute overlap karte hain. `crowd` mode me shifts lambi hain aur bahut guards hain, to solo samay kam hai. `sparse` mode me shifts chhoti aur door-door hain, to solo samay bahut hai. `double` mode me har shift do guards ek saath karte hain, to koi solo samay nahi, aur `3 · 10^4` shifts par bhi jawab `0 -1 0 0` hai. `random` aur `mix` modes me guards ek saath alag shapes follow karte hain. **Anti** group me kam guards wale bade relay din hain jahan chhoone wali shifts har jagah hain, aur ek bada din jahan har shift double hai. Ye brute force ke liye sabse bura case aur stretch logic ke liye kathin case hain.

### Agar seemaayein badi hotin to?

Maano `n = 10^6` shifts aur times `10^9` tak. Events `2 · 10^6` hain. Sort ab bhi `O(n log n)` hai, lagbhag `4 · 10^7` comparisons, to C++ me ek second se kam lagta hai. Packed Java chaal ko ab time ke liye 30 bits aur signed guard ke liye 21 bits chahiye, yani 51 bits, jo ab bhi `long` me fit hote hain. Agar guard numbers bade hon to `solo` array ko map banana padega. Memory `2 · 10^6` events hai, jo packed `long`s me lagbhag 16 MB hai. Minutes par difference array khatam, kyunki `10^9` cells bahut hain, aur event sweep hi ek raasta hai.

Agar times chhote hon par `n` bahut bada ho to? Tab events ka time par **counting sort** `O(n + T)` hai aur comparison sort ko haraata hai. `T = 10^6` ke saath hum har minute ke liye ek bucket bana sakte hain, events ko buckets me rakh sakte hain aur buckets ko order me chala sakte hain. Ye difference array jaisa hi hai, bas khaali bucket par tukde chhod diye jaate hain. Interview me ise batana achha hai, chaahe code na karo.

### Dilchasp baatein

- Kul solo samay ko aise bhi likh sakte hain: "kam se kam ek guard wala samay" minus "kam se kam do guards wala samay". Dono lesson jaise sweeps hain.
- Jawab is par nirbhar nahi ki shifts kaise likhi gayi hain, sirf times aur guards par. Input lines ko phenta jaaye to bhi output nahi badalta.
- Walk ko kabhi nahi jaanna padta ki guard kaunsi **shift** par hai, sirf kaunsa **guard** hai. Isi liye ek guard ki do chhoone wali shifts sweep ko bilkul ek lambi shift jaisi dikhti hain: usi minute ka jaana aur aana `count` aur `idsum` dono me ek doosre ko kaat dete hain.
- Guard numbers par aakhri scan chhote se chhote input par bhi `10^5` kadam leta hai. Yahan ye theek hai. Guard numbers `10^9` tak hon to hum dictionary use karenge aur sirf uski keys scan karenge.
- "Better" idea aur "optimal" idea do paimaanon par ek hi idea hain: ek har minute dekhta hai, doosra sirf un minutes ko jab room badalta hai. Time ko dilchasp points tak dabana interval problems ki sabse aam chaalon me se ek hai.

### Aam galtiyan

Upar ke teen galat tareeke mukhya galtiyan hain. Baaki ye hain:

- Jab bhi koi **shift** khatam ho tab stretch todna, us samay ki jagah jab akela **guard** badle ya room solo na rahe.
- Do **alag** guards ke solo tukdon ko ek stretch me jodna, kyunki dono me `count == 1` hai.
- Har tukde ke liye har shift check karna: sahi hai, par `O(n^2)`.
- Stretch ko non-solo tukde ke paar zinda rakhna, kyunki baad me wahi guard phir akela hai. Ek minute ka saath use todna chahiye.
- `count` 0 ya 2 hone par `idsum` ko akela guard padhna. Tab number ka koi matlab nahi, aur us number ka guard hai bhi nahi sakta.
- Ye bhoolna ki aakhri event ke baad koi tukda nahi, aur array ke ant ke paar `ev[i + 1]` padhna.

### Related problems

In me se har ek is samasya ka ek idea use karta hai, to inhe hal karne se wo majboot hota hai.

- **Shaadi me kaun kis se mila** (`shaadi-guests-who-met`, L2): wahi events, har mehmaan ke liye ek start aur ek end, time se sort karke ek baar chalna. Ye dikhata hai ki kaun maujood hai iska running count jodon ke sawaalon ka jawab kaise deta hai, to akele guard wale sawaal se pehle ye achha pehla kadam hai.
- **Pahaadi jeep ka sabse bheed wala stretch** (`hill-jeep-peak-load`, L2): wo peak sweep jis par ye samasya tiki hai. Wahan running count har event ke baad padha jaata hai, isliye end aur start ka order maayne rakhta hai; yahan hum use ek time par ek baar padhte hain. Dono niyamon ko compare karo.
- **Highway band hone ka register** (`highway-closure-register`, L3): chhoone wale stretches ek me jud jaate hain, bilkul waise jaise yahan ek guard ki chhoone wali shifts ek solo stretch ban jaati hain. Ye maangta hai ki stretches ke tootne aur judne ke dauran unhe sahi rakho.

### Teen variants, hal ke saath

Samajh ki achhi jaanch samasya badalna aur wahi auzaar se use hal karna hai. Humne ye teen samples par hal kiye aur numbers jaanchne ke liye code chalaya.

**Variant 1: theek do guards wala samay, aur kaunsi jodi.** `count` aur guard numbers ka jod rakho, aur unke vargon ka jod `sq` bhi jodo. Jab `count = 2` ho aur guards `a` aur `b` hon, hume `a + b = idsum` aur `a^2 + b^2 = sq` pata hain. Phir `ab = (idsum^2 − sq) / 2`, aur `a` aur `b` `x^2 − idsum · x + ab = 0` ke do roots hain. Pehle sample par do-guard tukde `[5, 10)` guards 1 aur 2 ke saath, aur `[25, 26)` guards 1 aur 3 ke saath hain. Do-guard kul samay 6 hai, aur jodi `(1, 2)` ke 5 minutes aur jodi `(1, 3)` ka 1 hai. Sweep wahi hai: sirf rakhe jaane wale numbers aur `count == 2` ki jaanch naye hain. Ek aasaan tareeka, agar sizes ijaazat dein, room ke guards ka set rakhna aur uska size 2 hone par padhna hai.

**Variant 2: zyada se zyada ek guard wala sabse lamba samay.** Ab khaali samay bhi ginta hai. Jaanch `count == 1` se `count <= 1` ho jaati hai, aur stretch ka logic ye parwaah nahi karta ki guard kaun hai: `count <= 1` wala koi bhi tukda run badhata hai, aur `count >= 2` wala koi bhi tukda use reset karta hai. Pehle sample par jawab 15 hai, jo guard 2 ke `[10, 20)` aur guard 1 ke `[20, 25)` ko jodta hai. Doosre sample par jawab 22 hai: poora din har minute zyada se zyada ek guard ke saath hai, gap `[14, 16)` samet. Interviewer se poochho ki pehli shift se pehle aur aakhri shift ke baad ka khaali samay ginta hai ya nahi. Yahan hum sirf pehle start aur aakhri end ke beech ka samay ginte hain.

**Variant 3: kitne solo stretches kam se kam `k` minute chalte hain, aur kiske hain?** Stretch ka logic pehle se jaanta hai ki stretch kab khatam hota hai: jab maalik badle, jab non-solo tukda aaye, ya jab events khatam hon. Us pal `run_len >= k` jaancho aur maalik note karo. Pehle sample par stretches `(1, 5)`, `(2, 10)`, `(1, 5)` aur `(1, 4)` hain. `k = 5` par teen ginte hain, aur `k = 6` par sirf guard 2 ka. Doosre sample par stretches `(2, 9)`, `(7, 5)`, `(4, 2)` aur `(7, 4)` hain. `k = 5` par do ginte hain: guard 2 ka aur guard 7 ka pehla. Loop khatam hone ke baad bilkul aakhri stretch jaanchna mat bhoolo.

Ek chautha badlaav achha abhyaas hai: ek guard ki shifts ko overlap karne do. Har guard ke liye counter `c[g]` rakho. Guard tab room me judta hai jab `c[g]` 0 se 1 hota hai aur tab jaata hai jab 1 se 0 hota hai. Tabhi hum `count` aur `idsum` badalte hain. Register `1 [0,10), 1 [5,15), 2 [8,12), 3 [20,25)` ke liye saada sweep 13 solo minutes batata hai (wo samajhta hai ki 5 se 8 tak do guards hain), aur counter version sach 16 batata hai: guard 1 akela 11 aur guard 3 ke 5.

### Interview me ise kaise dhoondhoge?

Ho sakta hai tumhe jod ki chaal ek baar me na soojhe. Ye raasta tumhe kadam-kadam par wahan le jaata hai. Pehle, lesson ke sweep se aasaan sawaal hal karo: "har minute room me kitne guards hain". Doosre, poochho ki count 1 hone par hume ekdum kaunsa extra tathya chahiye: guard ka naam. Teesre, poochho ki us pal hume kya pata hai: har aane wala guard ya to chala gaya hai ya nahi, aur hum count ke saath usi pal jodte aur ghatate hain. To koi bhi value jo aane par jodo aur jaane par ghatao wo "room ka running total" hai. Chauthe, aisi value chuno jo sirf ek sadasya hone par us sadasya ko batati ho: guard ka apna number. Jod is tarah ka sabse saada total hai. Paanchve, ise haath se ek chhote example, jaise doosre sample, par jaanch lo.

Agar chaal nahi soojhti, to bhi room ke guards ke hash set se pass ho sakte ho. Zor se bolo: "Main duty par guards ka set rakhunga; jab uska size ek ho, sadasya padhunga." Phir, agar samay ho, bolo "hum set ko jod se badal sakte hain, kyunki guard ki shifts overlap nahi karti". Ye dikhana ki tum sauda jaante ho, chaal dikhane jitna hi achha hai.

### Ise yaad kaise rakhein

Is samasya ko dimaag me rakhne ka chhota tareeka teen-hisson ki tasveer hai: **tukde, do numbers, run ka ek niyam.** Tukde events se aate hain. Do numbers `count` aur `idsum` hain. Run ka niyam hai "wahi guard aur ab bhi solo: badhao, warna dobara shuru karo". Agar tum pehle sample ki time line bana sako aur uske neeche ye teen shabd likh sako, to code wapas bana sakte ho.

Seekhne ke vigyaan ki ek tip hai. Bina dekhe yaad se kuch nikaalna use dobara padhne se kahin zyada der yaad rakhta hai. To kal ye page band karo, ek khaali kaagaz lo, aur doosre sample ka solution shuru se likho. Phir use table se milao. Agar galti ho, to achhi baat hai: galti bata deti hai ki proof ki kaunsi claim ko tumne abhi apna nahi banaya. Is samasya par teen din baad aur phir ek hafte baad wapas aao.

### Interview follow-ups

- "Har guard ka solo samay print karo." Array `solo` me pehle se hai. Non-zero entries guard number ke order me print karo.
- "Best guard **sabse lambe stretch** se do, kul se nahi." `longest` ke saath wo guard bhi yaad rakho jiska wo hai. Tie par interviewer ke saath tay karo ki pehla stretch jeete ya sabse chhota guard number, aur zaroorat ke hisaab se `>` ya `>=` se compare karo.
- "Agar interviewer sawaal badal de?" Aam badlaav wahi sweep rakhte hain. Theek **do** guards wale samay ka bhugtaan (Variant 1). Zyada se zyada **ek** guard wala sabse lamba samay, khaali samay samet (Variant 2). Sirf kam se kam `k` minute ke solo stretches par bhugtaan (Variant 3). Ek guard ki shifts overlap karne do: har guard ka counter rakho, aur un guards ko gino jinka counter positive hai.
- "Shifts din bhar live aati hain, aur office har ek ke baad ab tak ke totals chahta hai." Agar shifts start time ke order me aayein, to sweep aate-aate chal sakta hai. Warna har nayi shift beete tukdon ko badalti hai, aur tukdon ka counts ke saath ordered map chahiye.
- "Times `10^18` tak hain." Sirf types badalte hain: times aur lambaiyon ko 64 bits chahiye, aur sort wahi rehta hai. Difference array ab nahi chalta, event sweep chalta hai.
- "Din ke kaunse minute me sabse zyada guards the?" Ye wahi events par lesson ka peak sweep hai. Usi walk me ek aur running maximum iska jawab deta hai.
- "Kya ise kam memory me kar sakte ho?" Array `solo` sirf best guard ke liye chahiye. Hash map ke saath sirf wahi guards jagah lete hain jo kabhi akele the. Agar shifts guard ke hisaab se sorted aayein, to har guard ke liye ek pass sambhav hai, par stretch ko global order chahiye.
- "Ise test kaise karoge?" Hazaaron chhote random dinon par brute force se milao, kam guards ke saath, taaki ties aur handovers aam hon. Phir haath se bane cases jodo: chhoone wali shifts, ek minute ka daura, khaali din aur sabse bade numbers.

**Reflection ek naye idea ko purane se jodta hai. Lesson ka sweep ginta hai ki kitne intervals khule hain. "Theek ek" poochne se sawaal judta hai "kaunsa ek?", aur ek doosra running number, duty par guard numbers ka jod, ise mufat me batata hai, bas shart ye hai ki ek hi pal ke saare events room padhne se pehle lag jaayein, taaki koi handover aisa pal na bana de jo tha hi nahi.**
