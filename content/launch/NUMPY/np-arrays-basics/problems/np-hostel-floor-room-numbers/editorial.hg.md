## Samasya

**Kaunsi ek call step wale room numbers banati hai aur `last` tak pahunchne par use rakhti hai?**

```text
Input       Output
3           5 101 103 105 107 109
101 109 2   3 10 14 18
10 20 4     0
7 3 1
```

`101` se `2` ke step mein `101, 103, 105, 107, 109` milte hain. Aakhri wala `last` ke barabar hai, isliye paanch rooms hain. `10` se `4` ke step mein `18` ke baad agla number `22` hota, jo `20` se aage hai.

## Samasya samjho

- `last` ek seema hai, aur wo khud room number ho sakta hai.
- Teeno values whole numbers hain, isliye array mein dtype `int64` ke whole numbers hain.

> **Note:** `np.arange` Python ke `range` jaisa hai: stop value chhod di jaati hai.

## Hal tak pahuncho

### Example 1: chhoti wing

Lo `first = 3`, `last = 12`, `step = 3`. Hum stop `13` dete hain. NumPy `3` leta hai, phir `6`, `9` aur `12`. Agla number `15` hota, jo `13` se chhota nahi, isliye wahin ruk jaata hai. Stop `12` dete to room `12` kho jaata. Stop `15` dete to yahan kuch nahi badalta, par doosre boards par ek extra room aa jaata.

**Kyun ye example?** yahan `last` bilkul step par hai, aur isi case mein stop ka chunav fark daalta hai.

### Brute force

Ek `while` loop `first` se shuru karta hai, number append karta hai aur jab tak wo `last` se bada na ho `step` jodta hai. Ye sahi hai, par jo kaam NumPy ek call mein karta hai uske liye kai lines lagti hain.

### Optimal

`np.arange(first, last + 1, step, dtype=np.int64)` call karo. Har number whole hai, isliye `last` mein ek jodna `last` ko andar laane ke liye kaafi hai, aur usse bada koi number nahi ghus sakta: agla whole number `last + 1` hai, jo khud stop hai. Jab `first` `last` se bada ho, call bina kisi special code ke empty array deti hai.

## Code likho

Input padho, `room_numbers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total rooms) hai aur extra space O(rooms in one case) hai.

Aam galti: stop mein `last` dena, jisse aakhri room chupchaap gayab ho jaata hai, ya `last + step` dena, jisse aisa room jud sakta hai jo hai hi nahi.

**`arange` mein stop wala darwaza band hi rehta hai.**
