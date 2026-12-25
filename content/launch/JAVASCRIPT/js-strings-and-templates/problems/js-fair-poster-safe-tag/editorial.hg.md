## Samasya

**Aisa template tag banao jo daali gayi values escape kare aur likhe hue template ko na chhede.**

```text
Input              Output
2                  <h1>Ravi &amp; Sons &lt;3</h1>
1|Ravi & Sons <3   <b>open & free</b>
5
```

Pehli query mein sirf `Ravi & Sons <3` user se aaya hai, isliye uske `&` aur `<` entity bante hain aur `<h1>` rehta hai. Paanchve template mein koi value hi nahi, to kuch nahi badalta.

## Samasya samjho

- Literal hisse bharose ke hain; values nahi.
- Value string, number (0 bhi) ya strings ka array ho sakti hai.
- Har khaas character bilkul ek baar escape hota hai.

> **Note:** output kya banega ye tag tay karta hai; use hisson ko jaise ke taise jodna zaroori nahi.

## Hal tak pahuncho

### Example 1: pehle se escaped value

Ek stall wala `<&lt;` type karta hai. Ek baar chalne par `<` se `&lt;` banta hai, phir `&` se `&amp;`, aur `l`, `t`, `;` waise rehte hain. Result `&lt;&amp;lt;` hai, jise browser bilkul type kiya hua dikhata hai. `&` ko dobara badalne se pehli entity bigad jaati.

**Kyun ye example?** ye dikhata hai ki har character ko sirf ek baar kyun dekhna hai.

### Brute force

Har value ke characters par loop chalao aur character ya uski entity result string mein jodo. Sahi hai, bas lamba.

### Optimal

Tag ko `strings` aur `...values` milte hain. `strings[0]` se shuru karo; har value ke liye uska escaped text aur phir `strings[i + 1]` jodo. `[&<>"']` par ek `replace` aur lookup table se escape karo, taaki abhi daala text dobara scan na ho. Array ke liye items par escape ka `map` chalao aur `join(", ")` karo.

## Code likho

Input padho, `safe` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(total length) hai.

Aam galti: `&` ko sabse aakhir mein badalna, ya `value || ""` likhna, jisse price 0 kho jaata hai.

**Tag mein template ke hisse code hain aur values data hain.**
