## Samasya

**Object banane wale methods ka ek hi set class aur uske children dono ke kaam kaise aaye?**

```text
Input                   Output
4                       anu 120
card score anu:120      om 45*
card notout om:45       no
card junior ria:51      jai 10*
balls notout jai 4600
```

`anu:120` aam score hai. `om` `NotOut` se aata hai, isliye line `*` par khatam hoti hai. `ria:51` junior rule mein fail hai. Balls 4, 6, 0, 0 ka jod 10 hai.

## Samasya samjho

- Card kai tarah se toota ho sakta hai.
- `NotOut` aur `Junior` likhe hue hain aur tumhare methods use karte hain.
- `Junior` `valid` ko badal deta hai.

> **Note:** balls ka total bhi usi jaanch se guzre jis se card guzarta hai.

## Hal tak pahuncho

### Example 1: chhota batter

`Junior.from_balls("ved", "666666666")` bulao. Total 54 hai. Method `ved:54` likhta hai aur `cls.from_card` bulata hai. Yahan `cls` `Junior` hai, to `cls.valid` junior wala hai, aur wo mana karta hai. Result `None` hai.

**Kyun ye example?** yahi code `Score` ke liye 54 maan leta.

### Brute force

Har child class mein `from_card` aur `from_balls` apne naam aur limit ke saath dobara likho. Jawab sahi aata hai, par teen copies ko ek jaisa rakhna padta hai.

### Optimal

Class method ko `cls` mein wahi class milti hai jis par use bulaya gaya. Isliye `from_card` `cls.valid(card)` poochta hai aur `cls(name, int(runs))` lautata hai. `from_balls` digits jodkar card `cls.from_card` ko deta hai, to jaanch aur banana ek hi jagah rehte hain. `valid` ko na object chahiye na class, isliye wo static method hai.

## Code likho

Ek `Score` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(1) hai.

Aam galti: class method ke andar `Score(...)` ya `Score.valid` likhna; tab children ka mark ya limit kho jaata hai.

**`cls` se banao, har child ka kaam ho jaayega.**
