## Samasya

**2 sorted lists `A` (lambai `n`) aur `B` (lambai `m`) diye hain, `q` queries ka jawab do. Har query ek hissa `A[l1..r1]` aur ek hissa `B[l2..r2]` batati hai; inme se koi ek khaali ho sakta hai. Chune hue values ko sorted kram me ek saath rakho, jagah `(t + 1) / 2` wali value lo (ginti `t` even ho to neeche wala beech), aur use print karo, saath me ye ki chune hue kitne values uske barabar hain.**

```
Input:
6 5 3
2 4 4 7 9 12
1 4 5 8 10
2 5 1 4
5 6 2 5
1 6 4 3

Output:
4 3
8 1
4 2
```

Kharidaar 1 shelf A se `4 4 7 9` aur shelf B se `1 4 5 8` chunta hai. 1 line me ye `1 4 4 4 5 7 8 9` hai, to `t = 8` aur beech ki jagah `(8 + 1) / 2 = 4` hai: keemat 4. Chune hue packets me se 3 ke daam 4 hain. Kharidaar 2 `9 12` aur `4 5 8 10` chunta hai, jo `4 5 8 9 10 12` hai; jagah 3 par 8 hai. Kharidaar 3 poori shelf A leta hai aur shelf B ka khaali hissa `4 3`: `2 4 4 7 9 12`, jagah 3 par 4 hai, aur 2 packets 4 ke hain.

## Samasya samjho

Turant code par mat koodo. Ye ⭐ stretch problem hai, aur ise lagbhag sahi kar dena bahut aasan hai. To chalo ise dheere padhte hain, 1 tukda ek baar me.

- **2 shelves, dono sorted.** Keemat left se right kabhi neeche nahi jaati, aur **same keematein allowed hain**, 1 shelf par bhi aur 2 shelves ke beech bhi.
- **Kharidaar har shelf ka ek hissa chunta hai.** Hissa padosi jagahon ka ek block hai, `l` se `r` tak, dono shamil. Ye "pehle kuch packets" nahi hai: ye kahin se bhi shuru ho sakta hai.
- **Hissa khaali ho sakta hai.** Use `l = r + 1` likhte hain, jaise `4 3`, ya 6 packets wali shelf par `7 6`. 2 hisse kabhi ek saath khaali nahi hote, isliye hamesha kam se kam 1 packet hota hai.
- **Beech wala packet jagah `(t + 1) / 2` par hai, neeche round karke.** `t = 7` ke liye ye jagah 4 hai, asli beech. `t = 8` ke liye phir jagah 4, yaani 2 beech wali jagahon 4 aur 5 me se **neeche wali**. **Ye zaroori hai**: hum kabhi 2 keematon ka average nahi lete, aur kabhi upar wali nahi lete.
- **Doosra number copies ginta hai.** Ye batata hai ki dono hisson ke chune hue packets me se kitno ki keemat theek beech wali keemat hai. Hisson ke **bahar** same keemat wala packet nahi ginta.

> **Note:** Interview me "median" shabd ke peeche 3 alag sawaal chhupe hain: 2 beech wali values ka average, neeche wala beech, ya upar wala beech. Ek line likhne se pehle poochho kaunsa, aur batao ki ek chhote case jaise `4 5 8 9 10 12` par har ek kya dega (8.5, 8 ya 9). Yahan statement tay kar deta hai: neeche wala beech, ek value jo sach me shelf par baithi hai.

Program ki shakal, beech wala hissa kaise karna hai ye jaanne se pehle:

```
read the 2 shelves
for each buyer:
    find the k-th smallest of the 2 stretches, with k = (t + 1) / 2
    count how many picked packets have that price
    print both
```

Ab hume input, output, aur beech me lagbhag kya hota hai, pata hai.

### Input ke baare me sawaal

- Shelf kitni lambi hai? **1 se `10^5` packets.** To ek hissa `10^5` packets tak ka ho sakta hai, aur 2 hisse milkar `2 · 10^5` tak.
- Kitne kharidaar? **`10^5` tak.** Yahi number sab tay karta hai: jo bhi hum ek kharidaar par karte hain, wo `10^5` baar tak hota hai.
- Kya shelves sorted hain? **Haan, non-decreasing.** Isi baat par hum tikenge.
- Kya keematein dohra sakti hain? **Haan.** 1 shelf par bhi aur dono par bhi. Hamare searches ko `<` aur `≤` ke baare me bilkul theek hona hoga.
- Keemat kitni badi hai? **1 se `10^9`.** Ye 32-bit `int` me aa jaati hai, aur hum kabhi 2 keematein jodte nahi, isliye `int` kaafi hai.
- Kya hissa khaali ho sakta hai? **Haan, unme se 1.** Wo aakhri packet ke baad bhi baith sakta hai: `l = n + 1`, `r = n`.
- Kya dono khaali ho sakte hain? **Nahi.** To `t ≥ 1` aur beech hamesha maujood hai.

### Output ke baare me sawaal

