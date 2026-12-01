## Samasya

**Kind `k` ki `c[k]` plates hain. Line ko baayen se daayen bharo: har jagah wo kind rakho jiski sabse zyada plates bachi hain, un kinds me se jo abhi-abhi rakhi kind nahi; tie par chhota kind number. Line print karo, ya `-1` agar bina do barabar padosiyon wali koi line mumkin nahi.**

```text
Input                 Output
3                     1 2 1 3 1 2 3
3 2 2
```

Kind 1 ki sabse zyada plates hain aur wo pehle jaati hai. Jagah 2 par kind 1 ki ab bhi sabse zyada hain, par wo abhi rakhi gayi, to kind 2 jaati hai (kind 3 ke barabar, chhota number). Kind 1 jagah 3 par wapas aati hai, aur aage aise.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** "Aise lagao ki koi do padosi barabar na hon" ek aam interview sawaal hai, aur aksar kehta hai "koi bhi sahi jawab print karo". Yahan statement niyam tay karta hai, to sahi output theek ek hai. Jaldi poochho ki koi bhi jawab chalega ya nahi; isse badalta hai ki ties kitne dhyaan se todne hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hum **saari** plates rakhte hain, `S = c[1] + ... + c[n]`, baayen se ek-ek jagah.
- Har jagah **allowed** kinds wo hain jinki plates bachi hain, **siwaay** abhi rakhi kind ke.
- Unme se hum **sabse zyada bachi plates** wali lete hain, aur tie par **chhota number**.
- Agar acchhi line namumkin hai, to `-1` print karo. Statement vaada karta hai ki niyam sirf tabhi atakta hai.
- `n` aur `S` `100000` tak hain.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
vector<int> arrangeRow(const vector<int>& c);  // the row, or empty if impossible
```

Abhi tareeka nahi pata, par ye pata hai ki kya andar jaata hai aur kya bahar aata hai.

### Input ke baare me sawaal

- Kya kisi kind ki sirf ek plate ho sakti hai? **Haan.** Har kind ki kam se kam ek hai.
- Kya sirf ek kind ho sakti hai? **Haan.** Tab acchhi line sirf tab hai jab uski theek ek plate ho.
- Kya ek kind ke paas zyadatar plates ho sakti hain? **Haan**, aur `-1` wahin se aata hai.

### Output ke baare me sawaal

- Line kitni lambi hai? **`S` numbers**, har plate.
- Kya kai acchhi lines ho sakti hain? **Haan**, bahut. Par niyam theek ek chunta hai.
- Jawab `-1` kab hai? **Jab koi bhi acchhi line maujood na ho.**

### Speed ke baare me sawaal

- Kitni jagahen? **`S`**, `100000` tak.
- Kya har jagah saari kinds scan kar sakte hain? **Nahi.** `50000` kinds ke saath ye `5 · 10^9` checks hain.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
c = 3 2 2   ->  1 2 1 3 1 2 3
```

**Kyun ye example?** Ye pehla sample hai. Sabse badi kind ko jagah 2 par ek baari rukna padta hai, aur phir kind 2 aur 3 ki tie number se tootti hai. Ye itna chhota hai ki haath se follow kar sakein.

```text
c = 1 4 1   ->  -1
```

**Kyun ye example?** Ye doosra sample hai. 6 me se 4 plates kind 2 ki hain. Chaar plates ke beech teen gaps chahiye, aur unhe bharne ke liye sirf do doosri plates hain. Niyam atakta hai, aur koi bhi doosra tareeka bhi atakta.

```text
c = 3 2   ->  1 2 1 2 1
```

**Kyun ye example?** 5 plates, aur kind 1 ke paas 3 hain, aadhe se zyada. Phir bhi `1 2 1 2 1` acchhi line hai: kind 1 dono sire aur beech leti hai. Ye dikhata hai ki jab total odd ho to "aadhe se zyada" hamesha namumkin nahi.

### Acchhi line kab mumkin hai?

Maano sabse badi kind ki `m` plates hain, aur `S` total hai. Us kind ki do padosi plates ke beech kam se kam ek doosri plate honi chahiye. `m` plates ke `m - 1` gaps hain, to hume kam se kam `m - 1` doosri plates chahiye:

```text
S - m >= m - 1     which means     m <= (S + 1) / 2
```

