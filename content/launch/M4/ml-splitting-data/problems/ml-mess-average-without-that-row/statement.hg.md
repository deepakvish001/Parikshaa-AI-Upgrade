Mysuru ke ek college mein bahut saari mess hain. Har dinner ke liye clerk ne mess number aur khaaya gaya rice likha hai, kilo mein. Kitchen ek dinner ka rice ek simple rule se guess karta hai: **usi mess ke dinners ka average**.

Ye rule kitna achha hai? Agar ek dinner khud us average ko banane mein madad kare jisse uski tulna hogi, to test zyada hi naram hai. Isliye har dinner ko sirf **baaki** dinners se parkhna hai. Mess $g$ ke dinner $i$ ke liye, jiska rice $y_i$ hai, guess ye hai:

$$\hat{y}_i = \text{average of } y_j \text{ over all } j \neq i \text{ in mess } g$$

Agar kisi mess ka sirf ek dinner hai, to poochne ke liye koi nahi bacha, aur guess `fallback` hai.

Ye bhi jaanna hai ki galat test kitna naram hota. $\bar{y}_g$ mess $g$ ke **saare** dinners ka average hai, dinner $i$ khud bhi andar. List ke sabhi `n` dinners par:

$$\text{honest} = \frac{1}{n} \sum_{i} (y_i - \hat{y}_i)^2, \qquad \text{kind} = \frac{1}{n} \sum_{i} (y_i - \bar{y}_g)^2$$

`kind` mein `fallback` ka koi kaam nahi: ek dinner wali mess wahan 0 jodti hai.

**`judge_by_others(mess, rice, fallback)` likho.** `mess` aur `rice` lambai `n` ke 1-D integer arrays hain; mess numbers bade aur kisi bhi kram mein ho sakte hain. Rows ke kram mein guesses $\hat{y}_i$ ka 1-D array return karo, phir `honest`, phir `kind`. Inputs ko mat badalna. Ek case mein 40,000 dinners ho sakte hain, sab ek hi mess ke.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
