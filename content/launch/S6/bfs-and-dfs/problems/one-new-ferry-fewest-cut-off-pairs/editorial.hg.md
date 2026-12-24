## Samasya

**Zyada se zyada ek ferry jodne ke baad sabse kam cut off pairs batao.**

```text
Input   Output
7 3     11
1 2
2 3
4 5
```

Size 3, 2, 1 aur 1 ke groups hain. Pehle do ke beech ferry se 5 ka group banta hai. Usme 21 me se 10 pairs hain, to 11 cut off rehte hain.

## Samasya samjho

- Pair tab cut off hai jab dono islands alag groups me hon.
- Nayi ferry sirf do groups ko mila sakti hai.
- Jawab ko 64 bits chahiye: 10^5 akele islands se karib 5 × 10^9 pairs bante hain.

> **Note:** Nayi ferry group ke andar kahan lagti hai, isse koi fark nahi padta.

## Hal tak pahuncho

### Example 1: teen groups

Size 4, 3 aur 2 lo, to n = 9 aur 36 pairs. 4 aur 3 jodne se 12 aur pairs bachte hain, 4 aur 2 se 8, aur 3 aur 2 se 6. Sabse achha chunav 36 - 21 - 1 = 14 chhodta hai.

**Kyun ye example?** a aur b size ke groups jodne se a × b pairs bachte hain, to sabse bade do sabse zyada bachate hain.

### Brute force

Label copy karke groups nikaalo, phir har group pair try karo. 100000 akele islands par karib 5 billion group pairs hain.

### Optimal

Har group ko stack se ghoomo aur size likho. Sizes sort karke sabse bade do jodo. Kul pairs n(n-1)/2 hain. Har size z wale group ke z(z-1)/2 ghatao. Jo bacha wahi cut off pairs hain.

## Code likho

Input padho, `cutOffPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-new-ferry-fewest-cut-off-p-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: pairs ki ginti 32-bit integer me rakhna.

**a aur b size ke groups jodne par a guna b naye pairs judte hain.**