To agar `m > (S + 1) / 2`, to jawab `-1` hai. `c = 1 4 1` ke liye `m = 4` aur `(6 + 1) / 2 = 3` (integer division): namumkin. `c = 3 2` ke liye `m = 3` aur `(5 + 1) / 2 = 3`: mumkin.

Ulti disha bhi sach hai: agar `m ≤ (S + 1) / 2`, to acchhi line maujood hai, aur hamara niyam ek dhoondh leta hai. Neeche dekhenge kyun. Statement iska vaada karta hai, aur humne ise hazaaron chhote cases par poori search se jaancha.

Kuch observations:

- Niyam greedy hai: ye hamesha us kind ko use karta hai jo zyada plates ke saath akeli reh jaane ke sabse zyada "khatre" me hai.
- Har jagah zyada se zyada **do** kinds maayne rakhti hain: kul best kind, aur, agar wo abhi rakhi gayi, to doosri best.
- Bachi plates ki gintiyaan sirf ghatti hain, ek baar me ek, har jagah ek kind ki.
- Hume baar-baar chahiye "sabse zyada bachi plates wali kind, chhota number pehle": max-heap ka top.

### Brute force

Sabse seedha idea: niyam follow karo. Har jagah saari kinds scan karo aur best allowed rakho.

```python
for _ in range(total):
    best = -1
    for k in range(n):
        if k != prev and left[k] > 0 and (best < 0 or left[k] > left[best]):
            best = k
    if best < 0:
        row = None
        break
    row.append(best + 1)
    left[best] -= 1
    prev = best
```

Strict `>` tie par pehli mili kind rakhta hai, jo chhota number hai, kyunki hum kind 1 se upar scan karte hain.

Pehle sample par chalate hain. Bachi plates `3 2 2`. Jagah 1: best kind 1. Bachi `2 2 2`, aakhri = 1. Jagah 2: kind 1 allowed nahi; kind 2 aur 3 2 par tie, kind 2 jeetti hai. Bachi `2 1 2`. Jagah 3: 2 ke saath kind 1. Bachi `1 1 2`. Jagah 4: 2 ke saath kind 3. Bachi `1 1 1`. Jagah 5, 6, 7: kind 1, 2, 3. Line `1 2 1 3 1 2 3` hai. Sahi.

Ye sahi hai par `S` jagahon me se har ek ke liye `n` kinds scan karta hai: 2 plates wali `50000` kinds ke saath `100000 · 50000 = 5 · 10^9` checks. Bahut dheema.

### Optimal

Kinds ko (bachi plates, phir chhota number pehle) ke kram wale **max-heap** me rakho. Har jagah ke liye:

1. Top kind `k` pop karo.
2. Agar `k` abhi rakhi kind hai, to wo yahan nahi ja sakti. Agar heap ab khaali hai, to koi aur kind nahi bachi: `-1` print karo. Warna **`k` ko roko**: agli kind pop karo, uski jagah wo use karo, aur `k` ko bina badle wapas push karo.
3. Kind rakho. Agar uski plates bachi hain, to ek plate kam ke saath wapas push karo.

```python
def arrange(c):
    heap = [(-c[k], k) for k in range(len(c))]
    heapq.heapify(heap)
    row = []
    prev = -1
    while heap:
        negleft, k = heapq.heappop(heap)
        if k == prev:
            if not heap:
                return None
            second = heapq.heappop(heap)
            heapq.heappush(heap, (negleft, k))
            negleft, k = second
        row.append(k + 1)
        if negleft + 1 < 0:
            heapq.heappush(heap, (negleft + 1, k))
        prev = k
    return row
```

Python me hum `(-left, k)` rakhte hain: tab sabse chhota tuple wo hai jiski sabse zyada plates bachi hain, aur tie par chhota `k`. Theek niyam.

"Doosri best pop karo" sahi kyun hai? Best allowed kind best kind hai agar wo allowed hai, aur warna doosri best. Doosri se neeche koi use hara nahi sakti.

Chalo pehle sample par haath se chalate hain, index 0 se. Code me kinds 0 se numbered hain:

