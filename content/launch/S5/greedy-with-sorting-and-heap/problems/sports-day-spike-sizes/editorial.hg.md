## Samasya

**Runner `i` ko spikes ka koi bhi pair fit hota hai jiska size `l[i]` se `r[i]` tak ho. Diye gaye sizes ke `m` pairs hain. Har runner ko zyada se zyada ek pair milta hai aur har pair zyada se zyada ek runner ko jaata hai. Zyada se zyada kitne runners ko fit hone wala pair mil sakta hai, print karo.**

```text
Input      Output
1          4
4 4
3 5
1 10
4 4
6 8
4 5 7 2
```

Size 2 runner `1..10` ko do, size 4 runner `4..4` ko, size 5 `3..5` ko aur size 7 `6..8` ko. Chaaron runners ko spikes milte hain. Agar size 4 iski jagah `3..5` ko jaata, to runner `4..4` koi aur pair use nahi kar pata, aur sirf teen ko spikes milte.

## Samasya samjho

Seedhe code par mat koodo. Matching wali problems lagti hain jaise unhe bhaari graph auzaar chahiye, aur aam auzaar sach me bhaari hain. Par is problem ki ek khaas shakal hai: har runner ek line par sizes ki ek **range** maanta hai. Yahi shakal greedy ko kaam karne deti hai. Agar pehle ek system se problem samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me poochho: "ek item kya maanta hai: koi bhi set, ya ek range?" Agar runner koi bhi ajeeb set of sizes maanta, to hume aam matching algorithm chahiye hota. Kyunki wo ek bina toote range maanta hai, ek sort aur ek heap kaafi hain.

Statement ko uske **key parts** me todte hain:

- Runner `i` **`l[i]` se `r[i]` tak har size** maanta hai, dono sire shaamil.
- Har pair ka **ek size** hai. Sizes **dohra** sakte hain: size 5 ke do pairs do alag pairs hain.
- **Har runner ko ek pair, har pair ko ek runner.**
- Hume spikes wale **sabse zyada runners** chahiye. Bina use ke pairs aur bina spikes ke runners theek hain.
- Runners aur pairs **kisi kram me nahi** aate; hum dono sort kar sakte hain.
- `t` schools, har ek alag.

Kisi bhi logic se pehle, us function ka dhaancha likhte hain jise hum bharenge:

```python
def most_runners(lo, hi, sizes):
    # lo[i], hi[i]: runner i fits sizes lo[i] .. hi[i]
    # sizes[j]:     the size of pair j
    # return:       the largest number of runners who get a pair that fits
    ...
```

Body abhi nahi pata. Par itna pata hai ki ise ek school milta hai aur ye ek number lautata hai.

### Input ke baare me sawaal

- Kitne runners aur pairs? Har ek **1 se `10^5`**, aur poori file me har ek `10^5`.
- Kya range ek hi size ho sakti hai, jaise `4..4`? **Haan.**
- Kya do runners ki range same ho sakti hai? **Haan.** Do pairs ka size same? **Haan.**
- Kya `n` aur `m` alag ho sakte hain? **Haan**, koi bhi bada ho sakta hai.
- Numbers kitne bade? **`10^9`** tak. Unhe sirf milaya jaata hai, joda nahi jaata, to unke liye 32-bit `int` kaafi hai, par references me hum surakshit rehne ke liye 64-bit lete hain.

### Matching ke baare me sawaal

- Kya maayne rakhta hai ki pair **kis** runner ko milta hai, jab tak fit ho? **Haan**: galat chunaav kisi doosre runner ko khaali haath chhod sakta hai, jaise sample dikhata hai.
- Kya jawab zyada se zyada `min(n, m)` hai? **Haan**: har match ek runner aur ek pair leta hai.
- Agar pair kisi ko fit nahi hota, kya wo kabhi madad kar sakta hai? **Nahi.** Wo bas bacha rehta hai.

### Tareeke ke baare me sawaal

