Ek lab chhota network train karti hai jo photo dekh kar mitti ka naam batata hai. Wo training photos ratta maar leta hai, isliye ek junior engineer **dropout** jodta hai: training ke dauraan layer ke kuch outputs chance se band kar diye jaate hain, taaki agli layer kisi ek par tik kar na rahe.

`x` mein layer ke outputs hain, har photo ki ek row. `draws` ka shape wahi hai aur `x` ki har entry ke liye 0 se 1 tak ka ek random number hai. `rate` wo hissa hai jo band karna hai.

- **Training:** entry band hoti hai (0 ban jaati hai) jab uska draw `rate` se **kam** ho. Draw `rate` ke barabar ho to entry bachti hai. Layer ka average level banaye rakhne ke liye har bachi entry ko bache hue hisse se divide karte hain:

$$y = \frac{x}{1 - \text{rate}}$$

- **Evaluation:** kuch band nahi hota aur kuch rescale nahi hota. Draws ko dekha hi nahi jaata.

**`drop_and_rescale(x, draws, rate, training)` likho.** `x` aur `draws` 2-D float arrays hain aur `training` `True` ya `False` hai. `x` ke shape ka hi array return karo. `x` ya `draws` ko mat badalna.

Function ke aas paas ka program cases padhta hai. Har case mein wo pehle `training=True` ke saath function call karke result print karta hai, phir unhi arrays par `training=False` ke saath call karke dobara print karta hai.