- Har kharidaar ke liye kya print hota hai? **1 line par 2 integers: beech wali keemat aur uski ginti.**
- Kya beech wali keemat hamesha chuni hui keematon me se ek hai? **Haan,** kyunki ye line me ek asli jagah par khade asli packet ki keemat hai.
- Ginti kitni badi hai? **1 se `2 · 10^5` tak.** Ye kam se kam 1 hai, kyunki beech wale packet ki khud ki keemat beech wali keemat hai.

Ye sawaal chhote hain, par har jawab maayne rakhta hai. "Same keematein allowed" ka matlab hai har comparison do baar jaancho. "Hissa kahin se bhi shuru ho sakta hai" ka matlab hai har index ko ek offset chahiye. "1 hissa khaali ho sakta hai" ka matlab hai hamari search range dono siron par bilkul sahi honi chahiye.

Ab hume task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch inputs haath se hal karte hain. Neeche ka har idea inhi par jaancha jaayega.

**Example 1:** Sample 1, kharidaar 1: A ka hissa `4 4 7 9`, B ka hissa `1 4 5 8` → `4 3`.

**Kyun ye example?** Ginti even hai, beech wali keemat 4 dono shelves par hai, aur uski 3 copies 2 aur 1 me bati hain. Ye neeche wala beech, ties aur ginti ek saath jaanchta hai, aur itna chhota hai ki dimaag me rakh sakein.

**Example 2:** Sample 1, kharidaar 2: A ka hissa `9 12`, B ka hissa `4 5 8 10` → `8 1`.

**Kyun ye example?** 2 beech wali keematein alag hain (8 aur 9), isliye upar wala beech lene se yahan galat jawab aata hai. Line ke pehle 3 packets sab B se aate hain, isliye A ka hissa left wale hisse ko kuch nahi deta.

**Example 3:** Sample 2, kharidaar 2: A ka hissa khaali (`3 2`), B ka hissa `9` → `9 1`.

**Kyun ye example?** 1 hissa khaali hai. Jo bhi tareeka bina jaanche "har hisse ka pehla packet" padhta hai, wo aisa packet padh leta hai jo kabhi chuna hi nahi gaya.

**Example 4:** A = `1 2 3`, B = `10 20 30`, dono poore → `3 1`.

**Kyun ye example?** A ki har keemat B ki har keemat se neeche hai. 3 sabse saste packets sab A se aate hain, isliye jawab A ke hisse ke bilkul aakhir me baitha hai. Jin searches ka upar wala sira galat hai, wo yahan toot jaate hain.

**Example 5:** A = `1 2 3 4 5 6 7` hissa `4 7` ke saath, B = `100 200` poora → `6 1`.

**Kyun ye example?** A ka hissa jagah 4 se shuru hota hai, jagah 1 se nahi. Jo program bhool jaata hai ki hissa kahan se shuru hota hai, wo `4 5 6` ke bajaye `1 2 3` dekhta hai aur 3 print karta hai.

Chalo Example 1 ko sabse dheeme imaandaar tareeke se hal karte hain, har hisse ke index 0 se, 2 ungliyon ke saath, jaise merge sort ka merge kadam karta hai. Hume jagah `k = (8 + 1) / 2 = 4` chahiye.

- Ungliyan A ke `4` aur B ke `1` par. `1 < 4`, B ka `1` lo. Jagah 1 par 1 hai.
- Ungliyan A ke `4` aur B ke `4` par. `4 ≤ 4`, A ka `4` lo. Jagah 2 par 4 hai.
- Ungliyan A ke `4` (doosra wala) aur B ke `4` par. A ka `4` lo. Jagah 3 par 4 hai.
- Ungliyan A ke `7` aur B ke `4` par. `4 < 7`, B ka `4` lo. Jagah 4 par 4 hai. Ruko: beech wali keemat 4 hai.

Phir ginti: A ke hisse me 4 wale 2 packets hain aur B ke hisse me 1, to 3. Jawab `4 3` hai.

Dekho rukne par humne kya liya: **A ke hisse ke pehle 2 packets** aur **B ke hisse ke pehle 2 packets**. Bikhre hue packets nahi: har hisse ki ek shuruaat. Ye ittefaq nahi hai.

Observations:

- **Beech wali keemat k-th sabse chhoti chuni hui keemat hai,** jahan `k = (t + 1) / 2` aur `t = a + b`, aur `a = r1 - l1 + 1` aur `b = r2 - l2 + 1` 2 hisson ki lambai hain.
- **k sabse saste packets hamesha A ke hisse ki ek shuruaat plus B ke hisse ki ek shuruaat hote hain.** Agar A ke hisse ka koi packet k sabse saston me hai, to us hisse ka har sasta (pehle wala) packet bhi hai, kyunki hissa sorted hai. To k sabse saste kisi `i + j = k` ke liye "A ke hisse ke pehle `i` aur B ke hisse ke pehle `j`" hain.
- **To 1 number sab tay karta hai: `i`.** Jab pata ho ki A se kitne aate hain, to `j = k - i` pata hai, aur beech wali keemat har taraf se liye gaye aakhri packet me se badi wali hai.
- **Ginti ek boundary ka sawaal hai.** Sorted hisse me ek keemat ki copies 1 block banati hain: keemat `≥ med` wali pehli jagah se le kar keemat `> med` wali pehli jagah se theek pehle tak. Ye bilkul chapter ka first aur last occurrence wala idea hai.
- **Har kharidaar par kam se kam `O(log)` kaam mumkin lagta hai,** kyunki agar hum `i` ko aadha karte hue dhoondh sakein to kuch hi packets dekhne padenge.

