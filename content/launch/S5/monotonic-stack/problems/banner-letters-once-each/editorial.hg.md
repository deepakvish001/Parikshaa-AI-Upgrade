## Samasya

**Chhote aksharon ki ek string `s` di hai; ek subsequence chuno (akshar apne kram me) jisme `s` ka har alag akshar theek ek baar ho, aur jo dictionary order me sabse chhota ho. Banner me `2 · 10^5` akshar ho sakte hain.**

```text
Input              Output
1                  abdc
dacbdca
```

Akshar a, b, c aur d hain. Code `abdc` position 2 ka a, 4 ka b, 5 ka d aur 6 ka c use karta hai. Code `abcd` chhota hota, par woh mumkin nahi: aakhri c ke baad koi d nahi aata.

## Samasya samjho

Seedhe code par mat koodo. Pehle ek system se samasya samjhoge to baad me galtiyan kam hongi.

> **Note:** Interview me code likhne se pehle sawaal poochho. String problems me sab kuch tay karne wale teen sawaal hain "kya main kram badal sakta hoon?", "kitne alag characters ho sakte hain?" aur "'sabse chhota' ka theek matlab kya hai?". Yahan jawab hain: nahi, zyada se zyada 26, aur dictionary order.

Statement ko uske **key hisson** me todte hain:

- Hum akshar **kaatte** hain aur unka **kram** bachate hain: code `s` ka ek **subsequence** hai.
- `s` me aane wala har akshar code me **theek ek baar** hona chahiye. Agar `s` me `k` alag akshar hain, to har valid code ki lambai theek `k` hai.
- Saare valid codes me hamein **dictionary order me sabse chhota** chahiye: left se akshar-dar-akshar tulna karo; pehla farak faisla karta hai.
- Kyunki saare valid codes ki lambai `k` hi hai, "sabse chhota" seedha matlab hai "sabse chhota pehla akshar, phir sabse chhota doosra akshar, aur aise hi".

Aakhri baat ek baar aur dekhne layak hai. Dictionary order me `ab`, `abc` se pehle aata hai, kyunki prefix pehle aata hai. Agar codes ki lambai alag ho sakti, to is niyam ke baare me bhi sochna padta. Yahan nahi ho sakti: har valid code `k` aksharon me se har ek ko ek baar use karta hai, to har valid code ki lambai `k` hai, aur tulna us pehli position se tay hoti hai jahan do codes alag hain. Isi se left-se-right greedy surakshit hai: pehle akshar ko jitna ho sake chhota banana kisi baad ke, "chhote" code se kabhi palta nahi ja sakta.

Koi logic likhne se pehle, function ka dhaancha likhte hain jise hum bharenge:

```python
def stall_code(s):
    # s: the banner, small letters
    # return: the smallest subsequence that has every letter of s exactly once
    ...
```

Andar kya hoga abhi nahi pata. Par pata hai ki output chhota hai (zyada se zyada 26 akshar) jabki input lamba. To banner ka zyaadatar hissa phenka jaayega; sawaal ye hai ki har akshar ki kaunsi copy rakhein.

### Input ke baare me sawaal

- Kitne banners? **`10^4` tak**, kul lambai **zyada se zyada `2 · 10^5`**.
- Kaunse characters? **Sirf `a` se `z`.** To zyada se zyada 26 alag akshar.
- Kya banner ek hi akshar dohraaya hua ho sakta hai? **Haan**, jaise `zzzz`. Tab code `z` hai.
- Kya koi akshar sirf ek baar aa sakta hai? **Haan**, aur tab woh copy code me zaroori hai.

> **Note:** Sawaal chhote hain, par har jawab hal badal sakta hai. "Sirf 26 akshar" ka matlab hai akshar se index hone wale har array me 26 cells hain aur code zyada se zyada 26 lamba hai. Poore Unicode ke saath hamein map chahiye hota, aur stack lamba ho sakta tha.

### Tareeke ke baare me sawaal

- Kya kaatne ka har tareeka aazma sakte hain? **Sahi hai, par bekaar**: 10 tarah ke aksharon wale 40 aksharon ke banner me bhi 10 positions chunne ke lagbhag `8 · 10^8` tareeke hain.
- Kya akshar sort kar sakte hain? **Nahi.** Code ko banner ka kram bachana hai. Sorting `dacbdca` ke liye `abcd` deti hai, jo humne dekha mumkin nahi.
- Kya har akshar ki pehli copy lena kaafi hai? **Nahi.** `banana` ke liye ye `ban` deta hai, jo sanyog se sahi hai, par `dacbdca` ke liye `dacb` deta hai, `abdc` se kahin bada.

