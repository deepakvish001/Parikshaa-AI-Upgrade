Ek scooter repair dukaan apne purane bills se sawaalon ka chart banati hai. Bills ke har dher ko baar baar baanta ja sakta hai, jab tak har dher mein ek hi bill na rahe, aur tab chart agle scooter ke kisi kaam ka nahi. Isliye dukaan ke paas rukne ke paanch rules hain.

Har dher (node) ke liye sabse achha sawaal pehle se pata hai. Dher `i` `depth[i]` par hai (sabse upar 0), usme `rows[i]` bills hain aur wo `mix[i]` mila-jula hai (0 matlab saare bills ek jaise). Sawaal `left_rows[i]` bills ko left bhejega, baaki ko right, aur ye do dher `left_mix[i]` aur `right_mix[i]` mile-jule honge. Poori dukaan mein `total` bills hain.

Sawaal kitna kaam ka hai, ye poori dukaan ke hisaab se gina jaata hai. Dher aur uske do hisson mein $n$, $n_L$, $n_R$ bills hon to:

$$\text{fall} = \frac{n}{\text{total}} \left( \text{mix} - \frac{n_L}{n} \cdot \text{mix}_L - \frac{n_R}{n} \cdot \text{mix}_R \right)$$

$\text{mix}_L$ aur $\text{mix}_R$ dher ke `left_mix` aur `right_mix` hain.

Rules ko **isi kram mein** dekho. Jo pehla rule sach ho, wahi rukne ki wajah hai:

1. dher shuddh hai: `mix` theek 0 hai;
2. uski depth `max_depth` ya zyada hai;
3. usme `min_rows` se kam bills hain;
4. uske do hisson mein se chhote mein `min_part` se kam bills hain;
5. `fall` `min_fall` se chhota hai. Rounding ka asar na ho, isliye sirf tab ruko jab `fall < min_fall - 1e-9`.

Agar koi rule sach nahi, to wajah 0 hai aur sawaal poocha jaata hai.

**`why_stop(depth, rows, left_rows, mix, left_mix, right_mix, total, max_depth, min_rows, min_part, min_fall)` likho.** Pehle chhe length `m` ke 1-D arrays hain, baaki akele numbers hain. Length `m` ke do arrays return karo: wajah (0 se 5) aur **har** dher ka `fall`, ruke hue dheron ka bhi. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
