Jab **ek value** ko kai **bilkul** options se milaana ho, `switch` accha padhta hai:

```text
switch (day) {
    case 1: ... break;
    case 2: ... break;
    default: ...          // no case matched
}
```

- Program value ke barabar wale `case` par koodta hai aur wahan se chalata hai.
- **`break` switch khatam karta hai.** Iske bina program agle case ki lines me bhi chala jaata hai: ise **fall-through** kehte hain. `break` bhoolna switch ka purana bug hai.
- Jab do values ek kaam share karein to fall-through jaan-boojh kar kaam aata hai: Udaharan 3 me `case 6: case 7:` dono ke liye `Weekend` chhaapta hai.
- Koi case match na ho to `default` chalta hai, aakhri `else` jaisa.

`switch` dono bhashaon me `int` aur `char` par chalta hai. Java `String` bhi maanti hai; C++ nahi. "75 se 89" jaisi range ke liye switch nahi, else-if ki seedhi use karo.
