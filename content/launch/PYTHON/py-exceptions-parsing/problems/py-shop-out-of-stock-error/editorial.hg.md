## Samasya

**Fail hua order caller ko kaise bataye ki kaunsa item kitna kam tha?**

```text
Input    Output
1 3      ok 2
rice 5   rice: wanted 4, left 2
rice 3   dal: wanted 1, left 0
rice 4   rice 2
dal 1    dal 1
         errors 2
```

Pehle order ke baad `rice` 2 bachta hai. Agla 4 maangta hai, to `sell` item `rice`, wanted 4 aur left 2 wali error raise karta hai. `dal` stock mein nahi, to left 0.

## Samasya samjho

- Jitna hai utna hi bechna theek hai aur 0 bachta hai.
- Har error object rakha jaata hai aur sab orders ke baad dobara padha jaata hai.

> **Note:** har error ko apni details yaad rehni chahiye.

## Hal tak pahuncho

### Example 1: do kam pade orders

Maano 6 pens hain. 10 ka order 10 aur 6 wali error raise karta hai, aur stock 6 hi rehta hai. 8 ka order 8 aur 6 wali doosri error deta hai. Baad mein program dono objects se shortfall 4 aur 2 print karta hai.

**Kyun ye example?** ye dikhata hai ki ek class ki do errors alag data rakhti hain aur failure kuch nahi badalta.

### Brute force

Koi special value return karo aur program mein fail orders ki list rakho. Chalta hai, par caller check karna bhool sakta hai, aur details haath se pass karni padti hain.

### Optimal

`OutOfStock` ko `Exception` ki subclass banao. Uska `__init__` message `super().__init__` ko deta hai aur `item`, `wanted`, `left` ko `self` par rakhta hai. `sell` `get` se quantity nikalta hai, `qty` se kam ho to error raise karta hai, aur tabhi ghatata hai. Caller naam se pakad kar attributes padhta hai.

## Code likho

Input padho, `sell` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n + q) hai.

Aam galti: details class par save karna, jisse har bachi error aakhri wali dikhati hai.

**Exception ek object hai, use handler ke kaam ka data do.**
