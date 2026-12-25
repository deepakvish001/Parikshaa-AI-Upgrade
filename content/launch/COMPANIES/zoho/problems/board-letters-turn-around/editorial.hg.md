## Samasya

**Board ke letters aur digits ko alag alag ulta karo, marks aur har slot ka case waise hi rakho.**

```text
Input     Output
Ab1-cd2   Dc2-ba1
```

`Ab1-cd2` me letter slots ko d, c, b, a milte hain aur pehla capital rehta hai, to wahan `D` dikhta hai. Digit slots ko 2 aur 1 milte hain.

## Samasya samjho

- Characters teen tarah ke hain, aur unme se sirf do hilte hain.
- Letter apna naam saath le jaata hai, capital roop nahi.
- Board ki length nahi badalti.

> **Note:** Character ka type jaanne ke liye sirf `'a' <= c <= 'z'` jaise comparisons chahiye. Capital aur uske small letter ke character codes me 32 ka farq hota hai.

## Hal tak pahuncho

### Example 1: har tarah ke character wala chhota board

`x9.Y8` lo. Letters x, y hain aur digits 9, 8. Slot 1 small tha, use y milta hai. Slot 2 digit tha, use 8 milta hai. Dot wahin rehta hai. Slot 4 capital tha, use X milta hai. Slot 5 ko 9. Result `y8.X9` hai.

**Kyun ye example?** Isme dono groups hain, ek mark hai, aur ek capital hai jo saath nahi jaata.

### Brute force

Har slot ke liye usse pehle same type ke characters gino aur right se partner dhoondo. 100000 slots par ye karib das billion checks hain.

### Optimal

Board par ek baar chalo aur har letter ko, small roop me, ek stack par aur har digit ko doosre stack par daalo. Phir dobara chalo. Jahan purana character letter tha, ek letter pop karo, aur purana capital tha to use capital banao. Jahan digit tha, digit pop karo. Marks ko mat chhedo. Jo aakhir me gaya wo pehle nikalta hai, aur yahi ulta kram hai.

## Code likho

Input padho, `fixNotice` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:board-letters-turn-around-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: poore character ko ulta karna, jisse capital nayi slot me chala jaata hai.

**Jo hilta hai use us cheez se alag karo jo jagah ki hai.**
