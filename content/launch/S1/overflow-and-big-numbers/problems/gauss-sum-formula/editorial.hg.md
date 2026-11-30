## Samasya

**Halwai Ramesh-ji ek tray par laddoos ka triangle banate hain. Row 1 me 1 laddoo, row 2 me 2, aur row `n` me `n`. Total chhapo, 1 + 2 + … + `n`, formula `n * (n + 1) / 2` se. Yahan `n` 10^9 tak ho sakta hai, isliye multiply 64 bits me hona chahiye.**

```text
Input:  100000
Output: 5000050000
```

Formula purana aur mashhoor hai. Yahan ki seekh ye hai ki ise safe tareeke se kaise nikaalein: kaunsa type, aur kis order me.

## Samasya samjho

Pehle bounds padho. Wahi type aur order tay karte hain.

**Input.** Ek line me 1 poora number `n`, rows ki ginti. Starter ne ise pehle hi `long long` (C, C++) ya `long` (Java) me padh liya hai.

- `n` kitna chhota ho sakta hai? 1. Ek laddoo wali tray. Jawab 1 hai.
- `n` kitna bada ho sakta hai? 10^9 = 1000000000. Ye akela `int` me fit hota hai.
- `n * (n + 1)` kitna bada ho sakta hai? Lagbhag 10^9 × 10^9 = 10^18. Ye 2147483647, sabse bade `int`, se bahut aage hai.
- Aakhri jawab kitna bada hai? Uska aadha: 500000000500000000, lagbhag 5·10^17. Ye bhi `int` ki limit se bahut aage hai.

**Output.** Ek line me total. Koi label nahi, koi extra shabd nahi.

**Process.** Ek multiply, ek divide. Order maayne rakhta hai, aur box bhi.

> **Note:** Kaam ke **beech** ki sabse badi value check karo, sirf jawab nahi. Yahan product `n * (n + 1)` jawab ka lagbhag dugna hai. `long long` / `long` lagbhag 9.2·10^18 tak rakhta hai, isliye 10^18 bhi aaraam se fit hota hai.

`n * (n + 1)` hamesha even kyun hota hai? `n` aur `n + 1` me se ek even hai, kyunki dono padosi hain. Isliye 2 se divide karne par kabhi remainder nahi bachta. Isiliye hum multiply ke **baad** divide kar sakte hain aur exact poora number paate hain.

## Hal tak pahuncho

Chalo kuch trays haath se try karte hain.

**Udaharan 1:** `4` → `10`

Kyun ye example? Ye pehla sample hai. 1 + 2 + 3 + 4 = 10, aur 4 × 5 / 2 = 20 / 2 = 10. Formula ungliyon par jaancha ja sakta hai.

**Udaharan 2:** `100000` → `5000050000`

Kyun ye example? Ye doosra sample hai. Product 100000 × 100001 = 10000100000 hai, lagbhag 10^10. Ye `int` ki limit se bahut aage hai. `int` wala program yahan galat number chhaapta hai.

**Udaharan 3:** `5` → `15`

Kyun ye example? `n` odd hai. 5 × 6 / 2 = 15 sahi hai. Par agar pehle aadha karo, to whole-number division me 5 / 2 = 2, aur 2 × 6 = 12. Galat. Odd numbers order wala bug dikhate hain.

**Udaharan 4:** `65535` → `2147450880`

Kyun ye example? Jawab 2147450880 `int` me fit hota hai, bas. Par product 65535 × 65536 = 4294901760 fit nahi hota. To jab jawab fit ho, tab bhi beech ka step overflow ho sakta hai.

**Observations.**

- 1 se `n` tak ka sum `n` × `n` / 2 ki tarah badhta hai. Squares tezi se badhte hain.
- `n`, `n + 1` me se ek hamesha even hai, isliye 2 se division exact hai.
- Python me poore numbers zaroorat ke hisaab se badhte hain. JavaScript me `Number` sirf 2^53 − 1, lagbhag 9·10^15, tak exact hai, aur hamara jawab 5·10^17 tak jaata hai, isliye JavaScript ko `BigInt` chahiye.

### Brute force

Seedha tareeka hai rows ko ek-ek karke jodna:

```text
total ← 0
FOR row from 1 to n:
    total ← total + row
PRINT total
```

Ye sahi hai, aur 64-bit total ke saath kabhi overflow nahi hota. Par ye `n` additions karta hai. `n` = 10^9 ke liye ye ek arab steps hain, jisme kai seconds lagte hain. Isme loop bhi chahiye, jo aap agle chapter me dekhoge. Chhote `n` ke liye ye achha checker hai.

