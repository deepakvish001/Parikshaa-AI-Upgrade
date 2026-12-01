## Samasya

**`a`, `b` aur `k` padho. Loop `for (i = a; i < b; i += k)` ke liye chhapo ki body kitni baar chalti hai aur aakhri round me `i` ki value kya hai, ya agar body kabhi na chale to `0 NONE`.**

```text
Input:  3 20 5
Output: 4 18
```

Rohan aur Ojas dono loops ki do sabse aam galtiyan kar rahe hain. Ek aakhri check ko bhi round gin leta hai. Doosra loop ke baad wali value ko aakhri value maan leta hai. Dono galtiyan ek hi baat se aati hain: loop apni condition body se ek baar zyada check karta hai. Trace table us extra check ko saaf dikha deti hai.

## Samasya samjho

**Input.** Ek line par 3 poore numbers. Starter ne unhe pehle se 64-bit variables me padh liya hai.

- Kya `a` `b` se bada, ya uske barabar ho sakta hai? **Haan.** Tab pehle hi check par `a < b` false hai, body 0 baar chalti hai, aur output `0 NONE` hai.
- Kya `i` bilkul `b` par aa sakta hai? **Haan,** jaise `0 12 4`. Tab `12 < 12` false hai, isliye 12 round **nahi** hai.
- Kya values negative ho sakti hain? **Haan.** `a` aur `b` −2 × 10^9 tak neeche jaate hain.
- Kya `i` 2^31 − 1 paar kar sakta hai? **Haan,** aakhri `i += k` par: `1999999999 2000000000 1000000000` ke liye `i` 2999999999 ban jaata hai.

**Output.** Ek line: rounds ki ginti aur body ke andar `i` ki aakhri value, ya `0 NONE`.

**Process.** Loop ko jaisa likha hai waisa chalao. Body me round gino aur `i` yaad rakho. Loop ke baad ginti aur yaad rakhi value chhapo.

> **Note:** Loop apna check body se ek baar zyada chalata hai. Har round ek true check se shuru hota hai, aur loop 1 false check par khatam hota hai. Isliye "rounds" = "checks − 1", aur aakhri check kabhi round nahi hota.

## Hal tak pahuncho

Chalo kuch traces se behas ka faisla karte hain.

**Udaharan 1:** `3 20 5` → `4 18`

Kyun ye example? Ye pehla sample hai. Body ke andar values 3, 8, 13 aur 18 hain. Phir `i` 23 ban jaata hai aur check fail hota hai. Ojas sahi tha: aakhri value 18 hai, 23 nahi.

**Udaharan 2:** `0 12 4` → `3 8`

Kyun ye example? Yahan `i` bilkul `b` par aata hai. Values 0, 4 aur 8 round hain. 12 sirf ek fail hua check hai. `i <= b` wala loop 12 ko chautha round gin leta hai.

**Udaharan 3:** `5 5 1` → `0 NONE`

Kyun ye example? Ye sabse chhota case hai: body kabhi nahi chalti. Koi aakhri value hai hi nahi, isiliye output ko shabd `NONE` chahiye.

**Udaharan 4:** `1999999999 2000000000 1000000000` → `1 1999999999`

Kyun ye example? Sirf 1 round hai, par uske baad `i += k` `i` ko 2999999999 bana deta hai. Ye `int` me fit nahi hota. Java me `int` wrap hokar negative number ban jaata hai, jo phir se `b` se neeche hai, isliye loop bekaar values ke saath chalta rehta hai.

**Observations.**

- Loop ke baad `i` ki value wo pehli value hai jo `b` se neeche **nahi** hai. Wo kabhi round nahi hoti.
- Body ke andar aakhri value hamesha usse ek step pehle hoti hai: `i − k`.
- Agar loop chalta hai, to pehle round me `i = a` hai, isliye round 1 ke baad se `last` sahi rehta hai.
- Ginti un values `a`, `a + k`, `a + 2k`, … ki hai jo `b` se neeche hain.

### Brute force

Ek seedha tareeka body me aane wali `i` ki har value likh leta hai, phir us list se jawab padhta hai:

```text
READ a, b, k
values ← the list a, a + k, a + 2k, ... (only those below b)
IF values is empty: PRINT 0, "NONE"
ELSE: PRINT length of values, last item of values
```

Is par bharosa karna aasaan hai, kyunki har round dikhta hai. Par ye aakhir me sirf 2 ka use karne ke liye 10^6 tak numbers rakhta hai.

### Optimal

Loop chalte hue sirf wahi rakho jo chahiye:

```text
READ a, b, k
count ← 0
last ← 0
FOR i FROM a, WHILE i < b, STEP k:
    count ← count + 1
    last ← i
IF count = 0: PRINT 0, "NONE"
ELSE: PRINT count, last
```

