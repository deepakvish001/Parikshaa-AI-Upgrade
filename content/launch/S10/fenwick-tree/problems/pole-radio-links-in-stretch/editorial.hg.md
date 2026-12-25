## Samasya

**Har hisse ke liye uske andar wale seedha baat kar sakne wale pole pairs gino.**

```text
Input       Output
5 3         6 2 3
6 2 3 5 1
1 5
2 4
1 3
```

Poori line me 6 baat karne wale pairs hain. Hissa 2..4 me (2,3) aur (3,4) bachte hain, aur 1..3 me teen.

## Samasya samjho

- Dono ke beech ka har pole dono se strictly neecha hona chahiye.
- Barabar height wala pole nazar rok deta hai.
- Pair ke dono poles `l..r` ke andar hone chahiye.

> **Note:** Hisse ke bahar ke poles kabhi nahi badalte ki andar ke do poles baat kar sakte hain ya nahi. To pairs ek hi baar tay ho jate hain.

## Hal tak pahuncho

### Example 1: beech me ek ooncha pole

Heights 3, 1, 4, 2. Padosiyon se 3 pairs. Pole 1 aur 3 height 1 wale pole ke upar se baat karte hain. Pole 1, pole 4 se baat nahi kar sakta, kyunki beech me height 4 hai. Kul 4 pairs.

**Kyun ye example?** Isse dikhta hai ki ooncha pole line ko do hisson me kaat deta hai.

### Brute force

Har sawaal ke liye har pole se right chalo jab tak dikhe. Kul milakar karib 2.5 billion steps tak.

### Optimal

Oonche se neeche wale poles ka stack rakho. Naya pole aane par wo har neeche pole se baat karta hai jise pop karta hai, aur pehle us pole se jo neeche nahi hai. Agar wo barabar hai to use bhi pop karo. To pairs `2n` se kam hain. Ab har sawaal `l ≤ i` aur `j ≤ r` wale pairs `(i, j)` poochta hai. `j` ko `r` ki tarah sweep karo, Fenwick tree me `i` par 1 jodo, aur `l` se aage gino.

## Code likho

Input padho, `linksInside` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pole-radio-links-in-stretch-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: barabar pole ko stack par chhod dena, jisse baad wala pole uske aar-paar dekhta lagta hai.

**Jab thode hi pairs maayne rakhte hon, to pehle unki list banao, phir dono siron se gino.**
