## Samasya

**`a`, `b` aur `k` diye hain (1 ≤ a ≤ b ≤ 10^6, 1 ≤ k ≤ 10^6). `a` se `b` tak, dono shaamil, wo poore numbers gino jo `k` se divisible hain. Andar `if` wala for loop use karo.**

```text
Input:  10 30 7
Output: 3
```

Ye lesson ka "loop plus ek faisla" pattern hai. Loop ek range par chalta hai, `if` har number se ek sawaal poochhta hai, aur ek counter yaad rakhta hai ki jawab kitni baar haan tha.

## Samasya samjho

**Input.** Ek line me `a`, `b` aur `k`. Starter ne ye 3 pehle hi padh liye hain.

- Kya `a` aur `b` khud check hote hain? **Haan.** Range me dono kinaare shaamil hain.
- Kya `k` `b` se bada ho sakta hai? **Haan.** Tab range ka koi ticket `k` ka multiple nahi ho sakta, aur answer 0 hai.
- Kya `k` 1 ho sakta hai? **Haan.** Har number 1 se divisible hai, isliye answer `b − a + 1` hai.
- Kya count `int` se aage ja sakta hai? Nahi. Ye zyada se zyada 10^6 hai.

**Output.** Ek line me ek number: count. Ye 0 bhi ho sakta hai.

**Process.** Counter 0 se shuru karo. `a` se `b` tak har number `i` ke liye, agar `i % k == 0` ho, to counter me 1 jodo. Counter chhapo.

> **Note:** `i % k == 0` ka matlab hai "`k` `i` ko bina kuch bachaye bhaag deta hai". `i = 21` aur `k = 7` ke liye 21 % 7 0 hai, isliye 21 ginta hai. `i = 22` ke liye ye 1 hai, isliye 22 nahi ginta.

## Hal tak pahuncho

Chalo kuch ranges haath se ginte hain.

**Udaharan 1:** `10 30 7` → `3`

Kyun ye example? Ye pehla sample hai. 7 ke multiples 7, 14, 21, 28, 35, aur aage hain. 10 aur 30 ke beech sirf 14, 21 aur 28 aate hain. Dhyaan do ki 7 bhi multiple hai, par wo `a` se neeche hai, isliye use nahi ginna. Jo loop aadat se 0 se shuru hota hai wo 0 aur 7 bhi ginega aur 5 chhapega.

**Udaharan 2:** `1 20 5` → `4`

Kyun ye example? Ye doosra sample hai, aur yahan `b` khud multiple hai: 5, 10, 15, 20. `i < b` wala loop 20 ko kabhi dekhta hi nahi aur 3 chhaapta hai. Jab bhi range ka koi kinaara multiple ho, kinaare ka check maayne rakhta hai.

**Udaharan 3:** `8 8 7` → `0`

Kyun ye example? Ek number ki range jo multiple nahi hai. Loop bilkul 1 round chalta hai, `if` false hai, aur counter 0 rehta hai. Ye ek lalchane wale shortcut ko bhi todta hai: "`a` se shuru karo aur `k` ki chhalaang lagao, chhalaangen gino". Wo loop 8 par jaata hai, 1 ginta hai, aur galat hai, kyunki 8 7 ka multiple nahi hai.

**Udaharan 4:** `15 34 7` → `2`

Kyun ye example? Sirf 21 aur 28 ginte hain. `k` ki chhalaang wala shortcut 15, 22 aur 29 par jaata hai, 3 ginta hai, aur phir galat hai. Par dhyaan do ki dono samples par shortcut kismat se sahi answer deta hai. Samples ye saabit nahi karte ki loop sahi hai.

**Observations.**

- Rounds ki ginti `b − a + 1` hai, zyada se zyada 10^6. Ye chhoti hai, isliye har number check karna theek hai.
- Faisla sirf `if` karta hai. Loop ko khud `a` se `b` tak har number par jaana hai, na zyada na kam.
- `k` ki chhalaang achha idea sirf tab hai jab tum `k` ke multiple se shuru karo. `a` se shuru karna wo nahi hai.

### Brute force

Yahan hamara main loop pehle se aasaan hai, isliye check ke liye hum alag raasta lete hain: khud `k` ke multiples par chalo, aur jo kam se kam `a` hon unhe rakho.

```text
count ← 0
m ← k
WHILE m ≤ b:
    IF m ≥ a THEN count ← count + 1
    m ← m + k
PRINT count
```

Ye `b − a + 1` ki jagah `b / k` numbers par jaata hai. Yahan ye dheema nahi hai, par ye alag idea se aata hai, isliye jab dono bahut saare tests par milte hain to hum dono par bharosa kar sakte hain.

