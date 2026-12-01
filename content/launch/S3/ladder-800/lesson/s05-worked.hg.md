**Hal kiya udaharan 1: same rang ke badges.**

*n badges ke rang c_1, ..., c_n hain. Wo jode i < j gino jinme c_i = c_j. 1 ≤ t ≤ 10^4, 1 ≤ n ≤ 2·10^5, 1 ≤ c_i ≤ 10^9, n ka jod zyaada se zyaada 2·10^5.*

- **Clue:** "jode gino" aur n 2·10^5 tak; double loop lagbhag 2·10^10 steps hai.
- **Auzaar:** counts ka hash map. Har badge apne rang ke har pichhle badge ke saath joda banata hai.
- **Jaal:** 1 hi rang ho to jawab lagbhag 2·10^10 hai, `int` ki limit se upar. `long long` / `long` lo.

Ye 4, 0 aur 0 chhapta hai. Hacks wale judge par iski jagah sort karke baraabar values ke runs gino.

**Hal kiya udaharan 2: ghanti se pehle homework.**

*n tasks a_1, ..., a_n minute lete hain. T minute me sabse zyaada kitne tasks poore ho sakte hain, wo chhapo. 1 ≤ n ≤ 2·10^5, 1 ≤ a_i ≤ 10^9, 1 ≤ T ≤ 10^18.*

- **Clue:** budget "ke andar" "sabse zyaada" cheezein.
- **Auzaar:** sort karo aur sabse chhote pehle lo. Adla-badli se proof: agar plan lamba task le aur chhota chhod de, to dono badal do; ginti wahi rehti hai aur samay nahi badhta.
- **Jaal:** T ko `long long` / `long` chahiye. Java me primitive array sort karne se pehle shuffle karo.

Ye 2, 2, 0 aur 3 chhapta hai.

**Hal kiya udaharan 3: 6 se divisible.**

*Har test 10^5 digits tak ka ek positive integer deta hai. 6 se divisible ho to YES chhapo, warna NO.*

- **Clue:** "10^5 digits tak": koi number type itna nahi rakhta.
- **Auzaar:** string. 6 se divisible yaani aakhri digit even aur digits ka sum 3 se divisible.
- **Jaal:** `long long` chupchaap overflow hota hai; Java ka parser exception phenkta hai.

`126`, `123`, ek 28-digit number aur `4` ke liye ye YES, NO, YES aur NO chhapta hai.
