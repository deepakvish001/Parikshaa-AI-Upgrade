## Samasya

**Number wali keys aur `length` wale object ko poore array mein kaise badlein, missing balls ko mark karte hue?**

```text
Input   Output
3 3     3
1 4     4 1 6
2 1
3 6
```

Pehle sample mein teeno keys maujood hain, isliye kisi dash ki zaroorat nahi aur runs key ke order mein aate hain.

## Samasya samjho

- Input ek object hai, isliye `card.map` hota hi nahi.
- Missing key aur record kiya hua `0` alag cheezein hain.
- Result mein `card.length` elements hone chahiye, ant wale bhi.

> **Note:** jis object mein `length` aur number keys hon use array-like kehte hain.

## Hal tak pahuncho

### Example 1: do gaps aur ek zero

`{length: 4, "1": 0}` lo. `Array.from` index `0` par jaata hai: key nahi hai, to `undefined` padhta hai, aur function `"-"` deta hai. Index `1` par `0` hai; `??` use rakhta hai kyunki `0` na `undefined` hai na `null`. Index `2` aur `3` phir missing hain. Result `- 0 - -` hai.

**Kyun ye example?** isme dono trap ek saath dikhte hain, zero jo bachna chahiye aur ant ke gaps jo girne nahi chahiye.

### Brute force

`0` se `length - 1` tak seedha loop jo value ya dash push kare. Iska cost `O(n)` hai aur ye sahi hai, bas likhne mein lamba hai.

### Optimal

`Array.from(card, fn)` `0` se `length - 1` tak har index par chalta hai, key ho ya na ho, aur jo padha us par `fn` chalata hai. Isliye sahi size ka bhara hua array milta hai, aur `r ?? "-"` sirf missing values badalta hai. `Object.keys` sirf record hui balls deta hai, aur `call` se udhaar liya `map` missing keys chhod kar holes rakhta hai.

## Code likho

Input padho, `overCard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `r || "-"` likhna, jo record kiya hua `0` bhi phenk deta hai.

**`Array.from` har index bharta hai; `??` sirf sach mein missing cheez badalta hai.**
