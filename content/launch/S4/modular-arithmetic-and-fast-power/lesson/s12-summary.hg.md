- **Mod kyun.** Counting ke jawab jaldi 64 bits ke paar jaate hain. Har value 0..M − 1 me rakho aur har `+`, `-` aur `*` ke baad reduce karo. 3 niyam ise hamesha sahi banaate hain; division aur compare ka koi niyam nahi.
- **Products.** M = 10^9+7 se neeche ke dono factors lagbhag 1.0 · 10^18 se neeche ka product dete hain. 10^18 tak ke inputs pehle reduce karo. `a * b % MOD * c % MOD` likho. MOD ko integer `1000000007` ki tarah likho.
- **Negatives.** `%` sign rakhta hai. Subtraction ke baad `(a - b + MOD) % MOD`, kisi bhi x ke liye `(x % MOD + MOD) % MOD`, Java me `Math.floorMod`.
- **Binary exponentiation.** `base = a % m`, `result = 1 % m`; bit 1 ho to `result = result * base % m`; `base` square karo; b shift karo. Invariant: result · base^b ≡ a^b. b ≤ 10^18 ke liye 60 loops aur zyada se zyada 120 multiplications.
- **Bade moduli.** 10^18 tak ke m ke liye C++ me `(__int128) a * b % m`, Java me double-and-add.
- **Matrices.** Order k ki linear recurrence ek k × k matrix power hai: k^3 · log n.
- **Inverse.** Prime M aur a ≢ 0 ke liye: a^(−1) = a^(M − 2). P/Q P · Q^(−1) ki tarah print hota hai.
- **Exponents.** Prime M ke mod me a ≢ 0 ke liye a^e ≡ a^(e mod (M − 1)). a ≡ 0 ko alag sambhaalo.
- **C(n, r).** `fact` upar, `invFact[N]` ke liye 1 Fermat inverse, phir neeche `invFact[i - 1] = invFact[i] * i % MOD`; har query 2 products.

**Revision card.** Neeche ka card poora chapter rakhta hai. Practice set se pehle back dhako aur yaad se bolo.

**Aage.** Practice problems har tool ko ek-do baar use karti hain: 10^18 tak ki values ke saath +, − aur × operations ka ledger, 6 ke inverse ke saath squares ka jod, aisi power jiske exponent me 10^5 digits hain, bahut badi power ke aakhri digits, 10^18 tak ke modulus ke saath mulmod, kam se kam 1 vowel wale passwords, geometric sum, power tower, range ka average fraction ki tarah, C(n, r) queries, n = 10^18 par Fibonacci, baar-baar squaring, factorization se divisor sum, aur inverse prefixes ke saath range products. Uske baad is module ka agla chapter aata hai, constructive basics: jawab dhoondhne ki jagah banana.
