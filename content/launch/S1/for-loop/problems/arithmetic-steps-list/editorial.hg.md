## Samasya

**Tumhe ek start `a` aur ek step `d` (dono −1000000000 se 1000000000 tak) aur ek count `c` (1 ≤ c ≤ 50000) milte hain. Pehle `c` terms a, a + d, a + 2d, … ek line me chhapo, single spaces se alag. Terms `int` range paar kar sakte hain, isliye 64-bit numbers use karo.**

```text
Input:  5 3 4
Output: 5 8 11 14
```

Ye ek list hai jo har baar ek hi step se badhti hai. `for` loop har term ke liye ek baar chalta hai. Har round me hum abhi ka term chhapte hain aur phir use `d` se khiskaate hain. 2 jaal hain: terms ki ginti aur aakhri term ka size.

## Samasya samjho

**Input.** Ek line me `a`, `d` aur `c`. Starter ne inhe pehle hi padh liya hai.

- Kya `d` negative ho sakta hai? **Haan.** Tab pathar peeche jaate hain, aur terms chhote hote jaate hain: `10 -4 5` se `10 6 2 -2 -6` milta hai.
- Kya `d` 0 ho sakta hai? **Haan.** Tab har pathar ek hi jagah hai, aur line me `a` ki `c` copies hain.
- Kya `c` 1 ho sakta hai? **Haan.** Tab line me sirf `a` hai. Step kabhi use nahi hota.
- Ek term kitna bada ho sakta hai? Aakhri term a + (c − 1) × d hai. `a = 1000000000`, `d = 1000000000` aur `c = 50000` par ye lagbhag 50000 × 1000000000 = 5 × 10^13 hai. `int` 2147483647 par ruk jaata hai, isliye hume `long long` (Java me `long`) chahiye.

**Output.** Ek line jisme bilkul `c` poore numbers hon aur har jodi ke beech ek space. Negative terms apna minus sign rakhte hain.

**Process.** `term` ko `a` se shuru karo. `c` baar dohraao: `term` chhapo, phir `d` jodo.

> **Note:** Terms gino, steps nahi. `c` terms ke beech sirf `c − 1` steps hote hain. Loop `c` rounds chalta hai aur har round me ek term chhapta hai. Aakhri `+ d` aakhri print ke baad hota hai aur kabhi dikhta nahi.

## Hal tak pahuncho

Chalo kuch lists haath se likhte hain.

**Udaharan 1:** `5 3 4` → `5 8 11 14`

Kyun ye example? Ye pehla sample hai. Hum 5 se shuru karte hain aur 3 ko teen baar jodte hain: 8, 11, 14. Ye 4 terms hain, par sirf 3 additions. Jo loop `c − 1` rounds chalta hai wo `5 8 11` chhapta hai aur aakhri pathar kho deta hai.

**Udaharan 2:** `10 -4 5` → `10 6 2 -2 -6`

Kyun ye example? Ye doosra sample hai. Step negative hai, isliye terms neeche jaate hain aur 0 paar karte hain. Negative step jodna bilkul ghatane jaisa kaam karta hai. Code me kuch khaas nahi chahiye.

**Udaharan 3:** `7 0 5` → `7 7 7 7 7`

Kyun ye example? 0 ke step par saare terms barabar hain. Ye check karta hai ki tum bilkul `c` numbers chhapo, tab bhi jab sab ek jaise dikhein.

**Udaharan 4:** `0 1000000000 4` → `0 1000000000 2000000000 3000000000`

Kyun ye example? Ye size ke baare me hai. 4th term 3000000000 hai, 2147483647 se upar. Agar tum `a + i × d` ko `int` numbers se nikaalte ho, to multiplication overflow hota hai aur tum ek galat, negative number chhapte ho.

Yahan Udaharan 1 ka trace hai.

| i | term printed | term after `+ d` |
|---|---|---|
| 1 | 5 | 8 |
| 2 | 8 | 11 |
| 3 | 11 | 14 |
| 4 | 14 | 17 |

Value 17 aakhri round me banti hai, par kabhi chhapti nahi.

**Observations.**

- Term number `k` (1 se ginte hue) a + (k − 1) × d hai. Isliye tum `i` ko 0 se `c − 1` tak chala kar `a + i × d` bhi chhap sakte ho. Dono tareeke theek hain, agar numbers 64-bit hon.
- Har round `d` jodne me koi multiplication nahi lagta. Har term pichhle se banta hai, ek running total ki tarah jo har baar wahi number jodta hai.
- Terms sirf upar jaate hain (agar `d > 0`), sirf neeche (agar `d < 0`), ya waise hi rehte hain (agar `d = 0`).

### Brute force

Sabse seedha tareeka har term ko shuru se banata hai. Term number `k` ke liye `a` se shuru karo aur `d` ko bilkul `k − 1` baar jodo.

