## Samasya

**Kaunse do functions ek state rakhte hain, use sirf reducers se badalte hain, aur asli change listeners ko batate hain?**

```text
Input         Output
2 6           a 3
north south   b 3
sub a plain   3 0 new
sub b once    a 5
add north 3   3 2 new
get
add south 2
get
```

Sample 1 mein pehla add dono listeners ko call karta hai aur `b` nikal jaata hai. Har `get` ko naya object dikhta hai, kyunki beech mein ek slice badli. Doosra add sirf `a` tak pahunchta hai.

## Samasya samjho

- Change ka matlab alag object hai, alag sum nahi: 4 jodkar 4 ghataane par bhi naya object banta hai.
- Listener list us waqt bhi badal sakti hai jab tum us par chal rahe ho.

> **Note:** hataaya gaya listener tumhari copy mein ho tab bhi use chhodna hai.

## Hal tak pahuncho

### Example 1: round ke beech mein drop

Listeners `p`, `q`, `r` subscribe karte hain, aur `p` call hone par `q` ko hataata hai. Change par list ki copy banti hai aur `p` call hota hai, jo `q` ko off karta hai. Copy mein `q` aata hai, off dikhta hai to skip hota hai, phir `r` call hota hai. Live array par pehle wali entry hatane se baaki khisak jaate aur ek chhoot jaata.

**Kyun ye example?** isme copy aur flag dono chahiye, akela koi kaafi nahi.

### Brute force

Ek hi object ko jagah par badlo aur har dispatch ke baad sabko call karo. Time utna hi lagta hai, par `===` se koi change dikh hi nahi sakta, aur bekaar actions bhi listeners ko jagaate hain.

### Optimal

Combined reducer har slice chalata hai aur yaad rakhta hai ki koi result alag aaya ya nahi; koi nahi to purani state lautata hai. Store purani aur nayi compare karta hai, tabhi list ki copy par chalta hai. Har entry mein `on` flag hai, isliye round ke beech removal chalta hai aur doosri removal kuch nahi karti.

## Code likho

Input padho, `createStore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * (k + L)) hai aur extra space O(k + L) hai.

Aam galti: bina check kiye `indexOf` par splice karna: doosri removal ko `-1` milta hai aur aakhri listener ud jaata hai.

**Kuch na badle to purana object rakho, aur jis list ko callbacks badal sakte hain us par seedha mat chalo.**
