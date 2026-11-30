## Samasya

**Dibba `i` me `i` murukku hain, `i` 1 se `n` tak (n ≤ 3000). 2 alag dibbe `i < j` chunne ke wo tareeke gino jinka total `i + j`, `k` bachche barabar baant sakein, yaani `(i + j) % k == 0`.**

```text
Input:  5 3
Output: 4
```

Pichhli problem ne har jodi `i < j` chhapi thi. Ye problem jodiyon ke usi triangle se guzarti hai, par sirf test pass karne wali jodiyan ginti hai. Ye lesson ka ek purana jaal bhi wapas laati hai: counter kahan reset hota hai.

## Samasya samjho

**Input.** 2 poore numbers `n` aur `k`, aapke liye pehle se padhe hue.

- Kya ek dibba khud ke saath jodi bana sakta hai? **Nahi.** `k = 3` ke liye dibbe 3 aur 3 se 6 banega, par ek hi dibba 2 baar nahi diya ja sakta.
- Kya `2, 4` aur `4, 2` alag hain? **Nahi.** Ye ek hi choice hai, ek baar gini jaati hai.
- Agar `k = 1` ho to? Har total 1 se divisible hai, to har jodi ginti hai: `n × (n − 1) / 2`.
- Agar `k` bahut bada ho to? Sabse bada total `(n − 1) + n = 2n − 1` hai. Agar `k` usse bada hai, to kuch nahi chalta aur jawab 0 hai.
- Jawab kitna bada ho sakta hai? Zyada se zyada `3000 × 2999 / 2 = 4498500`, jo `int` me aa jaata hai.

**Output.** Ek number: ginti.

> **Note:** Test ko `(i + j) % k == 0` likho, brackets ke saath. `%`, `+` se pehle hota hai, to `i + j % k` ka matlab hai `i + (j % k)`, jo alag number hai.

## Hal tak pahuncho

2 alag dibbon ki jodiyan bilkul lesson wala triangle hain: `i` 1 se `n` tak, aur har `i` ke liye `j`, `i + 1` se `n` tak. Har jodi ke liye hum ek sawaal poochhte hain aur jawab haan ho to counter me 1 jodte hain.

**Udaharan 1:** `5 3` → `4`

Kyun ye example? Ye pehla sample hai. 10 jodiyon me se 4 ka total 3 se divisible hai: `1 2`, `1 5`, `2 4` aur `4 5`. Dibbe 3 aur 3 se bhi 6 banta, par wo jodi nahi hain.

**Udaharan 2:** `4 1` → `6`

Kyun ye example? Ye doosra sample hai. `k = 1` ke saath har jodi chalti hai, to jawab bas jodiyon ki ginti hai, `4 × 3 / 2`. Ye check karta hai ki triangle loop har jodi par bilkul ek baar jaata hai.

**Udaharan 3:** `9 5` → `8`

Kyun ye example? `1 + 4 = 5`, par na 1 aur na 4, 5 ka multiple hai. `i % k + j % k == 0` jaisa test is jodi ko chhod deta hai, kyunki remainders 1 aur 4 jodkar 5 bante hain, 0 nahi.

**Udaharan 4:** `3000 5999` → `1`

Kyun ye example? `k = 2n − 1`, to sirf sabse badi jodi, `2999 3000`, chalti hai. Loops ko `<=` ke saath poora `n` tak jaana chahiye.

| n k | Achhi jodiyan | Ginti |
|---|---|---|
| 5 3 | 1 2, 1 5, 2 4, 4 5 | 4 |
| 4 1 | saari 6 jodiyan | 6 |
| 9 5 | 1 4, 1 9, 2 3, 2 8, 3 7, 4 6, 6 9, 7 8 | 8 |
| 3000 5999 | 2999 3000 | 1 |

**Observations.**

- Andar wale loop ki shuruaat, `i + 1`, hi dibbe ko khud se jodi banane se rokti hai aur double ginti rokti hai.
- Counter ko dono loops ke bahar rehna chahiye. Wo triangle ki har row se jawab jama karta hai.
- Kaam zyada se zyada lagbhag 4.5 × 10^6 checks hai. Ye Python me bhi theek hai.

### Brute force

Pehli koshish aksar poora square chalti hai: `j` bhi 1 se `n` tak. Tab har jodi 2 baar dikhti hai, `(i, j)` aur `(j, i)`, aur diagonal `(i, i)` bhi ghus aata hai. Hum ise theek kar sakte hain: `i = j` chhodo, gino, aur end me total aadha karo.

```text
READ n, k
ordered ← 0
FOR i FROM 1 TO n:
    FOR j FROM 1 TO n:
        IF i ≠ j AND (i + j) MOD k = 0 THEN ordered ← ordered + 1
PRINT ordered / 2
```

