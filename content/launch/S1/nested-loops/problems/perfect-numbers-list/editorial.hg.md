## Samasya

**Nandita ke maths club ko 1 se `n` tak (1 ≤ n ≤ 50000) ka har perfect number chahiye. Number perfect hai jab wo khud ko chhodkar apne divisors ke sum ke barabar ho. Unhe ek line me spaces ke saath chhapo, ya `NONE`. Bahar wala loop numbers par chalta hai, aur andar wala loop divisors ko jodiyon me jodta hai.**

```text
Input:  30
Output: 6 28
```

For-loop chapter me aapne check kiya tha ki 1 number perfect hai ya nahi. Ab wo check ek bade loop ki body ban jaata hai, aur andar wala loop tez hona chahiye, kyunki wo `n` tak ke har number ke liye ek baar chalta hai.

## Samasya samjho

**Input.** 1 poora number `n`, aapke liye pehle se padha hua.

- Kya 1 perfect hai? **Nahi.** 1 ka akela divisor 1 khud hai, to uske baaki divisors ka sum 0 hai. Isiliye bahar wala loop 2 se shuru hota hai.
- Kaunse divisors ginte hain? `x` khud ko chhodkar saare. 28 ke liye wo 1, 2, 4, 7 aur 14 hain, aur unka sum 28 hai.
- 50000 tak kitne perfect numbers hain? Sirf 4: 6, 28, 496 aur 8128. Agla bahut door hai, 33550336 par.
- Line kaisi dikhni chahiye? Numbers badhte kram me, beech me 1 space. Agar ek bhi nahi, to shabd `NONE`.

**Output.** 1 line.

> **Note:** Kyunki jawab itne kam milte hain, galat program aksar `NONE` chhapkar bhi "theek" lag sakta hai. Bharosa karne se pehle check karo ki `30` sach me `6 28` deta hai.

## Hal tak pahuncho

Divisors jodiyon me aate hain. Agar `d`, `x` ko divide karta hai, to `x / d` bhi karta hai, aur in 2 me se ek zyada se zyada √x hai. To humein `d` sirf tab tak try karna hai jab tak `d × d ≤ x`, aur har baar dono saathi jodne hain.

**Udaharan 1:** `30` → `6 28`

Kyun ye example? Ye pehla sample hai, 2 perfect numbers ke saath. 28 ke liye `d = 2` se jodi 2 aur 14 milti hai, aur `d = 4` se jodi 4 aur 7. 1 ke saath milakar sum 1 + 2 + 14 + 4 + 7 = 28 hai.

**Udaharan 2:** `5` → `NONE`

Kyun ye example? Ye doosra sample hai. 5 tak koi number perfect nahi, to program ko `NONE` chhapna chahiye, khaali line nahi.

**Udaharan 3:** `36` → `6 28`

Kyun ye example? 36 ek square hai. Uska divisor 6, 36 / 6 = 6 ke saath jodi banata hai, yaani wahi number, to use sirf ek baar jodna hai. Sahi sum 1 + 2 + 18 + 3 + 12 + 4 + 9 + 6 = 55 hai.

**Udaharan 4:** `50000` → `6 28 496 8128`

Kyun ye example? Ye sabse bada input hai, to ye speed check karta hai. Ye us program ko bhi pakadta hai jo `x` khud ko jod deta hai: aisa program ek bhi perfect number nahi paata.

| x | Mili divisor jodiyan | x ke bina sum | Perfect? |
|---|---|---|---|
| 6 | 1; 2 aur 3 | 6 | haan |
| 12 | 1; 2 aur 6; 3 aur 4 | 16 | nahi |
| 16 | 1; 2 aur 8; 4 ek baar | 15 | nahi |
| 28 | 1; 2 aur 14; 4 aur 7 | 28 | haan |

**Observations.**

- 1 hamesha `x` ko divide karta hai, par uska saathi `x` khud hai, jise jodna nahi hai. Isliye hum total 1 se aur loop `d = 2` se shuru karte hain.
- Square me beech wala divisor khud ka saathi hota hai. Use 2 baar jodne se sum bahut bada ho jaata hai.
- Total abhi wale `x` ka hai, isliye wo har `x` ke liye, bahar wale loop ke andar, reset hota hai.

### Brute force

1 se `x − 1` tak har `d` try karo aur jo `x` ko divide karein unhe jodo.

```text
READ n
FOR x FROM 2 TO n:
    total ← 0
    FOR d FROM 1 TO x − 1:
        IF x MOD d = 0 THEN total ← total + d
    IF total = x THEN print x
IF nothing was printed THEN PRINT "NONE"
```

Ye sabse seedha tareeka hai, aur ispar bharosa karna aasaan hai. Par andar wala loop lagbhag `x` baar chalta hai, to kul milakar lagbhag `n × n / 2` baar. `n = 50000` ke liye ye lagbhag 1.25 × 10^9 steps hain, bahut zyada dheema.

### Optimal

Jodiyan use karo.

