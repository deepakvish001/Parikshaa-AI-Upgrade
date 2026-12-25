## Samasya

**Ek method alag magar related types wali lines ke beech gaadiyan kaise shift kare?**

```text
Input     Output
6         2
A 11      1
A 12      13
O 21      -
A 13      -
M 0 3 2   11 12
M 1 4 5   21
```

Bus bay `Bus` rakhta hai, to AC buses `11` aur `12` wahan ja sakti hain. Ordinary gate par sirf bus `21` hai, to paanch maangne par ek hi shift hoti hai.

## Samasya samjho

- `from` gaadiyan deta hai, isliye wo `? extends T` hai.
- `to` unhe leta hai, isliye wo `? super T` hai.
- Order bana rehta hai: aage wali pehle nikalti hai aur peeche lagti hai.

> **Note:** shift karte waqt `from.size()` badalta hai, isliye wo loop ki limit nahi ban sakta.

## Hal tak pahuncho

### Example 1: chhota shed

Shed mein `4 6 8` hain aur ground khaali hai. `k` `2` ke saath `4` uthao aur ground mein lagao, phir `6`. Ginti `2` hai, to ruko. Shed mein `8` bacha, ground `4 6` hai, method `2` return karta hai. `k` `2` wali doosri call sirf `8` le jaati hai aur `1` return karti hai.

**Kyun ye example?** pehli call `k` par rukti hai, doosri line khaali hone par.

### Brute force

Array lists lo aur hamesha index `0` hatao. Result wahi aata hai, par har removal peeche ki saari gaadiyan khiskata hai.

### Optimal

Tab tak loop chalao jab tak `k` se kam shift hui hon aur `from` khaali na ho. `Deque<? extends T>` par `pollFirst()` ek `T` deta hai, aur `Deque<? super T>` `T` accept karta hai, to cast nahi chahiye. Compiler har call ke liye `T` khud chunta hai, jaise AC buses bay mein jaayein to `Bus`. Ulti disha, jaise ground se shed, compile hi nahi hoti.

## Code likho

Input padho, `shift` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: loop test `moved < from.size()` likhna, jo line ka lagbhag aadha hissa hi shift karta hai.

**`extends` se padho, `super` mein likho.**
