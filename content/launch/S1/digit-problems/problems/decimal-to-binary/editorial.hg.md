## Samasya

**Ek poora number `n` padho, 0 se 10^18 tak. Use binary me chhapo, baayein se daayein, bina aage ke zeros ke. Number 0 `0` chhapta hai.**

```text
Input:  13
Output: 1101
```

Binary me har jagah apne daayein wali jagah se dugni keemat ki hai: 1, 2, 4, 8, 16, aur aage. Lesson ne digits dhoondhne ke 2 tareeke dikhaye. 2 se baar-baar bhaag aakhri digit pehle deta hai, jo bina arrays ke chhapne ke liye galat kram hai. Isliye hum doosra tareeka use karte hain: sabse badi jagah se shuru karo aur jagah 1 tak neeche chalo, har jagah par ek digit chhaapte hue.

## Samasya samjho

**Input.** Ek poora number `n`, Bhavani ki lamp line ka number. Starter ne use pehle se `n` naam ke 64-bit variable me padh liya hai.

- Kya `n` 0 ho sakta hai? **Haan.** Tab line ek bujha lamp dikhati hai: `0` chhapo.
- Kya `n` 10^18 ho sakta hai? **Haan.** Use 60 binary digits chahiye, kyunki 2^59 ≤ 10^18 < 2^60.
- Kya `n` ek `int` me aata hai? **Nahi.** `long long` ya `long` use karo.
- Kya binary digit 0 ya 1 ke alaawa kuch ho sakta hai? **Nahi.** Har jagah par digit ye hai ki wo jagah bache hue me kitni baar aati hai, aur wo kabhi 2 ya zyada nahi hota.

**Output.** `0` aur `1` ki ek line. Pehla character `1` hai, sirf number 0 ko chhodkar.

**Process.** 2 ki wo sabse badi power dhoondho jo `n` se zyada na ho; use `p` kaho. Phir jab tak `p > 0`, dohraao: `n / p` chhapo, baaki `n % p` rakho, aur `p` ko aadha karo.

> **Note:** `n` ko binary me likhna use 2 ki alag-alag powers ke jod ki tarah likhna hai. 13 = 8 + 4 + 1, isliye jagah 8, 4 aur 1 jalti hain, aur jagah 2 bujhi hai: `1101`.

## Hal tak pahuncho

Chalo kuch lamp lines haath se jalaate hain.

**Udaharan 1:** `13` → `1101`

Kyun ye example? Ye pehla sample hai aur lesson ka apna udaharan. 2 ki wo sabse badi power jo 13 se zyada nahi, 8 hai. 13 / 8 = 1, baaki 5. 5 / 4 = 1, baaki 1. 1 / 2 = 0, baaki 1. 1 / 1 = 1, baaki 0.

**Udaharan 2:** `64` → `1000000`

Kyun ye example? Ye doosra sample hai. 64 2 ki power hai, isliye pehle digit ke baad `n` pehle se 0 hai. Par 6 aur jagahein abhi baaki hain, aur har ek ko apna `0` chahiye. Jo loop `n` ke 0 hone par ruk jaaye wo sirf `1` chhapega.

**Udaharan 3:** `0` → `0`

Kyun ye example? Ye khaas case hai. Sabse badi jagah ki khoj `p` ko kabhi dugna nahi karti, isliye `p` 1 rehta hai. Phir chhapne wala loop ek baar chalta hai: 0 / 1 = 0. Ek `0` chhapta hai, jo bilkul sahi hai.

**Udaharan 4:** `1000000000000000000` → 60 digits ki ek line

Kyun ye example? Ye sabse bada input hai. Sabse badi jagah 2^59 hai, lagbhag 5.8 · 10^17. Ise 64-bit `n` aur `p` chahiye. Ye itna lamba bhi hai ki digits ke kram me koi bhi chook turant dikhti hai.

**Observations.**

- Binary digits ki ginti utni hai jitni baar tum `p` ko `n` se aage jaane se pehle dugna kar sako, plus 1.
- Har digit 0 ya 1 hai, kyunki baaki `n % p` hamesha `p` se kam hai, aur `p` agli jagah ka dugna hai.
- Loop ko jagahein ginni chahiye, `n` ko nahi dekhna. Jagahein tabhi khatam hoti hain jab `p` 0 par pahunchta hai.

### Brute force

Remainders lo aur ek text banao, har naye digit ko aage rakhte hue:

```text
IF n == 0: PRINT "0"
text ← ""
WHILE n > 0:
    text ← (n mod 2) + text
    n ← n / 2
PRINT text
```

Ye lesson wala baar-baar bhaag hai. Har digit ko text ke aage rakhne se kram theek ho jaata hai. Hamara test tool ise checker ki tarah use karta hai. Par isme badhta hua text chahiye, aur lesson ne aisa tareeka maanga jo turant chhaape, sirf numbers ke saath.

### Optimal

```text
READ n              (64-bit)
p ← 1
WHILE p ≤ n / 2:
    p ← p × 2
WHILE p > 0:
    PRINT n / p     (no space, no new line)
    n ← n mod p
    p ← p / 2
PRINT new line
```

Pehla loop pehli jagah dhoondhta hai. Doosra loop wahan se 1 tak har jagah jaata hai, isliye har digit, har 0 ko milakar, ek baar chhapta hai.

