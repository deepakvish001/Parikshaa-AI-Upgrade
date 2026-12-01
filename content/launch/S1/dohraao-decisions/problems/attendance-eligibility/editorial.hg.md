## Samasya

**Ek student ne `t` me se `a` classes attend ki, aur agar uske paas medical certificate hai to `f` 1 hai. Agar attendance kam se kam 75% hai, ya `f = 1` ke saath kam se kam 60% hai, to `ALLOWED` chhapo. Nahi to `DETAINED` chhapo.**

```text
Input:  13 20 1
Output: ALLOWED
```

Rule aasaan lagta hai, aur logic wala hissa sach me aasaan hai: andar aane ke 2 raaste, `||` se jude hue. Jaal hai shabd "percent". Hum me se zyadatar ka pehla idea hota hai `a / t * 100`, aur C++, Java aur C me ye line har us student ke liye toot jaati hai jisne 1 class bhi chhodi. Ye problem sirf poore numbers se percent check karne ke baare me hai, aur `&&` aur `||` ko sahi jagah lagane ke baare me.

## Samasya samjho

**Input.** Ek line me 3 poore numbers `a t f`. Starter ne unhe pehle se padh liya hai.

- Kya `a` 0 ho sakta hai? **Haan.** Jo student ek bhi class me nahi aaya uska 0% hai, aur wo certificate ke saath bhi `DETAINED` hai.
- Kya `a` `t` ke barabar ho sakta hai? **Haan.** Wo poori attendance hai, 100%, aur wo hamesha `ALLOWED` hai.
- Kya rounding hoti hai? **Nahi.** 200 me se 149 matlab 74.5%, aur 74.5% "kam se kam 75%" nahi hai.
- Kya theek 75% kaafi hai? **Haan.** "Kam se kam" me limit khud shaamil hai. Certificate ke saath theek 60% ke liye bhi yahi baat hai.
- Kya `f = 1` us student ki madad karta hai jiske paas pehle se 75% hai? Zaroorat hi nahi. Student dono tarah andar hai.

**Output.** Ek shabd: `ALLOWED` ya `DETAINED`, capital letters me.

**Process.** 2 true-ya-false baatein nikalo, "kam se kam 75%" aur "certificate aur kam se kam 60%". Agar koi bhi baat true hai to student andar hai.

> **Note:** "Kam se kam 75%" matlab `>=`, `>` nahi. Jab bhi statement "kam se kam" ya "zyada se zyada" kahe, limit ek kaagaz par likho aur theek usi value ko test karo.

## Hal tak pahuncho

Code se pehle, ye tay karte hain ki bina calculator ke "kam se kam 75%" kaise check karein. Attendance hai `a / t`. Humein chahiye `a / t >= 75 / 100`. Dono taraf positive hain, isliye hum dono taraf ko `100 * t` se guna kar sakte hain, aur comparison ki disha wahi rehti hai:

`a * 100 >= 75 * t`

Ab koi division nahi bacha, isliye na kuch round karna hai na kuch khona hai. 60% wala check bhi isi tarah `a * 100 >= 60 * t` ban jaata hai.

**Udaharan 1:** `13 20 1` → `ALLOWED`

Kyun ye example? Ye pehla sample hai. `13 * 100 = 1300` aur `75 * 20 = 1500`, isliye 75% wala check fail hota hai. Certificate hai, aur `60 * 20 = 1200`, isliye `1300 >= 1200` true hai. Student doosre raaste se andar hai.

**Udaharan 2:** `149 200 0` → `DETAINED`

Kyun ye example? Ye doosra sample hai, aur ye 74.5% hai. `14900 >= 15000` false hai. Certificate nahi hai. Jo code percent ko nazdeeki poore number tak round karta hai, use 75 milta hai aur wo galti se `ALLOWED` kehta hai.

**Udaharan 3:** `3 4 0` → `ALLOWED`

Kyun ye example? Ye theek 75% hai. `300 >= 300` true hai. `>=` ki jagah `>` wala code yahan `DETAINED` kehta hai.

**Udaharan 4:** `4 4 0` → `ALLOWED`

Kyun ye example? Poori attendance, bina certificate. Ye galat jagah lage brackets ko pakadta hai, jaisa neeche ek galat mod dikhata hai.

**Observations.**

- Dono checks poore numbers ke comparisons hain. Koi `double` nahi chahiye.
- 60% wale check ko dono hisse chahiye: `f == 1 && a * 100 >= 60 * t`.
- 2 raaste `||` se jude hain, kyunki koi ek bhi kaafi hai.
- Sabse bada product `100 * 1000000` hai, yaani 10^8. Ye `int` me fit hota hai, par starter `long long` use karta hai taaki limits kabhi badhein to bhi wahi code safe rahe.

### Brute force

Rule ko shabd-dar-shabd lo. Ek fraction type se (Python me `Fraction` hai) exact fraction `a / t` banao, aur use fractions 75/100 aur 60/100 se compare karo:

```text
share ← a / t as an exact fraction
allowed ← false
IF share >= 75/100: allowed ← true
IF f = 1 AND share >= 60/100: allowed ← true
PRINT "ALLOWED" if allowed, else "DETAINED"
```

Ye sahi hai, kyunki fraction type kabhi round nahi karta. Par ise ek library chahiye, aur C me aisa kuch nahi hai. Ye accha checker hai, likhne wala hal nahi.

### Optimal

