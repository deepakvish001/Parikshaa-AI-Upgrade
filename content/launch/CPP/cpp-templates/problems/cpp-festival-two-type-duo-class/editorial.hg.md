## Samasya

**Kaunsa class template kisi bhi type ki do entries rakhta hai aur bina khud badle ulta ya copy kiya card deta hai?**

```text
Input      Output
asha 5     asha 12
3 8        8 7 3 8
red gold   blue gold red gold
4          ravi 12
1 2 12
2 3 7
3 4 blue
1 1 ravi
```

Card 1 `asha 12` banta hai. Card 2 `(3, 8)` hai, to ulta `(8, 3)`, aur doosri entry set karne par `8 7`, jabki card 2 `3 8` rehta hai. Card 3 ki copy `blue gold` hai aur card 3 `red gold` hi hai.

## Samasya samjho

- Teen cards ek hi template se bani teen alag classes hain.
- `op` 3 aur 4 ki line mein pehle naya card aata hai, phir purana.

> **Note:** ulte card ke type mein dono type names ulte order mein hote hain.

## Hal tak pahuncho

### Example 1: mixed card ko ulta karna

`neha 4` wala `Duo<string, int>` lo. `flipped()` `4 neha` wala `Duo<int, string>` banata hai. Us par `setSecond("om")` call karo to `4 om`. Pehla card ab bhi `neha 4` hai.

**Kyun ye example?** dono objects kuch share nahi karte, aur unke type alag hain.

### Brute force

`NameCount`, `TwoNumbers` aur `TwoWords` teen classes likho, aur ulte `NameCount` ke liye chauthi. Har method chaar baar type karna padega.

### Optimal

Class template `A` aur `B` leta hai. Andar unhe members, parameters aur return types ke liye normal type names ki tarah use karte hain. Program jo bhi pair use kare, compiler uske liye asli class banata hai. Seedhe members kaafi hain: default copy dono values copy karti hai, aur `flipped()` `Duo<B, A>(b, a)` return karta hai.

## Code likho

Ek `Duo` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: values ko pointers ke peeche ya `static` members mein rakhna, jisse copy badalne par original bhi badal jaata hai.

**Seedhe members se har object ko, aur har copy ko, apni values milti hain.**