### Kaam ke kram ke baare me sawaal

- Kya banner left se right hi padhna zaroori hai? **Zaroori nahi**, par code left se right padha jaata hai, aur dictionary order left se tay hota hai. To code ke akshar left se tay karna swabhavik hai.
- Kya padhte waqt future jaanna zaroori hai? **Thoda.** Koi akshar taala ja sakta hai ya nahi, ye is par nirbhar hai ki woh baad me phir aata hai ya nahi. Pehle ek pass me har akshar ki aakhri position likh lena hamein theek utna future deta hai.

### Output ke baare me sawaal

- Jawab kitna lamba hai? **Theek banner ke alag aksharon jitna**, 1 se 26 ke beech.
- Kya jawab ek hi hai? **Haan.** Dictionary order strings par poora kram hai, to sabse chhota valid code theek ek hai.
- Har banner ke liye ek line, input ke kram me.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
s = aba
valid codes: ab (positions 1, 2), ba (positions 2, 3)
smallest: ab
```

**Kyun ye example?** Ye asli chunaav wala sabse chhota banner hai. Dono akshar aate hain, aur a aage se ya peeche se liya ja sakta hai.

```text
s = banana
a first?  the first a is at position 2, but no b comes after it: impossible
b first:  b (1), then the smallest next letter that keeps n possible: a (2), then n (3)
smallest: ban
```

**Kyun ye example?** Ye dikhata hai ki sabse chhota akshar hamesha pehle nahi aa sakta. Jis akshar ki **aakhri** copy jaldi hai (yahan b, sirf position 1 par), woh seemit karta hai ki uske pehle kya aa sakta hai.

```text
s = zazbzc
z appears at positions 1, 3, 5; a at 2; b at 4; c at 6
smallest: abzc  (a 2, b 4, z 5, c 6)
```

**Kyun ye example?** z baar-baar wapas aata hai, to hum use teen baar taal kar aakhri mumkin pal par rakh sakte hain. Par use c se pehle aana hi hai, kyunki c ke baad koi z nahi aata.

```text
s = dacbdca
smallest: abdc
```

**Kyun ye example?** Ye pehla sample hai: do akshar (d aur c) ek baar phenke jaate hain aur baad me dobara liye jaate hain, aur code ka aakhir aakhri copies se tay hota hai.

Jo dikha use likh lete hain:

- Jawab ki lambai `k` hai, alag aksharon ki ginti. Har akshar usme ek baar hai.
- Akshar **tabhi taala ja sakta hai** jab uski ek aur copy baad me aaye. Uski **aakhri** copy paar karne ke baad, use code me pehle se hona chahiye.
- Code chhota banane ke liye hamein chhote akshar jaldi chahiye. Hamare code me jaldi baitha bada akshar musibat hai, jab tak hum use rakhne ko majboor na hon.

### Brute force

`k` positions ka har chunaav kram me aazmao, wahi rakho jinke akshar sab alag hain, aur sabse chhoti string lo.

```python
from itertools import combinations

def stall_code(s):
    k = len(set(s))
    best = None
    for pos in combinations(range(len(s)), k):
        w = "".join(s[p] for p in pos)
        if len(set(w)) == k and (best is None or w < best):
            best = w
    return best
