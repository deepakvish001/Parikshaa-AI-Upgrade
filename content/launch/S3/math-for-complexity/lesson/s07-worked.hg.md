3 aur programs, har ek C++ aur Java me. Inhe chalao aur output ko upar ke maths se milao.

**Hal kiya udaharan 1: doubling loop.** n = 10^6 ke saath `for (i = 1; i <= n; i *= 2)`. i ki values 1, 2, 4, …, 524288 (yaani 2^19). Agli value 2^20 = 1048576 n se aage hai. To loop 20 baar chalta hai, jo ⌊log₂ n⌋ + 1 = 19 + 1 hai. Program integer log₂ bhi tez tareeke se chhapta hai, aur power of two ke 2 bade numbers bhi.

**Hal kiya udaharan 2: jod, loop se aur formula se.** n = 10^5 ke liye loop 10^5 jod karta hai aur formula 1 guna. Dono 5000050000 dete hain, jo 2^31 − 1 se upar hai, isliye dono 64-bit variable use karte hain. Doosra hissa jaanchta hai 1 + 2 + 4 + … + 2^10 = 2^11 − 1 = 2047.

**Hal kiya udaharan 3: harmonic loop.** n = 10^6 ke saath multiples wala double loop 13970034 steps karta hai. Ise n ln n ≈ 13815510 se milao: bahut paas. Har pair wala seedha double loop n · n = 10^12 steps karta, lagbhag 70000 guna zyada.
