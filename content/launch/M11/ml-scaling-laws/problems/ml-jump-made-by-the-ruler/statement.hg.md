Ek team ko bade model ke liye paise chahiye: "Is size par isne achanak sums hal karna seekh liya!" Par wahi runs ek doosra number bhi dete hain: model kitne hisse **tokens** sahi likhta hai, aur wo aaram se badhta hai.

Model `n` sizes par train hua, $N_1 < N_2 < \ldots < N_n$. Size $N_i$ par ek token $p_i$ probability se sahi hota hai. $k$ tokens ka jawab tabhi gina jaata hai jab uske **saare** tokens sahi hon, aur hum unhe independent maante hain:

$$A_k(i) = p_i^{\,k}$$

List ki har jawab ki length $k$ ke liye do numbers nikalo.

**1. Chhalaang.** Do padosi sizes ke beech sabse badi badhat, poori badhat ke hisse ke roop mein:

$$J_k = \frac{\max_{i < n} \left( A_k(i+1) - A_k(i) \right)}{A_k(n) - A_k(1)}$$

1 ke paas ki value ka matlab hai ki lagbhag sab kuch ek hi kadam mein hota dikhta hai.

**2. Crossing.** Wo jagah jahan $A_k$ pehli baar mark $c$ tak pahunchta hai, axis $x = \log_{10} N$ par. Do padosi sizes ke beech $A_k$ ko $x$ mein seedhi line maana jaata hai. Agar $A_k(1) \ge c$ ho, to crossing $x_1$ hai. Agar $A_k(n) < c$ bhi ho, to wo `-1` hai.

**`measure_the_jump(sizes, right, lengths, mark)` likho.** Pehle teen 1-D arrays hain, lengths `n`, `n` aur `m`, aur `mark` $c$ hai. Length `m` ke do arrays return karo: chhalaangein aur crossings. Inputs ko mat badalna.

Dhyan rakho: lambe jawab ke liye har $A_k(i)$ float ke liye bahut hi chhota ho sakta hai, phir bhi chhalaang $J_k$ ek aam number hai.
