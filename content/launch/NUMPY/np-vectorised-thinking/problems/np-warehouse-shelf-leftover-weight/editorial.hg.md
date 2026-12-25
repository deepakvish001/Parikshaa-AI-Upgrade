## Samasya

**Har shelf par uske `k` sabse bhaari parcels hatne ke baad kitna wazan bachta hai?**

```text
Input       Output
1           2 3 9 7 8
5 1
7 3 7 3 7
4 9 4 9 4
```

Shelf 3 par wazan 9 aur 9 hain, ek bachta hai. Shelf 7 par 4, 4 aur 4 hain, to 8 bachta hai.

## Samasya samjho

- Shelf number `10^9` tak jaate hain, isliye unhe array position nahi bana sakte.
- List ki har shelf print hoti hai, wazan `0` ho tab bhi.

> **Note:** gaye hue parcels ko delete mat karo, zero karo.

## Hal tak pahuncho

### Example 1: do shelves mile hue

Parcels `(5, 2), (4, 9), (5, 6), (5, 4)` aur `k = 1`. Shelf se sort, bhaari pehle: `(4, 9), (5, 6), (5, 4), (5, 2)`. Shelf ke andar jagah 0, 0, 1, 2 hain. Rakhi values 0, 0, 4, 2 hain, to shelf 4 par 0 aur shelf 5 par 6.

**Kyun ye example?** ek shelf khaali hoti hai aur phir bhi dikhni chahiye.

### Brute force

Lists ki dictionary, har list sort karke jodo. Sahi hai, par har parcel par Python loop chalta hai.

### Optimal

`np.lexsort((-weight, shelf))` pehle aakhri key se sort karta hai: shelf se, aur shelf ke andar girte wazan se. Block wahan shuru hota hai jahan shelf pichli se alag ho. Har start ko block size baar repeat karke `np.arange(n)` se ghatao, to har parcel ki shelf ke andar jagah milti hai. `k` se chhoti jagah wale gaye, to `np.where` unhe `0` kar deta hai. Phir `np.add.reduceat` har block jodta hai, aur `s[starts]` shelves ko badhte order mein deta hai.

## Code likho

Input padho, `leftover` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: lexsort ki keys ulti likhna, ya gaye parcels filter karke khaali shelves kho dena.

**Sort karo, block ke starts nikalo, aur group ka har sawaal array ka sawaal ban jaata hai.**
