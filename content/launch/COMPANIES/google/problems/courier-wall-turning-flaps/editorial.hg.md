## Samasya

**Har bin me girne wale parcels gino.**

```text
Input    Output
2 3      0 4 1
0 5 0
D LR D
R D LD
```

5 parcels `LR` wale dabbe tak aate hain: 3 left aur 2 right jaate hain. Left wale 3 phir `R` se column 2 me jaate hain. Right wale 2 `LD` use karte hain, ek column 2 me aur ek column 3 me.

## Samasya samjho

- `flap[i * c + j]` ek dabbe ki list hai.
- Har dabbe par parcel theek ek row neeche jaata hai.
- Counts 32 bits se bade ho sakte hain.

> **Note:** Aane ka kram matter nahi karta, kyunki saare parcels ek jaise hain. Sirf ye matter karta hai ki dabbe tak kitne aaye.

## Hal tak pahuncho

### Example 1: lambi list wala ek dabba

Beech ke column me `LDD` list wale dabbe ko 8 parcels milte hain. `8 // 3` 2 hai aur `8 % 3` 2 hai. Jagahon ko 3, 3 aur 2 parcels milte hain. To 3 left aur 5 neeche jaate hain.

**Kyun ye example?** Bache hue parcels list ki pehli jagahon par jaate hain, aur do jagahon ki direction same hai.

### Brute force

Har parcel girao aur flaps ghumao. Ek column me 10^10 tak parcels hon to ye kabhi khatam nahi hoga.

### Optimal

Jis dabbe ko `x` parcels milte hain, wo `k` lambai ki list poori `x // k` baar chalata hai, aur phir `x % k` jagah aur. Isliye counts ke array ke saath row dar row chalo. Row `i + 1` ko chhune se pehle row `i` ke saare parcels pata hote hain. Deewar ke bahar wali chaal seedhi neeche ban jaati hai.

## Code likho

Input padho, `parcelsAtBottom` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:courier-wall-turning-flaps-run]]

Time complexity O(r · c) hai aur extra space O(c) hai.

Aam galti: saare bache parcels pehli direction ko dena, ya counts ko 32-bit integers me rakhna.

**Jab ek jaise items ghoomte switch se guzarte hain, to items chalane ke bajay count ko divide karo.**