### Optimal

Rows ko dono sire se jodi banao. Row 1 aur row `n` milkar `n + 1` laddoos rakhti hain. Row 2 aur row `n − 1` bhi `n + 1`. Har jodi me `n + 1` hain, aur `n / 2` jodiyan hain. Isliye total `n * (n + 1) / 2` hai.

```text
READ n                 (already in long long / long)
prod ← n * (n + 1)     (64-bit, up to about 10^18)
total ← prod / 2       (exact: prod is always even)
PRINT total
```

**Ek galat mod.** "Jaldi divide karo taaki numbers chhote rahein." To koi `n / 2 * (n + 1)` likhta hai. Even `n` ke liye ye theek hai. Odd `n` ke liye whole-number division aadha hissa phenk deta hai. `n` = 5 par ye 15 ki jagah 12 chhaapta hai. Divide **aakhir me** karo, multiply ke baad, jab division exact hota hai.

**Ek aur galat mod.** "`n` `int` me fit hota hai, to main ise `int` me padhunga aur jawab `long long` me rakhunga." Line `long long total = n * (n + 1) / 2;` safe lagti hai. Hai nahi. Right side pehle `int` me nikalti hai, overflow hoti hai, aur tab tooti value bade box me jaati hai. Java me `(long) (n * (n + 1) / 2)` me bhi yahi bug hai: cast bahut der se aata hai.

> **Note:** Left wala box kaam ka type tay nahi karta. Right ki values karti hain. `n` ko hi 64-bit banao, ya C++ me `1LL * n * (n + 1)` aur Java me `(long) n * (n + 1)` likho.

## Code likho

Kaam 2 chhoti lines ka hai. Submit se pehle ye check karo:

- Kya `n` (ya product) `long long` (C, C++) ya `long` (Java) hai?
- Kya main pehle multiply karta hoon aur 2 se divide aakhir me?
- C me kya main `%lld` se chhaapta hoon?
- JavaScript me kya main `BigInt` use karta hoon, `1n` aur `2n` ke saath?
- Kya maine odd `n`, jaise 5, aur sabse bada `n`, 1000000000, test kiya?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `4` par dry-run karte hain.

[[visual:laddoo-triangle-dry-run]]

| Step | n | prod | total | printed |
|---|---|---|---|---|
| read | 4 | – | – | – |
| multiply | 4 | 20 | – | – |
| halve | 4 | 20 | 10 | – |
| print | 4 | 20 | 10 | `10` |

Ab kaagaz par `1000000000` ke liye karo. Product wali row 1000000001000000000 dikhati hai, aur total wali row 500000000500000000. `int` me multiply wali row hi toot chuki hoti. Wahi ek row bug hai.

**Time complexity (samay) kya hai?** O(1). Ek multiply, ek divide, ek print, `n` chahe jitna ho. Brute force loop O(n) hai.

**Space complexity kya hai?** O(1): 3 boxes, `n`, `prod` aur `total`.

**Dilchasp observations.**

- Formula ek arab additions ko 2 steps me badal deta hai. Achhe idea ki yahi taakat hai.
- Beech ki value jawab se badi hai. Hamesha har step ki sabse badi value check karo.
- 64 bits lagbhag 9.2·10^18 rakhte hain. Agar `n` 10^10 tak ja sakta, to `n * (n + 1)` bhi fit nahi hota, aur naya plan chahiye hota.

**Aam galtiyan.**

- `int` multiply, chahe left me `long long` box ho.
- Pehle aadha karna: har odd `n` ke liye galat.
- C me `%lld` ki jagah `%d`.
- JavaScript me saada `Number`: bade jawabon ke aakhri digits galat aate hain.

> **Note:** Aadat banao: `*` aur `/` wala formula likhne se pehle do baatein poochho. Kya har step exact hai? Kya har step apne box me fit hota hai?

**Related problems.** `cube-of-number` ek number ko khud se 3 baar multiply karta hai aur isi wajah se 64 bits maangta hai. `handshakes-big` ek bade group me handshakes ginta hai, isi se milte-julte formula se.

**Interview follow-up.** Agar 1 se nahi, `a` se `b` tak ka sum chahiye ho to? `b` tak ka sum lo aur `a − 1` tak ka sum ghatao. Dono hisse wahi formula use karte hain, aur bade numbers par dono ko 64 bits chahiye.

**Pehle multiply, aakhir me divide, aur sab kuch 64 bits me: order aur box dono jawab tay karte hain.**
