## Samasya

**Wo trees gino jo dono lists dete hain.**

```text
Input       Output
5           4
1 2 3 4 5
3 2 5 4 1
```

Person 2 aur 4 ka ek ek child hai jo kisi bhi side lag sakta hai, isliye 2 guna 2 trees hain.

## Samasya samjho

- Pehli list head, left, right hai.
- Doosri list left, right, head hai.
- Do children hon to order batata hai ki left kaun hai. Ek child ho to nahi batata.

> **Note:** Lists hamesha mumkin hain, to bas khuli choices ginni hain.

## Hal tak pahuncho

### Example 1: teen ki chain

7 8 9 aur 9 8 7 lo. 7 ke baad 8 hai, aur doosri list me 7, 8 ke theek baad hai, to 8 uska akela child hai. 8 aur 9 ke liye bhi yahi. Do khuli choices hain, to 4 trees.

**Kyun ye example?** Chain me khuli choices sabse zyada hoti hain.

### Brute force

n logon wale har tree shape ko banao aur lists milao. Shapes bahut tezi se badhte hain, to ye sirf lagbhag das logon tak chalta hai.

### Optimal

Agar p ka child hai to pehli list ka agla naam uska pehla child hai. Wo akela child tabhi hai jab doosri list me p ka naam uske theek baad aaye. Har naam ki position note karo, har padosi jodi jaancho, aur har akele child par double karo, har baar remainder lekar.

## Code likho

Input padho, `countFamilies` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-aunts-how-many-family-tree-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: remainder bhool jaana. 100000 logon ki chain itni badi power deti hai jo kisi number type me nahi aati.

**Sirf akele child ki side pata nahi chalti.**
