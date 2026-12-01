## Samasya

**Rakam ek-ek karke ek page par likhi jaati hai. Har nayi line ke baad, agar page par bachi sabse nayi lines ka jod theek 0 ho, to wo sab kaat di jaati hain. Kaaton ki ginti, bachi lines ki ginti, aur bachi lines print karo.**

```text
Input                      Output
7                          2 2
50 20 -20 30 -80 40 -15    40 -15
```

`-20` ke baad lines `20 -20` kat jaati hain. `-80` ke baad page `50 30 -80` hai, jiska jod 0 hai, to wo bhi kat jaata hai. Phir `40` aur `-15` bachte hain. Unke baad kuch bhi page ko wapas 0 par nahi laata, to wahi bachi lines hain.

## Samasya samjho

Ye revision ki samasya hai, to statement kirana diary ki baat karta hai, stacks ya prefix sums ki nahi. Code likhne se pehle ise dhyaan se padhte hain aur andar ke do ideas dhoondhte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Lines **ek-ek karke** aati hain, aur Gupta ji **har line ke baad** check karte hain.
- Sirf page ka **neeche wala hissa** maayne rakhta hai: nayi line aur uske **theek upar** ki lines.
- Run ka jod **theek 0** hona chahiye, aur lines abhi bhi **page par** honi chahiye. Kati lines kabhi wapas nahi aati.
- Kaata **sabse nayi** lines hatata hai. Sabse purani lines tabhi chhui jaati hain jab unke baad ka sab kuch bhi jaaye.
- Hum **do ginti** aur phir **bachi lines** print karte hain, sabse purani pehle. Kuch na bache to sirf ginti.

Koi logic likhne se pehle, us function ki shakal likhte hain jise hum bharenge:

```cpp
int strikeOff(const vector<int>& a, vector<int>& kept) {
    // return the number of strike-offs; kept = the lines left on the page, oldest first
}
```

Abhi body nahi pata. Par input, output aur unke types pata hain.

### Input ke baare me sawaal

- Kya rakam 0 ho sakti hai? **Nahi.** To akeli line kabhi khud 0 nahi hoti; har run me kam se kam do lines hain.
- Kya kisi udhaar se pehle bhugtaan aa sakta hai? **Haan.** Page negative rakam se shuru ho sakta hai.
- Kya wahi rakam kai baar aa sakti hai? **Haan.**
- Kya 0 jod wale run me bahut pehle likhi line ho sakti hai? **Haan**, jab tak usme aur nayi line ke beech ki har line page par ho.
- Kya page sirf aakhri line ke baad check hota hai? **Nahi.** Har line ke baad. Jo run aage aur lines ke saath 0 banta, wo pehle nahi kaata jaata; par run usi pal kaata jaata hai jab wo 0 tak pahunche, aur uski lines kisi bade run me shaamil nahi ho sakti.

### Numbers ke baare me sawaal

- Lines ka jod kitna bada ho sakta hai? **`10^5` lines guna `10^5` = `10^{10}`.** Ye 32 bits me nahi aata.
- Kitni baar kaata ja sakta hai? **Zyada se zyada `n / 2`**, kyunki har kaata kam se kam do lines hatata hai.

### Output ke baare me sawaal

- Agar page khaali khatam ho to? **`r 0` print karo aur kuch nahi.**
- Bachi lines kis kram me print hon? **Sabse purani pehle**, diary ka kram.

> **Note:** Statement kehta hai "agar kai runs ka jod 0 ho, to sabse chhota kaato". Ye niyam samasya ko pakka banane ke liye hai, par hum saabit karenge ki aisa run kabhi ek se zyada nahi hota. Iski wajah jaanna hi tez solution ki chaabi hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo dekhte hain ki samay ke saath page kaisa dikhta hai.

**Observation 1: page ek stack hai.** Nayi lines page ke neeche judti hain. Kaata hamesha aisa run hatata hai jo sabse nayi line par khatam hota hai, to wo sabse nayi lines hatata hai aur unse purana kuch nahi. "Ek sire par jodo, usi sire se hatao" stack ka kram hai. Lesson ki table ne bhi yahi kaha tha: "sabse haal wala" stack ki taraf ishaara karta hai.

**Observation 2: 0 jod wala run do barabar chalte jod hain.** Page ke chalte jod likho: khaali page ke liye `P[0] = 0`, aur `P[t]` = page par bachi pehli `t` lines ka jod. Pehli `t` ke baad ki lines, nayi line `v` ke saath, theek tab 0 banti hain jab

