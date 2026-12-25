## Samasya

**Ek hi function ek, do ya teen values ke saath kaise chale?**

```text
Input   Output
2       72
1 10    33
3 4 5
```

Pehli call sirf weight 10 deti hai, to dono usual values lagti hain aur charge 72 hai. Doosri call fee ko naam se 5 deti hai aur rate 7 rehta hai, to 33.

## Samasya samjho

- Weight hamesha dena padta hai; rate aur fee chhod sakte hain.
- Rate ya fee `0` ek asli value hai aur wahi lagni chahiye.

> **Note:** caller argument ka naam likh sakta hai, jaise `fee=f`, tab uski jagah maayne nahi rakhti.

## Hal tak pahuncho

### Example 1: sirf fee wala parcel

Weight 3 lo aur call `charge(3, fee=10)`. Python `weight` ko 3 deta hai. `rate` ke liye kuch nahi aaya, to wo apna default 7 leta hai. `fee` naam ko 2 ki jagah 10 milta hai. Result 3 * 7 + 10 = 31 hai.

**Kyun ye example?** ek hi call mein ek value default se aati hai aur ek caller badalta hai.

### Brute force

Program khud line ka kind dekh kar teeno numbers bhej sakta hai. Chal jaata hai, par har caller ko usual rate aur fee yaad rakhni padegi, aur unhe badalne par kai jagah badalna padega. Kaam dono tarah chhota hai, har parcel par ek step.

### Optimal

Usual values `def` line mein likho: `def charge(weight, rate=7, fee=2)`. Bina default wale parameters pehle aate hain. Call parameters ko left se right bharti hai, phir naam se. Jo khaali reh jaaye wo default leta hai. Isliye ek function paanchon tarah ki call sambhal leta hai, aur body sirf formula hai.

## Code likho

Input padho, `charge` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: usual value bharne ke liye body mein `rate or 7` likhna. Number 0 false maana jaata hai, to free parcel par bhi 7 lag jaata hai.

**Default tabhi lagta hai jab caller kuch na de, zero dene par nahi.**
