## Samasya

**Kam se kam 2 kursiyon wale wo hisse gino jo dono taraf se ek jaise padhe jaate hain.**

```text
Input   Output
abba    2
```

`abba` me beech ka `bb` mirrored hai. Poori row bhi mirrored hai, kyunki uske sire `a` aur `a` hain aur andar `bb` hai. Koi aur hissa nahi chalta, to ginti 2 hai.

## Samasya samjho

- `s[i]` kursi `i` ki pagdi ka rang hai.
- Hissa paas paas ki kursiyon ki ek lambai hai, jo pehli aur aakhri kursi se tay hoti hai.
- Akeli kursi nahi ginte.

> **Note:** Alag jagah par ek jaise hisse alag alag gine jaate hain.

## Hal tak pahuncho

### Example 1: mirror ke andar mirror wali row

`xyxyx` lo. Hisse `xyx` (kursi 1-3), `yxy` (2-4) aur `xyx` (3-5) mirrored hain, kyunki sire milte hain aur andar ek letter hai. Poori row `xyxyx` ke sire `x` hain, aur andar ka `yxy` mirrored hai, to wo bhi ginti me hai. Total 4.

**Kyun ye example?** Lambe hisse ka faisla chhote hisse ko ek baar dekh kar ho jaata hai. Yahi dobara use karna poori trick hai.

### Brute force

Har shuruaat aur ant lo, phir dono taraf se letters milaao. 2000 kursiyon me karib 2 million hisse hain, aur har jaanch 1000 steps le sakti hai.

### Optimal

`i` se `j` wala hissa mirrored hai jab `s[i] = s[j]` ho aur andar ka `i+1` se `j-1` wala mirrored ho. Bahut chhote hisson ko sirf sire ke letters chahiye. Right sire `j` ke kram me chalo aur ek row rakho. `i` ko left se right chalane par `pal[i+1]` me abhi `j-1` wali value hai, jo wahi andar ka hissa hai. Har true value par 1 jodo.

## Code likho

Input padho, `countMirrored` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:wedding-row-mirrored-stretch-c-run]]

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: table ko upar se row by row bharna, to andar wala hissa banne se pehle hi padh liya jaata hai.

**Range wale sawalon me andar ko bahar se pehle solve karo.**