```text
READ n
count ← 0
FOR x FROM 2 TO n:
    total ← 1                              (reset for every x; 1 always divides)
    FOR d FROM 2 WHILE d × d ≤ x:
        IF x MOD d = 0 THEN
            total ← total + d
            IF d ≠ x / d THEN total ← total + x / d
    IF total = x THEN
        IF count > 0 THEN print " "
        print x;  count ← count + 1
IF count = 0 THEN print "NONE"
end the line
```

Ab andar wala loop lagbhag √x baar chalta hai, to `n = 50000` ke liye poora kaam lagbhag 7.5 × 10^6 steps hai.

**Ek galat mod: `d` ko 1 se shuru karna.** Har divisor 1 se try karna natural lagta hai. Par jodiyon ke saath `d = 1` apna saathi `x / 1 = x` laata hai, aur `x` ko jodna nahi hai. Tab total hamesha `x` se zyada hota hai, aur program har input par `NONE` chhapta hai.

**Ek chhupa jaal: square root 2 baar jodna.** Agar aap check `d ≠ x / d` bhool jao, to 16 ka sum 15 ki jagah 1 + 2 + 8 + 4 + 4 = 19 aata hai. Is range me ye galti chhapi list ko kabhi nahi badalti, kyunki koi square perfect hone ke itna paas nahi hai. Par sums galat hain, aur wahi code aisi problem me fail hoga jo sums chhapti hai. Check phir bhi likho.

> **Note:** Pehle number ko chhodkar har number se pehle space dene par `6 28` aata hai, shuru me koi space nahi. Chhape gaye numbers ka `count` batata hai ki space kab chhapna hai aur `NONE` kab.

## Code likho

Submit karne se pehle ye check karo:

- Kya bahar wala loop 2 se shuru hota hai?
- Kya `total = 1` bahar wale loop ke andar, andar wale loop se pehle hai?
- Kya andar wala loop `d = 2` se shuru hokar `d * d <= x` use karta hai?
- Kya aap `x / d` sirf tab jodte ho jab wo `d` ke barabar na ho?
- Kya numbers ke beech space hai, par pehle se pehle nahi?
- Kya `30`, `5` aur `36` par `6 28`, `NONE` aur `6 28` chhapta hai?

Lists ke bina program har perfect number milte hi chhap deta hai. Java code line ko ek `StringBuilder` me jama karke ek baar chhapta hai.

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `30` par code ka dry run karte hain.

[[visual:perfect-numbers-dry-run]]

| x | total | total = x? | Ab tak chhapa |
|---|---|---|---|
| 2 se 5 | x se kam | nahi | kuch nahi |
| 6 | 6 | haan | 6 |
| 7 se 27 | x ke barabar nahi | nahi | 6 |
| 28 | 28 | haan | 6 28 |
| 29, 30 | 1 aur 42 | nahi | 6 28 |

Program `6 28` chhapta hai.

**Time complexity (samay) kya hai?** Bahar wala loop lagbhag `n` baar chalta hai, aur andar wala lagbhag √x baar. To kul lagbhag `n √n` hai, yaani O(n √n). `n = 50000` ke liye ye lagbhag 7.5 × 10^6 steps hain. Brute force O(n²) hai.

**Space complexity kya hai?** O(1): `n`, `x`, `d`, total aur count.

**Dilchasp observations.**

- Yahan ke saare 4 perfect numbers even hain, aur har ek 2 ki ek power guna ek prime hai: 6 = 2 × 3, 28 = 4 × 7, 496 = 16 × 31, 8128 = 64 × 127.
- Koi nahi jaanta ki odd perfect number hota hai ya nahi. Aaj tak ek bhi nahi mila.

**Aam galtiyan.**

- `x` khud ko jodna, aksar jodiyon ke saath `d` ko 1 se shuru karke.
- Total ko bahar wale loop se pehle ek baar set karna, to wo badhta hi rehta hai.
- Bahar wala loop 1 se shuru karna, jo 1 ko perfect chhap deta hai.
- `n` 6 se kam ho to `NONE` ki jagah kuch na chhapna.

> **Note:** Jab koi galti kisi range me final output badal hi nahi sakti, to tests use pakad nahi sakte. Andar wale sum ko kuch numbers par alag se check karo, jaise 12, 16 aur 28, taaki pakka ho ki wo sahi hai.

**Related problems.** `perfect-number-check` ek akela number test karta hai. `count-divisors-fast` wahi divisor jodiyan jodne ki jagah ginne ke liye use karta hai. `primes-count-trial` me `break` ke saath wahi bahar-aur-andar wali shakal hai.

**Interview follow-up.** Iski jagah "abundant" numbers kaise chhapoge, jinka divisor sum number se bada ho? `total == x` ko `total > x` kar do. Ab square root wala check maayne rakhta hai: uske bina 16 galti se abundant lagega, kyunki 19, 16 se zyada hai.

**Har `x` ke liye total 1 par reset karo, `d * d <= x` tak divisors jodiyon me jodo, square root ek baar gino, aur `x` khud kabhi mat jodo.**
