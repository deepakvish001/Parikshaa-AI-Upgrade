## Samasya

**Ek hi naam `Parcel<T>` numbers ke liye ek rule aur `bool` aur `string` ke liye doosre rules kaise follow kare?**

```text
Input           Output
4               NUMBER -45 2 2
ONE i -45       EXPRESS 25
ONE b 1         NAME ASHA 4 8
ONE s asha      BAG 35
BAG b 3 1 0 0
```

-45 ek 2 digits wala number hai. `true` express mail hai. Naam capitals mein likha jaata hai aur har letter ke 2 lagte hain. Teen jawabon ka bag 25, 5 aur 5 jodta hai.

## Samasya samjho

- Item ka type rule tay karta hai, aur program letter dekh kar type chunta hai.
- C++ mein `bool` bhi ek tarah ka number hai, isliye general template use chup chaap le leta hai.
- Bag sirf `fee` use karta hai, kai baar.

> **Note:** minus sign digit nahi hai, aur 0 mein ek digit hai.

## Hal tak pahuncho

### Example 1: compiler kya chunta hai

`Parcel<int>::fee(-700)` ka koi special version nahi, to general chalta hai: text -700 hai, chaar characters, ek sign hai, isliye 3. `Parcel<bool>::fee(false)` specialisation se milta hai aur 5 deta hai.

**Kyun ye example?** chunaav compile ke time sirf type dekh kar hota hai.

### Brute force

`feeForInt`, `feeForBool` aur `feeForName` likho aur haath se chuno. Chalta hai, par `handle<T>` ek function nahi ban sakta, kyunki use pata nahi hoga kaunsa naam call kare.

### Optimal

General template `to_string` use karta hai aur ginti se sign hata deta hai. Phir `template <> struct Parcel<bool>` aur `template <> struct Parcel<string>` un do types ke liye poori class badal dete hain. Specialisation general se kuch share nahi karti, isliye dono functions dobara likhe jaate hain.

## Code likho

Ek `Parcel` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(length) hai.

Aam galti: `bool` wala version chhod dena; code phir bhi compile hota hai aur express mail ke liye `NUMBER 1 1` print karta hai.

**Common rule ek baar likho, aur sirf alag types ko specialise karo.**
