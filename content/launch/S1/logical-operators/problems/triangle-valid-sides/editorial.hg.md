## Samasya

**3 pole lambaiyan `a`, `b`, `c` (har ek 1 se 2·10^9 tak). Agar `a + b > c`, `a + c > b` aur `b + c > a` teeno true hain to `YES` chhapo, warna `NO` chhapo.**

```text
Input:  3 4 5
Output: YES
```

Is chapter ka ye pehla problem hai jahan ek jawab ke liye **ek saath 3 conditions** chahiye. Pichhle chapter me aap 3 nested `if` likhte. Ab ek `&&` chain wahi baat ek line me keh deti hai. Numbers me ek chupa hua jaal bhi hai: 2 lambaiyon ka sum `int` me fit nahi hota.

## Samasya samjho

**Input.** Ek line me 3 poore numbers. Starter ne unhe pehle se `long long` (C, C++) ya `long` (Java) variables me padh liya hai.

- Kya poles ka order matter karta hai? **Nahi.** Sabse lamba pole `a`, `b` ya `c` koi bhi ho sakta hai. Isi liye hum saari 3 jodiyan check karte hain.
- Agar 2 poles milkar bilkul teesre ke barabar hon to? Jaise `2 3 5`. 2 chhote poles lambe wale ke dono siron tak bas pahunchte hain. Frame ek line par sapaat pada rehta hai. Rule kehta hai "se lamba", isliye jawab `NO` hai.
- Kya koi sum `int` ki limit paar kar sakta hai? **Haan.** Har lambai `int` me fit hoti hai, par 2·10^9 + 2·10^9 = 4·10^9, aur `int` 2147483647 par ruk jaata hai.
- Kya saare 3 poles barabar ho sakte hain? **Haan.** `7 7 7` ek achha triangle hai.

**Output.** Ek line par ek shabd: `YES` ya `NO`.

**Process.** Har jodi ka sum nikalo, use teesre pole se compare karo, aur `YES` tabhi bolo jab har comparison true ho.

> **Note:** "Ye sab sach hone chahiye" `&&` ka ishaara hai. Agar ek bhi check false ho, `&&` false deta hai. Rule ko zor se padho: "ye **aur** ye **aur** ye". Har "aur" `&&` ban jaata hai.

## Hal tak pahuncho

Chalo kuch frames haath se try karte hain.

**Udaharan 1:** `3 4 5` → `YES`

Kyun ye example? Ye pehla sample hai. 3 + 4 = 7 > 5, 3 + 5 = 8 > 4, 4 + 5 = 9 > 3. Saare 3 checks true hain, isliye poora `&&` true hai.

**Udaharan 2:** `2 3 7` → `NO`

Kyun ye example? Ye doosra sample hai. 2 + 3 = 5, aur 5, 7 se zyada nahi hai. Baaki 2 checks true hain, par `&&` ko false banane ke liye ek false check kaafi hai. Short-circuit ki wajah se C++ aur Java wahin ruk jaate hain aur baaki checks dekhte hi nahi.

**Udaharan 3:** `10 1 2` → `NO`

Kyun ye example? Yahan lamba pole pehle aata hai. `a + b > c` matlab 11 > 2, true. Par `b + c > a` matlab 3 > 10, false. Jo program sirf `a + b > c` check karta hai wo yahan `YES` bolta hai. Isi liye humein saare 3 checks chahiye, sirf ek nahi.

**Udaharan 4:** `2000000000 2000000000 1` → `YES`

Kyun ye example? Ye asli triangle hai, bahut lamba aur patla. Par `int` me 2·10^9 + 2·10^9 bahut bada hai. Wo ghoomkar -294967296 ban jaata hai, jo 1 se zyada nahi hai. `int` wala program `NO` chhapta hai. 64 bits me sum 4000000000 hai aur jawab `YES` hai.

**Observations.**

- Bilkul 3 jodiyan hain: (a, b), (a, c) aur (b, c). Har jodi ko us pole se compare karte hain jo bacha hai.
- Comparison `>` hai, kabhi `>=` nahi. Barabar matlab sapaat.
- Sirf sabse lambe pole wala check fail ho sakta hai. Baaki 2 hamesha true hain, kyunki lamba pole plus kuch bhi, chhote pole se bada hota hai.

### Brute force

Pehle 3 lambaiyon ko order me rakho. Phir sirf sabse lamba pole matter karta hai:

```text
READ a, b, c
SORT them into s0 <= s1 <= s2
IF s0 + s1 > s2:
    PRINT "YES"
ELSE:
    PRINT "NO"
```

Ye sahi hai, aur aakhri observation use karta hai. Par sorting ek tool hai jo aap baad me milenge, aur ye problem ki zaroorat se zyada kaam hai. Ye rule ko chupa bhi deta hai. Padhne wala ek check dekhta hai aur use sochna padta hai ki wo kaafi kyun hai.