### Optimal

Wo loop jo problem maangta hai:

```text
READ a, b, k
count ← 0
FOR i FROM a TO b:
    IF i % k == 0 THEN count ← count + 1
PRINT count
```

Zyada se zyada 10^6 rounds, har ek me ek `%` aur ek compare. Ye har language me jaldi hai.

**Ek galat mod: `i < b`.** Ye ticket `b` chhod deta hai. `1 20 5` ke liye answer 4 se 3 ho jaata hai. Rounds gino: `i = a; i <= b` `b − a + 1` rounds chalta hai, aur `i < b` ek kam.

**Ek aur galat mod: 0 se shuru karna.** Bahut se loops 0 se shuru hote hain, isliye ungliyan khud hi `i = 0` type kar deti hain. Yahan ye 0 ko bhi ginta hai (0 % k hamesha 0 hai) aur `a` se neeche ka har multiple bhi. `10 30 7` ke liye ye 5 chhaapta hai.

**Teesra galat mod: `a` se `k` ki chhalaang.** `for (i = a; i <= b; i += k) count++;` ginta hai ki kitni chhalaangen fit hoti hain, ye nahi ki kitne multiples hain. Ye sirf tab chalta hai jab `a` khud `k` ka multiple ho.

> **Note:** 1 se bada step sirf tab chahe hue numbers par girta hai jab start unme se ek ho. Pehle start theek karo, ya `if` se har number check karo.

## Code likho

Submit karne se pehle ye check karo:

- Kya `count` 0 se shuru hota hai?
- Kya loop `a` se shuru hota hai, 0 ya 1 se nahi?
- Kya ye `i <= b` use karta hai, taaki `b` check ho?
- Kya test bilkul `i % k == 0` hai?
- Kya tum count chhaapte ho tab bhi jab wo 0 ho?
- Kya `1 20 5` par 4, aur `8 8 7` par 0 chhapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `10 30 7`, par code ka dry run karte hain.

[[visual:count-multiples-dry-run]]

| i | i % 7 | baad me count |
|---|---|---|
| 10 se 13 | 0 nahi | 0 |
| 14 | 0 | 1 |
| 15 se 20 | 0 nahi | 1 |
| 21 | 0 | 2 |
| 22 se 27 | 0 nahi | 2 |
| 28 | 0 | 3 |
| 29, 30 | 0 nahi | 3 |

Loop 21 rounds chalta hai, counter 3 baar badhta hai, aur 3 chhapta hai.

**Time complexity (samay) kya hai?** O(b − a): range ke har number ka ek round. Brute force ka multiples wala raasta O(b / k) hai.

**Space complexity kya hai?** O(1): bas `a`, `b`, `k`, `i` aur `count`.

**Dilchasp observations.**

- Bina loop ka ek formula bhi hai: `b / k − (a − 1) / k`, poore number ke division ke saath. `10 30 7` ke liye ye 4 − 1 = 3 hai. Ye 10^18 numbers ki range ke liye bhi jawab deta hai, jahan koi loop nahi chal sakta.
- Counter sirf tab badhta hai jab `if` true ho, isliye answer kabhi rounds ki ginti se zyada nahi hota.

**Aam galtiyan.**

- `i < b`, jo aakhri ticket chhod deta hai.
- `a` ki jagah 0 ya 1 se shuru karna.
- Aise start se `k` ki chhalaang jo multiple nahi hai.
- `i % k == 0` ki jagah `i / k == 0` likhna.
- `count` ko 1 se shuru karna.

> **Note:** Ginti wale problems me hamesha ek range test karo jiske dono kinaare multiples hon, aur ek jiska koi kinaara na ho. Ye alag alag bugs pakadte hain.

**Related problems.** `sum-of-squares-for` counter ki jagah chalte hue total ke saath 1 se `n` tak chalta hai. `smallest-and-largest-of-n` `n` values par chalta hai aur ek saath 2 results rakhta hai.

**Interview follow-up.** Agar `a` aur `b` 10^18 tak ho sakte hon to? Itna bada loop kabhi khatam nahi hota, isliye tumhe 64-bit numbers ke saath formula `b / k − (a − 1) / k` use karna hoga. Loop phir bhi kaam ka hai: chhoti ranges par use chala kar test karo ki tumhara formula sahi hai.

**`a` se `b` tak har number par `<=` ke saath loop chalao, jab `i % k == 0` ho tab gino, aur counter 0 se shuru karo.**
