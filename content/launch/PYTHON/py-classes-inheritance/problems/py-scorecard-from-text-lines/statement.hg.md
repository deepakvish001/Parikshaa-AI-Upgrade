Ek scorer ko score text mein milte hain aur wo unhe objects banata hai.

**Class `Score` likho.**

- `Score(name, runs)` dono rakhta hai. Class attribute `mark` khaali string hai, aur `line()` naam, ek space, runs aur phir `mark` lautata hai.
- `Score.valid(card)` **static method** hai. Ye `True` tab deta hai jab `card` `name:runs` ho: theek ek `:`, naam ek ya zyada letters ka, aur runs ek ya zyada digits ke, zyada se zyada `999`.
- `Score.from_card(card)` **class method** hai. Ye object lautata hai, ya card valid na ho to `None`.
- `Score.from_balls(name, balls)` **class method** hai. `balls` digits ki string hai, har ball ke runs. Ye `name:total` se bana object lautata hai, ya wo card valid na ho to `None`.

Program mein do child classes hain. `NotOut` `mark` ko `*` karta hai. `Junior` `mark` ko `(j)` karta hai aur uska **apna** `valid` hai, jo `50` se upar ke runs bhi mana karta hai. Child class par call child ki baat maane aur child ka object de.