### Ek galat raasta: upar wala beech

Bahut aam pehli koshish jagah ko `t / 2 + 1` likhna hai, kyunki "8 ka beech 4 aur 5 ke beech hai, 5 le lo", ya 0-based aur 1-based jagahon ko mila kar 1 jagah aage pahunch jaana. Ise Example 2 par chalao: `t = 6`, to jagah `6 / 2 + 1 = 4`, jahan 9 hai. Program **9 print karta hai. Lekin ye galat jawab hai!** Jawab 8 hai.

**Seekh: jagah ka formula likh lo aur use karne se pehle 1 odd aur 1 even ginti par jaancho.** `t = 7` ke liye dono formule 4 dete hain; sirf even ginti fark dikhaati hai. `(t + 1) / 2` har `t` ke liye neeche wala beech hai, odd ho ya even.

### Doosra galat raasta: 2 shelves ko ek baar merge karo

Ek lalchaane wala shortcut: "shuru me dono poori shelves ko 1 badi sorted list me merge karo, phir har kharidaar ka jawab usi se do". Ise Example 5 par chalao. Merge ki hui list `1 2 3 4 5 6 7 100 200` hai. Par kharidaar ne shelf A ki sirf jagah 4 se 7 chuni, to `1 2 3` line me hain hi nahi. Merge ki hui list ka k-th sabse chhota galat packet hai: merge ki hui list ki jagah 3 par 3 hai. Program **3 print karta hai. Lekin ye galat jawab hai!** Jawab 6 hai.

**Seekh: poore input par pehle se hisaab tabhi madad karta hai jab har query same set dekhe.** Yahan har kharidaar alag set chunta hai, isliye kaam us kharidaar ke 2 hisson par hi hona chahiye.

### Teesra galat raasta: bhool jaana ki hissa kahan se shuru hota hai

Maan lo humare paas idea "`i` dhoondho, A se liye gaye packets ki ginti" pehle se hai aur hum hisse ki jagahon `0, 1, 2, ...` par search karte hain. Ek bahut aam chook `A[l1 - 1 + i]` ke bajaye `A[i]` padhna hai. Ise Example 5 par chalao: program samajhta hai ki A ka hissa `1 2 3 4` hai, paata hai ki 3 sabse saste sab usi se aate hain, aur **3 print karta hai. Lekin ye galat jawab hai!** Jawab 6 hai.

**Seekh: jab search array ke ek hisse ke andar chalti hai, to hisse ko ek shuruaat do, `s = l - 1`, aur use har index me jodo.** Har jagah `A[s1 + i]` likho, us line me bhi jo jawab banati hai.

### Chautha galat raasta: poori shelf par copies gino

Maan lo beech wali keemat sahi hai, aur hum uski copies **poori** shelf par 2 boundary searches se ginte hain. Sample 1, kharidaar 3 par beech wali keemat 4 hai. Shelf A par 2 chaar hain aur shelf B par 1, to program `4 3` print karta hai. **Lekin ye galat jawab hai!** Kharidaar 3 ne shelf B se kuch nahi chuna, to ginti 2 hai.

**Seekh: ginti bhi wahi sawaal poochti hai jo beech: sirf chune hue packets ke baare me.** Boundary searches `[s1, s1 + a - 1]` aur `[s2, s2 + b - 1]` par chalti hain, `[0, n - 1]` par nahi.

### Brute force

Sabse seedha sahi idea: har kharidaar ke liye dono hisse 1 list me copy karo, sort karo, jagah `(t + 1) / 2` wala packet lo, aur gino ki list ke kitne packets ki wahi keemat hai.

```
for each buyer:
    picked = A[l1..r1] + B[l2..r2]
    sort picked
    med = picked[(t + 1) / 2 - 1]      (0-based)
    cnt = number of x in picked with x == med
    print med, cnt
```

Ye saaf sahi hai: sorting statement wali theek line bana deti hai.

Ye kitna slow hai? Ek kharidaar `2 · 10^5` packets tak chun sakta hai, aur unhe sort karna lagbhag `2 · 10^5 · 18 ≈ 3.6 · 10^6` kadam leta hai. `10^5` kharidaaron ke saath ye lagbhag `3.6 · 10^11` kadam hai. Hamare sabse bade tests bhi, lagbhag `2 · 10^4` kharidaar aur lagbhag `4 · 10^4` packets ke hisson ke saath, ise lagbhag `10^10` kadam bana dete hain; C++ version unpar 5 second se zyada chalta hai, jabki limit 1 second hai.

### Better

Hume sort karne ki zaroorat nahi: dono hisse pehle se sorted hain. Haath wale run ki 2 ungliyon wali chaal jagah `k` ko `k` kadamon me dhoondh leti hai, aur har hisse ka ek scan copies gin leta hai.

