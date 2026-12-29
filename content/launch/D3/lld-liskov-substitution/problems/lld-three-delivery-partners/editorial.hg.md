## Samasya

**Teen partners se ek hi vaada nibhwao, taaki dispatcher ko koi special case na chahiye.**

```text
Input                Output
7                    30
partner raju cycle   sky
partner sky drone    raju
quote sky 450 20     16
send p1 450 20       yes
send p2 450 3
quote raju 450 3
cancel p1
```

20 km ke liye drone ke 30, cycle ke 50 se kam hain. 3 km ke liye cycle ke 16, drone ke 30 se kam hain.

## Samasya samjho

- Purani cycle aur van vaade se zyada maangti hain: wo kuch weights ko mana karti hain.
- Purana drone kam lautata hai: paise, ek 0, aur cancel par aadha hi paisa. Purani van ek id do baar book karti hai.
- Ye sab compile ho jaata hai. Sirf vaade par likha test ise pakadta hai.

> **Note:** Child parent se zyada le sakta hai aur zyada vaada kar sakta hai, kam kabhi nahi.

## Hal tak pahuncho

### Example 1: Diwali se pehle mithai ki dukaan

6000 grams ka dabba 4 km jaana hai. Cycle ko 18 ki do trips chahiye, yaani 36. Van 60 + 4 + 24 = 88 leti hai, drone 8550 paise, yaani 86. Dabba cycle ko milta hai.

**Kyun ye example?** Parcel ek trip ke liye bhaari hai, aur caller ko pata bhi nahi chalta.

### Brute force

Dispatcher ko har partner ki aadat sikhao. Phir usme har class ka ek `if` hai, aur agla caller, koi price list ya app, cycle ke saath 6 kg bhejta hai aur crash hota hai.

### Optimal

Limits ko har partner ke andar hi sambhalo: zyada trips, kam se kam weight, round kiye rupaye. Books sabki ek jaisi hain, isliye `LedgerPartner` unhe ek baar rakhta hai aur child se sirf `quote` maangta hai. `Dispatcher` numbers milata hai aur yaad rakhta hai ki kaun si id kiske paas hai.

```text
  Dispatcher ----------------> «interface» Partner
  addPartner, send     0..*    quote, book, cancel, due
  cancel, total                   ^              ^
  id -> partner                   |              |
                          LedgerPartner       Walker
                          id -> price      (the program's)
                          book, cancel, due
                            ^     ^     ^
                            |     |     |
              CyclePartner -+     |     +- DronePartner
              quote          VanPartner    quote
                             quote
```

## Code likho

Ek `Dispatcher` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p) for a parcel hai aur extra space O(b) hai.

Aam galti: "Nahi ho sakta" ke liye 0 ya -1 return karna. Jo caller sabse kam daam dhoondhta hai wo theek usi ko chunega.

**Jo input parent leta hai wo sab lo, aur aisa kuch mat lautao jo parent na lautata.**
