## Samasya

**`k` teachers me se har ek ke busy periods `[l, r)` hain. School ke din `[S, E)` ke andar, har wo sabse lamba hissa print karo jo kam se kam 1 minute ka ho aur jisme koi teacher busy na ho: pehle ginti, phir windows time ke order me.**

```text
Input                      Output
2                          2
3 480 840                  660 700
2 480 540 600 660          760 800
1 500 620                  2
2 700 760 800 900          0 10
2 0 100                    20 100
1 10 20
0
```

Pehle din busy periods `[480, 660)` ko bina ruke dhakte hain (`480 540`, `500 620` aur `600 660` overlap karte hain), phir `[700, 760)` aur `[800, 900)`. To `[480, 840)` ke andar free windows `660 700` aur `760 800` hain; 840 ke baad ka time din ke bahar hai. Doosre din sirf pehla teacher kabhi busy hota hai, `[10, 20)` ke dauraan, aur doosre teacher ka koi busy period hi nahi: windows `0 10` aur `20 100` hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse kaam ka sawaal numbers ke baare me hai hi nahi: "kya farak padta hai ki **kaunsa** teacher busy hai?" Aage padhne se pehle iske baare me socho. Jawab `k` lists wali samasya ko ek list wali samasya bana deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- **`k` teachers** hain, har ek ke paas busy periods `[l, r)` ki list hai.
- Ek teacher ki list **time ke order me** hai aur usme **koi overlap nahi** (touch ho sakta hai).
- Alag teachers ke periods **khule taur par overlap** kar sakte hain.
- Din **`[S, E)`** hai. Busy periods din ke kisi bhi taraf bahar nikal sakte hain.
- Free window din ke andar wo time hai jab **koi bhi** busy na ho, kam se kam **1 minute** lamba, aur **jitna ho sake utna lamba**.
- Hum pehle **ginti** print karte hain, phir windows **time ke order me**; koi na ho to akela `0`.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```python
def free_windows(day_start, day_end, busy):
    # busy: all busy periods (l, r) of all teachers, in one list
    # return: the free windows (a, b) inside [day_start, day_end), in time order
    ...
```

Dekho signature pehle se **ek** list leta hai. Yahi note wale sawaal ka jawab hai: koi minute meeting ke liye tabhi free hai jab **koi** teacher busy na ho, to farak nahi padta ki kaun busy hai. Jaise hi **koi bhi** busy hai, minute band hai. Hum saare teachers ke saare periods ek thaile me daal sakte hain.

### Input ke baare me sawaal

- Kya kisi teacher ka koi busy period na ho, aisa ho sakta hai? **Haan**, `c` 0 ho sakta hai.
- Kya kam se kam ek teacher hai? **Haan**, `k ≥ 1`.
- Kya ek teacher ki list sorted hai? **Haan**, aur usme koi overlap nahi.
- Kya saare periods milakar sorted hain? **Nahi.** Alag teachers aapas me mil jaate hain.
- Kya koi period `S` se pehle shuru ya `E` ke baad khatam ho sakta hai? **Haan.** Wo poora din ke bahar bhi ho sakta hai.
- Numbers kitne bade hain? **0 se `10^6` tak.**
- Kitne periods? **Kul `4 · 10^4` tak, aur kul `2 · 10^4` teachers tak.**

### Din ke baare me sawaal

- Kya `S` 0 ya `E` `10^6` ho sakta hai? **Haan**, dono kinare allowed hain.
- Kya hamesha `S < E` hai? **Haan**, din me kam se kam 1 minute hai.
- Kya theek `S` par khatam hone wala period minute `S` ko rokta hai? **Nahi**: wo sirf `S` tak busy hai, uske dauraan nahi.
- Kya theek `E` par shuru hone wala period maayne rakhta hai? **Nahi**: minute `E` pehle se din ke bahar hai.

### Output ke baare me sawaal

- Kya koi window na ho, aisa ho sakta hai? **Haan**, jab busy periods poora din dhak lein; `0` print karo.
- Kya poora din ek window ho sakta hai? **Haan**, jab uske andar koi busy na ho.
- Kya do windows touch kar sakti hain? **Nahi**: do windows ke beech hamesha kam se kam ek busy minute hota hai, warna wo ek lambi window hoti.
- Kya window me 0 minute ho sakte hain? **Nahi.** Jo busy period theek tab shuru hota hai jab doosra khatam hota hai, wo beech me koi free minute nahi chhodta.

