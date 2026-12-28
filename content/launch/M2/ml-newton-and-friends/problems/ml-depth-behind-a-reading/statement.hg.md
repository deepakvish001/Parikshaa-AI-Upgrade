Paani ki tanki mein ek sensor latka hai. Gehraai $x$ par wo ye reading dikhata hai:

$$p(x) = c_0 + c_1 x + c_2 x^2 + \dots + c_m x^m$$

Hamare paas bahut saari readings hain aur har ek ke peeche ki gehraai chahiye. Reading $y$ ke liye humein neeche ka sira `lo` aur upar ka sira `hi` pata hai, aur $y$ hamesha $p(\text{lo})$ aur $p(\text{hi})$ ke beech mein hota hai, barabar nahi. Beech mein curve chadh sakta hai, gir sakta hai ya lehra sakta hai.

Har reading ki apni khoj hai. Wo apna interval rakhti hai, jo `lo` se `hi` tak shuru hota hai, aur apni gehraai $x$, jo `x0` se shuru hoti hai. Ye niyam theek `steps` baar dohrao:

1. Miss $e = p(x) - y$ nikaalo. Agar $|e| \le 10^{-8}$ hai, to ye khoj poori ho gayi: iska $x$ phir kabhi nahi badalta.
2. Interval chhota karo. Agar $e$ ka sign wahi hai jo interval ke neeche wale sire ki miss ka hai, to $x$ naya neeche ka sira banta hai. Nahi to $x$ naya upar ka sira banta hai.
3. Tangent par chalo, yaani us seedhi line par jo curve ko $x$ par chhooti hai: uske hisaab se agli gehraai $x - e / p'(x)$ hai, jahan $p'(x)$ slope hai. Agar slope 0 nahi hai aur ye gehraai naye interval ke andar hai (sira bhi andar gina jaata hai), to wahan jao. Nahi to naye interval ke beech mein jao. Ye ek **halving** hai.

**`depths_for(c, y, lo, hi, x0, steps)` likho.** `c` ka shape `(m + 1,)` hai aur $c_0$ pehle aata hai, `y` ka shape `(n,)` hai, baaki chaar saade numbers hain. `(n,)` shape ke do arrays return karo: aakhri step ke baad ki gehraaiyan, aur har khoj ne kitni halvings ki. Inputs ko mat badalna. Maqsad ye hai ki NumPy saari khoj ek saath chalaye, readings par loop ke bina.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
