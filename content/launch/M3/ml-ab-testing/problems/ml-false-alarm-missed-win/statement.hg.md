Ek food app ne bahut saare experiments chalaye hain. Har ek ne poocha "kya ye badlaav kuch karta hai?" aur ant mein ek **p-value** di: badlaav kuch na karta ho, to sirf kismat se kam se kam itna strong result aane ka chance. App "ye kaam karta hai" tab kehti hai jab p-value `alpha` naam ki line ke **barabar ya kam** ho.

Saalon baad team ko har experiment ka sach pata hai, isliye wo do alag galtiyan gin sakti hai.

- **Jhootha alarm (type I error):** badlaav kuch nahi karta, par app ne kaha "ye kaam karta hai".
- **Chhooti jeet (type II error):** badlaav sach mein kaam karta hai, par app ne aisa nahi kaha.

Har galti ka apna group hai, aur uska rate **sirf usi group** ka hissa hai:

$$\text{type I} = \frac{\#\{\text{no effect},\ p \le \alpha\}}{\#\{\text{no effect}\}} \qquad \text{type II} = \frac{\#\{\text{real effect},\ p > \alpha\}}{\#\{\text{real effect}\}}$$

**Power** asli effects ka wo hissa hai jo app ne dhoondh liya.

**`error_rates(p_values, real, alpha)` likho.** `p_values` 1-D float array hai aur `real` 0 (koi effect nahi) aur 1 (asli effect) ka 1-D array. Type I rate, type II rate aur power isi kram mein return karo. Koi group khaali ho to uske rates naape nahi ja sakte: bina effect wala koi experiment na ho to type I rate ke liye `-1`, aur asli effect wala koi na ho to type II rate aur power dono ke liye `-1` return karo.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
