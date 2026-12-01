Kabhi hume sirf ye jaanna hota hai ki "kya maine v dekha hai?". Wo 1 bit hum array ke andar hi rakh sakte hain, number ke us hisse me jo asli value use nahi karti.

**Sign marking.** Saari values positive hain, 1 se n tak, to sign khaali hai. v ko dekha hua mark karne ke liye `a[v-1]` ko negative karo. Value ko hamesha `abs(a[i])` se padho, kyunki us par pehle se mark ho sakta hai.

```text
for i in 0..n-1:
    v = abs(a[i])
    if a[v-1] < 0: report v        # marked before: v is repeated
    else: a[v-1] = -a[v-1]         # first time: mark it
```

Ant me positive `a[k]` ka matlab hai k + 1 kabhi nahi dikha.

**Worked example 2** 8 exam slips `4 8 2 4 6 1 8 4` jaanchta hai. Ye `4 8 4` report karta hai: roll number 4 3 baar aaya, to wo do baar report hota hai. Roll numbers 3, 5 aur 7 kabhi jama nahi hue.

**Offset marking.** Sign me sirf 1 bit aata hai. Ginti ke liye n jodo. Values 0 se n - 1 hon, aur har i ke liye `a[a[i] % n] += n` karo. i par asli value ab bhi `a[i] % n` hai, aur value d ki ginti `a[d] / n` hai. 10 dish orders `3 7 3 0 9 3 7 1 0 3` dishes 0, 1, 3, 7 aur 9 ke liye counts 2, 1, 4, 2 aur 1 dete hain.

Dono tricks input badalti hain. Agar caller ko wo baad me chahiye, to 1 aur pass se use wapas theek karo: signs ke liye `abs`, offsets ke liye `% n`.

> **Note:** Ek cell lagbhag n · n tak badh sakta hai. `int` me ye n ke 46340 se upar jaate hi overflow hota hai.
