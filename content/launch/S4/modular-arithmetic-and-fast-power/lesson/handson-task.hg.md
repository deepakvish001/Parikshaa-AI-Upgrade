Ek school sports day ke liye jhande rangta hai. Jhande me n horizontal stripes hain, aur har stripe ko k me se 1 rang milta hai. Bagal ki 2 stripes ke rang alag hone chahiye. Har query n aur k batati hai.

**Har query ke liye alag-alag jhandon ki ginti print karo, modulo 1000000007.**

Input me pehli line par q hai, phir q lines jinme har ek me 2 numbers n aur k. 1 ≤ q ≤ 10^5, 1 ≤ n ≤ 10^18 aur 1 ≤ k ≤ 10^18. q lines print karo.

Sabse upar ki stripe ke paas k choices hain, aur uske neeche ki har stripe ke paas k − 1, kyunki use upar wali 1 se alag hona hai. To jawab k · (k − 1)^(n − 1) hai. n = 3 aur k = 3 ke liye ye 3 · 2 · 2 = 12 hai. n = 1 aur k = 5 ke liye 5, aur n = 2 aur k = 1 ke liye 0.

Is chapter ke tools use karo. Iterative loop se `powMod` likho. Guna karne se **pehle** k aur k − 1 ko mod 1000000007 reduce karo: k 10^18 ho sakta hai, to `k * x` overflow karega. Check karo ki tumhara program k = 1000000007 aur n = 5 ke liye 0 print kare, aur k = 1000000008 aur n = 1 ke liye 1. Starter input padhta hai; 0 print karne wali line badlo.