```text
spot  heap before (left, kind)       top     held back?          placed   pushed back
1     (3,0) (2,1) (2,2)              (3,0)   no                  1        (2,0)
2     (2,0) (2,1) (2,2)              (2,0)   yes: use (2,1)      2        (2,0), (1,1)
3     (2,0) (2,2) (1,1)              (2,0)   no                  1        (1,0)
4     (2,2) (1,0) (1,1)              (2,2)   no                  3        (1,2)
5     (1,0) (1,1) (1,2)              (1,0)   no                  1        -
6     (1,1) (1,2)                    (1,1)   no                  2        -
7     (1,2)                          (1,2)   no                  3        -
```

Line `1 2 1 3 1 2 3` hai. Jagah 2 par kind 0 top par hai par abhi rakhi gayi thi, to wo roki jaati hai aur kind 1 uski jagah jaati hai. Jagah 5 par kind 0 khatam hoti hai aur wapas push nahi hoti.

Ab doosra sample, `c = 1 4 1`. Jagah 1: 4 ke saath kind 2 (index 1) jaati hai, 3 ke saath wapas. Jagah 2: kind 2 roki jaati hai; kind 1 jaati hai. Jagah 3: kind 2 jaati hai, 2 ke saath wapas. Jagah 4: roki gayi; kind 3 jaati hai. Jagah 5: kind 2 jaati hai, 1 ke saath wapas. Jagah 6: kind 2 top par hai, abhi rakhi gayi thi, aur heap khaali hai: atak gaye, `-1` print karo. Ye ginti se milta hai: `4 > (6 + 1) / 2 = 3`.

> **Note:** "Top ko ek baari ke liye roko" ek chhota pattern hai jiska naam rakhna faayde ka hai. Jo item tum **abhi** use nahi kar sakte wo phenka nahi jaata; wo heap me wapas jaata hai aur aksar bilkul agle step par use hota hai. Use wapas push karna bhoolna use kho deta hai.

### Niyam kabhi kyun nahi atakta jab acchhi line maujood ho

State ko **surakshit** kaho agar bachi plates abhi rakhi kind ko dhyaan me rakhte hue phir bhi lagaayi ja sakti hain. `R` bachi plates ke saath state surakshit hai jab har kind ki zyada se zyada `(R + 1) / 2` plates hon, aur abhi rakhi kind ki zyada se zyada `R / 2` (wo `R` jagahon me se pehli nahi le sakti, to uske baad har doosri jagah tak hi pa sakti hai).

Ek surakshit state lo aur niyam ko ek plate rakhne do:

- Agar sabse badi allowed kind ki sabse zyada plates hain, to use rakhna sabse badi ginti ghataata hai, aur har kind `R - 1` ki seema me rehti hai.
- Agar abhi rakhi kind sabse badi hai, to niyam doosri kind rakhta hai. Abhi rakhi kind ab phir allowed hai aur uski zyada se zyada `R / 2 = ((R - 1) + 1) / 2` plates hain, jo theek `R - 1` plates ki seema hai.

Dono case me nayi state surakshit hai, to niyam hamesha allowed kind dhoondh leta hai, aur kabhi nahi atakta. Aur jab shuru me `m > (S + 1) / 2`, to pehli state surakshit nahi, to koi line maujood nahi aur niyam kahin atakta hai. Statement ke vaade ke peeche yahi kaaran hai.

### Galat raaste

Pehla galat raasta possibility `m > S / 2` se jaanchna hai. Ye "aadhe se zyada" jaisa hi dikhta hai, par odd `S` par ek se chookta hai. `c = 3 2` par ye `-1` print karta hai, jabki `1 2 1 2 1` acchhi hai. `c = 1`, ek akeli plate, ko bhi `-1` milta hai. **Seekh: kisi seema par bharosa karne se pehle use sabse chhote odd case par jaancho.**

Doosra galat raasta top kind ko rokna par wapas push na karna hai. Pehle sample par jagah 2 par kind 1 pop hoti hai, kind 2 use hoti hai, aur kind 1 hamesha ke liye gayi. Line `1 2 3 2 3` ke baad khatam, sirf paanch plates. **Seekh: jo value pop karo par use na karo, wo heap me wapas jaani chahiye.**

Teesra galat raasta ties ulte todna hai, bada number pehle. Line phir bhi acchhi hai, pehle sample par `1 3 2 1 3 2 1`, par wo line nahi jo niyam banata hai. **Seekh: jab output niyam se tay ho, to har tie niyam jawab ka hissa hai.**