- Kya pairs baantne ka har tareeka aazma sakte hain? **Sahi, par bekaar**: 10 runners aur 10 pairs bhi lakhon bantwaare dete hain.
- Kya sort kar sakte hain? **Haan.** Na runners na pairs kisi matlab wale kram me aate hain, to hum wo kram chunte hain jo madad kare.
- Kya kisi bhi matching ka koi jaana-maana exact tareeka hai? **Haan**, augmenting paths, par wo dheema hai. Hum use sirf brute force ki tarah use karenge.
- Kya pairs par ek pass kaafi hoga? Hum dekhenge ki **haan**, agar har pair turant sahi runner ko diya jaaye aur kabhi wapas na liya jaaye.

### Output ke baare me sawaal

- Kam se kam 0, zyada se zyada `min(n, m)`.
- Har school ek number. Alag matchings ke beech ties maayne nahi rakhte: hum sirf ginti print karte hain.

> **Note:** Sawaal chhote hain par zaroori; ek jawab badla to hal badal jaata hai. "Har runner ek range maanta hai" hi wo jawab hai jo ise mushkil graph problem ki jagah aasan greedy banata hai.

Ab hum input aur output samajh gaye. Chalo hal ki taraf badhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
runners 5..5          pairs 6          ->  0
```

**Kyun ye example?** Bina match wala case. Size 6, `5..5` ke bahar hai. Hamara code 0 print kare aur kisi runner ko aisa pair na de jo use fit nahi.

```text
runners 3..7          pairs 7          ->  1
```

**Kyun ye example?** Range ka upari sira allowed hai. Jo code range ko `3..6` maanta hai (upari sira bahar), wo 0 print karta hai.

```text
runners 1..10, 2..2   pairs 2 5        ->  2
```

**Kyun ye example?** Ek chauda runner aur ek patla runner. Agar chaude runner ko size 2 milta hai, to patle runner `2..2` ko kuch nahi milta. Chauda runner size 5 le, jo use bhi fit hai. Ye "runners ko unke sabse chhote size ke kram me serve karo" ko todta hai.

```text
runners 1..10, 3..3   pairs 3 7        ->  2
```

**Kyun ye example?** Wahi khatra doosri taraf se. Pairs par chhote se bade chalte hue, size 3 dono runners ko fit hai. Chauda runner **pehle shuru** hua (1 par), to "pehle aao, pehle pao" use size 3 deta hai, aur patla runner `3..3` haar jaata hai. Patle runner ki range **pehle khatam** hoti hai, aur yahi maayne rakhta hai.

Haath se chalane ke liye hum pehla sample lenge: runners `3..5`, `1..10`, `4..4`, `6..8` aur pairs `4 5 7 2`. Isme ek chauda runner, ek ek-size wala runner, ek size ke liye do runners ki takkar, aur ek jawab hai jisme sab match hote hain.

Kuch observations:

- Pairs par **sabse chhote se sabse bade** chalna natural hai: sabse chhote pair ke liye sabse kam runners hain jo kuch aur chhota use kar sakein.
- Jab hum size `s` dekhte hain, `l ≤ s ≤ r` wala har runner use pehen sakta hai. Unme **chhote `r`** wale runners ke paas kam sizes bache hain; **bade `r`** wale bade pairs ka intezaar kar sakte hain.
- Jis runner ki range **khatam** ho gayi (`r < s`) wo phir kabhi use nahi ho sakta: baad ke saare pairs aur bade hain.
- Jis runner ki range **shuru nahi** hui (`l > s`) wo **abhi** kaam ka nahi, par baad me ho sakta hai.

### Brute force

Index 0 se shuru karte hain, jaise kaagaz par. Imaandaar brute force ek **maximum matching** hai: runners ko ek-ek karke lo, aur har ek ke liye fit hone wala pair dhoondho; agar pair pehle se liya hua hai, to uske maalik ko kisi aur fit hone wale pair par le jaane ki koshish karo, aur aise hi. Ye classic augmenting-path tareeka hai, aur ye kisi bhi accept-sets ke liye asli maximum deta hai, range ho ya nahi.

```python
def try_runner(i, seen):
    lo, hi = runners[i]
    for j in range(m):
        if lo <= sizes[j] <= hi and not seen[j]:
            seen[j] = True
            if owner[j] == -1 or try_runner(owner[j], seen):
                owner[j] = i
                return True
    return False