Dono O(r) samay lete hain, jahan `r` rounds ki ginti hai. Doosra O(1) memory use karta hai. Mukhya idea hai `i` ko body ke **andar** save karna, jahan wo abhi bhi asli round hai.

**Ek galat mod: checks ginna.** Rohan har baar ginta hai jab `i < b` poocha jaata hai. `3 20 5` ke liye check 5 baar poocha jaata hai: 3, 8, 13, 18 aur 23 ke liye. Sirf pehle 4 true hain. Checks ginne se 5 milta hai, jo har baar 1 zyada hai.

**Ek aur galat mod: loop ke baad `i` use karna.** Kuch log `last` ke bina loop likhte hain aur aakhir me `i` chhapte hain. Par wo `i` wo value hai jo check me fail hui. `3 20 5` ke liye ye `4 23` chhapta hai. Aur C++ aur Java me `for` header me banaya variable loop ke baad maujood hi nahi hota.

> **Note:** Jab sawaal "loop ke andar ki aakhri value" maange, use loop ke andar save karo. Loop ke baad variable ki value ek alag sawaal ka jawab hai: "loop kahan ruka?"

## Code likho

Submit se pehle ye check karo:

- Kya condition `i < b` hai, bilkul statement jaisi, `i <= b` nahi?
- Kya `i` 64-bit type hai, taaki `i + k` wrap na ho?
- Kya `count` aur `last` body ke andar update hote hain?
- Kya 0 rounds wala case `0 NONE` chhapta hai, `NONE` capitals me?
- Kya output ek line me ek space ke saath hai?

[[code-tabs]]

Python tab `for` loop ko `while` loop ki tarah likhta hai, wahi 3 hisson ke saath: usse pehle `i = a`, condition `i < b`, aur body ke aakhir me `i = i + k`.

## Jaancho aur seekho

Chalo code ko pehle sample, `3 20 5`, par dry-run karte hain.

[[visual:last-value-dry-run]]

| Check | i | i < 20? | baad me count | baad me last |
|---|---|---|---|---|
| 1 | 3 | haan | 1 | 3 |
| 2 | 8 | haan | 2 | 8 |
| 3 | 13 | haan | 3 | 13 |
| 4 | 18 | haan | 4 | 18 |
| 5 | 23 | nahi: ruko | 4 | 18 |

5 checks hain par sirf 4 round. Aakhri row kuch nahi badalti: 23 kabhi body me nahi aata. Output `4 18` hai.

**Time complexity (samay) kya hai?** O(r), jahan `r` rounds ki ginti hai, zyada se zyada 10^6. Ye har bhasha me tez hai.

**Space complexity kya hai?** O(1): kuch variables, rounds kitne bhi hon.

**Dilchasp observations.**

- Jab `a < b` ho, ginti poore-number division ke saath `(b − a + k − 1) / k` hai, aur `last` `a + (count − 1) × k` hai. Chhote cases par is formula ko loop se check kar sakte ho.
- Overflow sirf bilkul aakhri `i += k` par hota hai. Body ke andar har value `b` se neeche hai, isliye `int` me fit hoti hai. Jo value type todti hai, wo wahi hai jo tum kabhi chhapte nahi.
- Jin examples me `i` bilkul `b` par aata hai, wo `<` vs `<=` ke sabse mazboot tests hain.

**Aam galtiyan.**

- Aakhri false check ko round ginna.
- Body ke andar ki aakhri value ki jagah loop ke baad `i` chhapna.
- `i <= b` likhna, jisse `b` par aane se ek round jud jaata hai.
- `i` ko `int` me rakhna, jisse 2 × 10^9 ke paas `i + k` wrap hota hai.
- Jab body kabhi na chale, `0 NONE` ki jagah `0 0` chhapna.

> **Note:** Step wale kisi bhi loop par bharosa karne se pehle 3 cases trace karo: ek jahan `i` `b` ke aage kood jaaye, ek jahan `i` bilkul `b` par aaye, aur ek jahan body kabhi na chale.

**Related problems.** `lift-floors-passed` aise loop ke dono sire set karta hai jo upar ya neeche ja sakta hai. `running-minimum-print` loop ke har round ke baad ek value sahi rakhta hai, jo invariant ka idea hai.

**Interview follow-up.** Kya tum bina loop ke jawab chhap sakte ho? Observations wala formula use karo, aur phir use `0 12 4` aur `5 5 1` jaise cases par loop se test karo. Phir poochho ki `i <= b` ke liye formula kaise badalta hai.

**Loop apni condition body se ek baar zyada check karta hai: rounds body ke andar gino, aakhri value body ke andar save karo, aur `i` ko aisa type do jo aakhri step jhel sake.**
