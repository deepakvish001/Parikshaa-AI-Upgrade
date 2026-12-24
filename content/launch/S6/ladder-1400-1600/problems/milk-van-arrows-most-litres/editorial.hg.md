## Samasya

**Wo start chuno jiski trip me sabse zyada litres jama hon.**

```text
Input     Output
4         1 15
2 3 2 3
5 4 6 1
```

Villages 2 aur 3 ka loop 4 + 6 = 10 litres ka hai. Village 1 usme jaane se pehle apne 5 litres jodti hai, to 15.

## Samasya samjho

- `nxt[i]` village `i` se nikalne wali akeli road hai.
- Kisi village par doosri baar jaane se pehle trip rukti hai.
- Total 50000 billion tak ja sakta hai, isliye 64 bits chahiye.

> **Note:** Har trip ek path hai jo loop band karke khatam hota hai.

## Hal tak pahuncho

### Example 1: do wale loop me jaati ek chhoti tail

Agli villages 2, 3, 2 aur litres 1, 20, 30 lo. Villages 2 aur 3 loop hain, to dono 50 jama karti hain. Village 1 apna 1 aur phir village 2 ka total jama karti hai, 51. Best start village 1 hai.

**Kyun ye example?** Isse dikhta hai ki pehle loop bharta hai aur tail usse banti hai.

### Brute force

Har village se trip chalao aur litres jodo. 50000 villages ki ek lambi road me ye karib 2.5 billion steps hain.

### Optimal

Loop wali village bas loop jama karti hai. Bahar wali village kabhi wapas nahi aati, to wo apna doodh aur agli village ka poora total jama karti hai. Bina aane wali road wali villages baar baar hata kar bahar wali villages dhoondo, aur hatane ka kram rakho. Jo bacha wo loops hain; har ek ko uske loop ka sum do. Phir hataayi hui villages aakhri se pehli tak lo, taaki agli village hamesha taiyaar ho. Aakhir me pehla sabse bada total lo.

## Code likho

Input padho, `bestStart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:milk-van-arrows-most-litres-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: recursion lautte hi loop wali village ki value save kar dena. Loop ka baad wala hissa chhoot jata hai.

**Pehle loops solve karo, phir tails ulte kram me.**