```text
READ a, t, f
full    ← a * 100 >= 75 * t
medical ← f = 1 AND a * 100 >= 60 * t
IF full OR medical:
    PRINT "ALLOWED"
ELSE:
    PRINT "DETAINED"
```

**Ek galat mod: `a / t * 100`.** C++, Java aur C me 2 poore numbers ka `a / t` integer division hai. Kisi bhi `a < t` ke liye wo 0 hai. Isliye `13 / 20 * 100` banta hai `0 * 100`, yaani 0, aur lagbhag har student `DETAINED` ho jaata hai. Sirf poori attendance 100 deti hai. Sample 1 `DETAINED` chhapta hai.

> **Note:** `a * 100 / t >= 75` likhna sanyog se chal jaata hai, kyunki guna pehle hota hai aur decimals kaatne se koi number 75 jaisi poori limit ke paar nahi jaata. Par order ki ek adla-badli ise phir tod deti hai, aur 62.5% jaisi limit bhi ise todti hai. `a * 100 >= 75 * t` compare karna hamesha exact hai, kuch yaad rakhne ki zaroorat nahi.

**Ek aur galat mod: 2 limits ke charon taraf brackets.** `(a * 100 >= 75 * t || a * 100 >= 60 * t) && f == 1` likhna dono limits ko ek group me daal deta hai aur phir certificate maangta hai. Ab 100% wala bina certificate student `DETAINED` hai. `4 4 0` ke liye ye `DETAINED` chhapta hai.

**Teesra galat mod: certificate se pehle `||`.** `full || f == 1 || a * 100 >= 60 * t` likhna har certificate wale student ko andar aane deta hai, 0 classes ke saath bhi. Certificate aur 60% ek saath `&&` se jude hone chahiye.

Kya tumne dekha ki `full || f == 1 && a * 100 >= 60 * t`, bina kisi bracket ke, sahi hai? `&&` `||` se pehle hota hai, isliye iska matlab pehle se hi `full || (f == 1 && ...)` hai. Phir bhi brackets likho. Unka koi kharcha nahi aur wo tumhara matlab dikhate hain.

## Code likho

Submit se pehle ye check karo:

- Kya tum `a * 100` ko `75 * t` se compare karte ho, kahin bhi division ke bina?
- Kya dono limits ke liye `>=` use kiya?
- Kya certificate aur 60% wala check `&&` se jude hain?
- Kya 2 raaste `||` se jude hain?
- Kya tum `ALLOWED` aur `DETAINED` capital letters me chhapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `13 20 1`, par dry-run karte hain.

[[visual:attendance-dry-run]]

| Step | a | t | f | full | medical | ans |
|---|---|---|---|---|---|---|
| read | 13 | 20 | 1 | – | – | – |
| full | 13 | 20 | 1 | false | – | – |
| medical | 13 | 20 | 1 | false | true | – |
| decide | 13 | 20 | 1 | false | true | ALLOWED |

`full` false hai kyunki 1300, 1500 se kam hai. `medical` true hai kyunki `f` 1 hai aur 1300 kam se kam 1200 hai. `||` ke liye ek true kaafi hai, isliye `ALLOWED` chhapta hai.

**Time complexity (samay) kya hai?** O(1): har taraf 2 guna aur kuch comparisons, input kuch bhi ho. Brute force bhi O(1) hai, par wo fraction objects banata hai.

**Space complexity kya hai?** O(1): 3 numbers aur 2 `bool` boxes.

**Dilchasp observations.**

- Cross-multiply karne se koi bhi "kam se kam p%" `a * 100 >= p * t` ban jaata hai. Ye kisi bhi percent limit ke liye chalta hai, jab tak dono taraf positive hon.
- Yahi trick 2 fractions ko compare karti hai: `x1 / y1 >= x2 / y2` hai `x1 * y2 >= x2 * y1`, jab `y1` aur `y2` positive hon.
- Products tezi se badh sakte hain. `t` agar 10^9 tak hota, to `a * 100` 10^11 hota, jo `int` me fit nahi hota.

**Aam galtiyan.**

- `a / t * 100` likhna, jo har us student ke liye 0 hai jisne ek class chhodi.
- Jahan rule "kam se kam" kehta hai wahan `>` likhna.
- 2 limits ko ek group me rakhna aur phir certificate maangna.
- Certificate ko akele andar aane dena, 60% wale hisse ke bina.
- Compare karne se pehle percent ko round karna.

> **Note:** Exact limits test karo: `3 4 0` (theek 75%), `3 5 1` (certificate ke saath theek 60%) aur `3 5 0` (bina certificate 60%). Phir har limit se 1 class neeche test karo.

**Related problems.** `roman-digit-value` exact cases wala ek aur decision hai, is baar `switch` ke saath. `bank-interest-tiers` bhi paise ko limits se compare karta hai, jahan edge value band tay karti hai.

**Interview follow-up.** Agar college ye chhapna chahe ki 75% tak pahunchne ke liye student ko aur kitni classes attend karni hain, maan lo agli saari classes attend hon? Tumhe sabse chhota `x` chahiye jisme `(a + x) * 100 >= 75 * (t + x)`. Ise kaagaz par `x` ke liye solve karo, aur poore numbers ke saath ceiling division use karo.

**Percent check karne ke liye kabhi divide mat karo: `a * 100` ko `p * t` se compare karo, "kam se kam" ke liye `>=` lagao, aur andar aane ke har raaste ko `||` se jodo.**