Chautha galat raasta speed hai: har jagah saari kinds scan karna, `O(S · n)`.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya heap bachi plates (zyada pehle), phir kind number (chhota pehle) se ordered hai? Haan.
- Jab top abhi rakhi kind ho, kya doosri pop karne se **pehle** khaali heap jaanchte hain? Haan.
- Kya roki gayi kind **bina badle** wapas push hoti hai? Haan.
- Kya rakhi kind ek plate kam ke saath wapas push hoti hai, aur sirf tab jab plates bachi hon? Haan.
- Kya har jagah ke baad `prev` update hota hai? Haan.

Languages par kuch notes:

- **C++**: `(left, -kind)` ke saath `priority_queue<pair<int, int>>`: default max-heap pehle `left` compare karta hai, phir `-kind`, to tie par chhoti kind jeetti hai.
- **Java**: kinds ka `PriorityQueue<Integer>` ek comparator ke saath jo `left[]` padhta hai. Ye sirf isliye surakshit hai kyunki hum `left[k]` **tab badalte hain jab `k` heap ke bahar ho**; heap ke andar baithe item ki key badalna heap tod deta hai.
- **Python**: `heapq` me tuples `(-left, kind)`.
- **C**: array par kinds ka heap, ek `better(x, y)` function aur wahi "sirf bahar hone par badlo" niyam.
- **JavaScript**: wahi array heap. Output ek baar `join` se banao; number dar number print karna dheema hai.

[[code-tabs]]

Har version har jagah wahi teen kaam karta hai: best lo, abhi use hui ho to roko, rakho aur wapas push karo.

## Jaancho aur seekho

Chalo code ko pehle sample par step by step dekhte hain: har jagah sabse zyada bachi plates wali kind leti hai, aur ek baar, jagah 2 par, best kind ko rukna padta hai.

[[visual:counter-row-dry-run]]

### Time complexity kya hai?

Heap banana `O(n)` hai. `S` jagahon me se har ek zyada se zyada `n` kinds ke heap par zyada se zyada do pops aur do pushes karti hai: har ek `O(log n)`. To Time complexity **O(n + S log n)** hai.

| method | per spot | anti test: `50000` kinds, `100000` plates |
|---|---|---|
| scan every kind | `O(n)` | `5 · 10^9` checks: TLE |
| max-heap with hold-back | `O(log n)` | about `100000 · 16 · 4 = 6.4 · 10^6` steps |

### Space complexity kya hai?

Heap zyada se zyada `n` kinds rakhta hai aur line `S` numbers: **O(n + S)**.

### `-1` case ka shortcut

Kyunki hume sahi shart pata hai, hum pehle `max(c) > (S + 1) / 2` jaanch kar turant `-1` print kar sakte the, heap chalaye bina. Dono tareeke wahi jawab dete hain. Hamara code niyam ko khud pata lagane deta hai, kyunki jab jawab `-1` nahi tab niyam chalana hi padta hai, aur ek code raasta bug ki ek jagah kam hai. Agar check jodo, to `(S + 1) / 2` lo, `S / 2` nahi.

### Wo kind jise rukna padta hai

Rokna kitni baar hota hai? Sirf tab jab abhi rakhi kind ab bhi sabse badi ho. `1 2 1 2 1` jaisi line me ye har doosri jagah hota hai. Pehle sample me ek baar. Jab hota hai, doosri best kind use hoti hai, aur roki gayi kind aksar bilkul agli jagah rakhi jaati hai: wo phir allowed hai, aur koi doosri kind badhi nahi. To sabse badi kind har doosri jagah lene lagti hai, theek jaise seema kehti hai ki badi hone par use lena hi chahiye.

### Ek lamba haath ka run

Chalo `c = 1 1 1 4` try karte hain: saat plates, aur kind 4 ki unme se 4, theek `(7 + 1) / 2`. Use jagah 1, 3, 5 aur 7 leni hi hain.

```text
spot  best (left, kind)   held back?        placed   left after
1     (4,4)               no                4        1 1 1 3
2     (3,4)               yes: (1,1)        1        0 1 1 3
3     (3,4)               no                4        0 1 1 2
4     (2,4)               yes: (1,2)        2        0 0 1 2
5     (2,4)               no                4        0 0 1 1
6     (1,3) and (1,4)     -                 3        0 0 0 1
7     (1,4)               no                4        0 0 0 0
```

