## Samasya

**`m` machines hain, `1..m` numbered, aur `n` jobs, job `j` minute `s[j]` par aata hai aur use `d[j]` minute chahiye. Jobs ko aane ke minute se serve karo (barabari: chhota job number). Job sabse chhote number wali free machine leta hai; agar koi free nahi, to us machine ka intezaar karta hai jo sabse pehle free hoti hai (barabari: chhota number). Kul waiting time, aakhri job khatam hone ka minute, aur sabse zyada jobs wali machine (barabari par sabse chhoti) print karo.**

```text
Input        Output
1            6 11 1
6 2
2 4
0 5
4 2
1 3
9 2
4 1
```

Aane ke kram me jobs hain job 2 (minute 0), job 4 (1), job 1 (2), job 3 (4), job 6 (4) aur job 5 (9). Jobs 1, 3 aur 6 kramashah 2, 1 aur 3 minute intezaar karte hain: kul 6. Aakhri job minute 11 par khatam hota hai. Machine 1 4 jobs print karti hai aur machine 2 2.

## Samasya samjho

Turant code par mat koodo. Is statement me bahut saare chhote niyam hain, aur har niyam ek jagah hai jahan jaldi likha program galat ho sakta hai. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle har tie wala niyam zor se padho aur uske baare me poochho. "Sabse chhota free number" aur "sabse pehle free" ek jaise lagte hain, par alag machines chunte hain, aur yahi fark tests jaanchte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Jobs **aane ke minute** ke kram me serve hote hain, aur barabari par **job number** se. Input **sorted nahi** hai, to sort karna padega.
- Job ki baari par, wo machines dekho jo **uske aane ke minute par free** hain, matlab unka free minute `≤ s[j]` hai.
- Agar kuch free hain, unme se **sabse chhota number** lo, aur `s[j]` par shuru karo: koi wait nahi.
- Agar koi free nahi, to wo machine lo jiska free minute **sabse chhota** hai, barabari par chhota number, aur us free minute par shuru karo.
- Ek baar shuru hone ke baad job **kabhi nahi rukta**.
- Har din ka output **teen numbers**: kul wait, aakhri end, sabse busy machine (barabari par sabse chhota number).
- Kul wait bahut bada ho sakta hai: **64-bit**.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```python
def run_shop(m, arrive, dur):
    # m: the number of machines, numbered 1..m
    # arrive[j], dur[j]: the arrival minute and the length of job j (0-based here)
    # return: (total waiting minutes, minute the last job ends,
    #          machine with the most jobs, the smallest one on ties)
    ...
```

Andar ka hissa abhi nahi pata. Par ye pata hai ki ye ek din padhta hai aur teen numbers lautata hai.

### Input ke baare me sawaal

- Kya ek din me ek hi job ho sakta hai? **Haan.** Ek hi machine? **Haan.**
- Kya `m` `n` se bada ho sakta hai? **Haan.** Tab kai machines poore din khaali rehti hain.
- Kya jobs minute se sorted hain? **Nahi.** Ye jaan-boojh kar hai.
- Kya do jobs ek hi minute me aa sakte hain? **Haan.** Tab job number faisla karta hai.
- Numbers kitne bade hain? Minutes **`10^9` tak**, lambaai **`10^6` tak**, aur jobs aur machines **`10^5` tak**.

### Niyamon ke baare me sawaal

- Agar machine minute 5 par free hoti hai aur job minute 5 par aata hai, to kya machine free hai? **Haan.** "Minute `x` par free" matlab wo `x` par job shuru kar sakti hai.
- Kya baad wala job pehle wale se pehle shuru ho sakta hai? Socho: agar job A ne intezaar kiya, to A ke minute par har machine busy thi, aur A ne wo li jo sabse pehle free hoti hai. Jo bhi machine baad wala job B free paata hai, wo A ke start par ya uske baad free hui hogi. To **B kabhi A se pehle shuru nahi hota**. Serve karne ka kram hi shuru hone ka kram hai.
- Jab job intezaar karta hai, kya wo sabse pehle free hone wali ke alawa koi aur machine chun sakta hai? **Nahi.** Wo pehli free hone wali leta hai.

### Kaam ke kram ke baare me sawaal