```

Ye sahi hai par exponential: position chunaav ki ginti `C(n, k)` hai. `n = 40` aur `k = 10` ke liye ye pehle hi lagbhag `8 · 10^8` hai. Hamare bade tests par ye tareeka kabhi khatam nahi hota.

Ek kahin behtar tareeka hai jise stack nahi chahiye. Code akshar-dar-akshar banao. Agle akshar ke liye zaroori akshar `a` se `z` tak aazmao. Candidate `c` ke liye, pichhle chune akshar ke baad uski pehli copy lo, aur jaancho ki har doosra abhi-zaroori akshar us copy ke baad aata hai. Jo pehla candidate paas ho woh sahi agla akshar hai, kyunki woh sabse chhota akshar hai jo abhi bhi valid code hone deta hai. Har jaanch banner ka baaki hissa ek baar scan karti hai, to ek chunaav `26` tak scans ka hai, aur poora code `26 · 26 · n` tak kadam, `2 · 10^5` aksharon par lagbhag `1.4 · 10^8`. C++ ya Java me ye theek hai, par Python me dheema, aur ye is chapter ki seekh use nahi karta. Chalo ek `O(n)` tareeka dhoondhte hain.

Phir bhi ye tareeka `dacbdca` par ek baar chalate hain, kyunki ye "deadlines" ka idea dikhata hai. Zaroori akshar: a, b, c, d. Pehla chunaav: a aazmao, jiski pehli copy position 2 par hai; uske baad c, b, d, c, a aate hain, to b, c, d sab abhi aate hain: a chuno. Doosra chunaav, position 2 ke baad: b aazmao, position 4 par; uske baad d, c, a: c aur d aate hain, b chuno. Teesra chunaav, position 4 ke baad: c aazmao, position 6 par; uske baad sirf a, aur d gaayab: fail. d aazmao, position 5 par; uske baad c aur a: c aata hai, d chuno. Aakhri chunaav: position 6 ka c. Code `abdc` hai. Stack isi jawab tak kahin kam kaam me pahunchega.

> **Note:** Abhi tay mat karo kaunsa observation kaam aayega; sab likh lo. Doosra observation, "akshar tabhi taala ja sakta hai jab ek aur copy baad me aaye", wahi hai jis par tez tareeka bana hai.

**Galat raasta 1: sabse chhote akshar ki pehli copy lo.** `banana` me sabse chhota akshar a hai, to position 2 ke a se shuru karein? Tab b kabhi nahi jud sakta: position 2 ke baad koi b nahi. **Seekh: jo chunaav abhi best lagta hai, use khatam karne ka raasta chhodna chahiye. "Kya main abhi bhi code poora kar sakta hoon?" har greedy kadam ka hissa hai.**

### Optimal

Chalo stack ke saath code banate hain, banner ko left se right ek baar padh kar. Stack hamara ab tak ka best code rakhta hai. Position `i` ke har naye akshar `c` ke liye:

1. Agar `c` **pehle se stack par hai**, use chhod do.
2. Jab tak stack ka top **`c` se bada** hai aur **top ki ek aur copy baad me aati hai** (`last[top] > i`), top ko pop karo. Woh akshar hum baad me, `c` ke baad, phir lenge.
3. `c` push karo.

Aakhir me stack, neeche se upar padha jaaye to, code hai.

`last[x]` banner me akshar `x` ki aakhri position hai, shuru karne se pehle ek pass me nikaali gayi. `used[x]` batata hai ki `x` abhi stack par hai ya nahi.

Pop karna sahi kyun hai? Maan lo top `x > c` hai, aur `x` position `i` ke baad phir aata hai. Jo bhi code `x` ki is copy ko `c` se pehle rakhta hai, woh use chhod kar `x` ki baad wali copy, `c` ke baad, use kar sakta hai. Naye code me jahan `x` tha wahan ab `c` ya usse bhi chhota kuch shuru hota hai, to naya code dictionary order me chhota hai. To `x` ko yahan rakhna kabhi best nahi.

Agar `last[x] ≤ i` ho to hum pop **kyun nahi** kar sakte? Tab `x` ki ye wahi aakhri copy hai jo humne dekhi ya dekhenge, to `x` ko code me isi jagah, baad me aane wali har cheez se pehle, rehna hi hai. Use pop karna `x` ko hamesha ke liye kho dega.

Pehle se used akshar ko chhodna sahi kyun hai? Maan lo `c` stack par hai aur phir aata hai. Stack par `c` ke theek upar wala akshar dekho, use `e` kaho. Jab `e` aaya tha, `c` top par tha; `c` phir aata hai (ab, `i` par), to agar `e`, `c` se chhota hota, `e` ne `c` ko pop kar diya hota. Usne nahi kiya, to `e > c`. To code abhi "... c e ..." se shuru hota hai, `c < e` ke saath. `c` ko aakhir me le jaane se "... e ... c" milega, jo bada hai. Purana `c` rakhna behtar hai, to naya chhod dete hain.

Ek aur cheez jaanchni hai: kya aakhri stack sach me valid code hai, har akshar theek ek baar? **Kam se kam ek baar:** akshar stack se tabhi nikalta hai jab uski ek aur copy baad me aaye, aur woh copy phir push hoti hai (woh ab used nahi, to chhooti nahi), jab tak usi wajah se phir pop na ho. To har akshar ki aakhri copy use stack par paati hai ya push karti hai. **Zyada se zyada ek baar:** akshar tabhi push hota hai jab woh used na ho, aur `used` theek tab tak sach hai jab tak woh stack par hai. To stack hamesha alag aksharon ka set hai, banner ke kram me.

> **Note:** Pop condition ke **do** hisse hain: "top bada hai" (pop se fayda) aur "top wapas aata hai" (pop ki ijaazat). Bahut se galat hal sirf pehla hissa rakhte hain.

Ye raha `dacbdca` par walk. Positions 0-based hain. `last` hai `a: 6, b: 3, c: 5, d: 4`.

```text
i  c  used?  pops (why)                         stack after
0  d  no     -                                  d
1  a  no     d (d > a and last[d] = 4 > 1)      a
2  c  no     -                                  a c
3  b  no     c (c > b and last[c] = 5 > 3)      a b
4  d  no     -                                  a b d
5  c  no     d? d > c but last[d] = 4, not > 5   a b d c
6  a  yes    skipped                            a b d c
code: abdc
```

`i = 5` par top d hai, c se bada. Par position 4 aakhri d thi, to d ko rehna hai. Bilkul isi wajah se code `dc` par khatam hota hai, `cd` par nahi.

Do aur walks niyamon ko swabhavik banate hain. `banana` par (`last`: b 0, a 5, n 4):

```text
i  c  action                                   stack
0  b  push                                     b
1  a  b > a but last[b] = 0, not > 1: keep b   b a
2  n  push                                     b a n
3  a  used, skip                               b a n
4  n  used, skip                               b a n
5  a  used, skip                               b a n
code: ban
```

b ki deadline position 0 par hai, to use kabhi taala nahi ja sakta, aur code b se hi shuru hona chahiye. `zazbzc` par (`last`: z 4, a 1, b 3, c 5):

```text
i  c  action                                   stack
0  z  push                                     z
1  a  z > a and last[z] = 4 > 1: pop z         a
2  z  push                                     a z
3  b  z > b and last[z] = 4 > 3: pop z         a b
4  z  push                                     a b z
5  c  z > c but last[z] = 4, not > 5: keep z   a b z c
code: abzc
```

z do baar taala jaata hai aur apni aakhri copy par rakha jaata hai. Har baar ek chhota akshar intezaar kar raha tha, aur z wapas aa sakta tha.

**Galat raasta 2: "wapas aata hai" check ke bina pop.** Agar har bada top pop karein, to `i = 5` par c, d ko pop karta hai, aur d chala jaata hai: code `abc` ban jaata hai. `banana` par pehla a b ko pop karta hai, aur b phir kabhi nahi aata: code `an` hai. **Seekh: kuch phenkne se pehle jaancho ki use wapas pa sakte ho.**

**Galat raasta 3: used akshar chhodna bhool jaana.** `banana` par bina chhode: b push hota hai; pehla a b ko pop nahi kar sakta (b kabhi wapas nahi aata), to `ba`; phir n: `ban`. Doosra a chhoota nahi: n baad me wapas aata hai, to n pop hota hai aur doosra a push hota hai: `baa`. Phir n dobara, `baan`, aur aakhri a, `baana`, jisme a teen baar. **Seekh: jab har cheez ek baar aani chahiye, "pehle se liya" ka flag rakho aur uska maan rakho.**

Pseudocode:

```text
last[x] = last position of x in s, for every letter x
used[x] = false for every letter x
stack = empty
for i, c in s:
    if used[c]: continue
    while stack not empty and top > c and last[top] > i:
        used[top] = false
        pop
    push c
    used[c] = true
