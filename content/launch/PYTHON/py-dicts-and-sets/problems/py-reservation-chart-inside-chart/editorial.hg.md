## Samasya

**Teen level wali dictionary mein seat book aur khali karo, aur koi khali level peeche mat chhodo.**

```text
Input                  Output
5                      booked
book 12001 S2 7 asha   taken
book 12001 S2 7 ravi   trains=1 S2=1
show 12001             asha
cancel 12001 S2 7      trains=0 -
show 12001             0 0
```

S2 ki seat 7 asha ko milti hai, isliye ravi ko mana hota hai. Use khali karte hi coach aur phir train khali ho jaati hai, to report mein zero trains hain.

## Samasya samjho

- Keys train, coach aur seat hain, har level par ek.
- Report keys ginti hai, isliye peeche chhooti khali dictionary dikh jaati hai.

> **Note:** seat ko sirf dekhne se kuch banna nahi chahiye.

## Hal tak pahuncho

### Example 1: ek coach khali hota hai

Ek train ke S1 mein seat 3 aur S5 mein seat 4 book karo. Ab train mein do coaches hain. Seat 3 cancel karo: seat S1 se nikalti hai, S1 khali hai, to S1 delete. Train mein S5 abhi hai, isliye train rehti hai. Uske baad S9 ka cancel kuch nahi paata aur kuch nahi badalta.

**Kyun ye example?** ek level hatta hai aur uske upar wala nahi.

### Brute force

Har booking ek seedhi list mein rakho aur har command par poori dhoondo. 25000 commands par ye karodon steps hain. Ek seat ke liye poora chart ghoomne par bhi yahi hota hai.

### Optimal

Har level apni key se ek step mein milta hai. Booking mein `setdefault` train aur coach tabhi banata hai jab wo na hon. Cancel mein khali default wala `get` bina banaye dekhta hai. `pop` ke baad coach khali ho to delete karo, aur uske baad hi train check karo.

## Code likho

Input padho, `book` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: sirf dekhte waqt `setdefault` ya `defaultdict` lagana, jisse chart khali entries se bhar jaata hai.

**Likhte waqt level banao, dekhte waqt `get` lo, aur jo khali ho use hata do.**
