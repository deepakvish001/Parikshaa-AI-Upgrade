## Samasya

**Har machine ko sirf us kaam ke methods do jo wo kar sakti hai.**

```text
Input                     Output
7                         desk printed bill
simple desk               hall scan 1 letter
office hall               hall sent letter to 5550123
print desk bill           hall printed notice
scan hall letter          hall scan 2 photo
fax hall letter 5550123
print hall notice
scan hall photo
```

`desk` print karta hai. `hall` print aur fax karti hai aur do baar scan, isliye uske scan ke number 1 aur 2 hain.

## Samasya samjho

- Interface ek vaada hai. Khaali method wo vaada hai jo nibhaya nahi gaya.
- Program interfaces par bharosa karta hai, isliye wo utna hi sachcha hai jitni tumhari classes.
- Scan ki ginti ek machine ki hoti hai, isliye wo object ka field hai.

> **Note:** Yahi interface segregation hai: koi bhi aise methods na uthaye jo use chahiye hi nahi.

## Hal tak pahuncho

### Example 1: do machine wali chhoti dukaan

`till` naam ki machine `SimplePrinter` hai aur `back` `CopyMachine` hai. Wo kya kar sakti hain, ye poochne par `print` aur `print scan` milta hai. `back` se fax karne par `cannot` aata hai, aur uske pehle scan ko phir bhi number 1 milta hai.

**Kyun ye example?** Mana karna class ki shakl se aata hai. Kisi machine ko uske liye code nahi likhna pada.

### Brute force

Ek hi `Machine` interface rakho aur jo kaam machine nahi kar sakti uski body khaali chhod do. Aaj koi kharch nahi. Par bulane wale ko saaf jawab ki jagah khaali text milta hai, aur `Machine` ka har naya method har class mein jodna padta hai.

### Optimal

Har tarah ke kaam ka ek interface lo. `SimplePrinter` `CanPrint` leta hai, `CopyMachine` `CanScan` jodti hai, aur `OfficeMachine` `CanFax` jodti hai. Office machine wo sab karti hai jo copy machine karti hai, isliye wo usi se ban sakti hai aur sirf fax jodti hai.

```text
  «interface»      «interface»      «interface»
   CanPrint          CanScan           CanFax
   printPage         scanPage          faxPage
    ^  ^  ^           ^    ^              ^
    |  |  |           |    |              |
    |  |  +-----------|----+--------------+---- OfficeMachine
    |  +--------------+------------------------ CopyMachine
    +------------------------------------------ SimplePrinter
```

## Code likho

Ek `SimplePrinter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a command hai aur extra space O(1) for a machine hai.

Aam galti: Jo method fit nahi hota usme error throw karna. Method phir bhi wahan hai, isliye class ab bhi us kaam ka daawa karti hai, aur istemal karne wale ko sach bahut der se pata chalta hai.

**Agar kisi class mein method ke paas karne ko kuch nahi, to interface bahut chauda hai.**
