## Samasya

**Chalte hue billing system mein deals daalo, use kisi deal ki kism sikhaye bina.**

```text
Input                             Output
9                                 yes
price tea 10                      yes
price samosa 15                   snack:2:60 tea:1:10 samosa:1:15
combo snack 30 2 tea 1 samosa 2   85
add t1 tea 3                      no
add t1 samosa 5                   -
receipt t1
total t1
add t1 dosa 1
receipt t9
```

`snack` 3 tea aur 5 samosa mein do baar aata hai. Receipt pehle use dikhati hai, phir bachi hui tea aur samosa, aur total 85 inhi lines ka jod hai.

## Samasya samjho

- Purana code paisa do jagah nikalta hai, `total` aur `receipt`. Naya niyam dono mein daalna padta.
- Deal sirf apni plates aur apna daam jaanti hai. Wo kitni baar lagegi, ye canteen ka kaam hai.
- Band order apni lines rakhta hai, isliye baad ke daam aur deals us tak nahi pahunchte.

> **Note:** Pehle badlaav ko aasaan banao, phir aasaan badlaav karo.

## Hal tak pahuncho

### Example 1: hostel ke ek kamre ka subah ka order

Tea 10 ki hai, aur order mein 5 tea hain. Deal `three` 3 tea 24 mein deti hai, deal `two` 2 tea 18 mein. `three` ek baar lagti hai aur 2 tea chhodti hai, phir `two` ek baar lagti hai. Bill 42 hai.

**Kyun ye example?** `two` ne bachi hui plates dekhi, poora order nahi.

### Brute force

Combo ka niyam `total` aur `receipt` dono mein `if` ke saath copy karo. Samples pass ho sakte hain, par do copies alag ho jaati hain, aur program ki apni deal ki koi branch nahi.

### Optimal

`lines(order)` plates ki copy leta hai, har deal ko apna hissa lene deta hai aur baaki ka daam lagata hai. `receipt`, `total` aur `close` sirf lines padhte hain, isliye hamesha ek jaise rehte hain. Nayi kism ki deal matlab nayi class.

```text
   Canteen  --------------------->  «interface» Deal
   setPrice, addDeal        0..*    name, needs, cost(separate)
   add, remove, close                    ^           ^
   receipt --+                           |           |
   total   --+--> lines(order)         Combo    PercentDeal
   close   --+    one place            (yours)  (the program's)
```

## Code likho

Ek `Canteen` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d + i) for a question hai aur extra space O(d + i) hai.

Aam galti: Wahi map rakh lena jo caller ne `Combo` ko diya. Program agli deal ke liye usi map ko bharta hai, aur purana combo chupchaap badal jaata hai. Constructor mein copy lo.

**Jab ek niyam do jagah daalna pade, pehle un dono ko ek jagah banao.**
