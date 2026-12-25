## Samasya

**Ek function typed entry ko number kaise banaye ki galat entry par kabhi crash na ho?**

```text
Input   Output
3       250
250     bad
ten     40
40      total 290 bad 1
```

`250` aur `40` convert ho jaate hain, isliye print aur jod diye jaate hain. `ten` par `int` `ValueError` raise karta hai, isliye function `None` deta hai aur program `bad` print karta hai.

## Samasya samjho

- Entry khali ho sakti hai, aur `int("")` bhi `ValueError` raise karta hai.
- `0` aur negative numbers sahi entries hain aur number hi rehne chahiye.

> **Note:** `None` ka matlab hai "koi number nahi", jo number `0` se alag hai.

## Hal tak pahuncho

### Example 1: mili juli entries ki list

Entries `8`, `x` aur `-3` lo. Pehli `int` mein jaati hai aur 8 banke aati hai. Doosri `ValueError` raise karti hai, `except` block chalta hai aur `None` aata hai, isliye `bad` print hota hai. Teesri -3 banti hai. Total 5 hai aur ek bad line hai.

**Kyun ye example?** ye dikhata hai ki ek galat line baad wali lines ko nahi rokti.

### Brute force

Convert karne se pehle text khud check karo: optional sign, phir digits, aur underscore sirf digits ke beech. Ye chalta hai, par `int` jo accept karta hai uska koi case bhoolna aasaan hai, aur code lamba hota hai.

### Optimal

Python ko pehle se pata hai ki kaunse text poore numbers hain. To bas try karo: `try` ke andar `return int(text)` likho. Text galat ho to `int` `ValueError` raise karta hai. `except ValueError` mein sirf wahi error pakdo aur `None` return karo. Program agli line par chalta rehta hai.

## Code likho

Input padho, `read_amount` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total characters) hai aur extra space O(1) hai.

Aam galti: `text.isdigit()` se check karna, jo `-20` aur `+5` ko mana karta hai, ya galat entry ke liye `0` return karna, jo asli amount jaisa dikhta hai.

**Jab check karna mushkil ho, to kaam try karo aur uski ek error pakdo.**
