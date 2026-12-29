Har dinner ke chawal ka andaaza **usi mess ke baaki dinners ke average** se lagao, aur is imaandaar error ko zyada meherbaan wale error se compare karo.

Mess $g$ ke dinner $i$ ke liye, jisme chawal $y_i$ hai, guess hai

$$\hat{y}_i = \text{average of } y_j \text{ over all } j \neq i \text{ in mess } g$$

Mess mein sirf ek dinner ho to guess `fallback` hai.

$\bar{y}_g$ mess $g$ ke **saare** dinners ka average hai, dinner $i$ samet. Saare `n` dinners par:

$$\text{honest} = \frac{1}{n} \sum_{i} (y_i - \hat{y}_i)^2, \qquad \text{kind} = \frac{1}{n} \sum_{i} (y_i - \bar{y}_g)^2$$

`kind` mein `fallback` ka koi role nahi: ek dinner wala mess wahan 0 jodta hai.

**`judge_by_others(mess, rice, fallback)` likho.** `mess` aur `rice` `n` lambai ke 1-D integer arrays hain; mess numbers bade aur kisi bhi kram mein ho sakte hain. Rows ke kram mein **guesses $\hat{y}_i$ ka 1-D array, phir `honest`, phir `kind` return karo**. Inputs mat badalna. Ek case mein 40,000 dinners ho sakte hain, saare ek hi mess mein.