return the stack, bottom to top
```

Har position zyada se zyada ek baar push aur ek baar pop hoti hai, to walk **`O(n)`** hai. Stack me kabhi 26 se zyada akshar nahi hote, kyunki har akshar usme zyada se zyada ek baar hai.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya main loop se **pehle** poore banner ke liye `last` bhara gaya? Haan; pop check ko pehle kadam se iski zaroorat hai.
- Kya chhodne ka test `used[c]` while loop se **pehle** hota hai? Haan; used akshar kuch pop nahi karna chahiye.
- Kya pop condition me dono hisse hain, `top > c` aur `last[top] > i`? Haan.
- Pop karte waqt kya `used[top] = false` karte hain, taaki akshar baad me phir push ho sake? Haan.
- Push ke baad kya `used[c] = true` hai? Haan.
- Kya har banner ke liye naya `last`, `used` aur stack banta hai? Haan.
- C me kya output buffer kam se kam 27 characters ka hai (26 akshar aur band karne wala 0)? Haan.

Stack characters rakhta hai. C++ me `push_back` aur `pop_back` wali `string` stack hai; Java me `top` index ke saath `char[26]`; Python aur JavaScript me list. C me banner `scanf("%200000s", s)` se `200005` characters ke buffer me padha jaata hai, aur code 27 ke buffer me likha jaata hai; format ki width bahut lambe shabd ko buffer ke paar likhne se rokti hai.

[[code-tabs]]

Loop chhota hai, par uske teeno niyam (chhodo, sirf wapas aane wala pop karo, push karo) zaroori the. Koi ek hatao aur koi na koi banner toot jaata hai.

> **Note:** Java me har banner number reader ki jagah `readLine()` se padho: input lines shabd hain, numbers nahi. `2 · 10^5` aksharon ka banner ek line hai, jise `BufferedReader` jaldi padhta hai.

## Jaancho aur seekho

Pehle sample par code ko chalta dekho: har pop phenke gaye akshar ke saath, aur har push ab tak ke code ke saath.

[[visual:banner-code-dry-run]]

### Time complexity kya hai?

`last` bharne ke liye ek pass, stack ke liye ek pass. Har position zyada se zyada ek baar push aur ek baar pop hoti hai. Time complexity har banner ke liye **`O(n)`** hai, `2 · 10^5` aksharon par lagbhag `4 · 10^5` saade kadam.

```text
method                          banner of 2 * 10^5 letters, 26 kinds
every cut-out                   astronomically many
try a..z for each pick          about 1.4 * 10^8 steps
stack with last and used        about 4 * 10^5 steps
```

### Space complexity kya hai?

Banner ke alawa `O(26)`: `last` aur `used` me 26 cells hain, aur stack zyada se zyada 26 akshar rakhta hai.

### Dilchasp observations

- Stack **hamesha sorted nahi** hota. `dacbdca` me aakhri code `abdc` me d, c se pehle hai. Jo akshar wapas nahi aa sakte woh apni jagah rehte hain, chhota akshar aane par bhi. To ye "jahan ijaazat ho wahan" monotonic stack hai: badhta rehne ke liye pop karta hai, jab tak pop se koi akshar na khoye.
- Stack **hi** jawab hai. Kai stack problems stack ko sirf madadgaar ki tarah use karti hain; yahan aakhir me jo uspar bachta hai wahi output hai.
- Ye problem aur "sabse chhota number paane ke liye `k` digits hatao" ek hi chaal share karti hain: chhoti cheez aane par bada top pop karo, jab tak ijaazat ho. Wahan ijaazat hai "abhi hatane ke mauke bache hain"; yahan hai "akshar baad me wapas aata hai".
- `used[c]` check ek ginti ki jagah leta hai. Hamein kabhi jaanna nahi padta ki stack par `c` ki kitni copies hain, kyunki kabhi ek se zyada nahi hoti.
- Har akshar ki **aakhri** copy ek deadline hai: tab tak akshar code me hona chahiye. Pop ka niyam hai "bade akshar ko taalo, par uski deadline ke paar kabhi nahi".
- Code ka pehla akshar hamesha woh sabse chhota akshar hai jiski pehli copy saare aksharon ki sabse jaldi deadline se pehle ya usi par aati hai. `banana` me sabse jaldi deadline b ki hai, bilkul pehli position par, aur wahan tak sirf b khud milta hai, to code b se shuru hota hai. `dacbdca` me sabse jaldi deadline b ki hai, aur usse pehle d, a aur c aate hain, to code d, a, c, b me sabse chhote se shuru hota hai: a. Isse kisi bhi jawab ka jaldi haath se check ho jaata hai.
- Pop sahi hone ka saboot ek **exchange argument** hai: koi bhi code lo jo kuch aur karta hai, usme hamara chunaav daalo, aur dikhao ki code bura nahi hota. Exchange arguments greedy kadam saabit karne ka aam tareeka hain, aur is problem me teen chhote hain: pop karne ke liye, pop na karne ke liye, aur chhodne ke liye.

### Aam galtiyan

- `last[top] > i` check ke bina pop karna: akshar gaayab ho jaate hain (`dacbdca` `abc` deta hai).
- Stack par pehle se maujood akshar na chhodna: akshar do baar aate hain (`banana` `baana` deta hai).
- Pop par `used[top] = false` karna bhool jaana: tab akshar wapas aane par chhoot jaata hai, aur kho jaata hai.
- `top > c` me `>` ki jagah `>=`: yahan nuksaan nahi, kyunki used akshar loop se pehle chhoot jaata hai aur top kabhi `c` ke barabar nahi ho sakta. Phir bhi, jo matlab hai wahi likhne ke liye `>` likho.
- Loop ke andar har baar banner ka baaki hissa dhoondh kar `last` nikaalna: sahi par dheema, kyunki jo akshar kabhi wapas nahi aata uski khoj banner ke aakhir tak chalti hai.
- Sabse chhote akshar ki pehli copy le kar baaki ke fit hone ki ummeed karna: `banana` ka koi valid code a se shuru nahi hota.

Kitna bharosa kar sakte hain? Ek **stress test**: chhoti alphabets (2 se 5 akshar, taaki bahut copies aur bahut chunaav hon) se 12 tak aksharon ke hazaaron random banners, stack ko brute force se milao. Galat raaste 2 aur 3 dono pehle kuch banners par hi fail hote hain. 26 tarah ke aksharon wale banners iske liye kam kaam ke hain: unme se zyaadatar ke lambe codes pehli nazar me sahi lagte hain, to unhe brute force se tabhi jaancho jab woh chhote hon.

Hamare anti tests ek aur shakal jodte hain: akshar z, y, x, ..., b ek-ek baar girte kram me, phir a ki lambi line. Wahan har akshar dikhte hi apni deadline par hai, to kuch bhi kabhi pop nahi ho sakta, aur code girti alphabet hai. Ye jaanchta hai ki koi hal sirf chhota akshar aane par akshar pop na kar de.

### Hamare tests kaunse edge cases jaanchte hain

Ek akshar, bina chunaav ke do akshar, copy wala akshar, saare 26 akshar ek-ek baar girte kram me (kuch phenka nahi ja sakta), sorted banner, `cbacba`, a ki line se pehle b ki line, kai baar phenka gaya aur aakhir me rakha gaya akshar, do baar girta, badhte aur girte jode, kuch aksharon ki bahut copies, dohraaya gaya shabd, `2 · 10^5` baar dohraaya ek akshar, shuru me girte kram me zaroori saare 26 akshar, `10^4` chhote banners, aur lambe banners jahan har cut-out aazmana kabhi khatam nahi hota.

### Interview follow-ups

- "Sabse chhote ki jagah sabse bada code." Tulna ulti karo: jab tak top `c` se **chhota** hai aur baad me wapas aata hai, pop karo.
- "Har akshar zyada se zyada ek baar, theek ek baar nahi." Tab akshar hamesha ke liye chhoda ja sakta hai, to sabse chhota code khaali wala hai, aur sabse chhota non-empty code bas sabse chhota akshar hai. "Theek" aur "zyada se zyada" dhyan se padho: ek shabd asli problem ko aasan bana deta hai.
- "Lambai `m` ka sabse chhota subsequence (akshar dohra sakte hain)." Ye "digits hatao" wali problem hai: jab tak top bada hai aur aap abhi akshar chhodne ka kharcha utha sakte ho (bache `n − i` akshar `m` bharne ke liye kaafi hain), pop karo.
- "Bade akshar aur digits bhi." Tareeka wahi hai; `last` aur `used` alphabet ke size tak badhte hain, jaise 62.
- "Chune gaye aksharon ki positions print karo." Aksharon ki jagah positions push karo, aur `s[top]` ko `c` se milao.
- "Banner ke kitne akshar phenke jaate hain?" Theek `n − k`, tareeka jo bhi ho: code me hamesha `k` akshar hote hain. Dilchasp ginti ye hai ki stack kitne **pops** karta hai; ye zyada se zyada `n` hai, aur `zyx...` jaise girte banner par 0.
- "Banner ek stream hai: akshar ek-ek karke aate hain aur aap unhe store nahi kar sakte." Tab `last` pata nahi, aur problem ek pass me hal nahi ho sakti: bada akshar rakhna hai ya nahi, ye is par nirbhar hai ki woh wapas aata hai ya nahi. Achha jawab samjhata hai ki kuch future ki jaankari kyun chahiye, yahan ek extra pass.

**Reflection naye idea ko purane se jodta hai: lesson ka stack har us element ko pop karta tha jise naye ne bekaar bana diya, aur yahan wahi pop tabhi allowed hai jab pop hone wala akshar pakka wapas aaye, to har akshar ki ek deadline ke saath ek pass sabse chhota code banata hai, bade aksharon ko sirf tab tak rakh kar jab tak unki aakhri copy majboor kare.**
