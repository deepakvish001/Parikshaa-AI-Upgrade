## Samasya

**Kisi ko chhede bina do sets ko naye set mein kaise jodo?**

```text
Input                      Output
6                          1 asha
list a 3 ravi meena asha   2 ravi meena
list b 2 asha john         end
both c a b
show c
only d a b
show d
```

`asha` hi common naam hai, aur difference `ravi` aur `meena` ko pehli list ke order mein rakhta hai.

## Samasya samjho

- Har result naya set hai.
- Result ka order statement tay karta hai.

> **Note:** doosra khaali ho to input hi lauta dena tab tak sahi lagta hai jab tak koi result mein add na kare.

## Hal tak pahuncho

### Example 1: khaali doosri list

`a` mein `ravi` ho aur `b` khaali. `inAny` `a` hi lauta de to result mein `asha` jodne se `a` bhi badal jaata hai. `new Set(a)` wali copy alag rehti hai.

**Kyun ye example?** ye bug baad mein dikhta hai.

### Brute force

Dono ko arrays banao aur `filter` ke saath `includes` lagao. Sahi hai, par `includes` poora array chalta hai, isliye kaam dono sizes ke product se badhta hai.

### Optimal

`has` average constant time mein jawab deta hai, aur set par loop naamon ko insertion order mein deta hai. Union ke liye `a` ki copy banao aur `b` ka har naam add karo; repeat ignore hote hain aur naye naam ant mein jaate hain. Baaki do ke liye `a` par loop karo, taaki `a` ka order rahe, aur `b.has` check karo.

## Code likho

Input padho, `inBoth` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: common naamon ke liye `b` par loop chalana, jisse naam sahi par order galat aata hai.

**Naya set banao, ek par chalo, doosre se poochho.**
