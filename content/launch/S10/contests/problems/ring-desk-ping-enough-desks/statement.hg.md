Ek support floor par `n` desks ek ring me hain, number `0` se `n - 1`. Reminder bot ek **step** `k` chunta hai. Wo desk `0` ko ping karta hai, phir desk `k mod n`, phir desk `2k mod n`, aur aise hi. Jis ping se koi desk doosri baar ping hota, usse theek pehle wo ruk jaata hai.

Manager us step ko **wide** kehta hai jisse bot kam se kam `m` alag desks ping kare.

**`k = 1, 2, …, K` me kitne steps wide hain, gino.** Dhyan do ki `K`, `n` se bahut bada ho sakta hai.

Tumhe `t` alag alag sawaal milte hain. Function `countSteps(n, K, m)` likho (Python aur C me: `count_steps`) jo ek sawaal ka jawab de.
