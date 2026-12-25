## Samasya

**1 se N tak ke wo numbers gino jo har digit ko dabbe ki limit se zyada use nahi karte.**

```text
Input                 Output
1010                  5
1 2 0 0 0 0 0 0 0 0
```

Ek 0 aur do 1 ho to 1010 tak sirf 1, 10, 11, 101 aur 110 ban sakte hain.

## Samasya samjho

- `stock[d]` batata hai ki ek number me digit `d` kitni baar aa sakta hai.
- Har number ke baad tukde dabbe me wapas aate hain.
- Chhote numbers ke aage zeros nahi hote.

> **Note:** Saari used counts wali state bahut badi hai. Par jab number N se chhota ho gaya, to past se bas itna pata chalta hai ki kaunse tukde bache hain.

## Hal tak pahuncho

### Example 1: do tarah ke tukde

1 ke do tukde aur 2 ka ek tukda lo, aur 3 free jagah. Digit 1 ko 0, 1 ya 2 jagah mil sakti hai aur digit 2 ko 0 ya 1. Saari 3 jagah sirf do 1 aur ek 2 se bharti hain: 2 ki jagah 3 tareekon se chuno, to 3 numbers: 112, 121, 211.

**Kyun ye example?** Free jagah ko is se gina jaata hai ki har digit ko kitni mili, aur order ek binomial number hai.

### Brute force

N tak har number check karo. N me 40 digits tak ho sakte hain, to ye kabhi khatam nahi hota.

### Optimal

Chhote numbers ko pehle digit se gino, jo 0 nahi ho sakta. Same length wale numbers ke liye pehle i digits N ke barabar rakho, ek chhota digit chuno jo dabbe me ho, aur bachi jagah gino. m jagahon ke liye digit kismon par chalo. Agar f[h] pehle ke digits se h chuni hui jagah bharne ke tareeke hain, to d ki j copies lene par f[h − j] guna C(h, j) judta hai. Jab N ke agle digit ka tukda na bacha ho to chalna band karo.

## Code likho

Input padho, `countSettable` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:press-metal-type-serial-count-run]]

Time complexity O(10 · L³ + 10² · L²) hai aur extra space O(L²) hai.

Aam galti: chhote number ko aage zero ke saath ginna, jisse aisi strings jud jaati hain jo numbers nahi hain.

**Jab state bahut badi ho, to free tail ko combinations se gino.**