```
for each buyer:
    x = l1 - 1, y = l2 - 1, taken = 0
    while taken < k:
        take the smaller of A[x] and B[y] (whichever exists), move that finger
        taken += 1
    med = the last packet taken
    count med in both stretches
```

Ye ek kharidaar par `O(t)` hai, worst case me lagbhag `2 · 10^5` kadam, to `10^5` kharidaaron ke liye lagbhag `2 · 10^10` kadam. Sorting se lagbhag 18 guna behtar, phir bhi bahut slow. Isme ek pareshaan karne wali detail bhi hai: jab 1 ungli apne hisse ke aakhir se aage nikal jaaye, to sirf doosri taraf se lena hai, aur wo `if` galat karna aasan hai.

To sawaal ye ban jaata hai: **kya hum `i`, yaani k sabse saste packets me se A se aane walon ki ginti, bina chale dhoondh sakte hain?**

### Optimal

Index chhote rakhne ke liye chalo 2 hisson ko unke apne chhote arrays ka naam dete hain. `s1 = l1 - 1` aur `s2 = l2 - 1` unki 0-based shuruaat hain. Tab A ka hissa `A[s1], A[s1 + 1], ..., A[s1 + a - 1]` hai, aur hum `A[s1 + x]` ke liye `A'[x]` likhte hain; B ke liye bhi waise hi `B'[y] = B[s2 + y]`. Neeche har index **hisse ke andar** ka index hai.

**Ek guess aur use jaanchne ka tareeka.** Guess karo ki A' ke pehle `i` packets aur B' ke pehle `j = k - i` packets k sabse saste hain. A' me jagah `i` ke baad aur B' me jagah `j` ke baad ek line kheencho. Lines ke left me theek `k` packets hain. Guess sahi hai jab right wala kuch bhi left wale kisi se sasta na ho. Dono hisse sorted hain, isliye sirf lines ke bagal wale 4 packets maayne rakhte hain:

- `A'[i - 1]`, A se liya gaya aakhri packet (agar `i > 0`),
- `A'[i]`, A ka chhoda gaya pehla packet (agar `i < a`),
- `B'[j - 1]`, B se liya gaya aakhri packet (agar `j > 0`),
- `B'[j]`, B ka chhoda gaya pehla packet (agar `j < b`).

Split sahi hai jab **`A'[i - 1] ≤ B'[j]`** aur **`B'[j - 1] ≤ A'[i]`**, har ek tabhi jaancha jaata hai jab dono packets maujood hon. 1 hisse ke andar kram pehle se sahi hai, isliye ye 2 cross checks hi kaafi hain.

**`i` kaunsi values le sakta hai?** A se `a` se zyada packets nahi le sakte, aur kul `k` se zyada nahi, to `i ≤ min(a, k)`. B se `b` se zyada nahi le sakte, to `j = k - i ≤ b`, matlab `i ≥ k - b`. Aur `i ≥ 0`. To:

```
max(0, k - b)  ≤  i  ≤  min(a, k)
```

Ye range kabhi khaali nahi hoti: `k ≤ a + b` se `k - b ≤ a` milta hai, aur `k ≥ 1 > 0` se `0 ≤ k`, isliye neeche wala sira kabhi upar wale se upar nahi hota. Jab ek hissa khaali ho, to range 1 value ki reh jaati hai. Example 3 me `a = 0`, `b = 1`, `k = 1`: range `max(0, 0) = 0` se `min(0, 1) = 0` tak hai, to `i = 0` bina kisi search ke.

**Predicate.** Define karo

```
good(i) = "B'[k - i - 1] ≤ A'[i]"     (the last B taken is not costlier than the first A left out)
```

aur `good(min(a, k))` ko definition se true maano: agar `i = a`, to A ka kuch nahi chhoda gaya; agar `i = k`, to B se kuch nahi liya gaya.