> **Note:** "Jitna ho sake utna lamba" tay karta hai ki hum kaise print karein. Iske bina `[660, 700)` ko `[660, 680)` aur `[680, 700)` ki tarah bhi print kar sakte the. Iske saath windows unique hain, isiliye judge hamara output line-by-line milaa sakta hai.

Ab hume input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

```text
day [0, 10), 1 teacher, no busy period        ->  1 window: 0 10
```

**Kyun ye example?** Sabse aasan case: koi busy nahi, to poora din ek window hai. Ye jaanchta hai ki code din ke **aakhir** me window jodta hai, tab bhi jab koi period hai hi nahi.

```text
day [100, 200), periods 50 120 | 150 160 (teacher 1), 120 150 (teacher 2)   ->  1 window: 160 200
```

**Kyun ye example?** Ek saath teen baatein. Pehla period din se **pehle** shuru hota hai. Teacher 2 ka period `120 150` theek tab shuru hota hai jab `50 120` khatam hota hai aur theek tab khatam hota hai jab `150 160` shuru hota hai, to zero minute ke do "gaps" hain jo print **nahi** hone chahiye. Aur aakhri window din ke ant tak chalti hai.

```text
day [0, 50), 1 teacher with 0 1000000         ->  0
```

**Kyun ye example?** Ek period poora din aur usse kahin zyada dhakta hai. Koi window nahi, aur code ko sirf `0` print karna chahiye.

Haath se chalane ke liye hum pehla sample lenge. Usme alag teachers ke overlap karte periods hain, ek period jo din ke baad khatam hota hai, do asli windows, aur doosre din ek teacher jiska koi period nahi.

Kuch observations:

- Sabke liye free time = din **minus** saare busy periods ka **union**.
- Periods ka union wahi hai jo merge deta hai: start se sort, jo overlap ya touch kare use jodo.
- Windows theek **merged blocks ke beech ke gaps** hain, plus `S` se pehle block tak ka gap aur aakhri block se `E` tak ka gap, har ek din tak kaata hua.

### Brute force

Chalo index 0 se shuru karke sabse seedhe tareeke se sochte hain: din ka har minute dekho aur poochho "kya abhi koi busy hai?".

Pehle din iska matlab 480 se 839 tak 360 minute. Minute 480 par pehla teacher busy hai. Minute 659 par pehla teacher busy hai (`600 660`). Minute 660 par koi busy nahi: window shuru. Minute 700 par teesra teacher busy hota hai: window `[660, 700)` khatam. Aur aage aise hi.

```python
free = [True] * (E - S)
for (l, r) in busy:
    for x in range(max(l, S), min(r, E)):
        free[x - S] = False
# then read off the runs of True as windows
```

Ye sahi hai. Par kaam saare busy periods ki **kul length** hai. Din `10^6` minute ka ho sakta hai, aur hazaaron teachers ho sakte hain jinke periods har ek uska zyaadatar hissa dhakte hain. 2000 teachers ke saath ye lagbhag `2 · 10^9` minute marks hain. Kisi bhi language me bahut dheema.

Ek doosra brute force minute-dar-minute chalna bachaata hai: din ko har `l` aur `r` par kaato, aur do cut points ke beech ke har chhote tukde ke liye saare periods se poochho ki koi use dhakta hai ya nahi. Cut points ke beech ke tukde ya poore free hain ya poore busy, to ye bhi sahi hai. Par `4 · 10^4` periods ke saath `8 · 10^4` tak tukde hain, aur har ek ko saare periods se jaanchna lagbhag `3 · 10^9` checks hain. Phir bhi bahut dheema, par chhote tests ke liye achha checker.

Kaunse tez dabbe ka nishana le sakte hain?

- `O(N log N)`: saare periods ko **sort**, phir ek pass.
- `O(N log k)`: lists pehle se har teacher ke liye sorted hain, to ek **heap** unhe merge kar sakta hai, `k` sorted lists merge karne jaisa.
- `O(N)`: sirf tab jab periods poore sorted aate, jo nahi aate.

### Optimal

