## Samasya

**Kaunsi do office classes parcel ka charge lagati hain jab overload, override, fields aur constructor order sab matter karte hain?**

```text
Input       Output
4           74
v O F 4 2   174
v E F 4 2   144
v E H 4 2   510 510 100 125
z
```

Plain office 40 aur layers ke 4 leta hai, aur `Fragile` slip par 30 aur: 74. Express office wahi `stamp(Fragile)` chalata hai, jiski andar wali call express `stamp(Parcel)` tak pahunchti hai, to 100 aur judta hai: 174. Held parcel 144 ka hai. Uska seal 100 hai kyunki `rate` abhi set nahi tha.

## Samasya samjho

- `F` aur `H` wahi object dete hain; sirf variable ka type alag hai.
- `r E x` inherited field badalta hai, `x x` express field.
- `seal` construction par jam jaata hai, `header()` aaj ke rate se jawab deta hai.

> **Note:** `f` ko `Parcel` mein cast karne se object seedha parcel nahi ban jaata.

## Hal tak pahuncho

### Example 1: express office par fragile slip

Weight 2, ek layer, slip `F`. Express office ka apna `stamp(Fragile)` nahi hai, to inherited wala chalta hai. Wo `Parcel` argument se `stamp` call karta hai; object express hai, to express version chalta hai: `super` 20 aur 2 deta hai, phir 2 guna 25 judta hai, aur bahar wala method 30 jodta hai. Charge 102 hai.

**Kyun ye example?** ek line mein overload ka faisla aur override ka faisla dono hue.

### Brute force

Har charge list mein rakho aur har sawaal par aakhri `k` jodo. Aadhi lines stamp aur aadhi sawaal hon to lagbhag 900 million jod hote hain.

### Optimal

Har method rules ke mutabiq likho aur dispatch Java par chhodo. `rate` bina prefix ke padho, taaki har class apna field dekhe. Register ke liye prefix sums rakho: entry `i` pehle `i` charges ka total hai, aur aakhri `k` naye entry minus `k` jagah peeche wali hai.

## Code likho

Ek `ExpressOffice` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: express office ko fragile slips ke liye alag price dena, ya `25` inherited field mein likhna.

**Teen sawaal alag poochho: kaunsi signature, kiski method body, kiska field.**
