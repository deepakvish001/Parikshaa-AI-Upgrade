## Samasya

**Ek account me `b` paise hain (0 ≤ b ≤ 10^12) aur koi `w` paise maangta hai (1 ≤ w ≤ 10^12). Agar `w` zyada se zyada `b` hai, to naya balance `b - w` chhapo. Warna `INSUFFICIENT` chhapo.**

```text
Input:  250000 120000
Output: 130000
```

Ye problem 2 lessons milata hai. `if` ko "zyada se zyada" ke liye sahi operator use karna hai. Aur har number aise type me rehna chahiye jo 10^12 ke liye kaafi bada ho. Program ka `if` ekdum sahi ho sakta hai aur phir bhi kachra chhap sakta hai, agar ek box `int` ho.

## Samasya samjho

**Input.** Ek line me 2 poore numbers, `b` aur `w`. Starter ne unhe pehle se `long long` (C, C++) ya `long` (Java) variables me padh liya hai.

- Kya `w` `b` ke barabar ho sakta hai? **Haan.** "Zyada se zyada" me barabar shaamil hai. Insaan sab kuch nikaal leta hai, aur 0 bachta hai.
- Kya `b` 0 ho sakta hai? **Haan.** Khaali account. Kyunki `w` kam se kam 1 hai, tab jawab hamesha `INSUFFICIENT` hai.
- Naya balance kitna bada ho sakta hai? 10^12 - 1 tak, jab `b` 10^12 ho aur `w` 1. Ye `int` ki lagbhag 2.1 × 10^9 wali limit se bahut upar hai.
- Kya naya balance negative ho sakta hai? Humare output me nahi. Hum tabhi ghataate hain jab `w` zyada se zyada `b` ho.

**Output.** Ek line: ek poora number, ya shabd `INSUFFICIENT`.

**Process.** Maang ko balance se compare karo. Agar balance kaafi hai, to paise nikaalo aur bacha hua dikhao. Agar nahi, to mana karo.

> **Note:** "Zyada se zyada `b`" `<= b` hai. "`b` se kam" `< b` hota. "`b` se zyada" `> b` hai. Type karne se pehle shabdon ko operator me badlo, aur boundary case apne aap sambhal jaata hai.

## Hal tak pahuncho

Chalo kuch maangein haath se dekhte hain.

**Udaharan 1:** `250000 120000` → `130000`

Kyun ye example? Ye pehla sample hai. 120000 zyada se zyada 250000 hai, isliye paise nikalte hain. 250000 - 120000 = 130000 paise bachte hain.

**Udaharan 2:** `50000 80000` → `INSUFFICIENT`

Kyun ye example? Ye doosra sample hai. 80000 50000 se zyada hai. Condition `w <= b` false hai, isliye `else` block mana kar deta hai.

**Udaharan 3:** `70000 70000` → `0`

Kyun ye example? Ye barabari hai. Insaan bilkul poora balance maangta hai. Rule kehta hai "zyada se zyada", isliye ye allowed hai aur 0 bachta hai. `w < b` wala program yahan `INSUFFICIENT` kehta hai, aur imaandaar customer bina paise ke ghar jaata hai.

**Udaharan 4:** `1000000000000 1` → `999999999999`

Kyun ye example? Ye sabse bada naya balance hai. Agar result `int` me rakha jaaye, to fit nahi hota, aur galat number nikalta hai. `if` sahi hai, par type nahi.

**Observations.**

- Ek condition hai: `w <= b`.
- `if` block subtraction karta hai. `else` block shabd chhapta hai.
- Saari 3 values, `b`, `w` aur `b - w`, ko 64-bit type chahiye.

### Brute force

Pehle paise nikaalo, phir dekho kya bacha:

```text
READ b, w
after ← b − w
IF after < 0:
    PRINT "INSUFFICIENT"
ELSE:
    PRINT after
```

`50000 80000` ke liye after -30000 hai, jo negative hai, isliye `INSUFFICIENT`. `70000 70000` ke liye after 0 hai, jo negative nahi, isliye 0 chhapta hai. Ye sahi hai, aur 64 bits me yahan subtraction hamesha safe hai, kyunki numbers zyada se zyada 10^12 hain. Ye accha checker hai, par ye tab bhi balance nikaalta hai jab jawab mana karna ho.

### Optimal

```text
READ b, w
IF w <= b:
    left ← b − w
    PRINT left
ELSE:
    PRINT "INSUFFICIENT"
```

