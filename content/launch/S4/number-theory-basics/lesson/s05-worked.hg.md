4 hal kiye udaharan unhi sections me hain jo wo sikhaate hain. Yahan wo dry-run program ke saath ek saath hain, taaki tum 1 chuno aur use phir se chalao.

| program | section | kya karta hai | kya dikhata hai |
|---|---|---|---|
| udaharan 1: 10^7 tak sieve | sieve | 10, 100, ..., 10^7 tak aur 10^6 aur 2 · 10^6 ke beech primes ginta hai, aur kaatne ki ginti karta hai | `p * p` se shuru, `p * p > N` par stop, prefix counts, har number par lagbhag 2.28 baar kaatna |
| udaharan 2: har x ki ek value | sieve | 10^6 tak saare x ke liye `spf`, d, σ aur φ banata hai aur unhe formulas se check karta hai | SPF walk, multiples walk, N ln N aur N ln ln N |
| udaharan 3: tanks, gaps aur lcm | gcd aur lcm ke gun | har tank me x jodne ke baad gcd, ek range ke bahar gcd, aur 10^18 cap ke saath lcm | differences ka gcd, `gcd(pre[l - 1], suf[r + 1])`, test `q > cap / b` |
| udaharan 4: trial division aur n! | factorization | 6 numbers factorize karta hai, tries print karta hai, aur Legendre ka formula check karta hai | chhota hota bound, bacha hua prime, p^k banane ki jagah n ko divide karna |
| dry-run program | dry run | 2 se 24 tak `spf` bharta hai aur 24 ko factorize karta hai | table, kadam-kadam |

Har program apne tez jawab ko ek dheeme, seedhe jawab se check karta hai jahan wo sasta ho: udaharan 2 har value ko formula se check karta hai, udaharan 3 tez gcd ko seedhe fold se milata hai, aur udaharan 4 1 se 100 tak har ek me p ginta hai. Agar tum program badlo aur wo check milna band ho jaaye, to tumhare badlaav ne idea tod diya. Aage padhne se pehle pata karo kyun.

**Pehle andaaza lagao.** Udaharan 1 me 51 aur 100 ke beech kitne primes hain? `cnt[100] - cnt[50]` = 25 − 15 = 10. Udaharan 2 me x ≤ 100 me se kiske sabse zyada divisors hain? 60, 72, 84, 90 aur 96 sabke 12 hain, aur 60 pehle aata hai. d(720) kya hai? 720 = 2^4 · 3^2 · 5, to 5 · 3 · 2 = 30. Udaharan 3 me x = 5 ka jawab kya hai? gcd(22, 12) = 2. Udaharan 4 me 97 kitne tries leta hai? i = 2 se 9, kyunki 10 · 10 > 97: 8 tries. 1000! me 5 ka exponent kya hai? 200 + 40 + 8 + 1 = 249.

**Inhe badlo.** Udaharan 1 me N ko 10^6 kar do: counts ki aakhri line 78498 ho jaati hai, aur run lagbhag 10 guna tez ho jaata hai. Udaharan 2 me multiples walk ko 1 ki jagah k = 2 se shuru karo: har d 1 se ghat jaata hai aur har σ 1 se, aur check 1000000 disagreements paata hai: har x ne apna divisor 1 kho diya. Udaharan 3 me 50 litre ka 5th tank jodo: ab differences me 33 bhi hai, to g = gcd(12, 33) = 3, aur koi jawab 3 se upar nahi ho sakta. Udaharan 4 me `powerInFactorial` ko aise likho ki `pk <= n` tak `pk = p, p * p, ...` banaye: p = 999983 aur n = 10^18 ke liye 4th power `long long` overflow karti hai, aur loop galat chalta hai. n ko divide karna safe roop hai.