- Kya job serve karte waqt bhavishya jaanna zaroori hai? **Nahi.** Har job ki machine sirf sorted kram me usse pehle ke jobs par nirbhar hai. To sorted kram me ek pass kaafi hai.
- Kya har job ka start minute chahiye? **Output ke liye nahi.** Wo sirf wait jodne aur machine ko wapas push karne ke liye chahiye. Chalta hua total, chalta hua maximum aur har machine ki ginti kaafi hai.
- Kya din aapas me kuch share karte hain? **Nahi.** Har din saari machines minute 0 par free se shuru hoti hain. Hamari files me `10^4` tak din hain, to pichhle din ke heaps ya counts jaldi galat jawab dete hain.

### Output ke baare me sawaal

- Kul wait: hamari seemaon me lagbhag `5 · 10^15` tak (ek machine, `10^6` minute ke `10^5` jobs, sab minute 0 par). Ye `2147483647` se bahut upar hai, par `2^53` se neeche, to JavaScript number abhi bhi exact hai.
- Aakhri end: lagbhag `10^9 + 10^5 · 10^6 ≈ 1.0 · 10^11` tak. Ye bhi 64-bit.
- Sabse busy machine: 1 se `m` tak ka number. Zero jobs wali machine jawab tabhi ho sakti hai jab har machine ke zero jobs hon, jo nahi ho sakta kyunki `n ≥ 1`.

> **Note:** Sawaal chhote hain par zaroori; ek jawab badla to hal badal jaata hai. Agar minute 5 par free hui machines minute 5 par free na maani jaatin, to hamare kai expected outputs badal jaate.

