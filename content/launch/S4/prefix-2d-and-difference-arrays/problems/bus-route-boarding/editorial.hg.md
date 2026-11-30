## Samasya

**Ek bus route me `n` stops hain. `m` groups me se har ek kehta hai "`x` yaatri stop `l` se stop `r` tak bus me hain, dono shaamil". Har stop par bus me kitne yaatri hain, stop 1 se stop `n` tak print karo.**

```
Input:
5 3
1 3 4
2 5 3
4 4 2

Output:
4 7 7 5 3
```

4 ka group stops 1, 2 aur 3 par bus me hai. 3 ka group stops 2, 3, 4 aur 5 par bus me hai. 2 ka group sirf stop 4 par bus me hai. To stop 1 par 4, stops 2 aur 3 par `4 + 3 = 7`, stop 4 par `3 + 2 = 5`, aur stop 5 par 3.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki ek group jawab ke saath kya karta hai.

Ek group `(l, r, x)` **`l` se `r` tak har stop me `x` jodta hai**. 1 stop me nahi: stops ke poore block me. Ise **range update** kehte hain. Jo jawab hum print karte hain wo saare `m` range updates ke baad har stop ki aakhri value hai. Beech me kabhi kisi sawaal ka jawab nahi dena; hum sirf ek baar, aakhir me print karte hain.

Ye aakhri baat bahut maayne rakhti hai. Agar har group ke baad load print karna hota, to problem mushkil hoti. Yahan saare updates pehle aate hain, aur saara padhna baad me. Yahi kram **difference array** ke liye bana hai.

Wo details jo output tay karti hain:

- **Dono sire shaamil hain.** `l = 2, r = 3` wala group stop 2 aur stop 3 dono par bus me hai. Stop 4 par wo ja chuka hai.
- **Har stop print hota hai,** wo stops bhi jahan koi bus me nahi. Wahan 0 print hota hai.
- **Stops 1 se gine jaate hain.** Stop `n` aakhri stop hai, aur koi group theek wahan tak ja sakta hai.
- **Groups kisi bhi tarah overlap kar sakte hain:** ek doosre ke andar, 2 jo kuch stops share karein, 2 jo sire se sira milaayein, ya kai group bilkul same stops par.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, m -> for every group (l, r, x): note "x more people on stops l..r" -> work out every stop's load -> print n numbers
```

Poora sawaal ye hai ki group ko sasta kaise "note" karein, aur notes ko loads me kaise badlein.

> **Note:** Range problem code karne se pehle 2 cheezein poochho: kya updates aur sawaal mile-jule aate hain, ya saare updates pehle? Aur kya range dono siron par inclusive hai? Yahan jawab hain "saare updates pehle" aur "haan, dono sire". Yahi 2 jawab auzaar aur `+1` chunte hain.

### Input ke baare me sawaal

- Kitne stops? **1 se 10^5 tak.**
- Kitne groups? **1 se 10^5 tak.** Hamesha kam se kam 1 group hai.
- Kya `l` aur `r` barabar ho sakte hain? **Haan.** Tab group sirf 1 stop par bus me hai.
- Kya `r` `n` ho sakta hai? **Haan.** Group aakhri stop tak ja sakta hai. Ise yaad rakho; ye baad me ek array ka size tay karta hai.
- `x` kitna bada? **1 se 1000 tak.** Kabhi 0 nahi, kabhi negative nahi.

### Output ke baare me sawaal

- Ek load kitna bada ho sakta hai? **Zyada se zyada `10^5 · 1000 = 10^8`,** jab har group 1000 logon ke saath same stop par ho. Ye 32-bit `int` me aa jaata hai (lagbhag `2.1 · 10^9` tak), par yahan 64-bit type ka koi kharcha nahi aur aadat bani rehti hai.
- Kya load 0 ho sakta hai? **Haan,** us stop par jise koi group nahi dhakta.
- Kitne numbers print karne hain? **Theek `n`,** 1 line par.

Chhote sawaal, par har ek code badalta hai: array ka size, range ke sire par `+1`, aur khaali stop par kya print karna hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 5`, groups `(1, 3, 4)`, `(2, 5, 3)`, `(4, 4, 2)` → `4 7 7 5 3`.