Saare periods ek list me daalo aur **start se sort** karo. Ab ek baar chalo, sirf ek number rakhte hue:

- `cur`: `S` se `cur` tak ka har minute pehle se busy maaloom hai (ya hum use sambhaal chuke). Shuru me `cur = S`.

`l` ke order me har period `(l, r)` ke liye:

1. Agar `l > cur` aur `cur < E`, to `[cur, l)` ke dauraan koi busy nahi. Ye ek free window hai, din ke ant par kaati hui: `[cur, min(l, E))` print karo.
2. Phir period `r` tak sab busy kar deta hai: `cur = max(cur, r)`.

Loop ke baad, agar `cur < E`, to `[cur, E)` bhi free hai.

Ye har window kyun dhoondhta hai, aur sirf asli windows kyun? Sort ke baad, jab hum aise period par pahunchte hain jo `l > cur` par shuru hota hai, to aane wala har period `l` ya baad me shuru hota hai. To `cur` aur `l` ke beech koi bhi busy nahi: window asli hai. Aur window dono taraf jitni ho sake utni lambi hai: left me `cur` usse pehle ke busy time ka ant hai (ya `S`), aur right me `l` wo pehla pal hai jab koi phir busy hota hai (ya hum `E` par kaatte hain). Agar `l ≤ cur`, to period pehle se maaloom busy time ke andar shuru hota hai, to beech me koi free minute nahi; ye sirf `cur` ko aage dhakel sakta hai.

**Din ke kinare** ko shuru me koi khaas case kyun nahi chahiye? `cur` `S` se shuru hota hai. Jo period `S` se pehle khatam hota hai uska `l < r ≤ S = cur` hai, to wo koi window nahi kholta aur `max(cur, r)` `cur` ko `S` par hi chhodta hai. Jo period `S` se pehle shuru hokar din ke andar khatam hota hai uska `l < S = cur` hai, to wo koi window nahi kholta aur `cur` ko apne `r` tak dhakelta hai. Dono unhi do lines se nikal aate hain.

Har kadam par kya sach hai, ye kehna madad karta hai, ek **invariant**: kisi period ko dekhne se pehle, `[S, cur)` ka har minute ya to busy hai ya pehle hi kisi window ke andar print ho chuka, aur har print hui window sahi aur jitni ho sake utni lambi hai. Shuru me `cur = S`, aur daava kuch nahi kehta. Har kadam ise sach rakhta hai: window `[cur, min(l, E))` agle busy time se pehle ke free minutes ko theek dhakti hai, aur `cur = max(cur, r)` naye busy minutes mark karta hai. Jab list khatam hoti hai, `[cur, E)` ka har minute free hai, kyunki koi period nahi bacha jo use dhak sake. To aakhri window kaam poora karti hai.

Chalo pehle din par index 0 se haath se chalaate hain. Saare periods, start se sort karke: `480 540 | 500 620 | 600 660 | 700 760 | 800 900`, aur `S = 480`, `E = 840`.

```text
period    l > cur?          window printed      cur after
480 540   480 > 480? no     -                   540
500 620   500 > 540? no     -                   620
600 660   600 > 620? no     -                   660
700 760   700 > 660? yes    660 700             760
800 900   800 > 760? yes    760 800             900
end       cur = 900 < 840? no                    -
```

Do windows, `660 700` aur `760 800`. Aakhri period 900 par khatam hota hai, din ke baad, to ant me koi window nahi.

Aur doosra din: `S = 0`, `E = 100`, ek period `10 20` (doosre teacher ka koi nahi).

```text
period    l > cur?          window printed      cur after
10 20     10 > 0? yes       0 10                20
end       cur = 20 < 100? yes                    20 100
```

Do windows: `0 10` aur `20 100`.

```python
def free_windows(day_start, day_end, busy):
    busy.sort()
    res = []
    cur = day_start
    for l, r in busy:
        if l > cur and cur < day_end:
            res.append((cur, min(l, day_end)))
        cur = max(cur, r)
    if cur < day_end:
        res.append((cur, day_end))
    return res
```

> **Note:** Test `l > cur` hai, strict. Agar period theek `cur` par shuru hota hai, to minute `cur` busy hai, to "window" `[cur, cur)` me koi minute nahi. `l >= cur` ke saath code `120 120` jaisi lines print karta, jinhe pakadne ke liye doosra sample bana hai.

