## Samasya

**Drag ka common hissa ek baar likho, aur kaunsa shape nikle ye har tool ko tay karne do.**

```text
Input           Output
6               yes
use rectangle   yes
drag 1 1 5 4    rectangle square
use square      48
drag 9 9 3 2
labels
area
```

Pehle drag se 4 aur 3 ka rectangle banta hai. Doosra daayein se baayein jaata hai, 6 aur 7 ka hai, aur 6 side ka square deta hai. Areas 12 aur 36 hain.

## Samasya samjho

- `drag` `Tool` mein rehta hai, kyunki kone aur khaali drag sabke liye same hain.
- Sirf `makeShape` alag hai, isliye sirf wahi khula chhoda gaya hai.
- Canvas sirf `Tool` aur `Shape` se baat karta hai, kisi khaas class se nahi.

> **Note:** Jis method ko base class call kare aur subclass naye object se bhare, use factory method kehte hain.

## Hal tak pahuncho

### Example 1: school mele ka poster

Stamp tool se 7 5 se 4 1 tak drag karo. Base class left 4, top 1, width 3 aur height 4 nikalti hai, aur tab jaakar `makeShape` call karti hai. Label `stamp-4-1-3x4` hai.

**Kyun ye example?** Stamp tool ne kone kabhi kram mein nahi lagaye, phir bhi uska shape sahi hai.

### Brute force

Canvas mein har tool ka `if` lagao aur shapes wahin banao. Do tools par chalta hai. Har naya tool canvas ko phir khulwata hai, aur program ka apna stamp tool banta hi nahi.

### Optimal

`Tool.drag` konon ko kram mein lagata hai, width ya height 0 par rukta hai aur `makeShape` call karta hai. Dono tools ek ek line mein jawab dete hain. `Canvas` abhi ka tool aur shapes rakhta hai, jo aaye use jodta hai aur shapes se label aur area poochta hai. Naya tool matlab ek chhoti class.

```text
  Canvas ----------> Tool (abstract)
  use, drag           drag(x1, y1, x2, y2)
  labels, totalArea   makeShape(...)  <- left open
    |                  ^      ^      ^
    | 0..*             |      |      |
    v       RectangleTool SquareTool StampTool (the program's)
  Shape           | makes     | makes     | makes
  label, area  Rectangle    Square      Stamp
```

## Code likho

Ek `Tool` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a drag, O(n) for a question hai aur extra space O(n) hai.

Aam galti: Konon ka kaam har tool mein copy karna. Phir har tool ka apna chhota bug hota hai, aur kisi aur ke likhe tool ko ye kaam bana banaya nahi milta.

**Raasta ek baar likho aur sirf wahi khula chhodo jo uspar banta hai.**
