## Samasya

**Class passes ko bina gap ke number kaise de aur hamesha jaane ki kitne abhi bahar hain?**

```text
Input           Output
6               101
issue asha 2    refused
issue ravi 40   102
issue meena 5   ok
back 101        already
back 101        1
out
```

Asha ko `101` milta hai. `40` din wali request kuch bhi ginne se pehle mana ho jaati hai, isliye Meena ko `102` milta hai. `101` do baar lautane par ginti ek hi baar ghatti hai, aur `1` bachta hai.

## Samasya samjho

- Mana ki hui request `refused` print karti hai aur kuch nahi badalti.
- Pass ek hi baar lautaya ja sakta hai, par dikhaya kabhi bhi ja sakta hai.
- Agla serial kabhi nahi ghatta, jabki bahar wale passes ki ginti ghatti hai.

> **Note:** serial numbers aur bahar wale passes do alag ginti hain.

## Hal tak pahuncho

### Example 1: beech mein ek mana

`0` din ki request mana hoti hai, koi number kharch nahi hota. `3` din ki request serial `101` aur ek pass bahar deti hai. `8` din wali `102` aur do bahar. `102` lautane par ek bahar bachta hai, aur agla pass phir bhi `103` hai, `102` nahi.

**Kyun ye example?** isse dikhta hai ki ek hi counter dono kaam kyun nahi kar sakta.

### Brute force

Saare passes ki list rakho aur har `out` par na laute hue gino. Sahi hai par dheema, aur har pass par flag phir bhi chahiye.

### Optimal

Constructor private hai, to andar aane ka ek hi raasta `issue` hai, aur wo pehle days check karta hai. Constructor static counter se agla serial leta hai, use `final` field mein rakhta hai aur bahar wale passes ki static ginti badhata hai. Serial, naam aur days `final` hain. Sirf `returned` flag badal sakta hai, aur `handBack` ginti tabhi ghatata hai jab wo us flag ko palatta hai.

## Code likho

Ek `GatePass` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: ye check karne se pehle ginti ghata dena ki pass pehle hi laut chuka hai ya nahi.

**Pehle check, phir ginti, aur har pass ko sirf ek baar gino.**