Ye sahi hai, aur asli jawab check karne ka achha tareeka hai. Par ye dugna kaam karta hai, aur isme galti ki 2 extra jagah hain: `i ≠ j` bhool jaana, ya `/ 2` bhool jaana.

### Optimal

```text
READ n, k
count ← 0                             (once, before both loops)
FOR i FROM 1 TO n:
    FOR j FROM i + 1 TO n:            (each pair once, never i with i)
        IF (i + j) MOD k = 0 THEN count ← count + 1
PRINT count                           (once, after both loops)
```

**Ek galat mod: bahar wale loop ke andar reset.** Bahar wale loop ke upar, andar wale loop ki shuruaat ke paas, `count = 0` likhna saaf lagta hai. Par ab wo line har row me ek baar chalti hai, aur har row pichhli rows ko mita deti hai. Loops ke baad sirf aakhri row bachti hai, `i = n`, aur us row me koi `j` hai hi nahi. To program hamesha 0 chhapta hai.

**Ek aur galat mod: remainders jodna.** `i % k + j % k == 0` sunne me "remainders cancel ho gaye" jaisa lagta hai, par 2 remainders kabhi negative nahi hote, to unka sum tabhi 0 hai jab dono 0 hon. Sahi idea hota `(i % k + j % k) % k == 0`, aur sabse aasaan hai `(i + j) % k == 0`.

> **Note:** Kisi bhi counter ke liye achhi aadat: bolo wo kahan set hota hai, kahan badhta hai, aur kahan chhapta hai. Yahan wo loops se pehle ek baar set hota hai, andar wale loop me badhta hai, aur loops ke baad ek baar chhapta hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `count = 0` bahar wale loop se pehle hai, uske andar nahi?
- Kya andar wala loop `j = i + 1` se shuru hota hai?
- Kya test `(i + j) % k == 0` hai, brackets ke saath?
- Kya ginti dono loops ke baad ek baar chhapti hai, 0 hone par bhi?
- Kya `5 3` aur `4 1` par 4 aur 6 chhapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `5 3` par code ka dry run karte hain.

[[visual:boxes-dry-run]]

| i | Try kiye j | Totals | Achhe j | Row ke baad count |
|---|---|---|---|---|
| 1 | 2, 3, 4, 5 | 3, 4, 5, 6 | 2, 5 | 2 |
| 2 | 3, 4, 5 | 5, 6, 7 | 4 | 3 |
| 3 | 4, 5 | 7, 8 | koi nahi | 3 |
| 4 | 5 | 9 | 5 | 4 |
| 5 | kuch nahi | koi nahi | koi nahi | 4 |

Kul 4 + 3 + 2 + 1 + 0 = 10 jodiyan check hoti hain, aur 4 pass hoti hain.

**Time complexity (samay) kya hai?** Test `n × (n − 1) / 2` baar chalta hai: O(n²), zyada se zyada lagbhag 4.5 × 10^6. Brute force bhi O(n²) hai, lagbhag 2 guna kaam ke saath.

**Space complexity kya hai?** O(1): `n`, `k`, `i`, `j` aur counter.

**Dilchasp observations.**

- `k = 2` ke liye achhi jodiyan 2 odd dibbe ya 2 even dibbe hain, kyunki odd + odd aur even + even, even hote hain.
- Jab `k > 2n − 1` ho jaaye, to jawab `k` ke size par nahi tikta: wo hamesha 0 hai.

**Aam galtiyan.**

- `j` 1 se, jo har jodi 2 baar ginta hai aur `(i, i)` wali jodiyan jod deta hai.
- Bahar wale loop ke andar `count = 0`, jo yahan hamesha 0 deta hai.
- Brackets ke bina `i + j % k`.
- Sum ka remainder lene ki jagah remainders jodna.

> **Note:** `k = 1` wala test turant batata hai ki loop ka shape sahi hai ya nahi, kyunki jawab bilkul `n × (n − 1) / 2` hona chahiye.

**Related problems.** `list-all-pairs` jodiyon ka wahi triangle chhapta hai. `dice-pair-total` poore grid par jodiyan ginta hai, jahan kram maayne rakhta hai.

**Interview follow-up.** Agar `n` 10^6 hota to? O(n²) loops bahut zyada dheeme honge. Iski jagah dibbon ko unke remainder `i % k` se group karo: remainder `r` wala dibba remainder `(k − r) % k` wale har dibbe ke saath jodi banata hai. Groups ginne ke liye list chahiye, jo arrays chapter me aati hai.

**Triangle `j = i + 1 .. n` par chalo, brackets ke saath `(i + j) % k == 0` test karo, aur ek counter rakho jo loops se pehle set ho aur unke baad chhape.**
