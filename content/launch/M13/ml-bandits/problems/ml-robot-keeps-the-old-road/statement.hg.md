Ek robot seekhta hai ki `k` sadkon mein se kaun si sabse zyada points deti hai. Shuru mein usne achha chuna, par khudai se uski favourite sadak slow hone ke baad bhi wo wahin jaata raha, jabki usne ek saaf behtar sadak try kar li thi.

**Bug dhundho aur `drive(points, coins, spare, eps, alpha)` theek karo.** `points` mein har trip ki ek row aur har sadak ka ek column hai; sirf li gayi sadak ke points dikhte hain. Saare estimates 0 se shuru.

Trip `t` par:

- `coins[t] < eps` ho to sadak `spare[t]` try karo. Warna sabse bade estimate wali sadak lo. Sabse bade se `1e-9` ke andar wale estimates barabar; chhota road number jeetta hai. Ready function `first_best` yahi karta hai.
- **Har** trip ke baad li gayi sadak ka estimate abhi mile points `x` ki taraf khiskao:

$$Q \leftarrow Q + s \cdot (x - Q)$$

- Share `s`, $1/N$ hai jab tak wo kam se kam `alpha` hai, jahan $N$ is sadak ki trips hain, ye wali milakar. Uske baad `s`, `alpha` par hi rehta hai.

**Li gayi sadkon ki list aur kamaye points ka jod return karo.** Inputs ko mat badalna.
