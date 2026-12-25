## Samasya

**Ek buffer ke andar fixed records ko naam se live access kaise dein, aur use hue records par loop kaise chalayein?**

```text
Input              Output
2 5                258
SET 1 scene 258    258
SET 1 frames 258   1
SET 1 take 1       1 2 1 0 2 1 0 0
BYTES 1            258:1
LIST
```

Number `258` do alag order mein rakha jaata hai, aur farak sirf bytes mein dikhta hai. Loop sirf slot `1` deta hai kyunki slot `0` ka take `0` hai.

## Samasya samjho

- Driver ka `Uint8Array` aur tumhara view wahi memory dekhte hain.
- Field ki width tay karti hai ki bada number kaise ghoomega.

> **Note:** `Uint16Array` machine ka byte order use karta hai; `DataView` wo order jo tum maango.

## Hal tak pahuncho

### Example 1: bahar se poke kiya byte

Ek slot lo. Byte `4` mein `1` aur byte `5` mein `2` poke karo. Low byte pehle padho to `frames` hai `1 + 2 * 256 = 513`. Phir `SET take 257` `1` rakhta hai, to ab loop ye slot deta hai.

**Kyun ye example?** record kabhi copy nahi hua, isliye bahar ka write turant dikhta hai.

### Brute force

`Uint8Array` ke single bytes se guna, remainder aur sign ke special case se har number banao. Chalta hai par har field ko apna dhyaan wala code chahiye.

### Optimal

Ek `DataView` rakho aur har field ke offset, type aur byte order ki chhoti table. `record(i)` proxy deta hai: `get` aur `set` table dekhte hain, `set` baaki naamon par `false` deta hai, aur `ownKeys` ke saath `getOwnPropertyDescriptor` se `JSON.stringify` ko fields dikhte hain. Iterator ek generator hai jo take `0` wale slots chhodta hai.

## Code likho

Ek `TakeLog` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: flag bhool jaana, to har field high byte pehle padha jaata hai. Class se values sahi lagti hain, sirf bytes galat hote hain.

**Jab bytes maayne rakhein to har baar byte order bolo.**