Chalo doosre sample ka pehla din bhi jaanch lein, touch karne wale periods wala. Din `[100, 200)`, sorted periods: `50 120 | 120 150 | 150 160`.

```text
period    l > cur?          window printed      cur after
50 120    50 > 100? no      -                   120
120 150   120 > 120? no     -                   150
150 160   150 > 150? no     -                   160
end       cur = 160 < 200? yes                   160 200
```

Ek window, `160 200`. Zero length ke dono "gaps" (120 aur 150 par) strict test se chhoot jaate hain.

### Another fast way: a heap over the teachers

Lists **har teacher ke liye sorted** aati hain. Sab kuch dobara sort karna wo order phenk deta hai. Is module ki soch me, hum `k` sorted lists ko ek **min-heap** se merge kar sakte hain:

1. Har teacher ka pehla period heap me daalo, `l` ke hisaab se.
2. Sabse chhote `l` wala period nikaalo, use upar jaisa hi process karo (window check, phir `cur = max(cur, r)`), aur usi teacher ka agla period daalo.

Heap me kabhi `k` se zyada periods nahi hote, to har kadam `O(log k)` hai, aur poora din `O(N log k)`, jahan `N` periods ki ginti hai. Jab `k` chhota aur `N` bada ho, ye saare `N` sort karne se tez hai. Jab `k` `N` ke kareeb ho (kai teachers, har ek ka ek period), ye sort jaisa hi hai. Hamari limits ke liye dono theek hain; sort likhna chhota hai, isliye reference wahi use karta hai.

Pehle din par heap wala roop ye hai. Heap har teacher ke pehle period se shuru hota hai: `480 540` (teacher 1), `500 620` (teacher 2) aur `700 760` (teacher 3). `480 540` nikaalo, teacher 1 ka agla period `600 660` daalo. `500 620` nikaalo; teacher 2 ke paas aur nahi. `600 660` nikaalo; teacher 1 ke paas aur nahi. `700 760` nikaalo, `800 900` daalo. `800 900` nikaalo. Periods usi order me nikalte hain jaise poore sort ke baad, to windows bhi wahi hain: `660 700` aur `760 800`. Heap me kabhi 3 se zyada periods nahi the.

Jawab kitna bada ho sakta hai? Har window wahan khatam hoti hai jahan koi busy period shuru hota hai, ya `E` par. To `N` periods ke liye zyada se zyada `N + 1` windows hain. `N = 4 · 10^4` ke saath ye zyada se zyada kuch sau kilobyte output hai, isiliye limits `N` ko wahan rakhti hain.

Ab kuch galat raaste dekhte hain, kyunki har ek wo galti hai jo seekhne wale sach me karte hain.

**Galat raasta 1: `l > cur` ki jagah `l >= cur`.** Touch wale din par ye `160 200` se pehle `120 120` aur `150 150` print karta hai, ek ki jagah teen windows. **Seekh: half-open periods me, jo period busy time khatam hote hi shuru ho, wo koi free minute nahi chhodta.**

**Galat raasta 2: sirf busy blocks ke beech ke gaps.** Kai seekhne wale "merged intervals ke beech ka free time" pattern jaante hain aur wahin ruk jaate hain: wo `cur` ko pehle period ke ant se shuru karte hain aur aakhri hissa kabhi nahi jodte. Pehle sample ke doosre din wo kuch print nahi karte, par `0 10` aur `20 100` dono free hain. Bina kisi busy period wala din poore din ki jagah `0` print karega. **Seekh: din ke apne kinare bhi deewarein hain; pehle block se pehle aur aakhri block ke baad ka time ginta hai.**

**Galat raasta 3: `E` par kaatna bhool jaana.** `min(l, day_end)` aur `cur < day_end` check ke bina, din ke ant se aage jaane wala gap poora print hota hai, jaise `[760, 1000)` jab din 840 par khatam hota hai, ya jo window poori `E` ke baad hai wo print hi ho jaati hai. **Seekh: jab jawab ek range ke andar hona chahiye, to har tukde ko us range tak dono kinaron par kaato.**

