## Samasya

**Ek poora number `n` padho, 1 se 10^9 tak. Maan lo `k` uske digits ki ginti hai. Agar uske har digit ki power `k` ka jod `n` ke barabar hai to `YES` chhapo; warna `NO` chhapo.**

```text
Input:  1634
Output: YES
```

Ye lesson wala "khaas number" check hai. Isme digit loop do baar chahiye: ek baar digits ginne ke liye, aur ek baar powers jodne ke liye. Dono ke beech tumhe `n` ko bachana hai, kyunki digit loop apne number ko 0 bana deta hai. Aur power khud ek chhote loop se banti hai jo guna karta hai, `pow` se nahi.

## Samasya samjho

**Input.** Ek poora number `n`. Starter ne use pehle se `n` naam ke variable me padh liya hai.

- `k` kya hai? `n` ke digits ki ginti. 1634 ke liye `k` = 4.
- Kya har 1 digit wala number Armstrong number hai? **Haan.** `k` = 1 ke saath jod sirf wo digit hai, jo khud `n` hai.
- Kya `n` 10^9 ho sakta hai? **Haan.** Usme 10 digits hain: ek 1 aur 9 zeros. Total 1 hai, isliye jawab `NO` hai.
- Total kitna bada ho sakta hai? 999999999 ke liye ye 9 · 9^9 = 3486784401 hai. Ye 2147483647 se zyada hai, isliye total ko `long long` ya `long` chahiye.

**Output.** Ek shabd: `YES` ya `NO`, capital letters me.

**Process.** `n` ki ek copy ke digits gino taaki `k` mile. Phir nayi copy par har digit lo, uski power `k` banao, aur total me jodo. Aakhir me total ko `n` se milao.

> **Note:** Jab tak `k` pata na ho, tum koi power nahi jod sakte, aur `k` tabhi pata chalta hai jab tum har digit dekh lo. Isiliye kaam ko digits par 2 alag pass chahiye.

## Hal tak pahuncho

Chalo kuch numbers haath se jaanchte hain.

**Udaharan 1:** `1634` → `YES`

Kyun ye example? Ye pehla sample hai, 4 digits ke saath, isliye `k` = 4. 1^4 + 6^4 + 3^4 + 4^4 = 1 + 1296 + 81 + 256 = 1634. Ye dikhata hai ki power hamesha 3 nahi hoti.

**Udaharan 2:** `2024` → `NO`

Kyun ye example? Ye doosra sample hai. 16 + 0 + 16 + 256 = 288, jo 2024 se bahut door hai. Zyaadatar numbers aise hi hain: jawab `NO` hai. Saath hi, digit 0 0^4 = 0 jodta hai.

**Udaharan 3:** `5` → `YES`

Kyun ye example? 1 digit ke saath `k` = 1, aur 5^1 = 5. Har 1 digit wala number Armstrong number hai. Jo program hamesha cube karta hai use 125 milega aur wo `NO` kahega.

**Udaharan 4:** `999999999` → `NO`

Kyun ye example? Ye sabse bada total deta hai: 9 nines, har ek 9^9 = 387420489, isliye total 3486784401 hai. Har power `int` me aa jaati hai, par total nahi. Use 64-bit hona chahiye.

**Observations.**

- Armstrong numbers bahut kam hain. 10^9 tak sirf 31 hain, 1 se 912985153 tak.
- Har digit ki power zyada se zyada 9^10 hai, jo 64 bits me aaram se aati hai.
- Ek number ke har digit ke liye power `k` ek hi hai.
- Digit 0 kuch nahi jodta, aur digit 1 sirf 1 jodta hai.

### Brute force

Python number ko text maan sakta hai, to text ki lambai `k` hai, aur `**` power deta hai:

```text
READ n as text
k ← length of the text
total ← sum of (digit ** k) for each character
PRINT YES if total == n, else NO
```

Hamara test tool ise checker ki tarah use karta hai. Ye isliye chalta hai kyunki Python ke poore numbers bilkul sahi rehte hain. Par ye is chapter ke do hunar chhod deta hai: loop se digits ginna, aur guna karke power banana.

### Optimal

```text
READ n
t ← n, k ← 0
WHILE t > 0:  k ← k + 1,  t ← t / 10
t ← n, total ← 0            (64-bit)
WHILE t > 0:
    d ← t mod 10
    p ← 1
    REPEAT k times: p ← p × d
    total ← total + p
    t ← t / 10
PRINT YES if total == n, else NO
```

Andar wala loop `k` baar chalta hai, isliye `p` `d` × `d` × ... × `d` ban jaata hai, `d` ki `k` copies ke saath. Yahi `d` ki power `k` hai, sirf poore numbers se.

**Ek galat mod: hamesha cube karna.** Mashhoor udaharan 153 = 1 + 125 + 27 hai, cubes ke saath. "Digits ka cube karo" yaad rakhna aur kyun bhool jaana aasan hai. Par power digits ki ginti hai. 1634 ke liye cubes 1 + 216 + 27 + 64 = 308 dete hain, aur program ek asli Armstrong number ko `NO` kehta hai. 5 ko bhi `NO` milta hai.

