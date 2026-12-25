## Samasya

**Riders aate jaate rahein, phir bhi train tab tak kaise ruke jab tak har sawaar ka kaam na ho?**

```text
Input   Output
3 2     station 1: work 5, aboard 1
1 3 5   station 2: work 12, aboard 2
2 3 7   station 3: work 12, aboard 0
```

Station 1 par `5` points wala ek rider hai. Station 2 par `7` wala doosra rider chadhta hai, to line `12` dikhati hai. Dono station 3 par utarte hain.

## Samasya samjho

- Jis group ka intezaar karna hai wo har station par alag hai.
- Jo rider utar gaya uska phir intezaar nahi karna.
- Jo rider chadhta hai use train ke uske bina chal paane se pehle gin lena hai.

> **Note:** `CyclicBarrier` ka size fixed hota hai, isliye wo yahan fit nahi.

## Hal tak pahuncho

### Example 1: ek station par adla badli

Guard hamesha ek party hai. A chadhta hai: do parties. Station 1 par A kaam karke rukta hai; guard arrive karta hai, phase aage badhta hai. B chadhta hai: teen parties. Station 2 par A utarta aur deregister karta hai; B aur guard ke arrive hote hi phase aage badhta hai aur do parties bachti hain.

**Kyun ye example?** isme ginti ke dono badlav dikhte hain, ek upar aur ek neeche.

### Brute force

`aboard`, `done` aur `station` number ko `synchronized` mein rakho. Rider station number badalne tak rukein, aur guard tab tak jab tak `done` aur `aboard` barabar na hon. Chalta hai, par kai counters saath sambhalne padte hain.

### Optimal

`Phaser` chalte chalte apni parties ginta hai. Use `1` party, guard, ke saath banao. `board` `register` call karta hai, jo guard rider ke start hone se pehle karta hai, to naya rider turant gina jaata hai. `finishStation` `arriveAndAwaitAdvance` call karta hai. `getOff` `arriveAndDeregister` call karta hai, jo arrive karke bina ruke parties ghata deta hai. Guard ka `leaveStation` `arriveAndAwaitAdvance` ke baad sawaar riders ki ginti lautata hai. Wo ginti `onAdvance(phase, parties)` ke andar `parties - 1` se lo: ye kisi ke chhootne se pehle chalta hai, to beech mein koi utar nahi sakta. Baad mein `getRegisteredParties()` poochna late ho sakta hai.

## Code likho

Ek `Journey` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s * r) hai aur extra space O(1) hai.

Aam galti: rider ki pehli call ke andar register karna, jab tak train nikal chuki ho sakti hai, ya aakhri station par bina deregister kiye arrive karna.

**`Phaser` mein zaroorat se pehle judo aur kaam khatam hote hi chhodo.**
