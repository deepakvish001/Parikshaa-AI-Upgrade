## Samasya

**Kaunsa ek rule saare moderation rules ke barabar hai, jo order mein lagte hain?**

```text
Input   Output
2 2     56 16
2 3
5 1
4 0
```

Do rules se `5 * (2s + 3) + 1` milta hai, yaani `10s + 16`. `s = 4` par 56 aur `s = 0` par 16.

## Samasya samjho

- Order matter karta hai: pehle jodna phir double karna, pehle double phir jodne se alag hai.
- Saari values modulo 1000000007 li jaati hain.

> **Note:** `m` zero ho sakta hai, tab answer rule `(1, 0)` hai.

## Hal tak pahuncho

### Example 1: teen chhote rules

`(1, 0)` se shuru karo. Rule `(1, 2)` ke baad `(1, 2)` hai. `(3, 0)` ke baad `(3, 6)`. `(1, 4)` ke baad `(3, 10)`. Score 5 par 25, aur step by step 5, 7, 21, 25 bhi yahi deta hai.

**Kyun ye example?** isme jodna aur guna dono hain, to galat order turant dikhta hai.

### Brute force

Har score ko saare rules se guzaaro. 40000 rules aur 40000 students par 1.6 arab steps hain, time limit se bahut zyada.

### Optimal

Pehle `(a, b)` phir `(c, d)` karne par `c*a*s + c*b + d` milta hai, jo phir ek rule `(c*a, c*b + d)` hai. Isliye rules ko ek mein fold kar sakte hain. `reduce` identity `(1, 0)` se shuru hota hai aur chalte rule ko agle se jodta hai. Ye jodna associative hai, jo `reduce` ko chahiye, par commutative nahi. Uske baad har student par ek guna aur ek jod lagta hai. Dono numbers modulus se chhote rehte hain, isliye product `long` mein aa jaata hai.

## Code likho

Input padho, `mergeRules` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m + q) hai aur extra space O(m + q) hai.

Aam galti: `first` aur `next` ko ulta kar dena, ya `(0, 0)` se shuru karna, jo har score ko ek constant bana deta hai.

**Kaam ek baar fold karo, phir har sawaal ek step mein jawab do.**
