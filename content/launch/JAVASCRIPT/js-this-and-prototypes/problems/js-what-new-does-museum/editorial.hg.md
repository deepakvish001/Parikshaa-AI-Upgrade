## Samasya

**`new` ka kaam apne function se kaise karoge?**

```text
Input            Output
3                1 104 0 2
make 1 2 4 100   1 104 7 2
tag 1 7
show 1
```

Ticket object `Ticket.prototype` ke saath banta hai, phir `Ticket` use bharta hai. Baad mein prototype ka `tag` badlo to purane ticket se bhi dikhta hai.

## Samasya samjho

- Naya object prototype se juda hota hai, uski copy nahi.
- Returned primitive ignore hota hai; returned object ya function jeet-ta hai.

> **Note:** yahan `null` object nahi hai, chahe `typeof null` aisa bole.

## Hal tak pahuncho

### Example 1: ek stamp aur ek guide

`myNew(Stamp, 4)` object banata hai, `Stamp` usme 4 rakhta hai aur number 5 return karta hai. Number object nahi hai, to stamp object hi milta hai. `myNew(Guide, 3)` bhi object banata hai, par `Guide` function return karta hai, to result wahi function hai aur object chhoot jaata hai.

**Kyun ye example?** dono cases aakhri step ke ulte raaste lete hain.

### Brute force

Har kind ke rules se line ka andaza lagao. Numbers milte hain par naye constructor ke liye kaam nahi karta.

### Optimal

`Object.create(Ctor.prototype)` juda hua khaali object banata hai. `Ctor.apply(obj, args)` constructor ko use `this` banakar chalata hai. Phir result dekho: wo `null` na ho, aur uska `typeof` `"object"` ya `"function"` ho. Array is test ko pass karta hai. Tab result do, warna `obj`. Link live hai, isliye prototype ke baad ke badlav dikhte hain.

## Code likho

Input padho, `myNew` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total arguments) hai aur extra space O(records) hai.

Aam galti: `return result || obj` likhna, jo number ya string wapas de deta hai jise `new` ignore karta.

**Jodo, chalao, aur return value tabhi rakho jab wo object ho.**