Ab input aur output samajh aa gaye. Chalo hal ki taraf chalte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
m = 1, jobs (0, 1)                ->  0 1 1
```

**Kyun ye example?** Ye sabse aasan hai: ek job, ek machine, koi wait nahi. Ye yaad dilata hai ki "aakhri end" ka jawab `s + d` hai, aur sabse busy machine 1 hai.

```text
m = 1, jobs (5, 4) (2, 1) (5, 1)  ->  4 10 1
```

**Kyun ye example?** Ye **kram** jaanchta hai. (minute, number) se sorted, ye hai job 2 minute 2 par (3 par khatam), job 1 minute 5 par (9 par khatam), job 3 minute 5 par, jo 9 tak 4 minute intezaar karta hai aur 10 par khatam hota hai. Agar job 3 job 1 se pehle jaata, to wait 1 hota, 4 nahi.

```text
m = 3, jobs (0, 10) (0, 2) (0, 5) (20, 1)  ->  0 21 1
```

**Kyun ye example?** Ye **free machine ka niyam** jaanchta hai. Minute 20 par teeno machines free hain. Machine 2 sabse pehle free hui thi, minute 2 par. Par niyam "sabse chhota free number" hai, to machine 1 ko job milta hai, aur machine 1 2 jobs ke saath sabse busy hai.

```text
m = 3, jobs (0, 10) (0, 10) (0, 1) (1, 1) (2, 1)  ->  0 10 3
```

**Kyun ye example?** Machine 3 sabse busy hai: wo teeno chhote jobs print karti hai. Sabse busy machine hamesha machine 1 nahi hoti, to ginti asli honi chahiye.

Haath se chalane ke liye hum pehla sample lenge: usme free starts aur waits dono hain, ek hi minute me do jobs, unsorted input, aur ek pal jab dono machines phir se free hain.

Kuch observations:

- Har job ko **do sawaalon** ka jawab chahiye: "sabse chhota free number kya hai?" aur, agar koi nahi, "kaunsi busy machine sabse pehle free hoti hai?".
- Machines ki haalat sirf do pal par badalti hai: job **shuru** hota hai (free se busy), aur job ka end minute **guzar** jaata hai (busy se free).
- Jo jobs hum serve karte hain unke minutes kabhi neeche nahi jaate, kyunki hum sorted kram me serve karte hain. To ek baar machine minute `s` par free hai, to wo har baad ke job ke minute par bhi free hai, jab tak hum use naya job na dein.

### Brute force

Sabse seedha idea: `free_at[k]` rakho, wo minute jab machine `k` free hoti hai (shuru me 0). Jobs sort karo. Har job ke liye machines 1 se `m` tak scan karo. Pehla `k` jiska `free_at[k] ≤ s` ho, wo jawab hai agar mile. Agar nahi, to dobara scan karo sabse chhote `free_at[k]` ke liye, barabari par chhota `k`.

Chalo ise pehle sample, `m = 2`, par index 0 se chalate hain. Har row job se pehle ka `free_at` aur chunaav dikhati hai.

```text
job  s  d   free_at[1] free_at[2]   choice                      wait
2    0  5       0          0        machine 1 is free           0
4    1  3       5          0        machine 2 is free           0
1    2  4       5          4        none free; 2 frees at 4     2
3    4  2       5          8        none free; 1 frees at 5     1
6    4  1       7          8        none free; 1 frees at 7     3
5    9  2       8          8        machine 1 is free           0
```

Waits 2, 1 aur 3 hain: kul 6. Ends 5, 4, 8, 7, 8 aur 11 hain: aakhri 11. Machine 1 ko jobs 2, 3, 6 aur 5 mile. Ye expected output `6 11 1` se milta hai.

Cost har job ke liye `O(m)` hai, to kul `O(n · m)`. `n = m = 10^5` ke liye ye `10^10` kadam hai. Hamare anti tests me 70000 jobs aur 50000 machines hain, lagbhag `3.5 · 10^9` kadam: C++ me bhi bahut dheema.

Chalo **complexity ke dabbe** dekhte hain:

- `O(n log n)`: sorting, ya ek heap jisme har job par ek push aur ek pop. Sorting to waise bhi chahiye.
- `O(n)`: ek pass, har job par `O(1)`. Yahan mushkil: "sabse chhota free number" har waqt badalta hai.
- `O(n · m)`: jo hamare paas hai.

Dono sawaal is tarah ke hain: "sabse chhota kaun, jabki set badalta rehta hai?". Ye heap ka kaam hai.

> **Note:** Abhi mat socho kaunsa observation kaam aayega; sab dekho. Minutes ke kabhi neeche na jaane wala observation hi hume machines ko ek baar release karke bhool jaane deta hai.

### Optimal

Chalo pehle sabse simple heap aazmate hain.

**Galat raasta: `(free minute, number)` ka ek heap.** Saari machines ko `(0, k)` ke roop me push karo. Har job ke liye top pop karo, `max(s, free minute)` par shuru karo, aur `(start + d, k)` wapas push karo. Lesson ke ticket counters aise hi kaam karte hain, aur ye bahut lubhaata hai.

Ise doosre sample ke din 1 par chalao, `m = 3`, jobs `(0, 10) (0, 2) (0, 5) (20, 1)`. Pehle teen jobs machines 1, 2 aur 3 par jaate hain, jo 10, 2 aur 5 par free hoti hain. Minute 20 par heap ka top `(2, 2)` hai: machine 2, jo sabse pehle free hui. To job machine 2 ko milta hai, aur machine 2 sabse busy ban jaati hai.

**Lekin ye galat jawab hai!** Minute 20 par teeno machines free hain, aur niyam **sabse chhota free number** kehta hai, machine 1. Heap ne free machines ko is se sort kiya ki wo **kab** free huin, jiski niyam ko parwaah nahi. Auzaar ke thaile ke liye seekh: **ek heap ek sawaal ka jawab deta hai. Agar niyam do alag sawaal poochhta hai, to do heaps lo.**

To chalo do group alag rakhte hain:

- `free`: free machines ke **machine numbers** ka min-heap. Uska top "sabse chhota free number" batata hai.
- `busy`: busy machines ke **pairs `(free minute, number)`** ka min-heap. Uska top batata hai "kaun sabse pehle free hoti hai, barabari par chhota number". Pairs pehla field aur phir doosra compare karte hain, to tie ka niyam muft me milta hai.

Ab wo pal sambhaalna hai jab busy machine free hoti hai. Minute `s` par job serve karne se pehle, hum har busy machine **release** karte hain jiska free minute `≤ s` hai: use `busy` se pop karo aur uska number `free` me push karo. Kyunki hamare jobs ke minutes kabhi neeche nahi jaate, release hui machine har baad ke job ke liye free rehti hai jab tak use job na mile. Har machine apne har khatam kiye job par ek baar release hoti hai, to releases ki kul cost `O(n log m)` hai.

**Doosra galat raasta: sort bhoolna.** Agar hum jobs input ke kram me serve karein, to pehle likha par der se aane wala job pehle machine le leta hai, aur jo job sach me pehle aaya use intezaar karna padta hai. Example `(5, 4) (2, 1) (5, 1)` ek machine par input kram me aazmao: job 1 5 se 9 tak chalta hai, job 2 2 par aata hai par machine 9 tak busy paata hai aur 7 intezaar karta hai. Sahi kul 4 hai; ye 7 aur usse zyada deta hai. **`(minute, job number)` se sort karo**, kyunki samasya inhi do keys se kram tay karti hai.

Ab tak jo mila uska **recap**:

1. Job indices ko `(s, j)` se sort karo.
2. Shuru me `free` me saare numbers `1..m` hain; `busy` khaali hai.
3. Har job ke liye: free minute `≤ s` wali busy machines release karo; phir agar `free` ka top hai to wo lo (start `s`), warna `busy` ka top (uske free minute par start); `(start + d, number)` ko `busy` me push karo; `start − s` total me jodo; machine ke liye job gino; aakhri end update karo.
4. Aakhir me sabse zyada jobs wali machine dhoondho, barabari par sabse chhota number.

Ye raha pseudocode:

```text
sort jobs by (s, index)
free = heap of 1..m, busy = empty heap of (minute, number)
for each job (s, d) in that order:
    while busy not empty and busy.top.minute <= s:
        move busy.top.number into free
    if free not empty:
        k = pop free;          start = s
    else:
        (minute, k) = pop busy; start = minute
    push (start + d, k) into busy
    total_wait += start - s;  count[k] += 1;  last_end = max(last_end, start + d)
