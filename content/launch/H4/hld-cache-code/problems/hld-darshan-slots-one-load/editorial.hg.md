## Samasya

**Rakhe hue se jawab do, open load se jodo, ya naya start karo; aur jaano ki kaunsa load judne ke liye purana ho chuka hai.**

```text
Input              Output
9                  load 1 mon
10                 anu waits
ask 0 anu mon      bala waits
ask 1 bala mon     load 2 tue
ask 2 chitra tue   chitra waits
answer 3 1 40      anu 40
ask 4 dev mon      bala 40
fail 5 2           dev 40
ask 6 esha tue     chitra sorry
ask 13 farid mon   load 3 tue
                   esha waits
                   load 4 mon
                   farid waits
```

Load 1 `anu` aur `bala` ke kaam aata hai. Uska 40 `dev` ke bhi kaam aata hai, second 12 tak. Load 2 `chitra` ke liye fail hota hai, aur `esha` load 3 aise start karti hai jaise kisi ne poocha hi na ho.

## Samasya samjho

- Jis pehle caller ko kuch na mile wahi load start karta hai. Us din ke baaki sab sirf apna naam jodte hain.
- Rakhne ka samay jawab aane par shuru hota hai, sawaal jaane par nahi.
- Bhare hue din ka sabse zyada poocha jaane wala jawab 0 slots hai. `None` se compare karo.

> **Note:** Agar number sirf rakha jaaye aur load baanta na jaaye, to uske khatam hone wale second me das callers das sawaal bhejenge.

## Hal tak pahuncho

### Example 1: sawaal aur jawab ke beech booking

`sun` ka load 1 `anu` ke saath nikalta hai. 1 par din ki booking hoti hai: `sun` se load 1 ka ishaara kat jaata hai. `bala` ko koi open load nahi milta aur wo load 2 start karti hai. Load 1 ka jawab aane par wo din ka open load nahi hai, isliye 9 sirf `anu` ko jaata hai.

**Kyun ye example?** Koi nahi jaanta ki load 1 ne number booking se pehle padha ya baad me. Naye callers ke liye use pehle ka hi maanna hoga.

### Brute force

Saare loads, bookings aur callers ko rows me rakho aur har baar dhoondho. Sahi hai, par har sawaal poora din padhta hai.

### Optimal

Teen chhote maps. `waiting` load se uske callers tak, `open` din se us load tak jisse jud sakte hain, `kept` din se number aur uske end tak. Booking din ko `open` aur `kept` se hataati hai aur `waiting` ko kabhi nahi chhooti, isliye koi caller khota nahi. Jawab aane par pehle dekho ki load abhi bhi `open` me hai.

## Code likho

Ek `SlotDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per call, and one step for each caller answered hai aur extra space O(d + w) for d days and w waiting callers hai.

Aam galti: Intezaar karne walon ko din par taang dena. Booking ke baad same din ke do loads chalte hain; tab pehla jawab sabko chala jaata hai, unhe bhi jinhone booking ke baad poocha aur jinhe purana number nahi dikhna chahiye.

**Ek load ka kaam baanto, par sirf un logon me jinke liye uska jawab abhi bhi sahi hai.**
