## Samasya

**Java `T` ko mita deta hai, to generic shelf type kaise jaanche aur asli array kaise banaye?**

```text
Input               Output
4                   BC
add comic moti 20   B
add book gita 90    Book[] 2 moti:20* gita:90
all B               Book[] 2 moti:20* gita:90
all B
```

Comic ek book hai, isliye `Book` shelf aur `Comic` shelf dono use rakhti hain, jabki saada book sirf `Book` shelf par jaata hai. Dono `all B` lines barabar hain kyunki har call naya array deta hai.

## Samasya samjho

- Comic ek saath do shelves ka hai.
- `null` kisi ka nahi.
- Program har result ko typed variable jaise `Book[]` mein rakhta hai.

> **Note:** program ko jo bhi array milta hai, wo usmein `null` likh deta hai.

## Hal tak pahuncho

### Example 1: ek object, kai shelves

Note `puja` chaaron shelves ko do. `Book.class.isInstance("puja")` false hai, comic wala bhi. `String.class.isInstance("puja")` true hai, isliye wo cast hokar wahan rakha jaata hai. `Integer` shelf use mana karti hai. Print hone wali line `W` hai.

**Kyun ye example?** class token ka ek hi test usi object ke liye chaar alag jawab deta hai.

### Brute force

Har shelf ki list rakho, `isInstance` se jaancho aur har `all` par naya typed array banao. Zyada se zyada 2000 operations par ye kaafi tez hai.

### Optimal

Constructor ko mila token rakh lo. `type.isInstance(item)` false ho to `offer` false return karta hai, `null` bhi isi mein aa jaata hai; warna `type.cast(item)` jodta hai. `toArray` `Array.newInstance(type, size)` se array banata hai aur list usmein copy karta hai. Array sach mein `Book[]` ya `String[]` hai, isliye caller ka assignment chalta hai.

## Code likho

Ek `Shelf` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: `(T[]) list.toArray()` return karna. Warning ke saath compile hota hai, par array `Object[]` hai aur caller ko `ClassCastException` milta hai.

**Run time par type chahiye to uski class pass karo.**
