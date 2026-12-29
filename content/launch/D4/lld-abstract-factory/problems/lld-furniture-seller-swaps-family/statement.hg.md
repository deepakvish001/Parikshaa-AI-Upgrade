**`WoodCollection`, `SteelCollection` aur `Seller` classes likho**, taaki customer chunte chunte hi poora order ek collection se doosre collection mein badal sake.

Do interfaces diye hue hain:

- `Piece`: `label()` aur `price()`.
- `Collection`: `makeChair()`, `makeTable()` aur `makeSofa()`. Har call ek naya `Piece` return karta hai, ya kuch nahi (`None`, `null`, `nullptr`) jab collection mein aisa piece nahi hai.

Tumhare dono collections teeno pieces bana sakte hain:

- `WoodCollection(polish)`: `wood-chair` 900, `wood-table` 2500, `wood-sofa` 7000 rupaye, aur har piece par `polish` rupaye zyada.
- `SteelCollection(percent)`: `steel-chair` 700, `steel-table` 1800, `steel-sofa` 5200 rupaye. Har piece ka daam `price * (100 - percent) / 100` hai, neeche round karke.

`Seller(collection)` khaali order se shuru hota hai:

- `want(kind)`, jahan `kind` `chair`, `table` ya `sofa` hai, abhi wale collection se wo piece jodta hai. Ye true return karta hai, ya false jab kind koi aur shabd ho ya collection mein aisa piece na ho.
- `changeTo(collection)` **khule order ka har piece** naye collection mein **phir se** banata hai, har ek ko ek baar aur usi kram mein jisme wo maange gaye the. Baad ke pieces bhi usi se aate hain. Ye true return karta hai. Agar naye collection mein ek bhi piece nahi hai to ye wahin rukta hai aur false return karta hai: order aur purana collection jaise the waise rehte hain.
- `order()` labels ki list return karta hai, maange gaye kram mein, aur `total()` daamon ka jod.
- `close()` khula order khatam karta hai aur uska total return karta hai. Usi collection ke saath naya khaali order shuru hota hai. Band order phir kabhi nahi badalta. Khaali order band karne par `0` milta hai aur kuch rakha nahi jaata.
- `closed(k)` `k`-ve band order ke labels ki list return karta hai (ginti 1 se), aur aisa order na ho to khaali list.

Lists call karne wale ki hain: program ko jo list milti hai usme wo ek shabd jod deta hai.

Program ke paas apna `Collection` bhi hai, jo apne banaye pieces par number lagata hai. Python mein methods ke naam `make_chair`, `make_table`, `make_sofa` aur `change_to` hain.
