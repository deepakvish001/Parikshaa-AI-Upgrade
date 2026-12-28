Ek chat server ek saath kai users ke jawab likhta hai, ek baar mein ek token. Har token ke liye wo log mein likhta hai ki **kis request** ko mila aur **kab** (milliseconds mein). Log mein kai workers likhte hain, isliye uski lines **time ke kram mein nahi** hain. Teen numbers batate hain ki service kaisi lagti hai:

- request ka **first wait**: uske sabse pehle token ka time minus uska arrival;
- request ka **mean gap**: time ke kram mein uske ek token aur agle token ke beech ka mean time;
- poore server ki **speed**, tokens per **second** mein:

$$\text{speed} = 1000 \cdot \frac{\text{tokens in the log}}{\text{latest token time} - \text{earliest arrival}}$$

**`read_log(arrival, who, when)` likho.** `arrival` mein requests 0, 1, …, n−1 ke aane ka time hai, time ka kram kuch bhi ho sakta hai. `who[j]` aur `when[j]` log ki line j ka request number aur time hain. `(wait, gap, speed)` return karo: n length ke do arrays aur ek number.

Jis request ka theek ek token hai, uska gap `0` hai. Jise abhi koi token nahi mila, uska wait `-1` aur gap `0` hai; uska arrival phir bhi sabse pehle arrival mein gina jaata hai. Ek request ke do tokens ka time barabar ho sakta hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
