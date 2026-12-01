## Samasya

**Ek poora number `n` padho, 1 se 1000 tak. `n` chhapo, phir `n - 1`, aur aise hi neeche 1 tak, har line me ek number. Phir apni alag line par `LIFTOFF` chhapo.**

```text
Input:  3
Output: 3
        2
        1
        LIFTOFF
```

Ye is chapter ka pehla loop sawaal hai. Tum har number ke liye ek alag print nahi likh sakte, kyunki `n` har test me badalta hai aur 1000 tak bada ho sakta hai. Tumhe `while` loop ke andar ek print chahiye, aur loop ko bilkul sahi pal par rukna chahiye. Poori skill loop ke teen hisson me hai: `i` kahan se shuru hota hai, loop kab rukta hai, aur `i` kaise badalta hai.

## Samasya samjho

**Input.** Ek poora number `n`. Starter ne use pehle se `n` naam ke `int` me padh liya hai.

- Kya `n` 1 ho sakta hai? **Haan.** Tab output `1` aur phir `LIFTOFF` hai: 2 lines.
- Kya `n` 1000 ho sakta hai? **Haan.** Tab output me 1001 lines hain: 1000 numbers aur shabd.
- Kya 0 chhapta hai? **Nahi.** Countdown 1 par khatam hota hai. 1 ke baad wali line `LIFTOFF` hai.
- Kya `LIFTOFF` sirf ek baar chhapta hai? **Haan,** loop ke baad, kabhi uske andar nahi.

**Output.** `n + 1` lines. Pehli `n` lines me `n` se neeche 1 tak numbers hain. Aakhri line capital letters me shabd `LIFTOFF` hai.

**Process.** Ek counter `n` par shuru karo. Jab tak wo kam se kam 1 hai, use chhapo aur 1 chhota karo. Loop khatam hone par shabd chhapo.

> **Note:** Rounds ki ginti code me tay nahi hai. Wo input se aati hai. `n` = 5 ke liye loop 5 round chalta hai; `n` = 1000 ke liye 1000 round. Code ki wahi 4 lines dono ko sambhalti hain.

## Hal tak pahuncho

Chalo haath se countdown karte hain, jaise Yamini school ke maidan par karti hai.

**Udaharan 1:** `5` → 5, 4, 3, 2, 1 (har line me ek), phir `LIFTOFF`

Kyun ye example? Ye pehla sample hai. Ye poora pattern dikhata hai: 5 round, har round ek number chhapta hai, aur shabd sirf aakhri round ke baad aata hai.

**Udaharan 2:** `1` → 1, phir `LIFTOFF`

Kyun ye example? Ye sabse chhota input hai. Loop bilkul 1 round chalta hai. Condition `i > 1` wala loop yahan 0 round chalta hai aur sirf `LIFTOFF` chhapta hai.

**Udaharan 3:** `2` → 2, 1, phir `LIFTOFF`

Kyun ye example? Ye wahi galti chupke se pakadta hai. `i > 1` ke saath program 2 aur phir `LIFTOFF` chhapta hai. 1 gayab hai, aur output lagbhag sahi dikhta hai.

**Udaharan 4:** `1000` → 1000 numbers, phir `LIFTOFF`

Kyun ye example? Ye sabse bada input hai. Ye check karta hai ki loop sach me `n` par tika hai, code me type kiye kisi number par nahi. 1000 round me lagbhag koi samay nahi lagta.

**Observations.**

- Numbers har baar bilkul 1 se ghatte hain, isliye badlaav `i--` (ya `i = i - 1`) hai.
- Pehla chhapa number `n` hai, isliye shuruaat `i = n` hai.
- Aakhri chhapa number 1 hai, isliye `i` ke 1 hone par bhi loop chalna chahiye. Condition `i >= 1` hai.
- 1 chhapne wale round ke baad `i` 0 ban jaata hai, aur `0 >= 1` false hai. Yahi wo pal hai jab loop rukta hai.

### Brute force

Ek zyada seedha tareeka hai rounds ko upar ki taraf ginna aur round se number nikalna:

```text
READ n
k ← 0
WHILE k < n:
    PRINT n - k
    k ← k + 1
PRINT "LIFTOFF"
```

Round 0 par ye `n` chhapta hai, round 1 par `n - 1`, aur aakhri round par, jab `k = n - 1`, ye 1 chhapta hai. Ye sahi hai, par tumhe ek saath do cheezein sochni padti hain: round ka number aur chhapne wala number. Isse unme se kisi ek me galti karna aasaan ho jaata hai.

### Optimal

Loop variable ko khud number hi banne do:

```text
READ n
i ← n
WHILE i >= 1:
    PRINT i
    i ← i - 1
PRINT "LIFTOFF"
```

Dono tareeke `n` round karte hain. Doosra chhota hai, aur loop ka har hissa kahani jaisa padhta hai: `n` se shuru karo, jab tak number bacha hai chalte raho, 1 se neeche utro.