```

Ise `1..10, 2..2` aur pairs `2 5` par chalate hain. Runner `1..10` size 2 aazmata hai: khaali, wo le leta hai. Runner `2..2` size 2 aazmata hai: `1..10` ne liya hai, to hum `1..10` ko khiskaane ki koshish karte hain: size 5 use fit hai aur khaali hai, wo wahan chala jaata hai. Ab `2..2` size 2 leta hai. Ginti 2.

Ab pehla sample, runners input ke kram me `3..5`, `1..10`, `4..4`, `6..8` aur pairs `4 5 7 2`. Runner `3..5` size 4 leta hai, pehla fit hone wala pair. Runner `1..10` bhi size 4 aazmata hai; hum `3..5` ko khiskaate hain, jo size 5 leta hai, aur `1..10` ko size 4 milta hai. Runner `4..4` ko size 4 chahiye, jo `1..10` ke paas hai; hum `1..10` ko khiskaane ki koshish karte hain: size 5 liya hua hai aur is search me khaali nahi ho sakta, par size 7 khaali hai, to `1..10` 7 par jaata hai aur `4..4` 4 leta hai. Runner `6..8` ko sirf size 7 fit hai, jo `1..10` ke paas hai; hum `1..10` ko phir khiskaate hain, aur 4 aur 5 par fail hone ke baad wo size 2 leta hai. Ginti 4. Brute force ne chaude runner ko teen baar khiskaaya: theek wahi kaam jo achha greedy pehli baar sahi chunkar bachata hai.

Ye hamara `solutions/brute.py` hai. Ye koi greedy idea use nahi karta, jo ise hamare greedy ka nishpaksh judge banata hai. Par har runner saare pairs scan kar sakta hai aur kai runners ko mod sakta hai: lagbhag `n · m · (n + m)` kadam tak, `10^5` ke liye bahut dheema.

Ek aasan dheema tareeka wahi greedy use karta hai jo hum abhi sabit karenge, par runner ko seedhe scan se dhoondhta hai: har pair ke liye, chhote se bade, bina spikes wale **saare** runners scan karo aur pair us fit hone wale ko do jiski range sabse pehle khatam hoti hai. Ye `O(n · m)` hai: sahi, aur hamara TLE solution `solutions/wrong-scan-all.py`. 30000 runners aur 30000 pairs ke liye ye lagbhag `9 · 10^8` jaanch karta hai.

Ab **complexity ke dabbe** dekhte hain:

- `O((n + m) log n)`: dono sort karo, phir heap ke saath ek pass. Ye aaraam se fit hoga.
- `O(n + m)`: bina sort. Mushkil lagta hai: hume sizes kram me chahiye.
- `O(n · m)`: hamare paas wala scan.

> **Note:** Abhi mat socho kaunsa observation kaam aayega; sab dekho. "Jis runner ki range sabse pehle khatam hoti hai uske sabse kam mauke bache hain" wahi niyam banta hai, aur "jis runner ki range khatam ho gayi wo hamesha ke liye gaya" wahi heap ko kaam karne deta hai.

### Optimal

Pehle natural greedies aazmate hain, aur har ek ko brute force se jaanchte hain.

**Galat raasta 1: "runners ko unke sabse chhote size ke kram me serve karo; har ek fit hone wala sabse chhota khaali pair le".** Saaf-suthra lagta hai. Ise `1..10, 2..2` aur pairs `2 5` par chalao: runner `1..10` pehle aata hai aur size 2 leta hai; runner `2..2` ko kuch nahi milta. Ye 1 print karta hai. **Lekin ye galat jawab hai!** Jawab 2 hai. Chaude runner ne wo pair le liya jiski use zaroorat nahi thi.

**Galat raasta 2: "pairs par chhote se bade chalo; har pair us fit hone wale runner ko do jo pehle shuru hua".** Ye "pehle aao, pehle pao" hai. Ise `1..10, 3..3` aur pairs `3 7` par chalao: size 3 dono ko fit hai, chauda runner 1 par shuru hua, to use milta hai; size 7 `3..3` ko fit nahi, aur chaude runner ke paas pehle se spikes hain. Ye 1 print karta hai. **Lekin ye bhi galat jawab hai!** Jawab 2 hai: size 3 `3..3` ko, size 7 `1..10` ko.

Hamare auzaar ke thaile ke liye seekh: **jab chunaav takraayein, to pehle use serve karo jiske sabse kam vikalp bache hain.** Yahan, abhi wala pair pehen sakne wale runners me, wo hai jiski range **sabse pehle khatam** hoti hai.

To niyam hai: **pairs par sabse chhote se sabse bade chalo; har pair us fit hone wale runner ko do jiski range sabse pehle khatam hoti hai.** Ise exchange argument se sabit karte hain.

Sabse chhota pair lo, size `s`. Maan lo kuch runners ise fit hain, aur unme `A` ka `r` sabse chhota hai. Koi bhi sabse achhi matching `M` lo. Hum dikhate hain ki ek sabse achhi matching hai jo `s` ko `A` ko deti hai.

- Agar `M`, `s` ko `A` ko deti hai: ho gaya.
- Agar `M`, `s` ko kisi aur runner `X` ko deti hai, aur `A` ko pair `s'` milta hai: unhe swap karo. `A` ko `s` milta hai, jo use fit hai. `X` ko `s'` milta hai. Kya `X` ko `s'` fit hai? `X` ko `s` fit hai, to `l[X] ≤ s ≤ s'`, kyunki `s` sabse chhota pair hai. Aur `s' ≤ r[A] ≤ r[X]`, kyunki `A` ko `s'` fit hai aur `A` ka `r` sabse chhota hai. To haan. Ginti same hai.
- Agar `M`, `s` ko `X` ko deti hai, aur `A` ko kuch nahi milta: `s` iski jagah `A` ko do, aur `X` ko kuch nahi. Ginti same hai.
- Agar `M`, `s` use nahi karti, aur `A` ke paas pair `s'` hai: `A` ko `s` par le jao. Ginti same hai, aur `s'` khaali ho jaata hai.
- Agar `M`, `s` use nahi karti, aur `A` ke paas kuch nahi: `s` `A` ko do. Ginti **badhti** hai, to `M` sabse achhi nahi thi; ye case ho hi nahi sakta.

Har case me koi sabse achhi matching `s` ko `A` ko deti hai. `s` aur `A` ko hatao, aur baaki wahi problem hai ek pair aur ek runner kam ke saath; dohraao. Aur agar sabse chhota pair kisi runner ko fit nahi, to use kabhi koi nahi pehen sakta: har runner ki range ya to poori uske neeche hai ya poori uske upar. To use bina use ke chhod kar aage badho.

Ab ise tez banate hain. Jaise size badhta hai, runners fit hona **shuru** karte hain (jab `s`, `l` tak pahunche) aur fit hona **band** karte hain (jab `s`, `r` paar kare). Do hilte hisse:

1. **Shuru hona.** Runners ko `l` se sort karo. Ek pointer rakho: size `s` sambhaalne se pehle, `l ≤ s` wale har runner ko "khule" group me jodo.
2. **Chunna.** Khule group se hume **sabse chhote `r`** wala runner chahiye: **`r` ka min-heap**.
3. **Khatam hona.** `r < s` wale runners hamesha ke liye mar chuke hain. Wo min-heap ke upar baithte hain, kyunki unka `r` sabse chhota hai; chunne se pehle unhe pop karo.

Ye phir se "ek key se sort, doosri se heap" hai: runners **`l` se sort** hote hain ye tay karne ke liye ki wo kab khulte hain, aur **`r` se heap me** rakhe jaate hain ye tay karne ke liye ki pair kise milta hai.

Ek **recap**:

1. Pairs ke sizes sort karo. Runners ko `l` se sort karo.
2. Har size `s` ke liye, sabse chhota pehle: `l ≤ s` wale har naye runner ka `r` push karo; `r < s` wale tops pop karo.
3. Agar heap khaali nahi, uska top pop karo: us runner ko pair milta hai. Use gino.

Ye raha pseudocode:

```text
sort sizes; sort runners by l
heap = empty min-heap of r, p = 0, matched = 0
for each size s, smallest first:
    while p < n and l[p] <= s:
        push r[p]; p = p + 1
    while heap not empty and top < s:
        pop
    if heap not empty:
        pop; matched = matched + 1
