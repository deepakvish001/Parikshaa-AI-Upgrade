## Samasya

**Ek sensor reading `x` koi bhi signed 32-bit number hai (−2147483648 ≤ x ≤ 2147483647). Ek `if` se, bina abs function ke, uski absolute value chhapo.**

```text
Input:  -2750
Output: 2750
```

Idea ek line ka hai: agar `x` negative hai, to uska sign badlo. Seekh range me chhupi hai. Sabse chhota `int` −2147483648 hai, par sabse bada sirf 2147483647. Isliye sabse chhoti reading ka jawab, 2147483648, `int` ke liye 1 zyada bada hai. Ye problem 2 chapters ko jodta hai: is chapter ka decision, aur overflow chapter ka sahi type.

## Samasya samjho

**Input.** Ek line me 1 poora number `x`. Starter ne use pehle se ek `long long` (C, C++), ek `long` (Java), ya ek saadhe number (Python, JavaScript) me padh liya hai.

- Kya `x` negative ho sakta hai? **Haan**, −2147483648 tak.
- Kya `x` 0 ho sakta hai? **Haan.** 0 ki absolute value 0 hai.
- Kya `x` positive ho sakta hai? **Haan.** Tab jawab khud `x` hai.
- Jawab kitna bada hai? 2147483648 tak. Ye 2^31 hai, jo `int` me fit nahi hota, jiski limit 2^31 − 1 hai.

**Output.** Bina sign ka ek poora number: offset ka size.

**Process.** Agar reading negative hai, to −1 se multiply karke minus sign hatao. Nahi to waisa hi chhod do.

> **Note:** 32-bit `int` me positive numbers se ek negative number zyada aata hai: −2147483648 ka koi saathi +2147483648 nahi hai. Isi liye "sign badlo" overflow ho sakta hai, jabki "jaisa hai waisa rakho" kabhi nahi hota.

## Hal tak pahuncho

Chalo sensor ko kuch baar padhte hain.

**Udaharan 1:** `-2750` → `2750`

Kyun ye example? Ye pehla sample hai. Negative reading, isliye `if` block chalta hai aur sign badalta hai.

**Udaharan 2:** `1800` → `1800`

Kyun ye example? Ye doosra sample hai. Positive reading, isliye test false hai, block skip hota hai, aur value bina badle chhapti hai.

**Udaharan 3:** `0` → `0`

Kyun ye example? Zero na negative hai na positive. `0 < 0` false hai, isliye block skip hota hai, aur 0 chhapta hai. Agar aap `x <= 0` likhte, to `-0` nikalta, jo bhi 0 hai. Dono chalte hain, par `x < 0` bilkul wahi kehta hai jo humara matlab hai.

**Udaharan 4:** `-2147483648` → `2147483648`

Kyun ye example? Ye sabse chhoti 32-bit value hai. Iska jawab 2^31 hai, jise 64 bits chahiye. Jo bhi program kaam `int` me karta hai, wo yahan fail hota hai, aur sirf yahin.

**Observations.**

- Sirf negative readings ko badlaav chahiye. Isliye ye ek saadha `if` hai, **bina `else` ke**: value hi default jawab hai, jo sirf kabhi-kabhi badalti hai.
- Badlaav hai `x = -x`. −2750 ke liye ye 2750 deta hai.
- `-x` ke result ko 2147483648 ke liye jagah chahiye. `long long` / `long` lagbhag 9.2 × 10^18 tak rakhta hai, isliye ye kaafi se zyada hai.

### Brute force

Reading ko text samjho, aur minus sign ho to use hata do.

```text
READ x as text
IF x starts with "-":
    x ← x without its first character
PRINT x
```

Ye kabhi overflow nahi hota, kyunki ye kabhi number calculate hi nahi karta. Ye digits ko letters ki tarah treat karta hai. Par ye sirf isliye chalta hai kyunki input simple tareeke se likha hai, aur ye value ke baare me kuch nahi sikhata.

### Optimal

```text
READ x            (in a 64-bit variable)
IF x < 0:
    x ← -x
PRINT x
```

`-2750` ke liye test `-2750 < 0` true hai, isliye `x` 2750 ban jaata hai. `1800` ke liye test false hai, block skip hota hai, aur 1800 chhapta hai. `long long` me −2147483648 ke liye `-x` 2147483648 hai, jo aaram se fit hota hai.

**Ek galat mod.** `x` ko `int` me rakho:

