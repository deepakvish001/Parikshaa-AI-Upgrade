## Samasya

**Ek hi class ek object mein naam aur doosre mein number kaise rakhe?**

```text
Input         Output
5             ok
1 put ladoo   ok
2 put 40      full
1 put barfi   ladoo
1 take        40
2 look        1 1
```

Har box par pehla `put` success hota hai. Barfi aane par box 1 bhara hai, to `full` print hota hai aur `take` ladoo deta hai.

## Samasya samjho

- `look` ya `take` se aaya `null` `empty` print hota hai.
- `filled` sirf us ek box ke success puts ginta hai.

> **Note:** `0` price bhi asli item hai, khaali box nahi.

## Hal tak pahuncho

### Example 1: box do baar use

Ek `Box<Integer>` banao. `put(8)` 8 rakhta hai aur true deta hai. `put(9)` false deta hai aur 8 rehta hai. `take()` 8 deta hai aur box khaali karta hai. Ab `put(9)` success hai, to `filled()` 2 hai.

**Kyun ye example?** mana kiya gaya put na gina gaya na usne kuch badla.

### Brute force

`String` field wali `NameBox` aur `Integer` field wali `PriceBox` likho. Dono chalti hain, par har fix do baar karna padta hai, aur teesre item ko teesri class chahiye.

### Optimal

`class Box<T>` declare karo. Uske andar `T` wo type hai jo caller chunta hai, isliye field `private T item` hai aur methods `T` lete aur dete hain. Counter ek saada `int` field hai, har object ka apna. `take` field saaf karne se pehle item local variable mein rakhta hai.

## Code likho

Ek `Box` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: field ko `static` bana dena: phir type arguments alag hone par bhi dono boxes use share karte hain.

**Type parameter type ki khaali jagah hai, jise object banane wala bharta hai.**