return matched
```

Pehle sample par haath se chalate hain, index 0 se. Sorted sizes: `2 4 5 7`. `l` se sorted runners: `1..10`, `3..5`, `4..4`, `6..8`.

```text
size 2:  open 1..10            heap {10}       pop 10: runner 1..10 gets 2    matched 1
size 4:  open 3..5, 4..4       heap {4, 5}     pop 4:  runner 4..4 gets 4     matched 2
size 5:  nothing opens         heap {5}        pop 5:  runner 3..5 gets 5     matched 3
size 7:  open 6..8             heap {8}        pop 8:  runner 6..8 gets 7     matched 4
answer: 4
```

Ye 4 hai, brute force jaisa hi. Asli pal size 4 hai: do runners khule hain, `3..5` aur `4..4`. Heap use deta hai jo pehle khatam hota hai, `4..4`. Runner `3..5` intezaar karta hai, aur size 5 abhi bhi uske liye hai.

Ab jaal `1..10, 3..3` aur pairs `3 7` chalate hain:

```text
size 3:  open 1..10, 3..3      heap {3, 10}    pop 3:  runner 3..3 gets 3     matched 1
size 7:  nothing opens         heap {10}       pop 10: runner 1..10 gets 7    matched 2
answer: 2
```

Aur ek case jahan har pair theek kisi range ke upari sire par baithta hai, runners `1..2`, `2..4`, `4..6` aur pairs `2 4 6`:

```text
size 2:  open 1..2, 2..4       heap {2, 4}     pop 2:  runner 1..2 gets 2     matched 1
size 4:  open 4..6             heap {4, 6}     pop 4:  runner 2..4 gets 4     matched 2
size 6:  nothing opens         heap {6}        pop 6:  runner 4..6 gets 6     matched 3
answer: 3
```

Size 2 par heap ka top 2 hai, jo 2 se **neeche nahi**, to wo phenka nahi jaata: runner `1..2` ab bhi size 2 pehen sakta hai. Code me yahi "upari sira allowed" niyam hai: hum sirf tab pop karte hain jab `top < s`.

Ek aur run, jahan runner ki range kisi pair ke pahunchne se pehle khatam ho jaati hai: runners `1..2` aur `5..9`, pairs `3 6`.

```text
size 3:  open 1..2             heap {2}        top 2 < 3: pop it (dead)       heap {}    no match
size 6:  open 5..9             heap {9}        pop 9:  runner 5..9 gets 6     matched 1
answer: 1
```

Runner `1..2` size 3 par khula (uska `l` zyada se zyada 3 hai) par pehle se mara hua tha, to safaai wale loop ne use phenk diya, aur size 3 bina use ke raha.

**Aalsi safaai surakshit kyun hai?** Hum mare hue runners ko tabhi phenkte hain jab wo heap ke upar aate hain. Heap ke andar gehra baitha mara runner kabhi chuna nahi jaata, kyunki heap hamesha sabse chhota `r` deta hai, aur hum use karne se pehle top jaanchte hain. Aur jo runner size `s` ke liye mar gaya wo har baad wale size ke liye mara hai, jo kam se kam `s` hai. To farak nahi padta ki use **kab** hatayein, bas ye ki use kabhi pair na dein.

**Tulna ke liye ek doosra sahi tareeka.** Runners ko iski jagah **`r`** se sort karo, aur har runner ko **`l` se kam nahi wala sabse chhota khaali pair** do, agar wo `r` se zyada nahi (sizes ka sorted multiset har runner ke liye ek search se ye karta hai). Proof hamare wale ka aaina hai: jis runner ki range sabse pehle khatam hoti hai wo pehle chunta hai, aur jo sabse chhota pair wo use kar sakta hai wahi doosron ko sabse kam chahiye. Dekho ye galat raaste 1 ke kitna kareeb hai: farak sirf itna hai ki runners `l` ki jagah `r` se sort hote hain. Ek key sahi aur galat tay karti hai.

**Bacha masla #1: sira shaamil hai.** Safaai ka loop tab tak pop karta hai jab `top < s`, kabhi `top <= s` nahi. `r = s` wala runner fit hai.

**Bacha masla #2: shuruaat shaamil hai.** Runner tab khulta hai jab `l <= s`, `l < s` nahi.

**Bacha masla #3: barabar sizes.** Size 5 ke do pairs ek ke baad ek sambhaale jaate hain; har ek alag runner ko ja sakta hai. Kuch khaas nahi chahiye.

**Bacha masla #4: heap ki disha.** Hume **sabse chhota** `r` chahiye: min-heap. Python ka `heapq` aur Java ka `PriorityQueue` jaise hain waise min-heaps hain; C++ me `priority_queue<long long, vector<long long>, greater<long long>>` lo.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya sizes **badhte kram** me sorted hain? Haan.
- Kya runners **`l`** se sorted hain, aur **`l <= s`** par khulte hain? Haan.
- Kya heap **`r` ka min-heap** hai? Haan.
- Kya hum sirf **`r < s`** hatate hain? Haan.
- Kya har pair **zyada se zyada ek** runner ko jaata hai, aur har runner ko zyada se zyada ek pair milta hai? Haan: har pair par ek pop, aur pop hua runner chala gaya.
- Kya har school ke liye pointer, heap aur ginti reset hote hain? Haan: wo function ke andar rehte hain.

[[code-tabs]]

> **Note:** Dekho loop kitna chhota hai: kholo, saaf karo, shayad match. Asli kaam exchange argument tha, jisne bataya ki **kise** serve karna hai: jiske sabse kam mauke bache hain. Jab kai cheezein ek resource ke liye takraati hain, to lagbhag hamesha yahi sahi sawaal hai.

> **Note:** Yahan brute force "sab kuch aazmao" nahi hai, jo 10 runners ke liye bhi bekaar hota, balki ek alag sahi algorithm hai, augmenting paths. Greedy ko ek alag exact tareeke se jaanchna use apni hi dheemi copy se jaanchne se zyada mazboot hai.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain. Har size un runners ko kholta hai jinki range shuru ho gayi, aur pair us khule runner ko jaata hai jiski range sabse pehle khatam hoti hai.

[[visual:spikes-dry-run]]

### Time complexity kya hai?

Sort `O(n log n + m log m)` leta hai. Har runner ek baar push aur zyada se zyada ek baar pop hota hai, har ek `O(log n)`, aur har pair zyada se zyada ek extra pop karata hai. Time complexity har school `O((n + m) log (n + m))` hai, aur file par jod har ek zyada se zyada `10^5` hain. Hamare 30000-by-30000 wale anti test par ye lagbhag ek million kadam hain, scan ke `9 · 10^8` ke saamne.

### Space complexity kya hai?

Sorted lists aur heap: `O(n + m)`.

### Dilchasp observations

- "Jo pehle khatam ho" wala niyam interval scheduling jaisa hi hai: wahan, jo meeting pehle khatam hoti hai wo sabse zyada jagah chhodti hai; yahan, jo runner pehle khatam hota hai uske sabse kam mauke bache hain. Dono "sabse urgent kaun" par exchange arguments hain.
- Humne runners ko `l` se sirf ye jaanne ke liye sort kiya ki wo **kab khulte** hain; khule runners me chunaav `r` se hota hai. Do keys, do kaam: ek sort, ek heap.
- Mare hue runners **aalas se** saaf hote hain, sirf tab jab wo heap ke upar aate hain. Heap ke andar gehra mara runner koi nuksaan nahi karta: upar aate hi pop hoga, kyunki har baad wala size aur bada hai.
- Jawab kabhi runners ya pairs ke input kram par nirbhar nahi karta. Ye ek tez sanity check hai: test ko shuffle karo aur output nahi badalna chahiye.
- Agar har runner koi bhi size maanta, to jawab bas `min(n, m)` hota. Ranges hi chunaav ko maayne dilaati hain.
- Pairs par **sabse bade se sabse chhote** chalna bhi kaam karta hai, bhoomikaayein ulti karke: runners ko `r` se kholo (ghat-te kram me) aur har pair us khule runner ko do jiska **`l` sabse bada** ho. Proof wahi hai, ulta.

### Aam galtiyan

- **Runners ko `l` se serve karna.** Hamare `narrow` tests jaldi shuru hone wali chaudi ranges ko patli ranges ke saath milaate hain.
- **Pair us runner ko dena jo pehle shuru hua.** Wahi tests: chauda runner wo le leta hai jo patle ko chahiye tha.
- **Upari sira chhodna.** Hamare `ends` tests kai sizes theek kisi range ke upari sire par rakhte hain.
- **Sizes sort na karna.** Greedy ke proof ko sabse chhota pair pehle chahiye.
- **`r` ka max-heap.** Ye pair us runner ko deta hai jiske sabse zyada mauke bache hain: niyam ka ulta.
- **Schools ke beech reset bhoolna.** Pichhle school ke heap me bache runners agle school ke pairs le lete.
- **Har pair ke liye saare runners scan karna.** Sahi, par hamare bade tests par `O(n · m)` bahut dheema hai.

### Hamare tests kaunse edge cases dekhte hain

Ek runner aur ek pair jo fit ho ya na ho, ek pair ke liye do runners, do ranges ke upari sire par `10^9` ka size, ek runner jise har pair fit ho, dono galat-greedy jaal, runners se zyada pairs, pairs se zyada runners, har pair kisi range ke upari sire par, koi pair kisi ko fit nahi, kai barabar sizes aur ranges, aur ek file me `5000` chhote schools.

### Interview follow-ups

- "Batao kise kaunsa pair mila." Heap me `(r, runner index)` push karo, aur har match par index likho.
- "Har pair ki ek keemat bhi hai, aur hume sabse kam kul keemat par sabse zyada runners chahiye." Tab ginti same hai, par kaunse pairs use hon wo badalta hai; ye min-cost matching ban jaata hai, aur achha jawab ginti ke liye isi greedy se shuru karta hai aur keemat ke liye doosra pass jodta hai.
- "Ek runner do alag ranges maanta hai." Range ki shakal chali gayi, aur greedy fail ho sakta hai; chhote inputs ke liye aam matching lo.
- "Sirf `k` alag sizes hain, ginti ke saath." Har size ek baar sambhaalo, heap se uski ginti tak pop karo: wahi loop, kam sizes ke liye tez.
- "Ek pair do runners share kar sakte hain jo alag heats me daudte hain." Tab har size bas do pairs hai: list me har size do baar likho aur wahi greedy chalao.
- "Sabse zyada runners **aur** bache hue sizes print karo." Jin pairs ko runner nahi mila wo loop ke bache hue hain; match karte waqt unhe ikattha karo.
- "Runners online aate hain, ek-ek karke, aur turant jawab dena hai." Tab koi algorithm hamesha sabse achhi ginti tak nahi pahunch sakta; ye online problem hai, aur poochhna chahiye ki kya ummeed hai.

**Reflection naye idea ko purane se jodta hai: jab cheezein ek resource ke liye takraayein, resource ko sort karo, cheezon ko sambhav hote hi kholo, aur jiska mauka sabse pehle khatam ho use min-heap se serve karo; ye lesson ka "ek key se sort, doosri se heap" hai, har runner ki urgency heap ki key ke roop me.**
