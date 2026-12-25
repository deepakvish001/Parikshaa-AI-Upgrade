## Samasya

**Do numbers wala operation naam se kaise chuno, aur naya token sirf tab banao jab student ke paas koi na ho?**

```text
Input          Output
4              13
calc add 4 9   1
eat 17         5
calc gap 9 4   2
eat 5          printed 2
```

Do calculations `13` aur `5` dete hain. Roll `17` aur `5` dono naye hain, to do tokens chhapte hain.

## Samasya samjho

- `merge` ek function return karta hai; khud kuch calculate nahi karta.
- Supplier se poochne ka asar dikhta hai: ek token kharch ho jaata hai.

> **Note:** wapas aaya student koi token kharch na kare.

## Hal tak pahuncho

### Example 1: aalsi choice

Maan lo lines hain `eat 40`, `eat 40`, `eat 41`. Pehli ke liye `old` `null` hai, to `next.get()` `1` deta hai. Doosri ke liye `old` `1` hai, to wahi wapas, machine ko chhua hi nahi. Teesri ke liye machine `2` deti hai.

**Kyun ye example?** jo method jaldi pooch le wo aakhri student ko `3` de dega.

### Brute force

`main` ke andar calculation ke liye `if` chain, aur tokens ke liye map aur counter. Sahi hai, par rules program ke kisi aur hisse ko de nahi sakte.

### Optimal

`BiFunction` do values leta hai aur ek deta hai, to `Integer::sum` aur `Math::max` seedha fit hote hain; inhe method references kehte hain. `Supplier` kuch nahi leta aur `get()` call hone par value deta hai. Isliye `tokenFor` `old` ho to turant use return karta hai, aur `get()` uske baad hi call karta hai.

## Code likho

Input padho, `merge` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: `old` dekhne se pehle `next.get()` call karna, jaise `Objects.requireNonNullElse(old, next.get())` mein, jahan argument pehle compute hota hai.

**Supplier value ka vaada hai: tabhi poora karao jab chahiye.**
