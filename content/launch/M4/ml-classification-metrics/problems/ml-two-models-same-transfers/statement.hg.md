Indore ki ek wallet company ke paas do fraud models hain, A aur B. Dono ne **wahi** transfer score kiye, aur A behtar dikhta hai. Kuch badalne se pehle team poochhti hai: farq asli hai, ya doosre transfer hote to baat palat sakti thi?

$m$ fraud aur $n$ sahi transfer hain. Ek model ke liye har transfer ko 0 aur 1 ke beech ek **jagah** do:

- fraud ki jagah un sahi transfer ka share hai jinka score **kam** hai;
- sahi transfer ki jagah un frauds ka share hai jinka score **zyada** hai;
- dono mein, doosri taraf ka barabar score aadha gina jaata hai.

Frauds ki jagah ka mean model ka $\text{AUC}$ hai. (Sahi transfer ki jagah ka mean bhi yahi number hai.)

Ab har fraud ke paas jagah ka ek pair hai, ek A se aur ek B se. $F$ in $m$ pairs ki $2 \times 2$ covariance table hai, $m - 1$ se divide karke. $H$ wahi table $n$ sahi pairs ke liye hai, $n - 1$ se divide karke. Tab

$$S = \frac{F}{m} + \frac{H}{n} \qquad v = S_{AA} + S_{BB} - 2 S_{AB} \qquad se = \sqrt{v} \qquad z = \frac{AUC_A - AUC_B}{se}$$

Agar $v$ 0 ho, to shak ka size pata nahi, aur hum $z = 0$ maante hain. Tests mein $v$ ya to bilkul 0 hai ya kam se kam $10^{-9}$, isliye $10^{-12}$ se chhoti value ko 0 maano.

**`compare_models(a, b, fraud)` likho.** `a` aur `b` dono models ke scores ke 1-D integer arrays hain, `fraud` 0 aur 1 ka 1-D array, har transfer ki ek entry. $AUC_A$, $AUC_B$, $se$ aur $z$ return karo. Inputs ko mat badalna. Ek case mein 50,000 transfer ho sakte hain, isliye har fraud aur har sahi transfer ke pair ko dekhne ka time nahi hai, aur saare pairs ki table bahut badi hogi.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