Jagah 6 par kind 3 aur 4 1 plate par tie karti hain. Kind 4 abhi rakhi gayi thi, to wo waise bhi allowed nahi, aur kind 3 jaati hai. Jagah 7 par sirf kind 4 bachi hai, aur wo abhi rakhi nahi gayi: line `4 1 4 2 4 3 4` par khatam hoti hai. Tight case bina kisi gunjaaish ke chalta hai.

### Rokne ki ginti

Debug karte waqt madad karne wali ek chhoti baat. Har rokna do extra heap steps ka hai, ek pop aur ek push, aur kuch nahi. To agar tumhara program dheema hai, to rokne ki wajah se nahi: jab sabse badi kind har doosri jagah ruke tab bhi kaam har plate par lagbhag chaar heap steps tak hai. Aur agar tumhara output chhota hai, to rokna sabse pehli jagah hai dekhne ki, kyunki yahi ek jagah hai jahan kind heap se bina rakhe nikaali jaati hai. Har jagah se pehle aur baad heap ka size print karo: wo ek jagah par ek se zyada kabhi nahi ghatna chahiye, aur ek tabhi ghatta hai jab kisi kind ki plates khatam hon.

### Code ko ek baar aur padho

Loop ko teen vaakyon me padho. "Sabse zyada bachi plates wali kind lo." "Agar wo abhi use hui, to use ek baari rukne do aur agli best lo." "Ek plate rakho, aur kind ko wapas rakho agar uski aur hain." Pehla vaakya heap hai. Doosra is problem ka akela naya idea hai. Teesra is chapter ki har greedy-with-heap problem ka aam "nayi key ke saath wapas push" hai.

### Asli duniya me ye kahan dikhta hai

Yahi "barabar cheezon ko alag rakho" niyam kai jagah aata hai. School timetable me ek subject ke do period lagaataar nahi hone chahiye. Music app ka shuffle ek gaayak ke do gaane lagaataar na bajaane ki koshish karta hai. Kuch rangon me cars rangne wali factory line unhe aise milaana chahti hai ki koi do padosi ek rang ke na hon, kyunki paint team ko ek rang ki cars ke beech thoda samay chahiye. Bowling order banane wala cricket coach ek bowler ko lagaataar do overs nahi dene deta; ye theek hamara niyam hai, "bache overs" plates ki tarah. Har case me pehla sawaal seema hai, "kya ek kind bahut aam hai?", aur doosra ek seedha greedy jo hamesha sabse aam kind ko serve kare jise allowed ho.

### Sabse badi kind kyun, koi bhi allowed kind kyun nahi?

Ye sochne ka mann karta hai ki koi bhi allowed kind chalegi, bas kabhi dohraao mat. Aisa nahi. `c = 2 1 2` lo, paanch plates. Ek laaparwah niyam jo **sabse chhota number** allowed leta hai `1 2 1 3` chalta hai, aur phir sirf kind 3 bachti hai, ek plate ke saath, theek kind 3 ke baad: atak gaye, jabki acchhi line maujood hai: `1 3 1 2 3`. Sabse badi kind pehle lena sabse khatarnaak kind ko kaabu me rakhta hai: sabse zyada plates wali kind hi wo hai jiske saathi khatam ho sakte hain. Har baar jab hum use bina zaroorat chhodte hain, uski mushkil badhaate hain.

### Dilchasp observations

- Niyam sabse badi kind ko utni baar use karta hai jitni baar use allowed hai. Yahi line badhne par sabse badi kind ko seema ke andar rakhta hai.
- Agar har kind ki ek plate hai, to line `1 2 3 ... n` hai: har tie number se tootti hai.
- Agar do kinds ki `x` plates hain aur kuch nahi, to line `1 2 1 2 ...` badalti rehti hai.
- Jab jawab `-1` hai, niyam sirf sabse badi kind bachne par atakta hai, pehle kabhi nahi.
- Line ki pehli plate hamesha sabse badi kind hai, ties me sabse chhota number.
- Jab output `-1` nahi, wo hamesha acchhi line hai: rokne ka step pakka karta hai ki koi kind khud ke baad na aaye.