**`p * 2 <= n` ki jagah `p <= n / 2` kyun?** Dono ka matlab ek hi hai. Par `p * 2` ek naya, bada number hai, aur agar `n` 64-bit seema ke paas hota to wo overflow hokar negative ho sakta tha. `n / 2` sirf chhota number banata hai, isliye wo kabhi overflow nahi hota. Yahan 10^18 seema se bahut neeche hai, par ye acchi aadat hai.

**Ek galat mod: remainders turant chhapna.** `n % 2` aakhri binary digit hai, isliye use pehle chhapna number ko ulta likhta hai. 13 `1011` deta hai. Digits sahi hain par kram nahi, aur judge poori line milata hai.

**Ek aur galat mod: doosre loop me `while (n > 0)`.** 13 ke liye ye chalta hai, kyunki aakhri jagah ko 1 milta hai. 64 ke liye ye `1` chhapkar ruk jaata hai, kyunki pehle digit ke baad `n` 0 hai. 0 ke liye ye kuch bhi nahi chhapta.

> **Note:** Jo conversion har jagah ka ek digit chhapta hai use jagahon se chalna chahiye. Poochho "Kya maine 1 tak har jagah chhaap di?", na ki "Kya `n` me kuch bacha hai?"

## Code likho

Submit se pehle ye check karo:

- Kya `n` aur `p` dono `long long` (C, C++) ya `long` (Java) hain?
- Kya `p` 1 se shuru hota hai, taaki 0 `0` chhaape?
- Kya khoj ki condition `p <= n / 2` hai?
- Kya chhapne wala loop `p > 0` se chalta hai?
- Kya har digit bina space aur bina nayi line ke chhapta hai, aur line aakhir me ek baar khatam hoti hai?
- Kya pehla chhapa digit sabse badi jagah se aata hai?

[[code-tabs]]

JavaScript me code `BigInt` use karta hai, kyunki 10^18 `Number` ki sahi range se aage hai. `process.stdout.write` nayi line shuru kiye bina digit chhapta hai, C++ ke `cout << d` ki tarah.

## Jaancho aur seekho

Chalo code ko pehle sample, `13`, par dry-run karte hain.

[[visual:binary-dry-run]]

Pehle `p` 2, 4 aur 8 tak dugna hota hai. Wo 8 par rukta hai, kyunki 8 ≤ 13 / 2 = 6 false hai. Phir:

| Round | p | pehle n | digit n / p | baad me n |
|---|---|---|---|---|
| 1 | 8 | 13 | 1 | 5 |
| 2 | 4 | 5 | 1 | 1 |
| 3 | 2 | 1 | 0 | 1 |
| 4 | 1 | 1 | 1 | 0 |

Ab `p` 0 ho jaata hai aur loop rukta hai. Line `1101` padhti hai. Jaancho: 8 + 4 + 0 + 1 = 13.

**Time complexity (samay) kya hai?** O(b), jahan `b` binary digits ki ginti hai: `p` dhoondhne me zyada se zyada 60 round, aur chhapne me zyada se zyada 60. Ye bahut chhota hai.

**Space complexity kya hai?** O(1): bas `n`, `p` aur digit. Kuch store nahi hota, kyunki har digit pata chalte hi chhap jaata hai.

**Dilchasp observations.**

- 2 ki power ek `1` ke baad zeros hai, aur 2 ki power se ek kam saare ones hai. 1024 `10000000000` hai, aur 1023 `1111111111` hai. Tests dono use karte hain.
- Sabse bada `int`, 2147483647, 31 ones hai. Isiliye 32-bit `int` 2^31 − 1 tak ke numbers rakhta hai: ek bit sign ke liye rakha jaata hai.
- Yahi 2 loops kisi bhi base ke liye chalte hain, 2 ki jagah wo base rakhkar. Agla problem ye 8 ke liye karta hai.

**Aam galtiyan.**

- Remainders usi kram me chhapna jisme wo aate hain, jisse binary ulta ho jaata hai.
- `n` ke 0 hone par rukna, jisse aakhir ke zeros kho jaate hain.
- `n` = 0 ke liye kuch na chhapna.
- Har digit ke baad space ya nayi line chhapna.
- `n` ko `int` me padhna.
- `p` ko 0 se shuru karna, jisse wo kabhi nahi badhta aur program 0 se bhaag deta hai.

> **Note:** Binary me badalte waqt hamesha 2 ki ek power test karo. Ye wo case hai jisme aakhir me sabse zyada zeros hote hain, aur ye jaldi rukne wale loop ko pakadta hai.

**Related problems.** `armstrong-number-check` bhi loop me guna karke powers banata hai. `decimal-to-octal` bilkul yahi 2 loops use karta hai, 2 ki jagah 8 ke saath.

**Interview follow-up.** Binary roop chhape bina usme `1` kitne hain, kaise gino? Wahi loops use karo par chhapne ki jagah `n / p` ko ek counter me jodo. Phir poochho: kya tum ye baar-baar `n % 2` se kar sakte ho, jahan digits ka kram ab maayne nahi rakhta?

**`p <= n / 2` tak dugna karke 2 ki sabse badi power dhoondho, phir `p > 0` tak `n / p` chhapo, `n % p` rakho aur `p` aadha karo; tab 0 bina extra code ke `0` chhapta hai.**