**`good` monotone hai.** Jab `i` 1 badhta hai, `A'[i]` sorted hisse par right jaata hai, to wo sirf same reh sakta hai ya badh sakta hai. Aur `k - i - 1` B' par left jaata hai, to `B'[k - i - 1]` sirf same reh sakta hai ya ghat sakta hai. To ek baar `B'[k - i - 1] ≤ A'[i]` sach ho gaya, to sach hi rehta hai. Range par `good` ki values `false false ... false true true ... true` jaisi dikhti hain. Bilkul yahi wo shakal hai jahan lesson ka **first true** search kaam karta hai.

Chalo ise Example 1 par dekhte hain: `a = 4`, `b = 4`, `k = 4`, to `i` `max(0, 0) = 0` se `min(4, 4) = 4` tak chalta hai.

| i | j = k - i | B'[j - 1] | A'[i] | good(i) |
|---|---|---|---|---|
| 0 | 4 | 8 | 4 | false |
| 1 | 3 | 5 | 4 | false |
| 2 | 2 | 4 | 7 | true |
| 3 | 1 | 1 | 9 | true |
| 4 | 0 | - | - | true (definition se) |

Pehla true `i = 2` hai: A se 2 packets (`4 4`) aur B se 2 (`1 4`), wahi split jo haath wale run me mila.

**Daava: pehla true `i` ek sahi split hai.** Use `i*` kaho aur `j* = k - i*`. Hum dono cross conditions jaanchte hain.

1. `B'[j* - 1] ≤ A'[i*]`: ye khud `good(i*)` hai, jo true hai. (Agar `i* = min(a, k)`, to 2 me se ek packet maujood nahi, aur jaanchne ko kuch nahi.)
2. `A'[i* - 1] ≤ B'[j*]`: agar `i*` range ki sabse neeche wali value hai, to ya to `i* = 0` (koi `A'[i* - 1]` nahi) ya `i* = k - b` (tab `j* = b`, koi `B'[j*]` nahi), aur jaanchne ko kuch nahi. Warna `i* - 1` range me hai aur, kyunki `i*` **pehla** true hai, `good(i* - 1)` false hai: `B'[k - i*] > A'[i* - 1]`, jo `A'[i* - 1] < B'[j*]` hai. To condition sach hai, strictly bhi.

To split sahi hai, aur k-th sabse chhota lines ke left ka sabse bada packet hai:

```
med = max(A'[i* - 1], B'[j* - 1])      (only the ones that exist)
```

Example 1 par: `max(A'[1], B'[1]) = max(4, 4) = 4`.

**Ties nuksaan nahi karte.** Same keematon ke saath kai sahi splits ho sakte hain; Example 1 me dono taraf `4` hai. Search unme se 1 chunti hai, aur har sahi split ke left ke sabse bade packet ki keemat same hoti hai, kyunki line ki k-th sabse chhoti keemat 1 tay number hai. To `med` hamesha sahi hai, hum chahe jis sahi split par pahunchein. A' = `4 4` aur B' = `4 4` lo `k = 2` ke saath: splits `i = 0`, `i = 1` aur `i = 2` sab sahi hain, aur har ek keemat 4 deta hai. Hamari search pehle `mid = 0` probe karti hai, `B'[1] = 4 ≤ A'[0] = 4` paati hai, aur `i* = 0` par ruk jaati hai: dono packets B se, keemat 4, jaisa hona chahiye.

**Closed template me search.** Hum `i` ko `[max(0, k - b), min(a, k) - 1]` par search karte hain aur `ans = min(a, k)` ko default rakhte hain, kyunki wo value definition se true hai aur use kabhi probe nahi karna chahiye: use probe karne par `A'[a]` padha jaata, jo hisse ke bahar ka packet hai.

```
lo = max(0, k - b)
hi = min(a, k) - 1
ans = min(a, k)
while lo <= hi:
    mid = lo + (hi - lo) / 2
    j = k - mid
    if B[s2 + j - 1] <= A[s1 + mid]:
        ans = mid
        hi = mid - 1
    else:
        lo = mid + 1
```

**Har index apne hisse ke andar rehta hai.** Loop ke andar `mid ≤ min(a, k) - 1`, to `mid ≤ a - 1`: `A'[mid]` maujood hai. Aur `mid ≤ k - 1` se `j = k - mid ≥ 1` milta hai, jabki `mid ≥ k - b` se `j ≤ b`: to `B'[j - 1]` maujood hai. "Minus infinity" jaisi sentinel values ki zaroorat nahi. Isi wajah se range itni dhyan se chuni hai: ye sajaavat nahi, yahi har padhaai ko legal rakhti hai.

Chalo search ko Example 1 par chalate hain. `lo = 0`, `hi = 3`, `ans = 4`.

- `mid = 1`, `j = 3`: kya `B'[2] = 5 ≤ A'[1] = 4`? Nahi. `lo = 2`.
- `mid = 2`, `j = 2`: kya `B'[1] = 4 ≤ A'[2] = 7`? Haan. `ans = 2`, `hi = 1`.
- `lo = 2 > hi = 1`, ruko. `i* = 2`.

Example 2: `a = 2`, `b = 4`, `t = 6`, `k = 3`. Range `max(0, -1) = 0` se `min(2, 3) = 2` tak hai, to `lo = 0`, `hi = 1`, `ans = 2`.

- `mid = 0`, `j = 3`: kya `B'[2] = 8 ≤ A'[0] = 9`? Haan. `ans = 0`, `hi = -1`. Ruko.

`i* = 0`, `j* = 3`, to `med = B'[2] = 8`. Left ke saare 3 packets B se aate hain, jaisa humne haath se dekha.

Example 4: `a = b = 3`, `k = 3`. `lo = 0`, `hi = 2`, `ans = 3`. `mid = 1`: kya `B'[1] = 20 ≤ A'[1] = 2`? Nahi, `lo = 2`. `mid = 2`: kya `B'[0] = 10 ≤ A'[2] = 3`? Nahi, `lo = 3`. Default `ans = 3` ke saath ruko: saare 3 A se, aur `med = A'[2] = 3`. Default ne apna kaam kiya: akeli true value wahi thi jise hum kabhi probe nahi karte.

