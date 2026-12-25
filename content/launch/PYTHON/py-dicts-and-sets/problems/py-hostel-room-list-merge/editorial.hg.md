## Samasya

**Do dictionaries se is term ki list kaise banayein aur phir students ko room wise kaise dikhayein?**

```text
Input     Output
2 1       asha 12
asha 12   om 7
om 7      uma 3
uma 3     12: asha
          7: om
          3: uma
```

`uma` sirf changes mein hai, isliye `asha` aur `om` ke baad add hoti hai. Teeno rooms alag hain, to har room line mein ek naam hai.

## Samasya samjho

- Inputs jaise the waise hi rehne chahiye.
- Ek room mein kai students ho sakte hain, isliye room se list judti hai.

> **Note:** room 0 student ke jaane ka message hai, asli room nahi.

## Hal tak pahuncho

### Example 1: ek shift aur ek jaane wala

`{ram: 2, lata: 3}` copy karo. Change `ram 3` maujood key par likhta hai, to `ram` pehla hi rehta hai. Change `lata 0` use pop karta hai. Result `ram 3` hai aur rooms `3: ram`.

**Kyun ye example?** ek change jagah bachata hai aur doosra naam hatata hai.

### Brute force

Pairs list mein rakho aur har change ke liye dhoondho. Sahi hai, par har khoj poori list par chalti hai, to do lambi lists ka matlab laakhon comparisons.

### Optimal

`dict(old)` usi order ki alag copy banata hai. Har change par room 0 ho to `pop(name, None)`, warna assign, jo jagah par update karta hai ya nayi key ant mein jodta hai. Ulta karne ke liye `current.items()` par chalo aur `rooms.setdefault(room, []).append(name)` likho, taaki koi naam na khoye.

## Code likho

Input padho, `merge_lists, by_room` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: `{room: name for name, room in current.items()}` likhna, jo har room ka ek hi naam rakhta hai.

**Merge se pehle copy, aur ulta karo to lists mein.**
