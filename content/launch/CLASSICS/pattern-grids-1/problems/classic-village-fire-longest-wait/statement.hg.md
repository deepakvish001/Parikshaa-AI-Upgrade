Batao ki failti aag se bachkar nikalne se pehle Bhola ghar par kitni der ruk sakta hai. Naksha ek grid hai: `#` deewar hai, `.` khuli zameen, `F` minute `0` par jal raha hai, `S` Bhola ka ghar hai aur `E` akela surakshit gate. `S` aur `E` ke neeche ki zameen khuli zameen ki tarah jal sakti hai.

Har minute pehle Bhola ek cell upar, neeche, left ya right chal sakta hai (ya ruk sakta hai), phir aag har jalte cell se in chaaron taraf ke padosi cells me failti hai. Dono deewar paar nahi kar sakte, na grid se bahar ja sakte. Bhola jalte cell me kadam nahi rakh sakta, aur uske cell me aag fail jaaye to wo pakda jaata hai.

Ek apvaad: **agar Bhola `E` me usi minute kadam rakhe jis minute aag wahan pahunchti hai, to wo bach jaata hai**.

**Wo zyada se zyada kitne poore minute `S` par ruk kar bhi `E` tak surakshit pahunch sakta hai, batao.**

- Agar turant nikalne par bhi `E` tak nahi pahunch sakta, to `-1` print karo.
- Agar kitne bhi minute ruk kar nikal sakta hai, to `1000000000` print karo.

Function `longestWait(grid)` likho (Python aur C me: `longest_wait`).
