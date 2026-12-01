Indore ke Holkar cricket club ki kai teams hain, under-12 se seniors tak, aur har Ravivaar sab khelti hain. Coach Mishra us din club ke saare runs jodte hain. `n` match dinon ke season me totals `r[0], r[1], ..., r[n - 1]` hain.

Club ke sponsor ne ek **target run rate** tay kiya hai: ausatan, club ko har match din kam se kam `T` runs banane chahiye. Coach Mishra apni report me season ka sabse accha hissa daalna chahte hain: **ek doosre ke bagal** ke match dinon ka ek **stretch** jiska ausat kam se kam target ho.

Din `i` se din `j` tak ke stretch ka ausat `(r[i] + ... + r[j]) / (j - i + 1)` hai. **Theek** `T` ke barabar ausat bhi kaafi hai.

**Sabse lambe stretch ki lambai print karo jiska ausat kam se kam `T` ho.** Agar ek akela din bhi `T` tak na pahunche, to `0` print karo.

Udaharan ke liye, `T = 4` aur totals `3 1 6 2 1 5` ke saath, stretch `6 2` ka ausat 4 hai, aur koi lamba stretch 4 tak nahi pahunchta, to jawab `2` hai. Akela `5` bhi 4 tak pahunchta hai, par wo chhota hai.

Function `longestStretch(r, T)` likho, jo lambai lautata hai. Python aur C me naam `longest_stretch` hai. Season me `100000` match din ho sakte hain, isliye har stretch check karna, lagbhag `5 · 10^9`, bahut dheema hai.
