**Interviewer:** "Hamara camera ek bheed wale scooter stand ko dekhta hai. Detector ek hi scooter par kai boxes bana deta hai, isliye hum har us box ko phenk dete the jo kisi behtar box se overlap karta ho. Par paas paas khade do scooter bhi overlap karte hain, aur tab ek asli scooter kho jaata tha. Ab mujhe kuch naram chahiye: overlap wala box rahe, bas uska score kam ho."

Do boxes ka overlap hai unka saajha area divided by wo area jo dono milkar dhakte hain:

$$o(A, B) = \frac{\text{area}(A \cap B)}{\text{area}(A \cup B)}$$

Ye steps dohrao:

1. Jo boxes abhi tak nahi chune gaye, unmein se **is pal** sabse bade score wala lo.
2. Agar wo score `floor` se neeche hai to ruk jao. Nahi to box ko chuno aur uska is pal ka score likh lo.
3. Har box jo abhi nahi chuna gaya, uska abhi chune gaye box se overlap $o$ nikalo aur uska score $s$ ghatao.

Score ghatane ke do tareeke hain. `mode` agar `"cut"` ho, to $o > \text{value}$ wale box ko $s \cdot (1 - o)$ milta hai aur baaki waise hi rehte hain. `mode` agar `"smooth"` ho, to har box ko milta hai

$$s \cdot \exp\left(-\frac{o^2}{\text{value}}\right)$$

Jab `keep` boxes chun liye jaayen tab bhi ruk jao.

**`fade_and_pick(boxes, scores, mode, value, floor, keep)` likho.** `boxes` ka shape `(n, 4)` hai, rows `x1, y1, x2, y2`. Chune gaye row numbers, 0 se gine hue, chunne ke order mein return karo, aur unke likhe hue scores.

Jin scores ka farq zyada se zyada `1e-9` ho wo barabar maane jaate hain, `floor` se milate samay bhi. Step 1 mein, sabse bade score ke barabar saare scores mein se sabse chhota row number lo. Inputs ko mat badalna.