```text
P[t] = P[m] + v      (m = lines on the page before v)
```

To sawaal "kya neeche ke kisi run ka jod 0 hai?" ban jaata hai "kya naya chalta jod is page par pehle aa chuka hai?" Ye **hash map** ka sawaal hai, `O(1)` me jawab.

**Observation 3: page ke chalte jod sab alag hain.** Isiliye zyada se zyada ek run hota hai. Maan lo page ke saare jod `P[0], ..., P[m]` alag hain. Nayi line `v` jod `p = P[m] + v` deti hai.

- Agar `p` naya hai, hum `v` push karte hain, aur jod ab bhi sab alag hain.
- Agar `p` kisi `P[t]` ke barabar hai, to wo unme se **sirf ek** ke barabar hai, kyunki sab alag hain. To theek ek run ka jod 0 hai. Hum `t` ke baad ki lines kaatte hain, aur page wapas `P[0], ..., P[t]` par aata hai, jo ab bhi sab alag hain.

Ye shuru me sach hai (khaali page ka ek jod hai, 0), aur har step ise sach rakhta hai. To "sabse chhota run" niyam ko kabhi chunna nahi padta.

Speed dhoondhne se pehle teen examples dekhte hain.

```text
50 20 -20 30 -80 40 -15   ->  2 2 / 40 -15
```

**Kyun ye example?** Ye hamara pehla sample hai. Pehla kaata ek saada joda hai, `20 -20`. Doosra, `50 30 -80`, teen lines lamba hai aur usme `50` hai, jo bahut pehle likha gaya. Jo solution sirf chhoote jode kaatta hai wo pehla run kaatta hai aur doosra chhod deta hai.

```text
10 -10 10 -5 -5   ->  2 0
```

**Kyun ye example?** Ye hamara doosra sample hai. Chalta jod `10` aata hai, pehle kaate ke saath gayab hota hai, aur phir doosre `10` se wapas aata hai. Agar program ko kaate se pehle ka purana `10` abhi bhi yaad hai, to doosra `10` aisi line se "milta" hai jo ja chuki hai. Jawab do kaate aur khaali page hai, to sirf `2 0` print hota hai.

```text
1 2 3 -3 -2 -1   ->  3 0
```

**Kyun ye example?** Runs ke andar runs. Pehle `3 -3` jaata hai, phir `2 -2`, phir `1 -1`. Har bhugtaan us udhaar se milta hai jo **us pal** top par hai, jo phir dikhata hai ki page stack kyun hai.

### Brute force

Pehla idea bilkul Gupta ji jaisa chalta hai: line likhne ke baad page ko neeche se ek-ek line jodo, aur pehle 0 par ruko.

```python
page.append(v)
s = 0
for t in range(len(page) - 1, -1, -1):
    s += page[t]
    if s == 0:
        del page[t:]
        strikes += 1
        break
```

Ye sahi hai, kyunki neeche se pehla 0 sabse chhota run hai, aur ye hamara `brute.py` hai. Par aisi diary socho jisme kabhi kuch 0 nahi banta, jaise sirf udhaar. Tab har nayi line poora page scan karti hai, aur page badhta rehta hai: `1 + 2 + ... + n ≈ n^2 / 2` steps. `n = 10^5` ke liye ye `5 · 10^9` hai. Hamare anti tests me `10^5` udhaar hain, aur is idea ko TLE milta hai.

**Seekh: scan wo jod dobara nikalta hai jo pichhli line ke liye nikal chuka tha. Chalte jod unhe yaad rakhte hain, aur hash map bina scan ke mel dhoondhta hai.**

### Optimal

Hum ek **stack** (page) ko **hash map me chalte jod** ke saath jodte hain (zero wala run `O(1)` me dhoondhne ke liye).

Teen cheezein rakho:

- `kept`: page ki rakam, ek stack, sabse purani neeche;
- `pre`: chalte jod, `pre[0] = 0` aur `pre[t]` = pehli `t` kept lines ka jod; `pre` me hamesha `kept` se ek entry zyada hoti hai;
- `where`: page ke har chalte jod se `pre` me uske index tak ka hash map.

Har nayi rakam `v` ke liye:

