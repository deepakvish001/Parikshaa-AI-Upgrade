Ek board game 0 se 1 tak ke random numbers par chalta hai, ek round ke liye $d$ numbers. Function `game` ek round ke $d$ numbers ko score mein badalta hai. Hume average score chahiye, aur har round chalane mein samay lagta hai.

Ek player ka idea hai: har round ke baad uska **mirror** round khelo, jisme har number $u$ ki jagah $1 - u$ ho. Ye numbers bhi utne hi random hain. Pehla round lucky tha to mirror shayad unlucky ho, aur dono milkar beech ke paas rehte hain.

Kya isse fayda hai? Do tareeke compare karo, dono ka kharch $2m$ rounds:

- **Mirror.** $m$ rounds lo aur har ek ka mirror. Round $i$ ke numbers $u_i$ hain (saare $d$), aur jodi ek value deti hai

$$y_i = \frac{\text{game}(u_i) + \text{game}(1 - u_i)}{2}$$

- **Plain.** $2m$ rounds lo, har ek ke apne naye numbers, aur har score ko jaisa hai waisa lo.

Andaza values ka mean hai. Uska standard error $s / \sqrt{N}$ hai, jahan $N$ un values ki ginti hai jo ek doosre se **independent** hain, aur $s$ unka failaav hai, root ke andar $N - 1$ ke saath:

$$s = \sqrt{\frac{1}{N - 1} \sum_{i=1}^{N} (y_i - \bar{y})^2}$$

Round aur uska mirror ek doosre par depend karte hain, isliye ek jodi **ek** value ginti hai: mirror tareeke mein $N = m$ aur plain mein $N = 2m$.

**`mirror_and_plain(game, u, v)` likho.** `game` shape `(rounds, d)` ka array leta hai aur scores ka 1-D array deta hai. `u` ka shape `(m, d)` hai, mirror tareeke ke liye; `v` ka shape `(2m, d)`, plain ke liye. Chaar numbers return karo: mirror andaza, uska standard error, plain andaza, uska standard error. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai, `game` banata hai aur result print karta hai.
