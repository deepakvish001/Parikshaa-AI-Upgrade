**Ek chhoti drawing app ke liye `Tool`, `RectangleTool`, `SquareTool` aur `Canvas` likho.** User tool chunta hai aur mouse ko ek kone se doosre kone tak drag karta hai, aur tool apna shape khud banata hai.

Diya hua hai: `Shape` interface jisme `label()` aur `area()` hain, aur classes `Rectangle(width, height)` aur `Square(side)`.

- `Tool` saare tools ki base class hai, do methods ke saath:
  - `makeShape(left, top, width, height)` naya shape return karta hai. `Tool` ise khula chhodta hai; har tool apna likhta hai.
  - `drag(x1, y1, x2, y2)` ek hi baar, yahin likha jaata hai. Dono points aamne-saamne ke kone hain, **kisi bhi kram mein**. `left` chhota x hai, `top` chhota y, `width` aur `height` dooriyan hain. `width` ya `height` `0` ho to ye kuch nahi lautata (`None`, `null`, `nullptr`) aur `makeShape` ko call nahi karta. Warna wahi return karta hai jo `makeShape` ne banaya.
- `RectangleTool()` us width aur height ka `Rectangle` banata hai.
- `SquareTool()` ek `Square` banata hai; uski side width aur height mein se chhoti wali hai.
- `Canvas()` khaali aur bina tool ke shuru hota hai:
  - `use(tool)` agle drags ke liye tool chunta hai. Bane hue shapes rehte hain.
  - `drag(x1, y1, x2, y2)` tool se shape banwata hai aur jodta hai. Shape juda to `true`, tool ya shape na ho to `false`.
  - `labels()` labels ko banne ke kram mein deta hai.
  - `totalArea()` areas ka jod deta hai; shapes ek doosre ke upar ho sakte hain.

Program ke paas apna ek tool hai, `StampTool`. Wo tumhare `Tool` ko extend karta hai aur sirf `makeShape` likhta hai.

Python mein: `make_shape` aur `total_area`.
