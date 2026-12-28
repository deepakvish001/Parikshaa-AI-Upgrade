Ek **student** model bina kisi label ke ek **teacher** se seekhta hai. Dono ek hi drone photo ke alag alag tukde (views) dekhte hain, aur har ek view ke liye `K` numbers deta hai. Student ka jawab teacher jaisa hona chahiye.

Cheating ka ek sasta tareeka hai: photo kuch bhi ho, dono hamesha "output 3" bolein. Ise **collapse** kehte hain. Ise rokne ke liye teacher ke numbers se `K` numbers ka ek **centre** `c` ghataya jaata hai. Aam taur par `c` sirf ek chalta hua mean hota hai, jo madad karta hai par koi vaada nahi karta. Yahan tum wo centre dhoondoge jo teacher ko **bilkul barabar** banata hai.

`teacher` ki shape `(2, n, K)` hai: `n` photos ke views 0 aur 1. Photo `i` ke view `g` ke liye teacher ke shares `K` outputs par softmax hain, temperature $T_t$ ke saath:

$$p_{gik} = \frac{e^{(\text{teacher}_{gik} - c_k) / T_t}}{\sum_{m} e^{(\text{teacher}_{gim} - c_m) / T_t}}$$

**Barabar centre** wo `c` hai jisse saari `2n` rows ke mean mein har output ko utna hi milta hai, aur jiske apne numbers ka mean 0 hai:

$$\frac{1}{2n} \sum_{g, i} p_{gik} = \frac{1}{K} \text{ for every } k, \qquad \sum_{k} c_k = 0$$

Aisa centre hamesha theek ek hota hai.

**Loss.** `student` ki shape `(V, n, K)` hai, unhi photos ke `V ≥ 2` views. Views 0 aur 1 wahi hain jo teacher ne bhi dekhe, baaki chhote tukde sirf student ke liye hain. Student ka temperature $T_s$ hai aur **koi centre nahi**: $r_{vik}$ `k` par $\text{student}_{vik} / T_s$ ka softmax hai. Har teacher view `g` ki tulna har student view `v` se hoti hai, **sirf usi view ko chhodkar**:

$$L = \frac{1}{2 (V - 1)\, n} \sum_{g=0}^{1} \sum_{v \ne g} \sum_{i} \left( - \sum_{k} p_{gik} \log r_{vik} \right)$$

Log natural log hai.

**`fair_centre_loss(teacher, student, Tt, Ts)` likho.** Centre, shape `(K,)`, aur loss return karo. Centre ka har number jaancha jaata hai, isliye "lagbhag barabar" kaafi nahi. Tests mein wo achhi tarah tay hai: jab saare mean `1/K` se `0.000000000001` ke andar hon, to centre `0.000001` se behtar sahi hota hai. Photos aise groups mein ho sakti hain jinke outputs lagbhag alag hain, aur rows outputs se kam bhi ho sakti hain. Inputs ko mat badalna.