1. `p = pre[top] + v` nikaalo.
2. Agar `p` `where` me hai, maan lo index `t` par: `t` ke baad ki lines, `v` ke saath, milkar 0 hain. `kept` aur `pre` ko tab tak pop karo jab tak `pre` me `t + 1` entries na rahein, aur **har popped jod ko `where` se delete karo**. Ek kaata gino. Line `v` kabhi push nahi hoti: wo baaki ke saath kat jaati hai.
3. Warna `v` ko `kept` par, `p` ko `pre` par push karo, aur `where[p]` rakho.

```python
p = pre[-1] + v
if p in where:
    t = where[p]
    while len(pre) - 1 > t:
        del where[pre.pop()]
        kept.pop()
    strikes += 1
else:
    kept.append(v)
    pre.append(p)
    where[p] = len(pre) - 1
```

Step 2 me `where` se delete karna chhoti baat nahi. Iske bina map un lines ke jod yaad rakhta hai jo ja chuki hain. Hamara doosra sample dikhata hai ki tab kya hota hai.

#### Index 0 se haath se chalao

Pehla sample chalate hain, `a = [50, 20, -20, 30, -80, 40, -15]`. Page sabse purani pehle likha hai, aur `pre` `[0]` se shuru hota hai, `where = {0: 0}` ke saath.

```text
i = 0, v = 50:  p = 0 + 50 = 50, new      kept [50]           pre [0, 50]
i = 1, v = 20:  p = 50 + 20 = 70, new     kept [50, 20]       pre [0, 50, 70]
i = 2, v = -20: p = 70 - 20 = 50, seen at t = 1
                pop 70 (line 20); strike-offs 1               kept [50]          pre [0, 50]
i = 3, v = 30:  p = 50 + 30 = 80, new     kept [50, 30]       pre [0, 50, 80]
i = 4, v = -80: p = 80 - 80 = 0, seen at t = 0
                pop 80 (line 30), pop 50 (line 50); strike-offs 2   kept []    pre [0]
i = 5, v = 40:  p = 0 + 40 = 40, new      kept [40]           pre [0, 40]
i = 6, v = -15: p = 40 - 15 = 25, new     kept [40, -15]      pre [0, 40, 25]
```

Output `2 2` hai, phir `40 -15`, jaisa expected tha. Step `i = 4` dekho: mel **khaali** page ke jod `0` se hua. Poora page saaf karne wala run hamesha `pre[0] = 0` se milta hai, isiliye map `{0: 0}` se shuru hota hai.

#### Doosre sample par haath se

`a = [10, -10, 10, -5, -5]`:

```text
v = 10:  p = 10, new                  kept [10]          pre [0, 10]      where {0, 10}
v = -10: p = 0, seen at t = 0; pop 10 and delete it   kept []   pre [0]   where {0}
v = 10:  p = 10, new (10 was deleted) kept [10]          pre [0, 10]      where {0, 10}
v = -5:  p = 5, new                   kept [10, -5]      pre [0, 10, 5]
v = -5:  p = 0, seen at t = 0; pop 5, pop 10          kept []   pre [0]
```

Jawab `2 0` hai, bina doosri line ke. Ab socho ki pehle kaate ke baad humne map se `10` delete nahi kiya hota. Teesri line par `p = 10` index 1 par "dikh" jaata, par tab `pre` me sirf ek entry hai. Code ke hisaab se, ye kuch nahi kaatta aur phir bhi ek kaata ginta hai, ya page ke bahar padhta hai. Dono tarah output galat hai.

#### Door tak jaane wala run

Edge test `1 -2 1 1 -1 2 -2` lo. Lagta hai ye saaf jodon me katega, par aisa nahi hai. Chalte jod trace karte hain:

```text
v = 1:   p = 1, new          kept [1]                pre [0, 1]
v = -2:  p = -1, new         kept [1, -2]            pre [0, 1, -1]
v = 1:   p = 0, seen at t = 0: strike off 1 -2 1     kept []     pre [0]
v = 1:   p = 1, new          kept [1]                pre [0, 1]
v = -1:  p = 0, seen at t = 0: strike off 1 -1       kept []     pre [0]
v = 2:   p = 2, new          kept [2]                pre [0, 2]
v = -2:  p = 0, seen at t = 0: strike off 2 -2       kept []     pre [0]
```