**Galat raasta 4: `cur = max(cur, r)` ki jagah `cur = r`.** Pehle din `500 620` (cur 620) ke baad period `600 660` dono tarah theek hai, par maan lo order `480 700 | 500 520 | 600 660` hota: `cur = r` `cur` ko 520 par gira deta aur phir nakli window `520 600` print karta, jabki pehla teacher poore time busy hai. **Seekh: lambe period ke andar ka chhota period `cur` ko kabhi peeche nahi kheenchna chahiye.**

**Galat raasta 5: har teacher ko alag lekar free lists ka intersection.** Har teacher ki free windows nikaalo (din minus uske periods), phir `k` lists ka do-do karke intersection karo, jaise `badminton-both-free-slots` me. Ye sahi hai, aur achha idea hai. Par ye `k` lists banata hai aur `k - 1` intersections karta hai, har ek ab tak ke jawab ke size ki list par chalta hai. Ye zyada code hai aur kai teachers ke saath dheema ho sakta hai. **Seekh: "sabke liye free" "kisi ke liye busy" ka ulta hai; busy periods ka union aksar chhota raasta hai.**

**Galat raasta 6: ek bade array me minutes mark karna.** Ye pehla brute force hai. Ye tez dikhta hai kyunki har kadam chhota hai, par kadmon ki ginti kul busy length hai, hamare anti tests par lagbhag `2 · 10^9` tak. **Seekh: jab values `10^6` tak hon aur kai lambe periods hon, to endpoints ke saath kaam karo, unke beech ke minutes ke saath nahi.**

**Galat raasta 7: end se sort karna, kyunki pichhli do samasyaon ne kiya tha.** Din `[0, 200)` lo periods `0 100` aur `10 20` ke saath. End se sort karne par `10 20` pehle aata hai. `cur = 0` ke saath test `10 > 0` window `0 10` print karta hai, par doosra teacher minute 0 se busy hai. Pass ko periods **start** ke order me chahiye, kyunki window agle **start** par khatam hoti hai. **Seekh: sort key chunne se pehle poochho ki pass `cur` se kaunsa number milaata hai; wahi number key hai.**

> **Note:** Ek chapter me tum ab teen sorts dekh chuke ho: merge aur gaps ke liye start se, warden ke rounds aur net bookings ke liye end se. Ise yaad rakhne ka ek kaam ka tareeka, science of learning se, ye hai ki fark kisi dost ko bina notes ke do vaakyon me samjhaao. Agar samjha sake, to ye tumhara hai; agar nahi, to dono proofs dobara padho.

Chalo jo mila uska recap karte hain:

1. Kaun busy hai ye maayne nahi rakhta: saare teachers ke saare periods ek list me daalo.
2. Start se sort, `cur` rakho (yahan tak busy, `S` se shuru); `l > cur` wala period window `[cur, min(l, E))` kholta hai; phir `cur = max(cur, r)`; aakhir me `cur < E` ho to `[cur, E)` jodo.
3. Sort ke saath `O(N log N)`, ya teachers ki sorted lists par heap ke saath `O(N log k)`.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum **har** teacher ke `c` periods padhte hain, `c = 0` samet? **Haan.**
- Kya saare periods ko saath me start se sort karte hain? **Haan.**
- Kya `cur` `S` se shuru hota hai, pehle period se nahi? **Haan.**
- Kya window ka test `l > cur` (strict) aur `cur < E` hai? **Haan.**
- Kya window ka ant `min(l, E)` se kaat-te hain? **Haan.**
- Kya `max(cur, r)` use karte hain? **Haan.**
- Kya loop ke baad aakhri window `[cur, E)` jodte hain? **Haan.**
- Kya ginti, phir windows, aur koi na ho to akela `0` print karte hain? **Haan.**

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte hue dekhte hain. Har frame apne start ke order me ek busy period hai: kabhi wo pehle us free window ko band karta hai jo uske shuru hone par khatam hui, aur phir busy time `cur` ko aage dhakelta hai.

[[visual:teachers-dry-run]]

### Time complexity kya hai?

`N` periods sort karna `O(N log N)` hai aur pass `O(N)`. To Time complexity har din ke liye `O(N log N)` hai, aur poore input par `O(N log N)`, kul `N ≤ 4 · 10^4` periods ke saath. Heap wala roop `O(N log k)` hai. Iski tulna minute marking se karo, jo kul busy length hai, lagbhag `2 · 10^9` tak.

