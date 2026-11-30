## Samasya

**Ek poora number `n` padho, 0 se 10^18 tak. Agar wo baayein se daayein aur daayein se baayein ek jaisa padha jaaye to `YES` chhapo, warna `NO`.**

```text
Input:  12321
Output: YES
```

Jo number dono taraf se ek jaisa padha jaaye, use palindrome kehte hain. Jaanch simple hai: palindrome apne hi ulte ke barabar hota hai. Digit loop se ulta banana tum pehle se jaante ho. Is problem ka naya idea ye hai ki loop `n` ko mita deta hai, isliye loop se pehle uski ek copy rakhni padti hai, taaki ant me milane ke liye kuch ho.

## Samasya samjho

**Input.** Ek poora number `n`, ticket number. Starter ne use pehle se `n` naam ke 64-bit variable me padh liya hai.

- Kya `n` 0 ho sakta hai? **Haan.** Uska ulta 0 hai, isliye jawab `YES` hai.
- Kya har 1 digit wala number palindrome hai? **Haan.** 7 ulta padhne par bhi 7 hai.
- Kya `n` 0 par khatam ho sakta hai? **Haan.** Tab jawab hamesha `NO` hai (khud 0 ke alawa), kyunki ulte me wo 0 kho jaata hai. 1210 ka ulta 121 hai.
- Kya ulta number ek `int` me aata hai? **Nahi.** 9999999999 ka ulta 9999999999 hai, 2147483647 se upar.

**Output.** Ek line: `YES` ya `NO`, capital letters me.

**Process.** `original = n` bacha lo. `n` ke digits se `rev` banao. Loop ke baad, agar `rev` `original` ke barabar ho to `YES` chhapo.

> **Note:** Digit loop ke baad `n` hamesha 0 hota hai. Loop ke baad jo bhi value chahiye, use loop shuru hone se pehle bacha lena chahiye. Yahan wo value khud number hai.

## Hal tak pahuncho

Chalo kuch tickets haath se jaanchte hain.

**Udaharan 1:** `12321` → `YES`

Kyun ye example? Ye pehla sample hai. Digits `rev` me 1, 12, 123, 1232, 12321 ban kar jaate hain. Ulta number bachaaye hue number jaisa hi hai, isliye sawaari poha jeetti hai.

**Udaharan 2:** `1210` → `NO`

Kyun ye example? Ye doosra sample hai. Pehla nikalne wala digit 0 hai, aur `rev` 0 rehta hai. Phir `rev` 1, 12, 121 badhta hai. Ulta 121, 1210 se chhota hai, isliye dono barabar nahi. 0 par khatam hone wala har number aisa hi karta hai.

**Udaharan 3:** `0` → `YES`

Kyun ye example? Ye khaas value hai. Loop 0 round chalta hai, `rev` 0 rehta hai, aur `original` 0 hai. Dono barabar hain, isliye bina extra `if` ke jawab `YES` hai.

**Udaharan 4:** `9999999999` → `YES`

Kyun ye example? Isme 10 digits hain aur ye 2147483647 se upar hai. Ulta wahi number hai, isliye use 64 bits me rakhna zaroori hai. `int` `rev` overflow hokar ek alag value ban jaata hai, aur program galti se `NO` kehta hai.

**Observations.**

- Loop har digit ke liye ek baar chalta hai, zyada se zyada 19 baar.
- Milaan ek baar hota hai, loop ke baad. Loop ke andar abhi pata nahi chal sakta, kyunki `rev` aadha hi bana hai.
- Palindrome me digits ki ginti odd (12321) ya even (1221) ho sakti hai. Ulta karne wala tareeka iski parwah nahi karta.
- Palindrome kabhi 0 par khatam nahi hota, khud 0 ke alawa, kyunki koi number 0 se shuru nahi hota.

### Brute force

`n` ko text me likho. Pehle character ko aakhri se milao, doosre ko doosre aakhri se, aur andar ki taraf badhte raho. Agar koi bhi jodi alag ho, to wo palindrome nahi hai:

```text
READ n as text
i ← first position, j ← last position
same ← true
WHILE i < j:
    IF character i ≠ character j: same ← false
    i ← i + 1, j ← j - 1
PRINT YES if same, else NO
```

Insaan aankh se palindrome aise hi jaanchta hai, aur hamara test tool ise doosri raay ke roop me use karta hai. Par isme text ke tools chahiye jo tumne abhi nahi seekhe. Neeche wala tareeka sirf wahi digit loop use karta hai jo tum jaante ho.

### Optimal

```text
READ n          (64-bit)
original ← n
rev ← 0         (64-bit)
WHILE n > 0:
    rev ← rev * 10 + n % 10
    n ← n / 10
IF rev == original: PRINT YES
ELSE: PRINT NO
```