Teen kaate aur khaali page: `3 0`. Pehle run, `1 -2 1`, me koi do chhooti lines nahi kat-ti, to sirf-jode wala solution teeno rakhta hai, aur uske baad sab kuch bhi galat ho jaata hai. Chalte jodon ne use turant dekh liya: jod wapas 0 par aaya.

#### Brute force sahi run kyun kaatta hai

Brute force neeche se upar lines jodta hai aur **pehle** 0 par rukta hai. Neeche se pehla 0 **sabse chhota** run hai, jo statement maangta hai. Aur Observation 3 se wo **akela** run bhi hai, to jaldi rukne se kuch nahi jaata. Isliye dono solutions har step par wahi lines kaatte hain, aur isi liye hum tez wale ko dheeme ke khilaaf hazaron chhoti random diaries par test kar sakte hain. Humne kiya, -3 se 3 tak ki rakam ke saath, jahan kaate har waqt hote hain, aur wo hamesha mile.

#### Jod se position ka map, set kyun nahi?

Chalte jodon ka set batata ki **koi** run 0 hai, par ye nahi ki wo **kahan** se shuru hota hai. Kitni lines pop karni hain ye jaanne ke liye hume position `t` chahiye. To map page ke har chalte jod ke liye `pre` me uska index rakhta hai.

Ginti wala map, jo "kitne hisson ka jod 0 hai" ka tool hai, bhi fit nahi hota. Wo ginta hai ki har jod kitni baar dikha, par yahan kata hua jod poori tarah bhoolna hai, aur wo page par ek saath kabhi do baar nahi dikh sakta. Rakhne layak cheez position hai, ginti nahi.

#### Agar rakam 0 ho sakti to?

Constraints kehte hain `a_i ≠ 0`, par ye poochhna samajh ka achha test hai ki kya hota. 0 ki line akele hi 0 hai, to niyam ke hisaab se wo turant akeli kat jaati hai. Hamara code bina badlaav ke yahi karta hai: `p = pre[top] + 0` `pre[top]` ke barabar hai, jo map me `t = top` par hai, to `while` loop kuch pop nahi karta, nayi line push nahi hoti, aur ek kaata gina jaata hai. Invariant ab bhi sach hai. Achha lagta hai jab aam niyam ajeeb case ko khud sambhal le.

#### Do structures, ek page

Har pal teen cheezein milni chahiye: `kept` me `m` rakam hain, `pre` me `m + 1` chalte jod, aur `where` me theek wahi `m + 1` jod, har ek apne index ki taraf. Loop ka har kaam ise sach rakhta hai: push ek rakam, ek jod aur ek map entry jodta hai; pop har ek me se ek hatata hai. Agar kabhi aisa loop likho jo ek structure badle aur doosre nahi, to ruko aur ye vaakya check karo. Aisi samasyaon ke zyadatar bugs isi ka toota hua roop hote hain.

#### Dekhne layak galat mod

**Galat mod 1: sirf jode.** Lesson ke hands-on ne chhoote akshar jode kaate the, aur use dobara use karna lubhata hai: nayi line apne theek upar wali line ko kaat de agar dono ka jod 0 ho. Ye `20 -20` pakadta hai par `50 30 -80` kabhi nahi. **Seekh: jab samasya kisi jaani hui jaisi lage, to check karo ki asal me kya allowed hai. Yahan run kitna bhi lamba ho sakta hai.**

**Galat mod 2: map me baasi entries.** Stack aur map ko hamesha ek hi page batana chahiye. Ek se pop karna aur doosre se nahi, ise tod deta hai. **Seekh: jab do structures ek hi cheez batate hain, to har badlaav dono me jaata hai.**

**Galat mod 3: `int` chalte jod.** `100000` ke `42949` udhaar aur `67296` ke ek ke saath jod theek `2^32` hai. 32-bit `int` me wo 0 par ghoom jaata hai, jo khaali page se milta hai, aur poora page kat jaata hai jabki kuch chukaaya nahi gaya. Hamare anti tests me theek yahi diary hai. **Seekh: ghooma hua number sirf galat nahi, wo kisi sahi number ke barabar bhi ho sakta hai, aur tab hash map khushi se mel bata deta hai.**

**Galat mod 4: peeche ka scan.** Sahi, aur jab kuch na kate to `O(n^2)`. **Seekh: jab har step pichhle step ke jod dohraaye, to unhe rakh lo.**

#### Ye `O(n)` kyun hai?

