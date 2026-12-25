Ek film crew chhota sa help desk program chalati hai. Wo padhta hai ki function apne baare mein kya kehta hai: **annotations** batati hain ki type kiye gaye words ko kaise convert karna hai, aur **docstring** help ka text hai.

**Ye chaar functions likho, har parameter aur return value par annotation ke saath, aur bilkul wahi docstring ke saath jo di gayi hai.** Parameter ke naam aur unka order wahi rakho.

- `shoot_minutes(scene: str, takes: int, minutes: int) -> str` return karta hai `"<scene>: <takes*minutes> min"`. Docstring: `Total shooting minutes of one scene.`
- `meal_packets(crew: int, extras: int) -> int` saare log plus har `10` logon (ya `10` ke hisse) par ek spare packet return karta hai. Docstring: `Meal packets to order.`
- `slate(scene: str, take: int) -> str` return karta hai `"scene <scene> take <take>"`. Docstring: `Text for the clapper board.`
- `ran_late(hours: float, limit: float) -> bool` `True` tabhi return karta hai jab `hours`, `limit` se zyada ho. Docstring: `Did the day run past its limit?`

In ke aas paas ka program likha hua hai.