Example 5: `s1 = 3`, `a = 4`, `b = 2`, `t = 6`, `k = 3`. Range `max(0, 1) = 1` se `min(4, 3) = 3` tak hai, to `lo = 1`, `hi = 2`, `ans = 3`. `mid = 1`, `j = 2`: kya `B'[1] = 200 ≤ A'[1] = A[4] = 5`? Nahi, `lo = 2`. `mid = 2`, `j = 1`: kya `B'[0] = 100 ≤ A'[2] = A[5] = 6`? Nahi, `lo = 3`. Ruko: `i* = 3`, `med = A'[2] = A[5] = 6`. Code `A[s1 + mid]` padhta hai, isliye wo `5` aur `6` dekhta hai, `2` aur `3` nahi.

**Ab ginti.** Sorted hisse me `med` keemat wale packets 1 block banate hain. Uski pehli jagah keemat `≥ med` wali **pehli** jagah hai, aur uske aakhir ke theek baad wali jagah keemat `> med` wali **pehli** jagah hai. Dono first true searches hain hisse par, default "hisse ke aakhir se 1 aage" ke saath:

```
first_at_least(arr, lo, hi, v):     # first idx in [lo, hi] with arr[idx] >= v, else hi + 1
    ans = hi + 1
    while lo <= hi:
        mid = lo + (hi - lo) / 2
        if arr[mid] >= v: ans = mid; hi = mid - 1
        else: lo = mid + 1
    return ans
```

`first_above` same hai bas `>` ke saath. A ke hisse ki copies `first_above(A, s1, s1 + a - 1, med) - first_at_least(A, s1, s1 + a - 1, med)` hain, aur B ke liye bhi waise hi. Khaali hisse me `hi = lo - 1` hota hai, to dono calls `lo` lautaati hain aur fark 0 hai: koi special case nahi chahiye. Example 1 par, A' = `4 4 7 9` me pehla `≥ 4` jagah 0 par hai aur pehla `> 4` jagah 2 par, to 2 copies; B' = `1 4 5 8` me jagah 1 aur 2, to 1 copy; kul 3.

> **Note:** Lesson me first true likhne ka doosra tareeka `lo < hi` aur half-open range `[lo, hi)` rakhta hai, aur C++ `lower_bound` / `upper_bound` ya Python `bisect_left` / `bisect_right` andar se waise hi kaam karte hain. Yahan wo wahi 2 boundaries dete hain. Ye chapter closed form `lo <= hi` ek saaf `ans` ke saath rakhta hai, aur default `ans = hi + 1` "range ke aakhir" ka kaam karta hai.

**Ye raha ek kharidaar wala hissa C++ me.** `firstAtLeast` aur `firstAbove` upar wali 2 boundary searches hain, har ek closed template ke saath.

```cpp
int s1 = l1 - 1, s2 = l2 - 1;
int a = r1 - l1 + 1, b = r2 - l2 + 1;
int k = (a + b + 1) / 2;
int lo = max(0, k - b);
int hi = min(a, k) - 1;
int ans = min(a, k);
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int j = k - mid;
    if (B[s2 + j - 1] <= A[s1 + mid]) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
int i = ans, j = k - i;
int med = 0;
if (i > 0) med = A[s1 + i - 1];
if (j > 0 && B[s2 + j - 1] > med) med = B[s2 + j - 1];
int cnt = firstAbove(A, s1, s1 + a - 1, med) - firstAtLeast(A, s1, s1 + a - 1, med);
cnt += firstAbove(B, s2, s2 + b - 1, med) - firstAtLeast(B, s2, s2 + b - 1, med);
```

`med` 0 se shuru hota hai, jo har keemat se neeche hai (keematein kam se kam 1 hain), isliye 2 `if` lines maujood packets me se bada le leti hain. Unme se kam se kam 1 maujood hai, kyunki `i + j = k ≥ 1`.

**Aur wahi Java me.**

```java
int s1 = l1 - 1, s2 = l2 - 1;
int a = r1 - l1 + 1, b = r2 - l2 + 1;
int k = (a + b + 1) / 2;
int lo = Math.max(0, k - b);
int hi = Math.min(a, k) - 1;
int ans = Math.min(a, k);
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int j = k - mid;
    if (B[s2 + j - 1] <= A[s1 + mid]) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
int i = ans, j = k - i;
int med = 0;
if (i > 0) med = A[s1 + i - 1];
if (j > 0 && B[s2 + j - 1] > med) med = B[s2 + j - 1];
int cnt = firstAbove(A, s1, s1 + a - 1, med) - firstAtLeast(A, s1, s1 + a - 1, med);
cnt += firstAbove(B, s2, s2 + b - 1, med) - firstAtLeast(B, s2, s2 + b - 1, med);
```

2 programs line dar line same hain; sirf `max` aur `min` `Math.max` aur `Math.min` ban jaate hain.

**Ye kitna kaam hai?** Partition search zyada se zyada `min(a, k)` values par chalti hai, to `10^5` ke liye zyada se zyada lagbhag 17 probes. 4 boundary searches me se har ek bhi zyada se zyada lagbhag 17 probes. To ek kharidaar par lagbhag 85 probes, aur `10^5` kharidaaron ke liye lagbhag `8.5 · 10^6`: merge wali chaal ke `2 · 10^10` ke saamne bahut chhota.