**Kyun ye example?** Isme wo 3 tarah ke group hain jo hume milenge: ek jo stop 1 se shuru hota hai, ek jo aakhri stop tak jaata hai, aur ek jo sirf 1 stop dhakta hai. Do groups stops 2 aur 3 par overlap karte hain. Ye itna chhota hai ki dimaag me rakh sako.

**Example 2:** `n = 6`, groups `(1, 6, 10)`, `(3, 3, 5)` → `10 10 15 10 10 10`.

**Kyun ye example?** Pehla group poora route dhakta hai, stop 1 se stop `n` tak. Jo hal array ko 1 box chhota rakhta hai wo yahan toot jaata hai, kyunki group ka "ja chuka" point stop 7 hai, aakhri stop ke paar.

**Example 3:** `n = 4`, group `(2, 3, 7)` → `0 7 7 0`.

**Kyun ye example?** Group ke dono taraf khaali stops hain. Program ko unhe bhi print karna hai, 0 ke roop me.

Chalo Example 1 par stop 1 se shuru karke loads haath se bharte hain, group dar group:

- Shuru: `0 0 0 0 0`.
- Group `(1, 3, 4)`: stops 1, 2, 3 me 4 jodo → `4 4 4 0 0`.
- Group `(2, 5, 3)`: stops 2, 3, 4, 5 me 3 jodo → `4 7 7 3 3`.
- Group `(4, 4, 2)`: stop 4 me 2 jodo → `4 7 7 5 3`.

Yahi shabdon me brute force hai: har group ke liye uske stops par chalo aur har ek me `x` jodo.

Observations:

- **Group stops ke ek block ko chhoota hai, par block ke sirf 2 "kinaare" hain:** wo stop jahan group aata hai (`l`) aur pehla stop jahan wo ja chuka hai (`r + 1`).
- **In kinaaron ke beech kuch nahi badalta.** Agar stop se stop chalo, to load sirf us stop par badalta hai jahan koi group chadhta hai ya koi group abhi utra hai.
- **Har load hum sirf ek baar, aakhir me padhte hain.** To updates ke baad saare stops par 1 pass chal sakta hai.
- **Har group alag hai.** Groups ka kram aakhri loads nahi badalta, kyunki jod ko kram se fark nahi padta.

### Brute force

Seedha tareeka har group ko stop-stop jodta hai.

```
load = [0] * (n + 1)
for each group (l, r, x):
    for i = l to r:
        load[i] = load[i] + x
print load[1..n]
```

Ye saaf taur par sahi hai: loop ke baad `load[i]` theek un groups ke `x` ka jod hai jinki range me `i` hai.

Kitna slow hai? Ek group `r - l + 1` jod leta hai, `n` tak. `m` groups ke saath ye `n · m` jod tak hai. Limits par `10^5 · 10^5 = 10^10`. C++ bhi, lagbhag `10^9` simple steps per second par, karib 10 second leta hai, aur limit 1 second hai. Hamare bade tests aise bane hain ki 9 · 10^4 groups me se har ek lagbhag saare 10^5 stops chale, karib 9 · 10^9 jod, aur wahan direct add sach me time se bahar jaata hai. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

> **Note:** Brute force sirf tab slow hai jab ranges lambi hon. Random ranges average me lagbhag `n / 3` lambi hoti hain, to random tests pehle se bhaari hain, par sabse bura case hai bahut saare groups jo har ek lagbhag poora route dhakein. Accha test set yahi case jaan-boojh kar banata hai.

### Optimal

Chalo kinaaron wala observation use karte hain. Block ke har stop me `x` likhne ke bajaye, hum sirf ye likhte hain ki **load kahan badhta hai aur kahan ghatata hai**.

Ek array `d` rakho, saare zero. Group `(l, r, x)` ke liye:

```
d[l]     += x     // from stop l on, x more people
d[r + 1] -= x     // from stop r + 1 on, those x people are gone
```

