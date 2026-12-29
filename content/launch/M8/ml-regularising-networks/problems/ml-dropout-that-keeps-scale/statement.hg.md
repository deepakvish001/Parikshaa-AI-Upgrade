**Dropout** banao jo training mein kuch outputs band kare aur average level wahi rakhe.

`x` mein layer ke outputs hain, har photo ki ek row. `draws` usi shape ka hai, har entry ka 0 se 1 tak ek random number. `rate` band karne wala hissa hai.

- **Training:** draw `rate` se **kam** ho to entry 0 ban jaati hai. Draw `rate` ke barabar ho to entry rehti hai. Har bachi entry bachne wale hisse se divide hoti hai:

$$y = \frac{x}{1 - \text{rate}}$$

- **Evaluation:** kuch band ya rescale nahi hota. Draws ignore hote hain.

**`drop_and_rescale(x, draws, rate, training)` likho.** `x` aur `draws` 2-D float arrays hain aur `training` `True` ya `False`. `x` ke shape ka array return karo. `x` ya `draws` ko mat badalna.

Program tumhara function pehle `training=True` se, phir unhi arrays par `training=False` se call karta hai.
