## Samasya

**Kaunsi class jaanti hai ki uske kitne objects maujood hain aur aaj tak kitne naye bane?**

```text
Input   Output
5       1 1 1
1       2 1 1
2 1     1 1
3 1     2 2 2
1       3 2 2
2 2
```

Pass 1 diya jaata hai aur uska duplicate banta hai, to do kaagaz bahar aur ek pass issued. Pehla kaagaz phaadne par ek bachta hai. Naye issue ko number 2 milta hai, aur uska duplicate teen kaagaz bahar karta hai.

## Samasya samjho

- `out` objects ke saath chalta hai: har construction par badhta aur har destruction par ghatta hai.
- `issued` sirf badhta hai, aur sirf bilkul naye pass par.

> **Note:** C++ jo copy khud likhta hai wo kisi static counter ko nahi chhooti.

## Hal tak pahuncho

### Example 1: do issues ke beech ek tear

Pass do: `made` 1 aur `alive` 1. Phaado: destructor `alive` ko 0 karta hai, `made` 1 rehta hai. Phir se do: number `++made` hai, yaani 2, aur `alive` 1. Number `alive` se aata to phir 1 hota.

**Kyun ye example?** dono counters alag sawaalon ke jawab hain aur unhe milana nahi chahiye.

### Brute force

Counts `main` mein rakho aur har request ke paas badlo. Ye tab tak chalta hai jab tak kahin aisi copy na bane jiske baare mein socha nahi tha, jaise container ya function call ke andar.

### Optimal

`static` member poori class ke liye ek hi hota hai. Class mein `alive` aur `made` rakho, dono ko class ke bahar define karo, `made` sirf sade constructor mein badhao, `alive` dono constructors mein badhao aur destructor mein ghatao. Static functions bina object ke unhe padhte hain.

## Code likho

Ek `GatePass` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * q) hai aur extra space O(q) hai.

Aam galti: copy constructor bhool jaana, to duplicates destroy hote hain jabki kabhi gine hi nahi gaye.

**Har construction par ek jodo, har destruction par ek ghatao, aur copy bhi construction hai.**