Phir stop `i` ka load `i` tak `d` ka **running total** hai:

```
load[i] = d[1] + d[2] + ... + d[i]
```

Ye kaam kyun karta hai? Ek akele group ko dekho. Running total me uska `+x` stop `l` par judta hai aur uske baad har stop par rehta hai. Uska `-x` stop `r + 1` par judta hai aur wahan se `+x` ko kaat deta hai. To group stops `l, l + 1, ..., r` me `x` jodta hai aur baaki har stop me 0. Yahi uski range hai. Kai groups ke saath running total bas har group ke asar ka jod hai, kyunki jod ko kram se fark nahi padta.

Ye prefix sum ka ulta hai. Prefix sum ek array ko running totals me badalta hai. Difference array **badlaav** rakhta hai, aur badlaavon ka prefix sum values waapas de deta hai.

Ab wo 2 jagah jahan indices galat ho sakte hain.

**`-x` kahan jaata hai?** `r + 1` par, `r` par nahi. Group stop `r` par abhi bhi bus me hai. Pehla stop jahan wo ja chuka hai wo `r + 1` hai. Jaldi check: `l = r = 4` wale group ko sirf stop 4 me `x` jodna chahiye. `d[4] += x` aur `d[5] -= x` ke saath, stop 4 par running total `+x` hai aur stop 5 par waapas 0. Agar `d[4] -= x` likha, to `+x` aur `-x` same box me girte hain aur group gaayab ho jaata hai.

**`d` kitna bada?** `r = n` wala group `d[n + 1]` likhta hai. Stops 1 se `n` tak hain, to use hone wale boxes `d[1]` se `d[n + 1]` hain, isliye `d` ko **`n + 2` boxes** chahiye (indices 0 se `n + 1`; box 0 khaali rehta hai). Running total me hum `d[n + 1]` kabhi nahi padhte, kyunki stop `n` par ruk jaate hain, par use likhne ki ijaazat honi chahiye.

Chalo Example 1 chalaate hain. `n = 5`, to `d` me 7 boxes hain, `d[0..6]`, saare 0.

- Group `(1, 3, 4)`: `d[1] += 4`, `d[4] -= 4`. Ab `d = 0 4 0 0 -4 0 0`.
- Group `(2, 5, 3)`: `d[2] += 3`, `d[6] -= 3`. Ab `d = 0 4 3 0 -4 0 -3`.
- Group `(4, 4, 2)`: `d[4] += 2`, `d[5] -= 2`. Ab `d = 0 4 3 0 -2 -2 -3`.

Doosre group ne `d[6]` likha, aakhri stop ke paar wala box. Ab running total:

- Stop 1: `0 + 4 = 4`.
- Stop 2: `4 + 3 = 7`.
- Stop 3: `7 + 0 = 7`.
- Stop 4: `7 + (-2) = 5`. Yahan pehle group ke 4 log utre (`-4`) aur teesre group ke 2 log aaye (`+2`), milkar `-2`.
- Stop 5: `5 + (-2) = 3`. Teesra group utar gaya.

Hum `4 7 7 5 3` print karte hain, wahi jo haath se aaya. `d[6] = -3` kabhi padha nahi gaya: wo kehta hai "doosra group stop 5 ke baad ja chuka hai", aur stop 6 hai hi nahi.

**Ye sahi kyun hai?** Kisi fixed stop `i` ke liye, running total `d[1] + ... + d[i]` har us group ka `+x` jodta hai jiska `l ≤ i`, aur har us group ka `-x` jiska `r + 1 ≤ i`, yaani `r < i`. Jis group ka `l ≤ i` aur `r < i` dono hain, uske dono kat jaate hain. Bachta hai har us group ka `+x` jiska `l ≤ i ≤ r`, jo theek stop `i` ka load hai.

Ab lalchaane wale galat raaste.

