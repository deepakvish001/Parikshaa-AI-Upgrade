Gaon me aag lag gayi hai. Naksha ek grid hai: `#` eent ki deewar hai, `.` khuli zameen hai, `F` wo jagah hai jo minute `0` par jal rahi hai, `S` Bhola kumhaar ka ghar hai aur `E` akela surakshit gate hai. `S` aur `E` ke neeche ki zameen khuli zameen ki tarah jal sakti hai.

Har minute pehle Bhola ek cell upar, neeche, left ya right chal sakta hai (ya ruk sakta hai), aur uske baad aag har jalte cell se uske saare padosi cells (upar, neeche, left, right) me failti hai. Bhola aur aag, dono deewar paar nahi kar sakte aur grid se bahar nahi ja sakte. Bhola jalte cell me kabhi kadam nahi rakh sakta, aur jis cell me wo khada hai usme aag fail jaaye to wo pakda jaata hai.

Gate akela apvaad hai: **agar Bhola `E` me usi minute me kadam rakhe jis minute aag wahan pahunchti hai, to wo bach jaata hai**, kyunki aag failne se pehle wo nikal chuka hota hai.

Bhola apne bartan baandhne ke liye `S` par jitna ho sake utna rukna chahta hai. **Wo zyada se zyada kitne poore minute `S` par ruk kar bhi `E` tak surakshit pahunch sakta hai, batao.**

- Agar turant nikalne par bhi wo `E` tak nahi pahunch sakta, to `-1` print karo.
- Agar wo kitne bhi minute ruk kar nikal sakta hai, to `1000000000` print karo.

Function `longestWait(grid)` likho (Python aur C me: `longest_wait`).
