## Samasya

**Do lists se order me barabar ginti ke numbers chuno, taaki products ka sum sabse bada ho.**

```text
Input    Output
3 3      26
3 -1 4
2 5 -3
```

Jodiyan 3 aur 2, 4 aur 5 se 26 banta hai. Score -1 aur rating -3 chhoot jaate hain, kyunki order rakhte hue koi aur chunav 26 se aage nahi jaata.

## Samasya samjho

- `a[i]` ek batter ka form score hai aur `b[j]` ek over ki rating hai.
- Entries chhod sakte ho, par order wahi rehta hai.
- Kam se kam ek jodi chahiye, isliye jawab zero se neeche bhi ho sakta hai.

> **Note:** Khaali chunav, jiska total 0 ho, allowed nahi hai.

## Hal tak pahuncho

### Example 1: ek kharab pehli jodi

a = -4, 3 aur b = 5, 2 lo. Pehla cell -20 hai. 3 ko 2 se jodo to akele 6 milta hai, kyunki -20 jodne se nuksaan hi hoga. 3 ko 5 se jodo to 15 milta hai, jo sabse achha hai.

**Kyun ye example?** Isse dikhta hai ki zero se neeche wala pichhla total phenk dena chahiye.

### Brute force

Batters ka har group aur usi size ka overs ka har group try karo. Har list me 1500 entries hon to groups ki ginti bahut hi badi ho jaati hai.

### Optimal

Ek cell me pehle i batters aur pehle j overs se bana best total rakho. Ya to aakhri dono ki jodi banti hai, aur unse pehle wala diagonal cell tabhi judta hai jab wo positive ho. Ya aakhri batter use nahi hota: upar wala cell lo. Ya aakhri over use nahi hota: baayein wala cell lo. Teeno me sabse bada jeetta hai. Aakhri cell jawab hai.

## Code likho

Input padho, `bestTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-best-matched-picks-run]]

Time complexity O(n · m) hai aur extra space O(n · m), or O(m) with one row hai.

Aam galti: table ko 0 se shuru karna, jisse chupchaap khaali chunav allowed ho jaata hai.

**Order wali do lists ka matlab aam taur par unke prefixes ki table hai.**
