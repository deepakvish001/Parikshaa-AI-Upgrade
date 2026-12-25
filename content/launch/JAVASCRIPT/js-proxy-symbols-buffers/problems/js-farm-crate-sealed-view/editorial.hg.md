## Samasya

**Aisa crate kaise banayein jo number ya string ki tarah chale, aur us par ek live khidki jo use badal na sake?**

```text
Input         Output
7             okra
NEW okra 40   40
VIEW 1        okra:40okra:40
TEXT 2        [object Crate] YES NO
NUM 2         SEALED
PLUS 1 2
KIND 2
MARK 2 sold
```

View seedha okra crate se padhta hai. Template mein wo name hai, `h * 1` mein wazan, aur `+` ke saath dono. Write mana hota hai kyunki `set` trap `false` deta hai.

## Samasya samjho

- `Symbol.toPrimitive` ko hint `number`, `string` ya `default` milta hai; `+` `default` use karta hai.
- View wahi crate hai jo proxy se dikhta hai, copy nahi.

> **Note:** `instanceof Crate` proxy par apne aap chalta hai, kyunki proxy ka prototype target wala hi hai.

## Hal tak pahuncho

### Example 1: badhte crate ka view

`98` wala crate aur uska view banao. View par `add(5)` `"SEALED"` deta hai. Crate par `add(5)` `103` deta hai. Ab view ka `kg` `103` hai aur `view instanceof Heavy` `true`.

**Kyun ye example?** wazan ek hi object ke paas hai, to kuch barabar rakhne ki zaroorat nahi.

### Brute force

Har view ke liye crate copy karo aur har badlaav ke baad har copy update karo. Ek raasta bhoole to toot jaata hai, aur har naye view ke saath kaam badhta hai.

### Optimal

Class ko teenon symbols do: `toPrimitive` har hint ka jawab de, `toStringTag` type ka naam de, aur `Heavy` par static `hasInstance` wazan check kare. `seal` proxy return karta hai. Uska `get` apna `add` deta hai, warna target ko receiver dekar `Reflect.get(target, key)` karta hai, aur functions ko target se bind karta hai. `set` `false` deta hai, jo strict code mein throw karta hai.

## Code likho

Input padho, `seal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: proxy ko receiver bana kar aage bhejna: tab `kg` getter `#kg` proxy par dhoondhta hai aur throw karta hai.

**Proxy ke paas private fields nahi hote; kaam asli object ko wapas bhejo.**