Har rakam zyada se zyada ek baar push aur zyada se zyada ek baar pop hoti hai, to saare `while` loops milkar zyada se zyada `n` baar chalte hain: revision lesson ka **cost check**. Har hash map kaam (dhoondhna, jodna, delete) average me `O(1)` hai. To poora run expected `O(n)` samay hai.

Ek kaata ek saath kai lines pop kar sakta hai, jaise `1 2 3 ... 50000` ke baad `-1250025000`. (Hamari rakam zyada se zyada `10^5` hai, to aisa bhugtaan kai lines me batega, par idea wahi hai.) Wo akela step dheema hai, par un lines ke liye sirf ek baar ho sakta hai, kyunki popped lines kabhi wapas nahi aati. Ye **amortized analysis** hai: mehenga step usse pehle ke saste pushes se chukaaya jaata hai.

#### Sample par kaam ginna

Cost check ginne par zyada bharosemand lagta hai. Pehle sample me 7 lines hain. Pushes hain 50, 20, 30, 40 aur -15: paanch pushes. Pops hain 20 (`i = 2` par), phir 30 aur 50 (`i = 4` par): teen pops. Lines -20 aur -80 kaate karwati hain aur kabhi push hi nahi hoti. To `while` loop kul 3 baar ghooma, aur 3 un 5 pushes se kam hai, jaisa hona hi chahiye: jitna push kiya usse zyada pop nahi kar sakte. `i = 4` wale step ne do pops kiye, kisi bhi step me sabse zyada, par usne un lines ka hisaab chukaaya jo saste steps `i = 0` aur `i = 3` ne wahan rakhi thi.

#### Tests kaise bane

Badi rakam wali random diaries me lagbhag kabhi 0 jod wala run nahi hota, to wo sirf "kuch nahi hota" wala raasta test karti hain. Isliye hamare generator me aise modes hain jo jaan-boojh kar runs banate hain: **blocks** kuch random rakam aur phir unka theek ulta jod likhta hai, shor ke saath milakar; **nested** udhaar likhta hai aur unhe ulte kram me chukaata hai, to runs runs ke andar baithte hain; aur -3 se 3 jaisi chhoti rakam lagbhag har line par kaate deti hai. Dheeme scan ke liye, `10^5` udhaar aur koi bhugtaan nahi. `int` jaal ke liye, ek diary jiska chalta jod 42950 lines ke baad theek `2^32` hai.

#### Signals sunna

- "Har nayi line ke baad", "sabse nayi lines", "kaat di aur chali gayi": sabse haal ki cheezein chhui jaati hain, to **stack**.
- "0 jod wala run": do barabar **chalte jod** (prefix sums).
- "Kya ye jod pehle aaya hai?": ek **hash map**.
- "`for` ke andar `while`": **cost check**. Har line zyada se zyada ek baar push aur pop hoti hai.

Kya queue chal sakti thi? Nahi: bhugtaan sabse naye udhaar pehle chukaata hai, kabhi akele sabse purane nahi.

> **Note:** C ki standard library me hash map nahi hai, to C reference ek chhota sa khud banata hai: `4n` cells ki array, 64-bit jod ka hash, aur linear probing. Delete hue cells khaali karne ki jagah "gone" mark hote hain, taaki baad ki khoj unke aage bhi chale. C++ me `unordered_map` ye tumhare liye karta hai, Java me `HashMap<Long, Integer>`, Python me `dict`, aur JavaScript me `Map`.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya map `{0: 0}` se shuru hota hai, khaali page ka jod? Haan.
- Kya chalte jod 64-bit hain? Haan.
- `t` par mel hone par, kya hum tab tak pop karte hain jab tak theek `t` lines na bachein, har popped jod map se delete karte hue? Haan.
- Kya nayi line page se bahar rehti hai jab wo kaata karwaye? Haan, wo bhi kat jaati hai.
- Kya har kaata ek baar gina jaata hai, chahe wo kitni bhi lines hataye? Haan.
- Agar koi line na bache, kya hum sirf `r 0` print karte hain? Haan.

[[code-tabs]]

Java reference `kept` aur `pre` ko ek size counter, `keptSize`, ke saath saadi arrays ki tarah rakhta hai: `kept[0..keptSize)` lines hain aur `pre[0..keptSize]` unke chalte jod. Dono ke liye ek counter unka alag-alag bhatakna namumkin bana deta hai.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain. Har line ya to page ke jod ko nayi value par le jaati hai, aur likhi jaati hai, ya use pehle wali kisi value par wapas laati hai, aur tab us jagah ke baad ka sab kuch kat jaata hai.

