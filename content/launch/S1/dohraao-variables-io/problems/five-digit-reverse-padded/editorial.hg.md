## Samasya

**Aapko ek 5-digit number `n` milta hai (10000 ≤ n ≤ 99999). Uske 5 digits ka sum chhapo. Phir number ko ulte digit order me chhapo, bilkul 5 characters ki tarah, aage ke zeros rakhte hue.**

```text
Input:  12000
Output: 3
        00021
```

Ye 3 skills ka revision hai: `/` aur `%` se digits nikaalna, digits se wapas number banana, aur number ko zero padding ke saath chhapna. Aakhri wala hi pech hai: number 21 aur text `00021` ek output nahi hain.

## Samasya samjho

**Input.** Ek line me ek 5-digit number `n`. Ye kabhi 0 se shuru nahi hota. Starter ne ise pehle hi ek `int` me padh liya hai.

- Kya `n` zeros par khatam ho sakta hai? **Haan**, jaise 12000 ya 90000. Tab uska reverse zeros se shuru hota hai.
- Kya `n` 99999 ho sakta hai? **Haan**. Reverse 99999 hai aur sum 45, sabse bada.
- Kya `int` kaafi bada hai? **Haan.** Yahan har value 100000 se neeche hai.

**Output.** 2 lines. Line 1: digit sum, ek seedha number. Line 2: ulta number, hamesha 5 characters, jaise `00021` ya `71835`.

**Process.** 5 digits nikaalo, unhe jodo, reverse banao, aur use width 5 aur zero fill ke saath chhapo.

> **Note:** 5-digit number ke liye `n / 10000` pehla digit hai, `n / 1000 % 10` doosra, `n / 100 % 10` teesra, `n / 10 % 10` chautha aur `n % 10` aakhri. Har `/` right se digits hataata hai, aur har `% 10` bache hue me sirf aakhri rakhta hai.

## Hal tak pahuncho

Chalo kuch serial numbers haath se kholte hain.

**Udaharan 1:** `12000` → `3` aur `00021`

Kyun ye example? Ye pehla sample hai. Digits 1, 2, 0, 0, 0 hain, isliye sum 3 hai. Reverse 0, 0, 0, 2, 1 hai. Number ki tarah wo bas 21 hai, par stamp ko saari 5 jagah dikhani hain: `00021`.

**Udaharan 2:** `53817` → `24` aur `71835`

Kyun ye example? Ye doosra sample hai, bina zeros ke. 5 + 3 + 8 + 1 + 7 = 24. Reverse 71835 hai. Yahan padding bhoolne wala program bhi sahi hai, isliye humein Udaharan 1 bhi chahiye.

**Udaharan 3:** `10000` → `1` aur `00001`

Kyun ye example? Ye sabse chhota input hai. Aakhir ke chaar zeros aage ke chaar zeros ban jaate hain. Jo program sum me pehla digit chhod deta hai, wo yahan 1 ki jagah 0 chhaapta hai.

**Udaharan 4:** `90909` → `27` aur `90909`

Kyun ye example? Number dono taraf se ek jaisa padha jaata hai. Ye jaldi check hai ki digit order sach me ulta hua hai, sirf copy nahi hua, kyunki copy bhi ise pass kar degi. Pakka hone ke liye ise `53817` ke saath milao.

**Observations.**

- Digit nikaalna hamesha "`/` se right ke digits hatao, phir `% 10` se aakhri rakho" hai.
- Reverse banana ulta hai: aakhri digit 10000 ki jagah jaata hai, chautha 1000 ki jagah, aur aise hi aage.
- Number apne aage kabhi zeros store nahi karta. Value 00021 bas 21 hai. 5 characters tabhi wapas aate hain jab tum width 5 aur fill `0` ke saath chhaapte ho.

> **Note:** Zero-padded print C aur Java `printf` me `%05d` hai, C++ me `setw(5) << setfill('0')`, Python me `f"{x:05d}"` aur JavaScript me `String(x).padStart(5, "0")`. C++ me `setfill` aage ke prints ke liye bhi laga rehta hai, isliye seedha sum pehle chhapo.

### Brute force

Maths bilkul use mat karo. Input ko text ki tarah lo. Digit characters ko ek ek karke jodo, aur text ko ulta karo:

```text
text ← the input line as text
total ← 0
FOR each character ch in text: total ← total + digit of ch
PRINT total
PRINT text reversed
```