busiest = smallest k with the largest count[k]
```

Chalo ise pehle sample, `m = 2`, par haath se chalate hain, sorted jobs ke index 0 se shuru karke.

```text
job 2  s=0 d=5   release: none         free {1,2}  take 1, start 0   busy {(5,1)}
job 4  s=1 d=3   release: none         free {2}    take 2, start 1   busy {(4,2),(5,1)}
job 1  s=2 d=4   release: none         free {}     pop (4,2), start 4, wait 2
                                                                     busy {(5,1),(8,2)}
job 3  s=4 d=2   release: none (5 > 4) free {}     pop (5,1), start 5, wait 1
                                                                     busy {(7,1),(8,2)}
job 6  s=4 d=1   release: none         free {}     pop (7,1), start 7, wait 3
                                                                     busy {(8,1),(8,2)}
job 5  s=9 d=2   release: (8,1) (8,2)  free {1,2}  take 1, start 9   busy {(11,1)}
```

Kul wait `2 + 1 + 3 = 6`, aakhri end 11, machine 1 ke 4 jobs. Brute force aur expected output jaisa hi. Aakhri row dekho: dono machines minute 8 par free huin, dono release huin, aur **sabse chhota number**, 1, jeeta.

Job 3 aur job 6 par dhyaan do. Dono minute 4 par aate hain; job 3 ka number chhota hai, to wo pehle jaata hai aur minute 5 par machine 1 leta hai. Phir job 6 dono machines ko phir se busy paata hai aur machine 1 ka minute 7 tak intezaar karta hai. Dono ko badlo, to waits alag ho jaate hain.

Chalo doosre sample ka din 2 bhi chalate hain, ek machine, jobs `(5, 3) (5, 2) (0, 4)`, numbered 1, 2 aur 3. `(minute, number)` se sorted ye job 3, job 1, job 2 ke kram me aate hain.

```text
job 3  s=0 d=4   release: none         free {1}    take 1, start 0   busy {(4,1)}
job 1  s=5 d=3   release: (4,1)        free {1}    take 1, start 5   busy {(8,1)}
job 2  s=5 d=2   release: none (8 > 5) free {}     pop (8,1), start 8, wait 3
                                                                     busy {(10,1)}
