## Samasya

**Ek class same naam wale do `default` methods ko kaise use karti hai?**

```text
Input        Output
10 2 4 5 4   METRO+BUS
1 1          METRO 14 14
1 5          29
3 2
2
```

Fare tables `10 + 2 * km` aur `4 + 5 * km` hain. 1 km ki ride bus se 9 ki hai, 5 km ki ride metro se 20 ki, aur 2 km ka sawal do baar 14 dikhata hai bina charge kiye.

## Samasya samjho

- Dono interfaces `fare` aur `line` define karte hain, to jab tak class dono override na kare, wo compile nahi hoti.
- Kind `3` ki query sirf dekhti hai; total sirf kind `1` badalta hai.

> **Note:** `Metro` variable mein rakha `SmartCard` bhi card ka override hi chalata hai.

## Hal tak pahuncho

### Example 1: 4 km par tie

Tables `6 + 1 * km` aur `2 + 2 * km` lo. 4 km ka metro 10 leta hai aur bus bhi 10, to card 10 charge karta hai aur `METRO` batata hai. 2 km ka metro 8 leta hai aur bus 6, to wo 6 charge karta hai aur `BUS` batata hai. Ab total query 16 deti hai.

**Kyun ye example?** ye comparison ke dono taraf dikhata hai, aur tie ka rule bhi.

### Brute force

Saare fares ki list rakho aur har total query par poori jodo. 100000 rides aur 50000 totals hon to lagbhag paanch arab jod ho jaate hain.

### Optimal

Jab do interfaces same default method dete hain, Java kisi ko nahi chunta. Class ko use override karna padta hai, aur har purana version interface ke naam se mil jaata hai: `Metro.super.fare(km)` aur `Bus.super.fare(km)`. `fare` ka override chhota wala return karta hai aur kuch nahi badalta. `ride` wo fare ek `long` field mein jodta hai, aur `total` wahi field return karta hai.

## Code likho

Ek `SmartCard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: paisa `fare` ke andar jodna. Kind `3` ke sawal bhi `fare` chalate hain, to wo bhi charge ho jaate.

**Defaults ka jhagda class suljhaati hai, aur side chunne ke liye `X.super.m()` hai.**
