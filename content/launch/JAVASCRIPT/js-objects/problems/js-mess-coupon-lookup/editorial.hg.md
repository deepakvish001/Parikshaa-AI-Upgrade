## Samasya

**Nested value ko surakshit kaise padho aur asli `0` ko khaali se alag kaise pehchano?**

```text
Input       Output
3 3         5
11 5        no record
12 nomess   0
13 0
11
12
13
```

Roll 11 ka record poora hai, isliye 5 print hota hai. Roll 12 mein `mess` nahi, isliye record nahi hai. Roll 13 ke coupons 0 hain, jo asli value hai aur 0 hi print hoti hai.

## Samasya samjho

- Roll number, `mess` aur `coupons` teeno alag-alag gayab ho sakte hain.
- Zero coupons ek normal answer hai, gayab value nahi.

> **Note:** `?.` aur `??` sirf `null` aur `undefined` par waisa behave karte hain jaisa humein chahiye.

## Hal tak pahuncho

### Example 1: do students wali book

Maano roll 3 ka record `{ mess: {} }` hai aur roll 4 ka `{ mess: { coupons: 0 } }`. Roll 3 ke liye `book[3]?.mess?.coupons` `mess` tak pahunchta hai, `coupons` nahi milta aur `undefined` deta hai, to `??` `"no record"` return karta hai. Roll 4 ke liye chain `0` deti hai aur `??` use nahi chhedta. Roll 9 ke liye `book[9]` hi `undefined` hai, chain wahin ruk jaati hai.

**Kyun ye example?** isme do depth par gayab hissa hai aur ek zero jo bachna chahiye.

### Brute force

Teen checks likho: record hai kya, usme `mess` hai kya, `mess` mein `coupons` hai kya. Ye sahi hai par lamba hai, aur ek check bhoologe to program crash karega ya `undefined` print hoga.

### Optimal

`?.` ke left wali cheez `null` ya `undefined` ho to wo wahin rukkar `undefined` deta hai. To ek hi expression saare levels paar karta hai. Phir `??` right side tabhi deta hai jab left `null` ya `undefined` ho, yahi gayab wala case hai.

## Code likho

Input padho, `couponsLeft` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per lookup hai aur extra space O(1) hai.

Aam galti: `|| "no record"` likhna, jo `0` ko bhi phenk deta hai, kyunki `0` false maana jaata hai.

**Pahunchne ke liye `?.`, bharne ke liye `??`, aur zero ko number rehne do.**