**Ek galat mod: `n` se milana.** Sabse aam bug ye hai ki ulta banao aur phir `if (rev == n)` likho. Ye sahi lagta hai, kyunki "hamein jaanna hai ki `n` apne ulte ke barabar hai ya nahi". Par tab tak loop `n` ko bhaag de-de kar 0 kar chuka hai. Isliye check asal me poochta hai "kya ulta 0 hai?", aur jawab sirf input 0 ke liye `YES` hai. 12321 ke liye program `NO` chhapta hai. Ilaaj loop se pehle ek line hai: `original = n`.

**Ek aur galat mod: `int` ulta.** Kuch learners `n` ko `long long` rakhte hain par `rev` ko `int` me banate hain. 9999999999 ke liye `rev` loop ke dauraan 2147483647 paar kar jaata hai. Java me wo ek galat value me wrap hota hai, aur C aur C++ me signed overflow ki bilkul ijaazat nahi. Galat `rev` kabhi `original` ke barabar nahi hota, isliye asli palindrome ko `NO` milta hai.

> **Note:** Number bachaane ke liye ulte ko use karne ki koshish mat karo. Ek alag variable, `original`, rakho jise loop kabhi nahi chhoota. Copy karne me ek line lagti hai aur milaan saaf ho jaata hai.

## Code likho

Submit karne se pehle ye jaancho:

- Kya `n`, `original` aur `rev` sab `long long` (C, C++) ya `long` (Java) hain?
- Kya `original = n` loop se pehle likha hai, baad me nahi?
- Kya update `rev = rev * 10 + n % 10` hai, phir `n = n / 10`?
- Kya milaan `rev == original` hai, aur kya wo loop ke baad hai?
- Kya `0` `YES` chhapta hai, aur `10` `NO`?
- Kya `YES` aur `NO` capital letters me hain, line par aur kuch nahi?

[[code-tabs]]

JavaScript me `n`, `original` aur `rev` sab `BigInt` hain. Ek jaise digits wali do `BigInt` values `===` me barabar hoti hain, isliye milaan ke liye `rev === original` chalta hai.

## Jaancho aur seekho

Chalo pehle sample `12321` par code ka dry run karte hain.

[[visual:palindrome-dry-run]]

| Round | n pehle | n % 10 | rev baad me | n `/ 10` ke baad |
|---|---|---|---|---|
| 1 | 12321 | 1 | 1 | 1232 |
| 2 | 1232 | 2 | 12 | 123 |
| 3 | 123 | 3 | 123 | 12 |
| 4 | 12 | 2 | 1232 | 1 |
| 5 | 1 | 1 | 12321 | 0 |

Ab `n` 0 hai, aur loop rukta hai. `original` me abhi bhi 12321 hai, isliye `rev == original` true hai aur program `YES` chhapta hai. Agar hum `rev` ko `n` se milaate, to 12321 ko 0 se milaate.

**Time complexity (samay) kya hai?** O(d), jahan `d` digits ki ginti hai: zyada se zyada 19 round, plus ek milaan.

**Space complexity kya hai?** O(1): bas `n`, `original` aur `rev`.

**Dilchasp observations.**

- Table ke round 3 me `rev` aur `n` 123 aur 12 the. Odd digits wale number me beech ka digit wo jagah hai jahan `rev` `n` se aage nikal jaata hai. Even wale me, jaise 1221, wo 12 aur 12 ban kar milte hain.
- Har 1 digit wala number, aur 0, palindrome hai. 9 do-digit palindromes hain: 11, 22 aur aise hi 99 tak.
- Is problem me sabse bada ulta number 999999999999999999 hai, 18 nines ka ulta. Ye 64-bit seema se bahut neeche hai, isliye yahan 64-bit `rev` kabhi overflow nahi hota.

**Aam galtiyan.**

- Loop ke baad `rev` ko `n` se milana, jab `n` pehle hi 0 hai.
- Copy loop se pehle ki jagah loop ke baad bachaana.
- `rev` ko `int` me rakhna, jisse lambe palindromes ko `NO` milta hai.
- `YES` ki jagah `Yes` ya `yes` chhapna.
- Jawab loop ke andar chhapna, jisse output me kai lines aa jaati hain.

> **Note:** Jab loop kisi variable ko badalta hai, to likhne se pehle khud se poocho: "kya loop ke baad mujhe purani value chahiye hogi?" Agar haan, to pehle use bacha lo.

**Related problems.** `reverse-number-long` yahi ulta banata hai aur chhapta hai. `sum-of-digits-big` yahi digit loop ek chalte jod ke saath use karta hai.

**Interview follow-up.** Tumhe ulte ka sirf aadha hissa chahiye. Jaise hi `rev` `n` se bada ya barabar ho, loop rok do, phir `n == rev` ya `n == rev / 10` jaancho. Ye odd aur even dono lambaai ke liye kyun chalta hai, aur 0 par khatam hone wale numbers ko pehle kyun sambhalna padta hai?

**Number palindrome hai jab wo apne ulte ke barabar ho; loop se pehle `original = n` bachao, `rev` 64 bits me banao, aur `rev` ko copy se milao, mitaaye hue `n` se kabhi nahi.**