Text har zero rakhta hai, isliye padding ki zaroorat nahi. Isme loop hai, jo baad me aata hai, isliye ye sirf checker hai.

### Optimal

```text
READ n
a ← n / 10000;      b ← n / 1000 % 10;   c ← n / 100 % 10
d ← n / 10 % 10;    e ← n % 10
PRINT a + b + c + d + e
rev ← e × 10000 + d × 1000 + c × 100 + b × 10 + a
PRINT rev with width 5, filled with 0
```

`12000` ke liye: a = 1, b = 2, c = d = e = 0. Sum 3 hai. rev = 0 + 0 + 0 + 20 + 1 = 21, jo `00021` ki tarah chhapta hai.

**Ek galat mod.** `rev` ko seedhe print se chhaapna. `53817` ke liye ye theek dikhta hai, par `12000` `21` chhaapta hai. Stamp sirf 2 digits chhaapta.

**Ek aur galat mod.** Sum ko `b + c + d + e` likhna kyunki pehla digit "alag tarah se nikla". `12000` ke liye ye 3 nahi, 2 chhaapta hai. 5 digit lines ek ke neeche ek likho taaki koi chhoote nahi.

## Code likho

Submit se pehle ye check karo:

- Kya mere paas bilkul 5 digits hain, `a` se `e`, har ek sahi `/` aur `%` ke saath?
- Kya mera sum saare 5 digits use karta hai?
- Kya reverse me aakhri digit 10000 ki jagah hai?
- Kya main reverse ko width 5 aur zero fill ke saath chhaapta hoon?
- Kya `12000` pehle `3` aur phir `00021` chhaapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample `12000` par dry-run karte hain.

[[visual:reverse-padded-dry-run]]

| Step | n | a b c d e | total | rev |
|---|---|---|---|---|
| read | 12000 | – | – | – |
| split | 12000 | 1 2 0 0 0 | – | – |
| sum | 12000 | 1 2 0 0 0 | 3 | – |
| build | 12000 | 1 2 0 0 0 | 3 | 21 |

Phir `3` chhapta hai, aur `21` `00021` ki tarah chhapta hai. Value 21 hai; sirf print use uski 5 jagah wapas deta hai.

**Time complexity (samay) kya hai?** O(1). Hamesha 5 digits hain, isliye kaam kabhi nahi badhta. Brute force bhi O(1) hai, kyunki uska loop hamesha 5 baar chalta hai.

**Space complexity kya hai?** O(1): kuch `int` boxes.

**Dilchasp observations.**

- 5-digit number ka reverse 1 se 99999 tak koi bhi number ho sakta hai. Wo ek value hai, isliye apne aage ke zeros kho sakta hai. Original `n` nahi kho sakta, kyunki wo kabhi 0 se shuru nahi hota.
- Reverse ka digit sum `n` ke digit sum jaisa hi hai. Ye muft ka self-check hai.
- Problem `four-digit-sum-and-reverse` me reverse seedhe number ki tarah chhapta tha. Yahan output ka niyam 5 characters maangta hai, aur niyam hi print tay karta hai.

**Aam galtiyan.**

- Reverse ko bina padding ke chhaapna, jo aage ke zeros gira deta hai.
- Sum se ek digit chhod dena.
- Pehle digit ke liye `n / 10000 % 10` theek hai, par `n % 10000` **aakhri 4** digits hain, ek digit nahi.
- C++ me sum se pehle `setfill('0')` aur `setw` lagana. `setw` sirf ek print tak chalta hai, par `setfill` laga rehta hai.

> **Note:** Fixed width wale kisi bhi output ke liye ek aisa input test karo jiska jawab chhota ho, jaise `10000`. Ye padding turant dikha deta hai.

**Related problems.** `distance-time-minutes` poore number wale `/` ka ek aur revision hai, rounding ke saath. `simple-interest-total` bade products aur `*` aur `/` ke order ka revision karta hai.

**Interview follow-up.** Kisi bhi length ka number, maan lo 18 digits tak, kaise ulta karoge? "`n % 10` lo, use `rev × 10` me jodo, phir `n / 10`" tab tak dohraao jab tak `n` 0 na ho. Isme loop chahiye, agle module se. Aage ke zeros rakhne ke liye digits bhi gino aur us width ke saath chhapo.

**`/` aur `%` se digits nikaalo, unhe ulte order me wapas rakho, aur width 5 wala zero-filled print aage ke zeros wapas le aata hai.**