```

Kul wait 3, aakhri end 10, machine 1 ke 3 jobs: `3 10 1`, jaisa expected tha. Job 1 aur job 2 dono minute 5 par aate hain, aur chhota number, job 1, pehle jaata hai.

**Release surakshit kyun hai?** Machine `busy` se tabhi nikalti hai jab uska free minute abhi ke job ke liye `≤ s` ho. Har baad ke job ka minute `≥ s` hai, to machine us job ke liye bhi free hai, jab tak hum use naya job na dein, jo use naye free minute ke saath wapas `busy` me daal deta hai. To dono heaps hamesha theek wahi free aur busy machines rakhte hain **jo serve ho rahe job ke minute par dikhti hain**. Kuch bhi jaldi release nahi hota, aur `free` dekhte waqt koi free machine `busy` me chhupi nahi rehti.

Chalo wo baatein list karte hain jinme abhi dhyaan chahiye.

**Bacha masla #1: release me `≤`.** Jo machine minute `s` par free hoti hai, wo `s` par aane wale job ke liye free hai. `<` ke saath, edge test `(0, 5) (5, 3)` ek machine par dono tarah 0 minute wait karta, par kai machines par strict release galat machine chun sakta hai: free heap ek free machine ko miss kar deta, aur job bade number par chala jaata.

**Bacha masla #2: busy heap me tie.** Jab do busy machines ek hi minute me free hon, chhota number jeetna chahiye. Min-heap me pair `(minute, number)` ye karta hai. Java me comparator ko minute `Long.compare` se aur phir number compare karna chahiye; `(int) (a[0] - b[0])` likhna `10^11` ke paas ke minutes par overflow ho sakta hai.

**Bacha masla #3: overflow.** Kul wait ko 64 bits chahiye. Hamare `long` tests 50000 lambe jobs ek machine par daalte hain; unka kul wait lagbhag `9 · 10^14` hai.

**Bacha masla #4: sabse busy machine.** Counts ko machine 1 se upar scan karo aur best ko sirf **strictly** badi ginti par badlo. Tab barabari par sabse chhota number jeetta hai.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya serve karne se pehle `(s, index)` se **sort** karte hain? Haan.
- Kya release loop **`≤ s`** use karta hai? Haan: `busy[0][0] <= s`.
- Kya **do** heaps hain, ek numbers ka aur ek `(minute, number)` pairs ka? Haan.
- Kya kul wait aur aakhri end **64-bit** hain? Haan: `long long` / `long`; JavaScript numbers yahan exact hain kyunki totals `2^53` se neeche rehte hain.
- Kya sabse busy machine **strict** `>` se milti hai? Haan, to barabari par sabse chhota number jeetta hai.
- Kya har din **naye** heaps aur counts se shuru hota hai? Haan: ye function ke andar bante hain.
- C aur JavaScript me heaps haath se likhte hain; busy heap pehle minute aur phir number compare karta hai.

[[code-tabs]]

> **Note:** Ek chhoti aadat jo madad karti hai: simulation likhne se pehle niyam ko sawaalon ke roop me likho, har line par ek ("sabse chhota free number?", "kaunsi busy machine sabse pehle free hoti hai?"). Har sawaal jo poochhta hai "sabse chhota kaun, jabki cheezein badal rahi hain?" ek heap hai. Haath se likhna agli baar pattern yaad rakhne me bhi madad karta hai.

> **Note:** Dekho loop kitna chhota hai: release, lo, wapas push, gino. Asli kaam ye dekhna tha ki niyam **do alag sawaal** poochhta hai, isliye use **do heaps** chahiye.

## Jaancho aur seekho

Chalo code ko pehle sample par dekhte hain. Har job ya to free machine paata hai (sabse chhota number) ya us machine ka intezaar karta hai jo sabse pehle free hoti hai.

[[visual:xerox-machines-dry-run]]

### Time complexity kya hai?

Jobs sort karne ki cost `O(n log n)` hai. `1..m` ka free heap banane ki cost `O(m)` (numbers pehle se heap kram me hain) ya pushes se `O(m log m)` hai. Har job ek pop aur ek push karta hai, aur har release ek pop aur ek push hai; zyada se zyada `n` releases hain. Heap ka har kaam `O(log(n + m))` hai. Time complexity har din `O((n + m) log(n + m))` hai, sabse badi file ke liye kuch million kadam.

### Space complexity kya hai?

Heaps kul `m` machines rakhte hain, counts `m + 1` entries lete hain, aur sorted kram `n` leta hai. To `O(n + m)`.

Dono tareekon ko hamare sabse bade anti test par milao, 70000 jobs aur 50000 machines. Scan `70000 · 50000 = 3.5 · 10^9` checks karta hai. Heaps 70000 jobs ka ek sort karte hain, aur phir har job par lagbhag chaar heap kaam, har ek lagbhag 17 levels gehra: kuch million kadam. Ye minuton aur ek palak jhapakne ka fark hai.

### Dilchasp observations

- Machines **do pools** ke beech chalti hain, free aur busy, aur har pool **alag key** se sorted hai. Yahi mukhya idea hai: jab niyam kehta hai "free walon me sabse chhota X, warna busy walon me sabse pehla Y", to wo do heaps bata raha hai.
- Release ka kadam sirf isliye chalta hai kyunki jobs ke minutes **kabhi neeche nahi jaate**. Agar jobs kisi bhi kram me aa sakte, to release hui machine kisi pehle ke job ke liye phir busy ho sakti thi, aur hume alag structure chahiye hota.
- Yahan serve karne ka kram aur shuru hone ka kram ek hi hai. Isliye sorted jobs par ek pass kaafi hai, aur koi job doosre ko "phaand" nahi sakta.
- Brute force jaanch ke liye kaam ka tha: wo scan karke wahi do sawaal hal karta hai, to chhote random tests par heaps se koi bhi fark heap code ki galti dikhata hai.
- Lesson ke ticket counters se milao: wahan sabse pehle free hone wala counter hamesha jeetta hai, chahe kai free hon, kyunki customer ko fark nahi padta use kaunsa counter mile. Yahan shop ko fark padta hai, to free machines ko apna kram chahiye. Niyam me chhota badlaav, code me ek aur heap.
- Asli shop me koi bhi machine ka intezaar nahi karta jab doosri free ho. Hamare niyam bhi wahi hain; wo bas batate hain ki **kaunsi** free machine.

### Aam galtiyan

- **`(free minute, number)` ka ek heap.** Ye sabse pehle free hui machine chunta hai, sabse chhota free number nahi. Hamare `gap` tests aur doosra sample ise pakadte hain.
- **Input ke kram me serve karna.** Input jaan-boojh kar shuffle kiya gaya hai; hamare tests ise turant pakadte hain.
- **Unstable sort ke saath sirf minute se sort karna.** Ek hi minute me aane wale jobs ko apne numbers ka kram rakhna chahiye. Pair `(s, j)` se sort karo.
- **Kul wait ke liye `int`.** Hamare `long` tests me ye `2147483647` paar kar jaata hai.
- **Release me `≤` ki jagah `<`.** Jo machine minute `s` par free hoti hai wo `s` wale job ke liye free hai.
- **`>=` se sabse busy machine.** Ye barabari par sabse bada number chunta hai, sabse chhota nahi.
- **Har job ke liye saari machines scan karna.** Sahi hai, par hamare anti tests ise time se bahar kar dete hain.
- **Har job par sirf ek machine release karna.** Release ek `while` loop hona chahiye: hamare haath se chalaye run ki aakhri row me do machines minute 8 par free huin, aur minute 9 wale job ke chunne se pehle dono ko `free` me jaana tha.

### Edge cases jo hamare tests jaanchte hain

Ek job aur ek machine, ek machine par ek hi minute me do jobs, `10^5` machines jinme sirf do use hoti hain, har job ek hi minute me, aane ke minute par theek free hoti machine, sabse busy machine 2 ya machine 3, aane ke minute me tie jo job number se tay hota hai, alag free minutes ke saath saari machines phir se free, `2^31` se upar totals, ek file me `10^4` tak din, aur 50000 machines par 70000 jobs.

### Interview follow-ups

- "Har job ke liye machine aur start minute print karo." Serve karte waqt unhe job number se indexed arrays me rakho.
- "Jobs ki priorities hain: machine free hone par sabse zaroori intezaar karta job pehle jaata hai." Tab intezaar karte jobs ko bhi heap chahiye, aur simulation machine free minutes par ek event loop ban jaata hai; is chapter ki preemptive scheduler wali samasya dekho.
- "Kya free heap ke bina, ek ordered set se kar sakte ho?" Haan: C++ me free numbers ka `set<int>` `*begin()` se sabse chhota deta hai aur `erase` se hatata hai. Heap kaafi hai kyunki hume sirf sabse chhota chahiye; set tab kaam ka hai jab "kam se kam `k` wala sabse chhota free number" bhi chahiye, jaise jab job sirf `k` se upar ki machines use kar sake.
- "Machines ki speed alag hai." `d` pages ka job `d / speed` minute leta hai; do heaps wahi rehte hain, sirf end minute badalta hai.
- "Student shuru hone se pehle job cancel kar sakta hai." Job ko ek array me cancelled mark karo; sorted kram me uski baari aane par use chhod do. Agar cancelled jobs pehle se heap me baithe hote, to lesson ka lazy deletion yahi karta: unhe andar rehne do aur top par aane par chhod do.
- "Kitni machines chahiye taaki koi intezaar na kare?" Ye lesson ka meeting-rooms count hai: jobs sort karo aur ek saath chalne wale sabse zyada jobs gino, end minutes ke ek min-heap se.

**Reflection se seekh purane idea se judti hai: lesson ke counters free times ka ek heap use karte the; jab niyam sabse chhota free number bhi poochhta hai, to free machines ek doosre heap me chali jaati hain, aur har heap apne sawaal ka jawab deta hai.**
