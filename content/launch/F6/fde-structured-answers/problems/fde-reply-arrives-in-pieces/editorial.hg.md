## Samasya

**Bytes ki stream ko wapas poori lines banao, har naya text turant dikhao, aur batao kaunse parts khatam nahi hue.**

```text
Input
1
{"lines": [{"part": "outward", "text": "Delhi to "}, null, {"part": "outward", "text": "Goa"}, {"part": "outward", "end": true}], "lost": 0, "cuts": [15, 45, 50, 85]}

Output
{"end": {"parts": {"outward": "Delhi to Goa"}, "unfinished": []}, "shown": [{}, {"outward": "Delhi to "}, {}, {"outward": "Goa"}, {}]}
```

Jab tak doosre tukde ke saath pehli line ka newline nahi aata, kuch nahi dikhta. Part ko uski `end` line mil gayi, isliye kuch unfinished nahi.

## Samasya samjho

- Tukda network ki cheez hai, line model ki cheez hai.
- `feed` sirf naya deta hai, `close` sab kuch.
- Ant ki aadhi line jawab nahi hai.

> **Note:** Unfinished part desk ko batata hai ki connection toota. Text ko grey mein dikhao aur dobara poocho; usse booking mat karo.

## Hal tak pahuncho

### Example 1: teen tukdon mein do chhoti lines

Lines `A` aur `₹` hain, dono newline ke saath, kul 6 bytes. Tukdon mein 3, 1 aur 2 bytes hain. Pehle tukde ke baad `A` poori hai aur `₹` ka ek byte ruka hai. Doosre ke baad do bytes ruke hain. Teesra aakhri byte aur newline laata hai, aur ab `₹` padha ja sakta hai.

**Kyun ye example?** Ek hi akshar ke teen bytes teen alag tukdon mein aate hain.

### Brute force

Saare bytes rakho, har tukde ke baad poori stream dobara padho, aur pichhli baar se milao. Saral aur sahi hai, par chhote chhote tukde hon to jawab ki shuruaat sau baar padhi jaati hai.

### Optimal

Ek hi rest rakho: aakhri newline ke baad ke bytes. Use tukde se jodo aur newline byte par split karo. Aakhri ko chhod kar sab poori lines hain, unhe decode karke padh sakte ho. Aakhri hissa naya rest hai.

## Code likho

Ek `LiveAnswer` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Har tukde par `decode` bulana. English ke har test mein chalta hai aur pehle `₹` par toot jaata hai.

**Pehle bytes ko newline par kaato, phir unhe text banao.**