Pehla hai `d[r] -= x`. Ye natural lagta hai, kyunki group ki range "`r` par khatam hoti hai". Example 1 par ye `4 7 7 5 3` ki jagah `4 7 3 3 0` deta hai. **Lekin ye galat jawab hai!** Har group apne hi aakhri stop se gaayab hai. Seekh: minus range ke **bahar wale pehle stop** par jaata hai. Ise aise bolo "`l` par chadha, `r + 1` par ja chuka", aur `+1` khud likh jaata hai.

Doosra galat raasta array ka size hai. Bahut log `d` ka size `n + 1` rakhte hain, kyunki stops `n` tak hain aur "1-based ko `n + 1` chahiye". Phir Example 2, jahan ek group stop 6 = `n` tak jaata hai, `d[7]` likhta hai aise array me jiska aakhri box `d[6]` hai. Java me ye `ArrayIndexOutOfBoundsException` phenkta hai aur program crash hota hai. C++ me ye array ke bahar likhta hai, jo undefined behaviour hai: program crash ho sakta hai, ya chupchaap kisi aur variable ko bigaad kar sirf kuch tests par galat numbers de sakta hai. Seekh: jo sabse bada index tum **likhte** ho use gino, wo nahi jo print karte ho.

> **Note:** Positions `1..n` par difference array ko 1-based code me `n + 2` boxes chahiye (`d[n + 1]` likha jaata hai), ya 0-based code me `n + 1` boxes (positions `0..n-1`, aur `d[n]` likha jaata hai). Dono tarah, positions ki ginti se ek box zyada.

Teesra galat raasta hai brute force rakhna kyunki "numbers chhote hain". `x ≤ 1000` aur loads `int` me aa jaate hain, to ye aasan problem lagta hai. Par kharcha ranges ki lambai me hai, numbers ke size me nahi. 10^5 stops par 10^5 groups 10^10 kadam hain, chahe `x` kitna bhi chhota ho.

**C++: `n + 2` boxes ka difference array, phir running total.**

```cpp
vector<long long> d(n + 2, 0);
for (int j = 0; j < m; j++) {
    int l, r;
    long long x;
    cin >> l >> r >> x;
    d[l] += x;
    d[r + 1] -= x;
}
long long run = 0;
for (int i = 1; i <= n; i++) {
    run += d[i];
    cout << run << (i == n ? '\n' : ' ');
}
```

`r = n` ke saath `d[r + 1]` hai `d[n + 1]`, `n + 2` me se aakhri box. Kuch bhi range se bahar nahi jaata.

**Java: wahi `long[]` ke saath.**

```java
long[] d = new long[n + 2];
for (int j = 0; j < m; j++) {
    int l = in.nextInt(), r = in.nextInt();
    long x = in.nextLong();
    d[l] += x;
    d[r + 1] -= x;
}
StringBuilder out = new StringBuilder();
long run = 0;
for (int i = 1; i <= n; i++) {
    run += d[i];
    out.append(run).append(i == n ? '\n' : ' ');
}
System.out.print(out);
```

Java me naya `long[]` 0 se bhara hota hai, to koi extra loop nahi chahiye. `StringBuilder` saare `n` numbers jama karta hai aur ek baar print karta hai, kyunki 10^5 alag `System.out.print` calls slow hongi.

## Code likho

Agar walk-through saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya `d` me `n + 2` boxes hain, taaki `d[n + 1]` maujood ho?
- Kya plus `d[l]` par aur minus `d[r + 1]` par hai?
- Kya running total 0 se shuru hokar stop 1 se stop `n` tak chalta hai?
- Kya saare `n` loads print hote hain, zero bhi, 1 line par?
- Kya output ek buffer me banta hai, slow call se number-number print nahi hota?

[[code-tabs]]

Saare 5 programs groups padhte hain, har group par 2 writes karte hain, phir 1 pass karte hain jo running total rakhta hai aur har stop par use print karta hai. C++ aur Java output ko string buffer me jama karte hain; C `printf` se print karta hai, jo buffered hai; Python aur JavaScript numbers ko 1 line me jodte hain. Loads 32 bits me aa jaate hain, par har program 64-bit type ya JavaScript number use karta hai, jo 10^8 se bahut aage tak exact hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain kaise 3 groups 6 writes bante hain, aur writes 5 loads.