Pehle sample par `120000 <= 250000` true hai, isliye left 130000 hai aur wo chhapta hai. Doosre sample par `80000 <= 50000` false hai, isliye `INSUFFICIENT` chhapta hai. Subtraction sirf tab hota hai jab uska matlab bane.

**Ek galat mod: `<=` ki jagah `<`.** `if (w < b)` dono samples pass kar leta hai. Ye sirf tab fail hota hai jab `w` `b` ke barabar ho. Random tests me barabari kam aati hai, isliye ye bug lambe samay tak zinda reh sakta hai. Isi liye barabari hamesha aapke apne tests me honi chahiye.

**Ek galat mod: result ke liye `int`.**

```text
long long b, w;
...
int left = b - w;
```

Inputs sahi padhe gaye hain, isliye galti chhoot jaana aasaan hai. Par `left` ek `int` hai. `1000000000000 1` ke liye value 999999999999 ko 32 bits me thoonsa jaata hai, aur toota hua number nikalta hai. Overflow chapter ka rule `if` ke andar bhi lagta hai: har box apni sabse badi value ke liye kaafi bada hona chahiye.

> **Note:** Jab bounds 2^31 - 1 se aage jaayein, to har variable check karo, sirf padhe gaye nahi. Results aur temporary values ko bhi `long long` / `long` chahiye.

**Ek galat mod: sides ulti.** `if (b <= w)`. Ye lagbhag waisa hi padhta hai, par ulta sawaal poochhta hai. Pehle sample par ye mana kar deta hai, aur doosre par -30000 chhapta hai.

## Code likho

Submit se pehle ye check karo:

- Kya condition `w <= b` hai, na `w < b` aur na `b <= w`?
- Kya `b`, `w` aur naya balance sab `long long` / `long` hain?
- C me, kya main `%lld` se chhapta hoon?
- Kya shabd `INSUFFICIENT` capitals me sahi likha hai?
- Kya maine barabari test ki, jaise `70000 70000`?

[[code-tabs]]

JavaScript me yahan saadha `Number` theek hai. 10^12 2^53 - 1 se bahut neeche hai, isliye har value exact hai. `BigInt` sirf usse upar chahiye.

## Jaancho aur seekho

Chalo code ko sample `250000 120000` par dry-run karte hain.

[[visual:atm-dry-run]]

| Step | b | w | left |
|---|---|---|---|
| read | 250000 | 120000 | – |
| check | 250000 | 120000 | – |
| left | 250000 | 120000 | 130000 |

Phir `130000` chhapta hai. `50000 80000` ke liye "left" wala step kabhi nahi hota, aur `else` block shabd chhapta hai.

**Time complexity (samay) kya hai?** O(1). Ek comparison, zyada se zyada ek subtraction, ek print. Brute force bhi O(1) hai.

**Space complexity kya hai?** O(1): 3 numbers.

**Dilchasp observations.**

- Jawab kabhi negative number nahi hota, kyunki subtraction `if` ke andar baitha hai.
- `b` = 0 hamesha `INSUFFICIENT` deta hai, kyunki `w` kam se kam 1 hai.
- Jawab 0 sirf barabari par aata hai. To agar aapka program kabhi 0 nahi chhapta, to shayad usme `<` wala bug hai.

**Aam galtiyan.**

- `w < b`, jo poora balance dene se mana karta hai.
- Kahin ek `int`: read me, result me, ya C ke print format me (`%lld` ki jagah `%d`).
- `b <= w`, sides ulti.
- Shabd chhote letters me chhapna, `insufficient`.

> **Note:** Kisi bhi "allowed ya nahi" rule ke liye accha test set 4 inputs ka hai: saaf allowed, saaf mana, bilkul barabari, aur sabse badi values. Yahan wo `250000 120000`, `50000 80000`, `70000 70000` aur `1000000000000 1` hain.

**Related problems.** `last-digit-same` bhi `abs` se chhoti theek-thaak ke baad ek `if` se 2 numbers compare karta hai. `clock-12-hour` 12-hour time banane ke liye alag `if` blocks use karta hai.

**Interview follow-up.** Asli machines ki ek daily limit bhi hoti hai, maan lo 1000000 paise. Use kaise jodoge? Ek `if` me ek condition ke saath, aap pehle limit check kar sakte ho aur phir balance wala check us `if` ke andar nested `if` bana kar rakh sakte ho. S1 me aage `&&` dono checks ko ek condition me jodta hai.

**Shabdon ko sahi operator me badlo, aur har badi value ko kaafi bada box do.**
