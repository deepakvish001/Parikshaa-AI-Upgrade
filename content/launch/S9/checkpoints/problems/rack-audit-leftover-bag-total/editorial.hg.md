## Samasya

**Saare stretches par un bags ki ginti jodo jo same parity ke jodon me nahi hataye ja sakte.**

```text
Input   Output
3       6
3 5 4
```

3 5 4 me sirf do odd bag 3 aur 5 saath ja sakte hain. To 3 5 me kuch nahi bachta aur 3 5 4 me ek bag bachta hai. Akele bags aur 5 4 milakar total 6 hai.

## Samasya samjho

- Har number ki sirf parity se farak padta hai.
- Jodaa hatne par gap band hota hai, to naye jode ban sakte hain.
- Har stretch ka audit alag se hota hai.

> **Note:** Hatane ka kram kabhi nahi badalta ki kitne bag bachenge.

## Hal tak pahuncho

### Example 1: chhoti line haath se

2 4 1 lo. Parity se signs +1, +1, -1 hain. Doosri jagah ulto: +1, -1, -1. Sum -1 hai, to ek bag bachta hai. Sach me 2 aur 4 jaate hain aur 1 bachta hai.

**Kyun ye example?** Isse dikhta hai ki do even padosi tabhi cancel hote hain jab sign flip unhe ulta bana de.

### Brute force

Har stretch simulate karke jode hatao jab tak koi na bache. 5 billion stretches hain, to har left end se tez stack bhi bahut slow hai.

### Optimal

Agar value plus jagah even hai to bag ko +1 do, warna -1. Tab same parity ke do padosiyon ke sign ulte hote hain. Unhe hatane se sum wahi rehta hai, aur baad wali jagah do se khisakti hai, to unke sign nahi badalte. Jab tak do padosiyon ke sign ulte hain, hata sakte ho. Ant me saare sign barabar hote hain, to bache bags theek sum ki absolute value hain. Stretch kisi aur jagah se shuru ho to saare signs ek saath ulat sakte hain, absolute value wahi rehti hai. Isliye stretch me |P[r] - P[l]| bachta hai, jahan P prefix sums hain. n + 1 prefix values sort karo. Position i wali value total me P[i] guna (2i - n) jodti hai.

## Code likho

Input padho, `totalLeft` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rack-audit-leftover-bag-total-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: flip kiye bina even minus odd ginna. Ye bhool jaata hai ki sirf padosi saath jaate hain.

**Jab padosi jode me gayab hote hain, to alternate signs try karo aur aisa sum dhoondo jo kabhi na badle.**
