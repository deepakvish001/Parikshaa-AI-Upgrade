## Samasya

**Apna bind har call ka `this` fix kare aur phir bhi `new` ko jeetne de, kaise?**

```text
Input              Output
2 4                asha 2 box+pen
asha ravi          asha 3 box
bind 0 0 1 box     new 2 2 box+bag courier
method 1 1 1 pen
plain 1 0
new 1 1 bag
```

Bound function ke saath asha aur `box` chalte hain. Ravi ka method call ise badal nahi sakta. `new` asha ko ignore karta hai, `box` rakhta hai, aur naya courier banata hai.

## Samasya samjho

- Chaar tareeke hain: seedha call, method call, `call` aur `new`.
- Dobara bind karne se items judte hain, courier kabhi nahi badalta.
- `Delivery` ka lautaya object `new` se bahar aana chahiye.

> **Note:** arrow function ka apna `this` nahi hota aur us par `new` nahi lagta.

## Hal tak pahuncho

### Example 1: bound function ko bind karna

`Delivery` ko `tara` aur `jam` se bind karo, phir us result ko `om` aur `tea` se. Bina items ka seedha call andar wale function tak pahunchta hai, jo `tara` lagata hai, to tara `jam` aur `tea` uthati hai. `new` ke saath dono layers construct karti hain, aur naye object ko dono items milte hain.

**Kyun ye example?** om kahin nahi aata, aur items ka order binding ke order jaisa hai.

### Brute force

`function () { return fn.apply(ctx, ...) }` lautao. Saare aam calls pass hote hain, par `new` mein parcels bound courier ko milte hain aur naya object khaali rehta hai.

### Optimal

Normal function lautao aur `preset` ke saath `later` jodo. `new.target` set ho to `new fn(...args)` lautao, jo sahi prototype aur sahi return rule deta hai, aur kitni bhi layers par chalta hai. Warna `fn.apply(ctx, args)` lautao.

## Code likho

Input padho, `hardBind` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * p) hai aur extra space O(p) hai.

Aam galti: `this || ctx` likhna, jisse method call karne wala hi parcel le leta hai.

**Binding se taqatwar sirf `new` hai.**
