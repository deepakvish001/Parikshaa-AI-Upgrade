## Samasya

**Teen level ki class chain kis order mein banti hai, aur har level ko kya dikhta hai?**

```text
Input          Output
3              enter Bus
new B red 30   enter Vehicle
start 1        Vehicle #1 ready: red seats=?
tag 1          Bus fields
               Bus ready: red seats=30
               engine on
               doors closed
               #1 red seats=30
```

`Bus` apni line likhta hai, phir `super` `Vehicle` chalata hai, jiski `label()` call `Bus` tak pahunchti hai. Wahan seats `?` dikhti hain aur baad mein 30.

## Samasya samjho

- `enter` lines `super` se pehle aa sakti hain, kyunki wo `this` use nahi karti.
- Fail hone wali bus ke saare parents chal chuke hote hain.

> **Note:** bachche ka `#private` field parent ke chalte waqt hota hi nahi; wahan padhne par error aata, isliye yahan values public hain.

## Hal tak pahuncho

### Example 1: fail hone wali bus

`new Bus("x", 0, log)` `enter Bus`, `enter Vehicle` likhta hai, serial leta hai aur `?` wali ready line likhta hai. Phir fields bante hain, check throw karta hai aur `Bus ready` nahi likha jaata.

**Kyun ye example?** koi bus nahi bani, phir bhi serial chala gaya.

### Brute force

`extends` ke bina teen classes likho aur parent ki saari lines har bachche mein dohrao. Order haath se tay hota hai aur har badlav teen jagah karna padta hai.

### Optimal

Har bachche ke constructor mein `super` call karo aur sirf apna hissa jodo. `busFields = this.log("Bus fields")` jaisa field theek tab chalta hai jab `super` lautta hai. `label` `super.label()` aur `this.seats ?? "?"` use kare. `start` mein `super.start()` ki jagah tay karti hai ki pehle kya aur baad mein kya.

## Code likho

Ek `SleeperBus` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: value ko `super` se pehle check karna, jisse parent ki lines chhup jaati hain aur serial bach jaata hai.

**Pehle parents, phir fields, phir bachcha, par methods shuru se bachche wale hote hain.**