### Apna code kaise jaancho

Submit karne se pehle ye chhote cases haath se try karo:

- `3 2 2`: `1 2 1 3 1 2 3` print hona chahiye. Ties par bade numbers `1 3 2 1 3 2 1` print karte hain.
- `1 4 1`: `-1` print hona chahiye.
- `3 2`: `1 2 1 2 1` print hona chahiye. `S / 2` wala check `-1` print karta hai.
- `1`: `1` print hona chahiye. Ek plate hamesha theek hai.
- `2`: `-1` print hona chahiye.
- `1 1 1 4`: `4 1 4 2 4 3 4` print hona chahiye.

Phir 8 kinds aur 30 plates tak ke kuch sau random tests par brute force se milao, un tests ke saath jahan ek kind ki theek `(S + 1) / 2` plates hon aur ek usse ek zyada. Sirf "koi do padosi barabar nahi" jaanchne wala checker yahan kaafi nahi: wo galat tie kram maan leta.

### Hamare anti tests kaise bane hain

Ek anti test me 2 plates wali `50000` kinds hain: scan hal ki har jagah lagbhag `50000` kinds dekhti hai, `5 · 10^9` checks. Doosre me `40000` kinds hain jahan ek kind ki theek aadhi plates hain, to rokna lagbhag har doosri jagah hota hai, aur khoyi roki kind line tod deti hai. Do aur `(S + 1) / 2` seema ke aaspaas odd aur even totals ke saath do aur teen kinds lete hain, jo `S / 2` check pakadte hain.

### Aam galtiyaan

Is problem ka lagbhag har bug rokne wale step ya seema me hai. Heap khud is chapter ki har doosri problem jaisa hi hai.

- Possibility `(S + 1) / 2` ki jagah `S / 2` se jaanchna.
- Top kind ko rokna par wapas push karna bhoolna.
- Heap khaali na hone ki jaanch ke bina doosri kind pop karna.
- Rakhi kind ko plates na bachne par bhi wapas push karna, to 0 plates wali kind baad me rakh di jaati hai.
- Java me `left[k]` badalna jab `k` abhi `PriorityQueue` ke andar ho.
- Ties bade number se todna, ya bilkul na todna.
- Har jagah har kind scan karna.

### Hamare tests kaun se edge cases jaanchte hain

Ek plate; do plates wali ek kind; ek-ek plate wali do kinds; akeli sabse badi ginti (namumkin); odd totals jahan ek kind `(S + 1) / 2` jagahen bharti hai; do barabar kinds ke saath even totals; saari kinds tie; sabse badi kind kind 1 na ho; ek plate zyada (namumkin); ek plate wali `100000` kinds; do plates wali `50000` kinds; aur `50000` plates wali do kinds.

### Interview follow-ups

- "Koi bhi acchhi line chalegi." Tab wahi code chalta hai, aur ties kaise bhi toot sakti hain; mushkil hissa sirf rokna aur seema hai.
- "Koi kind kisi bhi `d` padosi jagahon ke andar do baar nahi aa sakti" (sirf 2 nahi). Aakhri `d - 1` kinds ko ek chhoti queue me roko, aur har ek ko phir allowed hone par heap me wapas push karo. Ye lambe intezaar ke saath wahi idea hai.
- "Lexicographically sabse chhoti acchhi line do." Alag niyam: har jagah sabse chhote number se kinds try karo aur seema se jaancho ki baaki ab bhi poora ho sakta hai ya nahi. Kam kinds ke saath ye tez hai; batao jaanch kaise chalti hai.
- "Gino kitni acchhi lines maujood hain." Ye combinatorics ya DP wali counting problem hai, heap problem nahi; ye batao.
- "Plates ek-ek karke aati hain aur turant rakhni padti hain." Tab sirf beeta dekhne wala greedy fail ho sakta hai; poochho ki gintiyaan pehle se pata hain ya nahi.

**Seekh: barabar items alag rakhne ke liye hamesha wo item rakho jo tumhare paas sabse zyada hai, aur jab wo abhi use hua ho, to use theek ek baari rukne do aur wapas push karo. Seema `(S + 1) / 2` ek line me batati hai ki ye chal bhi sakta hai ya nahi.**
