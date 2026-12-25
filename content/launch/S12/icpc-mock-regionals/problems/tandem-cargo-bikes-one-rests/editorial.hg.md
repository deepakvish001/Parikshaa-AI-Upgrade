## Samasya

**Ek rider ko chhodo aur baaki ki jodiyan banao taaki sabse strong aur sabse weak cycle ka gap sabse chhota ho.**

```text
Input       Output
5           0 3
9 2 7 4 3
```

Stamina 3 wale rider ke bina sorted riders 2, 4, 7, 9 ki jodi 2 + 9 aur 4 + 7 banti hai. Dono 11 hain, to gap 0 hai.

## Samasya samjho

- Cycle ki strength do stamina values ka sum hai.
- Jawab me gap aur rukne wale rider ki stamina chahiye, jodiyan nahi.

> **Note:** Barabar gap me sabse chhoti rukne wali stamina print hoti hai. Isliye sorted riders ko weak se strong scan karo aur strictly chhote gap par hi badlo.

## Hal tak pahuncho

### Example 1: saat riders jinme ek bahut strong hai

1, 2, 3, 4, 5, 6, 100 lo. 100 ko roko: jodiyan 1 + 6, 2 + 5, 3 + 4 hain, sab 7, to gap 0. Kisi aur ko roko to 100 kisi cycle me aata hai aur gap bahut bada ho jaata hai.

**Kyun ye example?** Beech wala rider rokna natural lagta hai, lekin yahan sabse strong ko rukna padta hai.

### Brute force

Har rider ko roko, baaki ki jodi dobara banao aur gap naapo. 99999 riders ke liye ye karib 5 billion steps hain.

### Optimal

Riders ko sort karke b banao. Tay set ke liye dono siron se andar ki taraf jodna ek saath sabse chhota max aur sabse bada min deta hai, isliye yahi best hai. m = n / 2 maano. Rukne wali position r agar m tak hai, to r se neeche ki jodiyan b[i] + b[2m - i] hain aur baaki b[i+1] + b[2m - i]. Agar r bada hai to k = 2m - r lo: k se neeche b[i] + b[2m - i] aur baaki b[i] + b[2m - 1 - i]. Yani teen lists har case cover karti hain. Pehli ka prefix max aur min, aur baaki do ka suffix max aur min rakho.

## Code likho

Input padho, `restRider` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tandem-cargo-bikes-one-rests-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: doosri positions check kiye bina beech wale rider ko rok dena.

**Sorted list se ek element hatane par jodiyan kuch hi tay tareekon se badalti hain.**
