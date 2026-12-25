## Samasya

**Letter tiles ke bag se banne wale alag, non-empty words gino.**

```text
Input   Output
1       8
AAB
```

Tiles A, A aur B se ek letter ke 2 words, do letter ke 3 aur teen letter ke 3 words bante hain, kul 8.

## Samasya samjho

- Word me sirf kuch tiles bhi lag sakti hain.
- Same letters me fark nahi kar sakte, isliye unka aapsi order nahi gina jaata.
- Har bag alag se gina jaata hai.

> **Note:** 6 alag letters ki limit jawab ko lakhon ke andar rakhti hai.

## Hal tak pahuncho

### Example 1: do letters jo repeat hote hain

Bag CCDD lo. Pehle C rakho: word C gina gaya, aur bag me ek C aur do D bache. Wahan se D dekar CD banta hai, phir C dekar CDC. Yahi steps D ko pehla letter rakh kar bhi chalte hain.

**Kyun ye example?** Dono letters repeat hote hain, to letters ke bajaye tiles chunne par zyadatar words chaar baar gine jaate.

### Brute force

Tiles ke har group ka har order try karo aur words ko set me rakho. Dus tiles se ek bag ke liye karib 10 million orders bante hain, jabki unme se bahut same padhe jaate hain.

### Optimal

Har letter ki bachi tiles ki ginti rakho. Agli jagah bharne ke liye har bache hue letter ko ek baar try karo. Use rakhne se ek naya word banta hai, phir ek tile kam ke saath wahan se aage badho. Uske baad tile wapas do. Do alag raaste kisi jagah par zaroor alag hote hain, isliye koi word do baar nahi banta.

## Code likho

Input padho, `countWords` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-diwali-stall-letter-ti-run]]

Time complexity O(answer · k), k is the number of different letters hai aur extra space O(n) hai.

Aam galti: tiles ko index se chunna aur sochna ki repeats se fark nahi padega. Padta hai, aur set sirf bekaar kaam ko chhupata hai.

**Tiles nahi, letters chuno, to duplicate kabhi aate hi nahi.**