### Space complexity kya hai?

Saare periods ki list `O(N)` hai, aur jawab me zyada se zyada `N + 1` windows. Unke alawa sirf `cur`: `O(1)` extra. Heap wala roop heap me zyada se zyada `k` periods rakhta hai.

### Dilchasp observations

- "Sabke liye free" "kisi ke liye busy" ka ulta hai. **Teachers par and** ko **periods par or** me badalne se teachers samasya se hat gaye.
- Ye `mess-stove-total-minutes` wala merge hai jiska output ulta kar diya: wahan hum blocks print karte the, yahan unke beech ke chhed.
- Din ka kinara `cur` ko `S` se shuru karke aur `E` par kaat kar sambhala jaata hai, bahar nikalne wale periods ke liye extra `if` se nahi. Achhi shuruaati values aksar khaas cases hata deti hain.
- Heap wala roop priority-queue chapter ka "`k` sorted lists merge karo" pattern hai. Interval problems aur heaps aksar milte hain: jab bhi intervals ki kai sorted dhaarayein time ke order me jodni hon.
- Agar do teachers ko dono lists ke saath ek insaan bana diya jaaye, to jawab wahi rahega. Ye dekhne ka ek aur tareeka hai ki teachers maayne nahi rakhte, sirf periods.

### Aam galtiyan

- `l >= cur`: periods touch karein to zero minute ki windows print hoti hain.
- Pehle period se pehle ya aakhri ke baad ki window bhool jaana.
- Windows ko `[S, E)` tak na kaatna.
- `cur = max(cur, r)` ki jagah `cur = r`.
- Jab teacher ka `c = 0` ho (line sirf `0` hai) to input galat padhna.
- Minutes ek-ek karke mark karna.
- Start ki jagah end se sort: pehle shuru hua lamba period der se dikhta hai, aur uske pehle nakli window aa jaati hai.
- Code me teachers ko alag rakhna jabki unhe ek list me milaya ja sakta hai: zyada code, bugs ki zyada jagah, aur koi faayda nahi.

### Hamare tests kaunse edge cases jaanchte hain

Bina periods wale teachers; bina busy minute wala din (ek window, poora din); poora dhaka din (jawab `0`); teachers ke beech touch karne wale periods (zero length windows nahi); aise periods jo `S` se pehle shuru hote hain, `E` ke baad khatam hote hain, ya poore din ke bahar hain; bilkul kinaron ke din, `S = 0` aur `E = 10^6`; aur lambe periods wale 2000 teachers, jahan minute marking lagbhag `2 · 10^9` kadam leti hai.

> **Note:** Interval jawabon ke liye ek achhi aadat: windows print karne ke baad chhote case par aankh se do cheezein jaancho. Kya padosi windows ke beech ek busy minute hai? Kya har window me `a < b` hai? Dono jaanch is samasya ke zyaadatar bugs pakad leti hain.

### Interview follow-ups

- "Sirf sabse lambi common free window dhoondho." Pass ke dauraan sabse accha `b - a` rakho.
- "Meeting ko `d` minute chahiye: sabse jaldi shuruaat print karo." Pehli window lautao jisme `b - a ≥ d`.
- "Meeting tab bhi theek hai jab zyada se zyada ek teacher busy ho." Ab busy teachers ki ginti maayne rakhti hai, sirf "koi" nahi. Ek sweep chahiye jo chalu periods gine, jaise `tv-room-k-viewers-minutes` me.
- "Teachers apni lists ek-ek karke bhejte hain, aur har list ke baad current windows print karni hain." Windows ko saaf list ki tarah rakho aur har naye teacher ke free time se uska intersection karo, jaise `badminton-both-free-slots` me.
- Is chapter ke related problems: `mess-stove-total-minutes` (blocks me merge), `badminton-both-free-slots` (do saaf lists ka common time) aur `tv-room-k-viewers-minutes` (kam se kam `k` periods se dhaka time).

**Reflection nayi seekh ko purane idea se jodta hai: sabka common free time bas ek merge ke gaps hain; jaise hi tum dekhte ho ki "koi busy nahi" ye nahi dekhta ki kaun busy hai, kai lists us ek list me simat jaati hain jise merge karna tum pehle se jaante ho.**