**Keemat par search kyun nahi?** Ek aur sahi idea jawab ki value `v` par 1 se `10^9` tak binary search karna hai: keemat `≤ v` wale chune hue packets gino (2 boundary searches), aur pehla `v` dhoondho jahan wo ginti `k` tak pahunchti hai. Ye kaam karta hai, aur agla problem, `kth-across-three-counters`, isi idea par banta hai. Par iski keemat lagbhag 30 value kadam hai, har ek ke andar 2 searches: ek kharidaar par lagbhag 85 ke bajaye lagbhag `30 · 2 · 17 ≈ 1000` probes. Partition search structure ka behtar use karti hai: ye **split** par search karti hai, jiski sirf `min(a, k) + 1` sambhav values hain.

## Code likho

Agar split ka idea, uski range aur 2 boundary searches saaf hain, to code chhota hai. Pehle sanity checks:

- Kya hum `s1 = l1 - 1`, `s2 = l2 - 1`, `a = r1 - l1 + 1` aur `b = r2 - l2 + 1` nikaalte hain, aur kya khaali hissa lambai 0 deta hai?
- Kya `k = (a + b + 1) / 2` hai, neeche wala beech, aur `(a + b) / 2 + 1` nahi?
- Kya search `lo = max(0, k - b)` se shuru aur `hi = min(a, k) - 1` par khatam hoti hai, default `ans = min(a, k)` ke saath?
- Kya search ke andar har padhaai shuruaat jodti hai: `A[s1 + mid]` aur `B[s2 + j - 1]`?
- Kya hum `med` sirf maujood packets se banate hain (`i > 0`, `j > 0`)?
- Kya 2 boundary searches hisse `[s, s + len - 1]` par chalti hain, poori shelf par nahi?
- Kya sample 1 `4 3`, `8 1`, `4 2` deta hai?