```text
READ a, d, c
FOR k FROM 1 TO c:
    t ← a
    REPEAT k − 1 TIMES: t ← t + d
    PRINT t (with a space before it, except the first)
```

Isme loop ke andar loop hai, jo agle chapter me aata hai. Ye lagbhag `c × c / 2` additions karta hai, isliye `c = 50000` par ye bahut dheema hai. Chhote `c` ke liye ye achha check hai, kyunki ye kabhi ek round se doosre round me term nahi le jaata.

### Optimal

```text
READ a, d, c
term ← a
FOR i FROM 1 TO c:
    IF i > 1 THEN PRINT " "
    PRINT term
    term ← term + d
PRINT newline
```

Space pehle term ko chhod kar har term se pehle aata hai, isliye har jodi ke beech bilkul ek space hai aur shuru me koi nahi.

**Ek galat mod: `i < c`.** `for (int i = 1; i < c; i++)` likhne se sirf `c − 1` rounds chalte hain. `5 3 4` par ye `5 8 11` chhapta hai. `c = 1` par ye khaali line chhapta hai. Jab `i` 1 se shuru ho, test `i <= c` hona chahiye. Jab `i` 0 se shuru ho, to `i < c`.

**Ek aur galat mod: `int` me `a + i × d`.** Agar `a`, `d` aur `i` sab `int` hain, to product `i × d` bhi `int` hai. `0 1000000000 4` me aakhri term ko 3 × 1000000000 = 3000000000 chahiye, jo ghoom kar −1294967296 ban jaata hai. Result ko baad me `long` me rakhna bahut der hai. Numbers multiplication se pehle hi 64-bit hone chahiye.

> **Note:** C, C++ aur Java me `x × y` ka type `x` aur `y` tay karte hain, wo dibba nahi jisme tum jawab rakhte ho. `long long t = i * d;` phir bhi overflow hota hai agar `i` aur `d` `int` hain.

## Code likho

Submit karne se pehle ye check karo:

- Kya `a`, `d` aur `term` 64-bit (`long long`, Java `long`) hain?
- Kya loop bilkul `c` rounds chalta hai?
- Kya `d` jodne se pehle term chhapta hai?
- Kya terms ke beech ek space hai, aur saare terms ek line me hain?
- Kya `c = 1` sirf `a` chhapta hai?
- C me, kya terms `%lld` se chhapte hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `5 3 4`, par code ka dry run karte hain.

[[visual:steps-list-dry-run]]

| Step | i | term | line so far |
|---|---|---|---|
| start | – | 5 | – |
| round 1 | 1 | 5 | 5 |
| round 2 | 2 | 8 | 5 8 |
| round 4 | 4 | 14 | 5 8 11 14 |

4 rounds ke baad line `5 8 11 14` chhapti hai.

**Time complexity (samay) kya hai?** O(c): har term ke liye ek print aur ek addition. Brute force O(c²) hai.

**Space complexity kya hai?** Numbers ke liye O(1): `term` aur `i`. (Python aur JavaScript line ke hisse pehle jama karte hain, jisme O(c) lagta hai, taaki ek baar me chhaap sakein.)

**Dilchasp observations.**

- Fixed step wali list ko arithmetic progression kehte hain. Uske `c` terms ka sum `c × (first + last) / 2` hai, jo baad me milne wala ek pyaara formula hai.
- 2 tareeke, "har baar `d` jodo" aur "`a + i × d` nikaalo", same numbers dete hain. Pehla multiplication se bachta hai, doosra seedha kisi bhi term par kood sakta hai.

**Aam galtiyan.**

- `c − 1` ya `c + 1` rounds chalana.
- `int` use karna, jisse bade terms overflow hote hain.
- Chhapne se pehle `d` jodna, jisse list `a` ki jagah a + d se shuru hoti hai.
- Har term alag line me chhapna, ek line ki jagah.
- C me `long long` ko `%d` se chhapna.

> **Note:** Hamesha `c = 1` aur sabse badi values saath me test karo, jaise `1000000000 1000000000 50000`. Pehla loop count check karta hai, doosra numbers ka size.

**Related problems.** `running-total-print` bhi har round me ek value chhapta hai jo pichhli se banti hai. `count-divisors-fast` ek `for` loop use karta hai jiska rukne ka point dhyan se chunna padta hai, bilkul yahan terms ginne ki tarah.

**Interview follow-up.** Sirf wo terms kaise chhapoge jo 5 ke multiples hain? Wahi loop rakho, aur `term` sirf `if (term % 5 == 0)` par chhapo. Dhyan do: C aur Java me negative term ka remainder negative aata hai, jaise −10 % 5 = 0 par −7 % 5 = −2, isliye `== 0` test karna safe hai, jabki `== 2` test karna nahi hota.

**`a` se shuru karo, term chhapo aur phir `d` jodo, bilkul `c` baar, har number 64-bit dibbe me rakh kar.**