[[visual:udhaar-dry-run]]

### Time complexity kya hai?

Har line zyada se zyada ek baar push aur pop hoti hai, aur har map kaam average me `O(1)` hai, to Time complexity expected `O(n)` hai. Peeche ka scan `O(n^2)` hai.

### Space complexity kya hai?

`O(n)`: page, uske chalte jod aur map.

### Dilchasp observations

- Page ke chalte jod har pal **sab alag** hain. Wahi ek invariant run ki ekta aur map ki sahi-pan dono deta hai.
- Poora page saaf karne wala run khaali page ke jod, `0`, se milta hai. Shuru me map me `0` rakhna ise bina kisi khaas case ke sambhal leta hai.
- Jawab is par nahi tikta ki ek jaise dikhte runs kis kram me mile, kyunki kabhi chunna nahi padta.
- Aakhri page is par nahi tikta ki Gupta ji kitni tezi se kaam karte hain, sirf lines ke kram par. Wahi lines alag kram me bilkul alag khatam ho sakti hain: `5 -5 3` me `3` bachta hai, par `5 3 -5` me teeno lines bachti hain, kyunki `3 -5` 0 nahi hai aur `5 3 -5` bhi 0 nahi.
- Har kaata kam se kam do lines hatata hai, kyunki koi akeli rakam 0 nahi. To kaate zyada se zyada `n / 2` hain. Par kitni lines bachengi iska koi saada formula nahi, isiliye hum page ko line-dar-line chalate hain.
- Wahi idea, chalte jod aur map, ek tay array ke saare zero jod wale hisse ginta hai. Yahan array chalte-chalte badalti hai, to stack tay karta hai ki kaunse jod abhi zinda hain.

### Aam galtiyan

- Sirf chhoote jode kaatna.
- Map me khaali page ka jod `0` bhoolna.
- Popped jod map se delete na karna.
- Check se pehle nayi line push karna, aur phir kaate par use pop karna bhool jaana.
- `int` chalte jod.
- Kaate ko har line ke liye ginna, har line kheenchne ke liye ek baar nahi.
- Page khaali hone par khaali doosri line print karna. (Hamara checker peeche ki khaali lines nazarandaaz karta hai, par kuch judges nahi.)

### Hamare tests kaunse edge cases check karte hain

Ek line; page saaf karne wala joda; runs ke andar runs; purani line wala lamba run; wahi run do baar; kaate me gayab hokar baad me wapas aane wala jod; kisi udhaar se pehle bhugtaan; bina kuch kate `10^5` udhaar; aisi diary jiska chalta jod theek `2^32` tak pahunchta hai; aur chhoti rakam wali diaries, jahan kaate har waqt hote hain.

### Interview follow-ups

- "Har kaate ke liye ye bhi print karo ki usne kaunsi lines hatayi." Har kept rakam ke saath uska asli index rakho; kaate par popped indices aur nayi line hi run hai.
- "Run tab kaato jab uska jod `m` ka multiple ho." Map me chalte jod modulo `m` rakho; baaki wahi.
- "Sabse chhote ki jagah sabse lamba run kaato." Run ek hi hai, to kuch nahi badalta. Ye dekhne ka achha sawaal hai ki kisi ne invariant dekha ya nahi.
- "Lines page ke beech se haath se mitaayi ja sakti hain." Tab page stack nahi rehta. Page ke liye linked list aur runs dhoondhne ka alag tareeka chahiye.
- "Do grahak ek page share karte hain, aur har line batati hai ki kiski hai." Har grahak ka ek stack, ek `pre` aur ek map rakho; ek ki lines doosre ka hisaab kabhi barabar nahi karti.
- "Bina kuch kaate gino ki diary ke kitne hisson ka jod 0 hai." Chalte jod aur har jod ginne wala map: har naye jod ke liye, jitni baar wo pehle dikha utna jodo.

**Reflection: is samasya ne revision ke do ideas jode. Page stack ki tarah chalta hai, kyunki sirf sabse nayi lines kabhi kat-ti hain, aur hash map me rakhe chalte jod 0 wala run `O(1)` me dhoondhte hain; kyunki har line zyada se zyada ek baar push aur pop hoti hai, poori diary linear samay me sambhal jaati hai.**