**Ek galat mod: `i > 1`.** Bahut se beginners sochte hain "1 par ruko" aur `while (i > 1)` likhte hain. Par condition batati hai ki kab **chalte rehna** hai, kab rukna hai ye nahi. `i > 1` ke saath 1 wala round kabhi nahi chalta: jab `i` 1 hai, `1 > 1` false hai. `n` = 5 ke liye output 5, 4, 3, 2 aur phir `LIFTOFF` hai. Ek number kho jaata hai.

**Ek aur galat mod: upar ginna.** Kuch log `i = 1` aur `while (i <= n)` ke saath `i++` likhte hain. Har number maujood hai, par galat order me: 1, 2, 3, 4, 5. Countdown neeche jaata hai. `n` = 1 ke liye ye sahi bhi dikhta hai, isiliye ek test kaafi nahi hai.

> **Note:** Condition ko zor se "chalte raho jab tak …" ki tarah padho. Is sawaal ke liye: "chalte raho jab tak `i` kam se kam 1 hai". Agar aakhri number ke liye ye galat lage, to condition galat hai.

## Code likho

Submit se pehle ye check karo:

- Kya `i` `n` par shuru hota hai, 1 ya 0 par nahi?
- Kya condition `i >= 1` (ya `i > 0`) hai, taaki 1 chhape?
- Kya loop ke andar `i` 1 se ghatta hai? Iske bina loop kabhi khatam nahi hota.
- Kya `LIFTOFF` band hone wale `}` ke baad chhapta hai, loop ke andar nahi?
- Kya har number apni alag line par hai?
- Kya shabd `LIFTOFF` hai, saare capital, bina space ke?

[[code-tabs]]

Java tab lines ko ek `StringBuilder` me ikattha karta hai aur aakhir me ek baar chhapta hai, jaisa lesson ne dikhaya. 1000 lines ke liye loop ke andar `System.out.println` bhi theek hota, par ye aadat aage bade outputs me kaam aati hai.

## Jaancho aur seekho

Chalo code ko pehle sample, `5`, par dry-run karte hain.

[[visual:countdown-dry-run]]

| Round | pehle i | chhapa | baad me i | agla i >= 1? |
|---|---|---|---|---|
| 1 | 5 | 5 | 4 | haan |
| 2 | 4 | 4 | 3 | haan |
| 3 | 3 | 3 | 2 | haan |
| 4 | 2 | 2 | 1 | haan |
| 5 | 1 | 1 | 0 | nahi: ruko |

Round 5 ke baad `i` 0 hai, check fail hota hai, aur program `LIFTOFF` chhapta hai. Kul 6 lines, bilkul `n + 1`.

**Time complexity (samay) kya hai?** O(n): loop `n` round chalta hai, aur har round ek print aur ek ghatav karta hai. `n` = 1000 ke liye ye bahut chhota hai.

**Space complexity kya hai?** Variables ke liye O(1), aur saath me khud output.

**Dilchasp observations.**

- Loop ke baad `i` ki value hamesha 0 hoti hai. Loop us pehli value par rukta hai jo condition todti hai.
- Poore numbers ke liye `i >= 1` aur `i > 0` ka matlab ek hi hai. Jo tumhe sabse saaf padhe, wo chuno.
- Rounds ki ginti pehli value minus aakhri value, plus 1 hoti hai: yahan `n - 1 + 1`, yaani `n`. Ye chhota niyam kisi bhi counting loop ko check karne me madad karta hai.

**Aam galtiyan.**

- `i > 1` likhna, jisse 1 kho jaata hai.
- Neeche ki jagah upar ginna.
- `i--` bhoolna, jisse program hamesha `n` chhaapta rehta hai aur Time Limit Exceeded milta hai.
- Aadat se `i++` likhna, jisse `i` badhta hai, condition true rehti hai, aur loop kabhi khatam nahi hota.
- `LIFTOFF` loop ke andar chhapna, jisse wo har number ke baad aata hai.
- Jab output har line me ek number maange, tab saare numbers ek hi line par rakhna.

> **Note:** Jab loop neeche jaata hai, badlaav minus hona chahiye. Jab upar jaata hai, plus. Check karo ki badlaav `i` ko condition false karne ki taraf le jaata hai.

**Related problems.** `sum-first-n-while` wahi counting loop use karta hai, par numbers chhapne ki jagah unhe ek total me jodta hai. `table-of-n` ek counter 1 se 10 tak chalata hai aur har kadam par ek line chhapta hai.

**Interview follow-up.** 2 ke kadamon me countdown kaise karoge, jaise 10, 8, 6, aur aage? Sirf update badlo: `i = i - 2`. Phir poochho: agar `n` odd ho to? `n` = 5 ko haath se trace karo aur tay karo ki loop ko 1 chhapna chahiye ya nahi. Loop ke ek hisse me chhota badlaav baaki do hisson ki nayi jaanch maangta hai.

**Countdown loop `n` par shuru hota hai, `i >= 1` tak chalta rehta hai, har round 1 se neeche utarta hai, aur aakhri shabd sirf loop khatam hone ke baad chhapta hai.**