```java
int x = in.nextInt();
if (x < 0) {
    x = -x;
}
```

Ye dono samples aur lagbhag har test pass kar leta hai. Par −2147483648 ke liye sahi jawab 2147483648 `int` me fit nahi hota. Java me value ghoom jaati hai, aur `-x` phir se −2147483648 nikalta hai. Program "absolute value" ke naam par negative number chhapta hai. C aur C++ me sabse chhote `int` ka sign badalna undefined behaviour hai, aur us `int` par `abs` ki bhi yahi problem hai. Isliye fix type me hai, `if` me nahi.

**Ek aur galat mod.** Decision bhool jao aur `x` jaisa hai waisa chhapo. Har negative reading apna minus sign rakhti hai, aur pehla sample hi fail ho jaata hai.

**Teesra galat mod.** Comparison ulti taraf: `if (x > 0) x = -x;`. Ab positive readings negative ban jaati hain, aur negative wali negative hi rehti hain. Har non-zero jawab negative hai.

> **Note:** Jab value sabse chhota `int` ho sakti hai, to `int` ke andar uska sign kabhi mat badlo. Pehle use `long long` / `long` me padho, phir wahan sign badlo.

## Code likho

Submit se pehle ye check karo:

- Kya `x` `long long` (C, C++) ya `long` (Java) hai, `int` nahi?
- C me kya main `%lld` se padhta aur chhapta hoon?
- Kya mera test `x < 0` hai, taaki sirf negative readings badlein?
- Kya badlaav `x = -x` hai, braces ke andar?
- Kya maine −2147483648, 0 aur ek positive reading test ki?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `-2750` par dry-run karte hain.

[[visual:absolute-dry-run]]

| Input x | `x < 0` | Block chala? | `if` ke baad x | Output |
|---|---|---|---|---|
| -2750 | true | haan | 2750 | 2750 |
| 1800 | false | nahi | 1800 | 1800 |
| 0 | false | nahi | 0 | 0 |
| -2147483648 | true | haan | 2147483648 | 2147483648 |

Aakhri row sirf isliye chalti hai kyunki `x` 64-bit hai. Java `int` me "`if` ke baad x" column phir se −2147483648 dikhata.

**Time complexity (samay) kya hai?** O(1). Ek comparison, shaayad ek sign badlaav, aur ek print. Brute force zyada se zyada 11 characters dekhta hai, ye bhi O(1).

**Space complexity kya hai?** O(1): ek 64-bit box.

**Dilchasp observations.**

- Python me `-x` kabhi overflow nahi hota, kyunki Python numbers zaroorat ke hisaab se badhte hain. JavaScript me `Number` 2^53 − 1 tak exact hai, jo 2147483648 se bahut aage hai. Isliye yahan type ka trap sirf C, C++ aur Java me hai.
- Absolute value number line par 0 se doori hai. Isi liye wo kabhi negative nahi hoti.
- Yahi `if` shape, "sirf zaroorat par badlo", aage list ki sabse badi ya sabse chhoti value rakhne ka tareeka hai.

**Aam galtiyan.**

- Sign badlaav `int` me karna, jo −2147483648 par fail hota hai.
- C me `long long` ke liye `printf("%d", x)`, jo galat number chhapta hai. `%lld` use karo.
- `if (x < 0)` ki jagah `if (x > 0)`.
- Ek `else` jodna jo positive values ko bhi badal de.

> **Note:** Poori 32-bit range wale har problem me sabse chhoti value −2147483648 apne tests me rakho. Yahi wo input hai jahan sign badalna toot ta hai.

**Related problems.** `free-delivery-check` bhi ek block ke andar value badalta hai aur decision ke baad chhapta hai. `divisible-by-k` ek aur problem hai jahan negative numbers par dhyaan chahiye, is baar remainder ke saath.

**Interview follow-up.** Isi range ki 2 readings ke beech ki doori, `|a − b|`, kaise chhapoge? Dono ko `long long` / `long` me padho, wahin `d = a - b` nikaalo (ye zyada se zyada lagbhag 4.3 × 10^9 hai, 64 bits me safe), phir wahi `if (d < 0) d = -d;` lagao. Badlaav sirf itna hai ki subtraction bhi 64 bits me hona chahiye.

**Sign sirf `x < 0` hone par badlo, aur 64-bit variable me badlo, kyunki `int` me −2147483648 ka koi positive saathi nahi hai.**