[[visual:boarding-dry-run]]

3 groups ke baad `d` hai `0 4 3 0 -2 -2 -3`. Running total ise stop 1 se chalta hai: 4, 7, 7, 5, 3. Aakhri box, `d[6] = -3`, likha gaya par kabhi padha nahi gaya.

**Time complexity:** O(n + m). Har group 2 writes leta hai, to `2m` kadam, aur running total `n` kadam. Limits par ye lagbhag `3 · 10^5` kadam hain, direct add ke `10^10` ke muqaable.

**Space complexity:** O(n) array `d` ke liye. Running total chalte-chalte loads print ho sakte hain, to doosra array zaroori nahi.

Dilchasp observations:

- **Range update 2 point updates hai.** Jahan range shuru ho wahan `+x` aur uske khatam hone ke theek baad `-x`.
- **Running total differences ko ulat deta hai.** Difference array aur prefix sum ek doosre ke ulte hain.
- **Sirf "saare updates, phir saare reads" wala kram ise har update par O(1) banata hai.** Agar reads updates ke beech aate, to mazboot auzaar chahiye, jaise Fenwick tree, course me aage.
- **`d` ka size sabse bade write se tay hota hai,** `r + 1 = n + 1`, stops ki ginti se nahi.
- **Slow tareeke ka kharcha range ki lambai se aata hai,** values ke size se nahi.

Humne kaise test kiya:

- Brute force, stop-stop jodkar, har chhota test check karta hai.
- Jin tests me groups aakhri stop par khatam hote hain (`r = n`), wo chhote `d` ko crash karte hain.
- Ek-stop wale groups, aur sire se sira milaane wale groups, `d[r] -= x` pakadte hain.
- Groups ke pehle aur baad khaali stops wale tests check karte hain ki zero print hote hain.
- 9 · 10^4 groups jo har ek lagbhag saare 10^5 stops chalein, direct add se karib 9 · 10^9 jod karwaate hain.
- 1 stop par 1000 logon ke 10^5 groups wala test sabse bada load, 10^8, deta hai.

Aam galtiyan:

- `d[r] -= x` likhna, to har group 1 stop pehle utar jaata hai.
- `d` ka size `n + 1` rakhna aur uske aakhir ke paar likhna.
- Running total stop 0 se shuru karna ya `n - 1` par rokna, aur 1 load kam print karna.
- Load 0 wale stops print karna bhool jaana.
- 10^5 numbers slow output tareeke se ek-ek call me print karna.

Is chapter ke related problems: `salary-hike-rounds` (wahi range update, shuruaati values aur negative badlaav ke saath), `festival-lights-on` (wahi `d`, par har range jodne ke bajaye bulbs toggle karti hai), aur `meeting-room-peak` (wahi running total, phir sabse badi value).

Interview follow-ups:

- **Agar conductor sabse bhara stop bhi chahe?** Pass ke dauraan `run` ka maximum rakho. Phir bhi O(n + m).
- **Agar `n` 10^9 tak ho par `m` chhota?** `10^9` boxes ka array bahut bada hai. Sirf `2m` change points rakho, unhe stop ke hisaab se sort karo, aur kram se sweep karo: O(m log m).
- **Agar "stop `i` par kitne log?" wale sawaal bookings ke beech aayein?** Akela difference array ab kaam nahi karta, kyunki har sawaal ko naya running total chahiye. `d` par Fenwick tree dono tarah ke kaam O(log n) me karta hai.
- **Agar booking cancel ho sake?** Cancellation wahi range update hai `-x` ke saath.
- **Agar passenger-stops ka total chahiye, `load[1] + ... + load[n]`?** Loads ka prefix sum lo, ya groups par seedhe `x · (r - l + 1)` jodo.

**Revision card:** `d` ka size `n + 2`; har group par `d[l] += x`, `d[r + 1] -= x`; phir `i = 1..n` ke liye `run += d[i]` har load deta hai; O(n + m).

**Range update sirf 2 kinaare badalta hai: kinaare mark karo, aur ek running total ko har value dobara banaane do.**
