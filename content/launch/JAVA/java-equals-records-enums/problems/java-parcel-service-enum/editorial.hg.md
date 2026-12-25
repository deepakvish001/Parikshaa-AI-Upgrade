## Samasya

**Kaunsa enum har service ke charge jaanta hai aur item ki keemat nikalta hai?**

```text
Input        Output
3            18
LETTER 101   48
PARCEL 100   unknown
Letter 5     POSTCARD 0
             LETTER 1
             PARCEL 1
```

`LETTER 101` mein do shuru hue blocks hain, to 12 + 2 * 3 = 18. `PARCEL 100` mein ek block hai, to 48. `Letter` capitals mein alag hai aur `unknown` print hota hai. Ginti declaration ke order mein aati hai.

## Samasya samjho

- Block shuru hote hi gina jaata hai.
- `values()` constants ko usi order mein deta hai jisme tumne likhe, isliye order jawab ka hissa hai.

> **Note:** `valueOf` sirf bilkul sahi naam leta hai aur baaki par `IllegalArgumentException` phenkta hai; program use pakadta hai.

## Hal tak pahuncho

### Example 1: do blocks se zara upar ka parcel

`PARCEL 201` bhejo. Integer division se blocks (201 + 99) / 100 = 3 hain. Keemat 40 + 3 * 8 = 64 hai. 200 gram par wahi formula 299 / 100 = 2 blocks aur 56 rupaye deta hai.

**Kyun ye example?** isse do aur teen blocks ke beech ke kinare ki dono taraf dikhti hain.

### Brute force

Naam ko teen strings se compare karo aur loop mein 100 gram karke block charge jodo. Chalta hai, par har nayi service ko kai jagah nayi branch chahiye.

### Optimal

Enum constant ek baar banne wala object hai. `POSTCARD(6, 0), LETTER(12, 3), PARCEL(40, 8);` declare karo, do numbers `private final` fields mein rakho, aur constructor mein set karo. Method `cost` us constant ke fields use karta hai jis par call hua: `fixed + perBlock * ((grams + 99) / 100)`. Phir nayi service sirf ek nayi line hai, aur `values()` wala loop use bina badlaav ke dikhata hai.

## Code likho

Ek `Service` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `grams / 100` likhna, jo shuru hua block gira deta hai, ya `grams / 100 + 1`, jo poore sau par ek extra block ke paise leta hai.

**Data ko constant ke andar rakho, `if` ki chain gayab ho jaati hai.**