### Optimal

Rule ko bilkul waise likho jaise statement kehta hai:

```text
READ a, b, c          (64-bit)
ok ← (a + b > c) AND (a + c > b) AND (b + c > a)
IF ok:
    PRINT "YES"
ELSE:
    PRINT "NO"
```

`3 4 5` par ok true hai aur hum `YES` chhapte hain. `2 3 7` par pehla check hi false hai, isliye ok false hai aur hum `NO` chhapte hain.

**Ek galat mod: `int` sums.** Java me agar `a`, `b` aur `c` `int` hain, to `a + b` bhi `int` me hi nikalta hai. Result sirf isliye bada nahi ho jaata ki aap use kisi cheez se compare kar rahe ho. `2000000000 2000000000 1` ke liye sum ghoomkar negative ban jaata hai aur program `NO` chhapta hai. Fix ye hai ki lambaiyan `long` me rakho, taaki har sum 64 bits me ho. C++ me `int` wala yahi code aur bura hai: overflow undefined behaviour hai, aur program kuch bhi kar sakta hai.

> **Note:** `a + b` ka type `a` aur `b` ke types se aata hai, is se nahi ki result kahan jaata hai. Agar inputs 2·10^9 tak ho sakte hain aur aap unme se 2 jodte ho, to inputs ko shuru se `long long` / `long` me rakho.

**Ek aur galat mod: `>=`.** `a + b >= c` `1 2 3` ko andar aane deta hai. Poles sapaat pade hain, par program `YES` bolta hai. `>=` ke saath dono samples pass ho jaate hain, kyunki koi bhi sapaat nahi hai. Sirf bilkul barabar sum wala test ise pakadta hai.

## Code likho

Submit se pehle ye check karo:

- Kya lambaiyan `long long` (C, C++) ya `long` (Java) hain? C me kya format `%lld` hai?
- Kya 3 checks hain, har jodi ke liye ek?
- Kya har check `>` hai, `>=` nahi?
- Kya 3 checks `&&` se jude hain, `||` se nahi?
- Kya aap `YES` aur `NO` capital letters me chhapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `3 4 5` par dry-run karte hain.

[[visual:triangle-dry-run]]

| Step | a | b | c | ab | ac | bc | ok |
|---|---|---|---|---|---|---|---|
| read | 3 | 4 | 5 | – | – | – | – |
| sums | 3 | 4 | 5 | 7 | 8 | 9 | – |
| check | 3 | 4 | 5 | 7 | 8 | 9 | true |

Phir `YES` chhapta hai.

**Time complexity (samay) kya hai?** O(1). 3 additions aur zyada se zyada 3 comparisons. Brute force bhi O(1) hai, kyunki 3 numbers sort karna ek fixed kaam hai.

**Space complexity kya hai?** O(1): 3 lambaiyan, 3 sums aur ek flag.

**Dilchasp observations.**

- JavaScript me `Number` 2^53 − 1 tak exact hai, isliye wahan 4·10^9 ka sum safe hai. Python me poore numbers kabhi overflow nahi hote.
- Agar aapko pata ho ki `c` sabse lamba pole hai, to ek check kaafi hai. Statement ye wada nahi karta, isliye hum saare 3 check karte hain.
- Short-circuit kaam bachata hai: `2 3 7` me pehla check false hai, aur baaki 2 kabhi nikalte hi nahi.

**Aam galtiyan.**

- `int` lambaiyan, jisse bada sum ghoomkar negative ban jaata hai.
- Sirf 1 check, `a + b > c`, jaise `c` hamesha sabse lamba ho.
- `>` ki jagah `>=`, jisse sapaat frame triangle gina jaata hai.
- `&&` ki jagah `||`, jisse `YES` ke liye 1 true check kaafi ho jaata hai.

> **Note:** Kai hisson wale rule ke liye ek aisa input test karo jahan har hissa akela false ho. Yahan iska matlab ek case jahan sirf `a + b > c` fail ho, ek jahan sirf `a + c > b` fail ho, aur ek jahan sirf `b + c > a` fail ho.

**Related problems.** `leap-year-rule` `&&` aur `||` ko milata hai aur brackets maangta hai. `scholarship-eligible` me pass hone ke 2 raaste hain, har ek ka apna `&&` hissa.

**Interview follow-up.** Ye bhi kaise chhapoge ki triangle kis tarah ka hai: saari sides barabar, 2 barabar, ya koi barabar nahi? Pehle check karoge ki triangle hai, phir `YES` branch ke andar sides ko `==` aur `&&` se compare karoge. Agle chapter ke `else if` ke saath ye ek saaf chain ban jaata hai.

**Saare 3 jodi checks, `&&` se jude, 64-bit numbers me.**
