## Samasya

**Kam se kam L dinon wale un blocks ko gino jinka total zero se upar hai.**

```text
Input         Output
5 2           6
3 -5 4 2 -3
```

Block ka jod do running totals ka farq hai, to hum totals ke badhne wale jode ginte hain jo kaafi door hon.

## Samasya samjho

- `b[i]` negative ho sakta hai, to lamba block hamesha behtar nahi.
- 0 jod nahi ginta.
- Jawab karib 5·10^9 tak ja sakta hai, to 64-bit integer lo.

> **Note:** Negative numbers ke saath yahan two-pointer window kaam nahi karti.

## Hal tak pahuncho

### Example 1: chaar din

Numbers 2, -1, -1, 3 aur L = 3 se totals 0, 2, 1, 0, 3 bante hain. End 3 ke liye sirf place 0 ka total 0 allowed hai, aur 0, 0 se neeche nahi, to kuch nahi. End 4 ke liye totals 0 aur 2 allowed hain, dono 3 se neeche, to 2.

**Kyun ye example?** Isse strict comparison dikhta hai aur ye ki naya start tabhi allowed hota hai jab end kaafi aage jaaye.

### Brute force

Har block try karo aur running sum rakho. n = 10^5 par karib 5·10^9 blocks.

### Optimal

Running totals P lo, P[0] = 0. Din i+1..j ka jod P[j] − P[i] hai, aur lambai j − i. To i ≤ j − L aur P[i] < P[j] wale jode gino. j ko L se n tak le jao. j handle karne se theek pehle start j − L allowed hota hai, to P[j − L] daalo. Phir daale hue totals me P[j] se chhote gino. Saare totals ki ranks par binary indexed tree dono kaam O(log n) me karta hai. Totals 10^11 tak jaate hain, to unhe 64 bits me rakho.

## Code likho

Input padho, `surplusStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rooftop-solar-surplus-stretche-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: poochhne se pehle P[j] daal dena, ya P[j] tak ke totals ginna, jisse 0 jod wale periods gine jaate hain.

**Block ki lambai ki shart bas itni hai ki start ko tree me der se daalo.**
