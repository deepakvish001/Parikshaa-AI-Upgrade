## Samasya

**Kaunsi class har lamp ke teen chhote meters rakhti hai, jinka fit na hone wale numbers ko sambhalne ka apna tareeka hai?**

```text
Input        Output
2 3          255 44 44
SET 1 300    155 200 -56
ADD 1 -100   3 2 2
SET 2 2.75
```

`300` kisi meter mein fit nahi hota. Dimmer `255` par ruk jaata hai, counter aur trim `256` ka ek poora chakkar ghata kar `44` rakhte hain. `100` ghatana in rakhi hui values se shuru hota hai, `300` se nahi.

## Samasya samjho

- Har meter apni rakhi hui value mein jodta hai, isliye teenon alag ho jaate hain.
- Fraction ko ek meter round karta hai aur baaki do kaat dete hain.

> **Note:** zero ki taraf kaatne se `-2.75` banta hai `-2`, `-3` nahi.

## Hal tak pahuncho

### Example 1: overflow hota lamp

Ek lamp lo aur `SET 250` karo. Teenon `250` dekhte hain: dimmer aur counter wahi rakhte hain, trim `-6` rakhta hai. Phir `ADD 10` se `260`, `260` aur `4` bante hain. Dimmer `255` rakhta hai, counter `4`, trim `4`.

**Kyun ye example?** ek hi command teen alag numbers chhodti hai, aur agli command unhi se shuru hoti hai.

### Brute force

Normal arrays lo aur rules khud likho: rukne ke liye `Math.min` aur `Math.max`, apna half-to-even rounding, `Math.trunc` aur ghoomne ke liye do baar remainder. Speed theek hai, par har rule mein jaal hai, jaise `%` ka negative result dena.

### Optimal

Typed array ka slot usme likhi har cheez ko convert karta hai. `Uint8ClampedArray` rukta hai aur half ko even par le jaata hai. `Uint8Array` aur `Int8Array` zero ki taraf kaat kar ghoom jaate hain. To har kind ka ek array `n` length ka rakho, `set` assign kare aur `add` `+=` use kare. `+=` rakhi hui value padhta hai, jodta hai aur phir convert karta hai.

## Code likho

Ek `LightBoard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q + n) hai aur extra space O(n) hai.

Aam galti: dimmer ke liye `Math.round` lagana, jo `2.5` ko `3` bana deta hai jabki clamped array `2` rakhta hai.

**Array ka type hi usme har write ka rule hai.**