**Ek aur galat mod: copy nahi.** Pehla loop `n = n / 10` se digits ginta hai. Uske baad `n` 0 hai. Tab doosre loop ke paas kaam karne ko kuch nahi, total 0 rehta hai, aur `total == n` 0 ko 0 se milata hai. Har number `YES` chhapta hai.

**`pow` kyun nahi?** `pow(d, k)` `double` ke saath kaam karta hai, ek aisa number type jisme fraction hota hai. Zyaadatar compilers par ye chhote cases me sahi jawab deta hai, par iska vaada nahi karta. Agar ye 125 ki jagah 124.99999 de, to `int` me cast karne par wo 124 ban jaata hai, aur check fail ho jaata hai. Guna wala loop hamesha bilkul sahi hai.

> **Note:** Jab ek hi number do baar chahiye, to copy par kaam karo. Digit loop hamesha apne variable ko 0 par khatam karta hai, isliye asli value kahin aur rehni chahiye.

## Code likho

Submit se pehle ye check karo:

- Kya ginne wala loop copy par chalta hai, `n` par nahi?
- Kya doosra pass `n` ki nayi copy se shuru hota hai?
- Kya har digit ke liye `p` 1 se shuru hota hai?
- Kya andar wala loop bilkul `k` baar chalta hai?
- Kya total `long long` (C, C++) ya `long` (Java) hai?
- Kya jawab capital letters me `YES` ya `NO` hai?

[[code-tabs]]

JavaScript me `n` zyada se zyada 10^9 hai aur total zyada se zyada lagbhag 3.5 · 10^9, isliye ek saada `Number` dono ko bilkul sahi rakhta hai. Digit hataane ke liye `Math.floor(t / 10)` use karo, kyunki akela `/` fraction deta hai.

## Jaancho aur seekho

Chalo code ko pehle sample, `1634`, par dry-run karte hain.

[[visual:armstrong-dry-run]]

Pass 1 4 digits ginta hai, isliye `k` = 4. Phir pass 2 nayi copy par kaam karta hai:

| Round | pehle t | d | p = d^4 | baad me total |
|---|---|---|---|---|
| 1 | 1634 | 4 | 256 | 256 |
| 2 | 163 | 3 | 81 | 337 |
| 3 | 16 | 6 | 1296 | 1633 |
| 4 | 1 | 1 | 1 | 1634 |

Ab `t` 0 hai, aur loop rukta hai. Total 1634 `n` ke barabar hai, isliye program `YES` chhapta hai.

**Time complexity (samay) kya hai?** O(d^2), jahan `d` digits ki ginti hai: `d` digits me se har ek ko `d` round ka power loop chahiye. Zyada se zyada 10 digits ke saath, ye lagbhag 100 guna tak hai.

**Space complexity kya hai?** O(1): kuch variables.

**Dilchasp observations.**

- 370 aur 371 dono Armstrong numbers hain, bilkul paas-paas. Digit 0 kuch nahi jodta aur digit 1 sirf 1 jodta hai, isliye dono taraf bilkul 1 ka fark hai.
- Ye gine-chune hi hain. `d` digits ke saath total zyada se zyada `d` · 9^d hai, aur 61 digits se aage wo sabse chhote `d`-digit number se chhota hai. Sabse lamba Armstrong number 39 digits ka hai.
- Tests me bahut se asli Armstrong numbers aur unke padosi hain, kyunki random numbers lagbhag hamesha `NO` dete hain.

**Aam galtiyan.**

- Hamesha power 3 use karna.
- `n` par hi digits ginna, jisse doosra pass 0 dekhta hai.
- `p` ko 0 se shuru karna, jisse har power 0 hai.
- `p = 1` ko digit loop ke bahar rakhna, jisse powers badhti hi jaati hain.
- Total ko `int` me rakhna.
- `YES` ki jagah `Yes` ya `yes` chhapna.

> **Note:** Jo check lagbhag hamesha `NO` ho, usme hamesha `NO` chhapne wala galat program zyaadatar random tests paas kar leta hai. Acche tests me durlabh `YES` cases jaan-boojhkar hone chahiye.

**Related problems.** `even-odd-digit-count` usi digit loop ka ek pass use karta hai, andar ek test ke saath. `decimal-to-octal` bhi guna karke powers banata hai, wahan 8 ki sabse badi power dhoondhne ke liye.

**Interview follow-up.** 1 se ek seema `m` tak har Armstrong number kaise chhapoge? Ye poora check 1 se `m` tak `i` par ek `for` loop ke andar rakho. Phir poochho: `m` = 10^9 ke liye ye kitna dheema hai, aur kya har digit ki power har baar banane ki jagah ek baar rakhi ja sakti hai?

**Copy par digits ginkar `k` pao, phir nayi copy par guna wale loop se har digit ki power `k` jodo, aur 64-bit total ko `n` se milao.**