**Input ke baare me.** `2 · 10^5` tak keematein aur `4 · 10^5` query numbers. C++ me `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karo, aur output 1 string me jama karo. Java me `In` class aur ek `StringBuilder`. Python me poora stdin ek saath `sys.stdin.buffer.read().split()` se padho aur output lines aakhir me jodo; `10^5` lines line dar line print karna bahut slow hai.

**Helper functions kyun?** 2 boundary searches wahi loop hain `>=` aur `>` ke saath. Unhe ek baar likhna, har ek closed template ke saath, matlab ek loop ki 4 copies ke bajaye 2 jaanche hue functions; `>=` ki jagah `>` jaisi chook tab 1 jagah theek hoti hai. Partition search inline rehti hai, kyunki wo 2 shuruaaton ke saath 2 arrays padhti hai.

**5 versions me kya same hai.** Har version theek 3 kadam karta hai: `i` ke liye partition search, 2 aakhri packets me se bada, aur 4 boundary searches. JavaScript version `>` ya `>=` ke liye `strict` flag wala 1 helper use karta hai. C version `malloc` aur `scanf` se saade arrays use karta hai; saari values `int` me aati hain.

**Ise brute force ke saamne jaancho.** 1 se 8 packets ki shelves, sirf 3 se 6 keematon me se keematein (taaki ties har jagah hon) aur random hisse, kuch khaali, ke saath ek stress loop upar ka har galat raasta kuch hi koshishon me pakad leta hai. Kam keematein jaan bujh kar chuno: `10^9` tak ki keematon ke saath random tests me lagbhag kabhi ties nahi hote, aur ginti ke bugs chhupe rehte hain.

[[code-tabs]]

Saare 5 versions wahi partition search closed first true template ke saath chalate hain, phir ginti ke liye 4 boundary searches; sirf padhna aur print karna alag hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain aur partition search ka har probe aur har jawab dekhte hain.

[[visual:shelf-median-dry-run]]

Kharidaar 1 ko 2 probes chahiye: `i = 1` chhota hai (`5 > 4`), `i = 2` achha hai (`4 ≤ 7`), to split 2 aur 2 hai aur beech wali keemat 4 hai. Kharidaar 2 ko 1 probe chahiye: `i = 0` pehle se achha hai (`8 ≤ 9`), to left ke saare 3 packets B se aate hain aur beech 8 hai. Kharidaar 3 ko koi probe nahi chahiye: khaali B hisse ke saath range akeli value `i = 3` hai. Phir boundary searches 3, 1 aur 2 copies ginti hain.

**Time complexity:** shelves padhne ke liye O(n + m), phir har kharidaar par O(log n + log m): split ke liye zyada se zyada lagbhag 17 probes aur 2 gintiyon ke liye lagbhag 4 · 17. Kul O(n + m + q (log n + log m)), limits par lagbhag `10^7` basic kadam.

**Space complexity:** 2 shelves ke liye O(n + m), aur har kharidaar par O(1) extra. Kuch copy nahi hota.

Dilchasp observations:

- **2 sorted lists ke k sabse chhote 2 shuruaatein hain.** Ye "k-th dhoondho" ko "1 number `i` dhoondho" me badal deta hai, aur monotone test wala number hi binary search ke liye bana hai.
- **Split sirf 2 cross comparisons se jaancha jaata hai,** kyunki har sorted hisse ke andar kram pehle se sahi hai.
- **`i` ki range sentinels ka kaam karti hai.** `max(0, k - b)` se shuru karna aur `min(a, k)` se pehle rukna har padhaai ko hisson ke andar rakhta hai, isliye "minus infinity" ya "plus infinity" values ki zaroorat nahi.
- **Ties k-th value nahi badalte,** sirf ye ki hum kaunsa split paate hain. To hum koi bhi sahi split chun sakte hain.
- **Ginti 2 boundaries hai,** chapter ka pehla `≥` aur pehla `>`, aur khaali hisse ko special case nahi chahiye.

Humne kaise test kiya:

- Brute force, copy aur sort karke, ne har chhota test jaancha.
- Samples aur beech wali keematein 1 aur 9 wala ek even-ginti test upar wale beech ko pakadte hain.
- Der se shuru hone wale hisse, jaise `1 2 3 4 5 6 7` par `4 7`, us search ko pakadte hain jo `s1` ya `s2` bhool jaati hai.
- Same 3 keematon se bhari shelves, aur ek test jahan copies hisson ke theek bahar baithi hain, poori shelf par ginti ko pakadte hain.
- Shelf ke dono siron par khaali hisse (`1 0`, `n + 1 n`) aur 1-packet wale hisse `i` ki range jaanchte hain.
- Shelves jahan A ki har keemat B ki har keemat se neeche hai, aur ulta, jawab ko hisse ke bilkul aakhir me rakhti hain.
- `n = m = 10^5` wale tests, `10^5` kharidaaron wala ek test, aur lambe hisson par lagbhag `2 · 10^4` kharidaaron wale bade tests limits jaanchte hain aur copy-and-sort brute force ko pakadte hain.

Aam galtiyan:

- Even ginti ke liye `t / 2 + 1` (upar wala beech) use karna.
- Search ke andar ya `med` banate waqt shuruaat `s1` aur `s2` bhool jaana.
- Search `max(0, k - b)` ke bajaye 0 se shuru karna, jo B chhota hone par B ke hisse ke aakhir se aage padhta hai.
- `i = min(a, k)` probe karna, jo A ke hisse ke aakhir se 1 packet aage padhta hai.
- Bina jaanche ki dono maujood hain, `max(A'[i - 1], B'[j - 1])` lena.
- Beech wali keemat ki copies poori shelves par ginna.

Is chapter ke related problems: `kth-across-three-counters` (3 sorted lists ka k-th, value par search se), `first-and-last-roll-call` (ek value ki pehli aur aakhri jagah, ginti me use hui 2 boundaries), `admission-cutoff-ties` (1 list par k-th score aur uske ties), aur `register-span-between-names` (2 boundaries ke beech ginti). Pichhle chapter se `kth-of-two-sorted-lists` warm-up hai: wahi split search, par hamesha pehle `a` aur `b` packets par.

Interview follow-ups:

- **Agar 2 beech wali keematon ka average chahiye?** k-th aur (k + 1)-th dhoondho (2 searches, ya 1 search aur 4 border packets par nazar), aur unhe 64 bits me jodo: `10^9` ki 2 keematein milkar `2 · 10^9` hoti hain, `int` ki limit se aage.
- **Agar beech ki jagah `k` diya ho?** Usi `k` ke saath wahi search; range `max(0, k - b)` se `min(a, k)` pehle se 1 se `t` tak ke har `k` ko sambhaalti hai.
- **Kya sirf chhote hisse par search kar sakte hain?** Haan, aur bahut log aise hi likhte hain: 2 hisson ko swap karo taaki `a ≤ b`, tab `i` zyada se zyada `a + 1` values par chalta hai. Isse kuch probes aur range ki kuch saavdhaani bachti hai, par hamari range pehle se dono kram sambhaalti hai.
- **Agar 3 shelves hon?** Ab split ke 2 aazaad numbers hain, isliye 1 binary search kaafi nahi. 3 gintiyon ke saath keemat par search kaam karti hai; wo `kth-across-three-counters` hai.
- **Agar kharidaaron ke beech shelves badlein (packets jude ya bike)?** Tab sorted arrays har badlaav par O(n) lete hain; keematon par balanced tree ya Fenwick tree agla auzaar hai.

**Revision card:** `k = (a + b + 1) / 2`; `[max(0, k - b), min(a, k)]` me `i` par first true, test `B[s2 + k - i - 1] ≤ A[s1 + i]` aur default `min(a, k)`; `med` liye gaye aakhri packets me se bada hai; copies har hisse par (pehla `>`) − (pehla `≥`) hain; ek kharidaar par O(log n + log m).

**Jab k-th element 2 sorted tukdon me bikhra ho, to elements ke baare me sochna band karo aur split ke baare me socho: "pehle tukde se kitne aate hain" monotone test wala 1 number hai, aur closed first true search use kuch hi probes me dhoondh leti hai.**
