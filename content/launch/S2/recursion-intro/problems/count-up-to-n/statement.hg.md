Class 3 ke bachche line me ginti bolte hain. Tumhe bachchon ki ginti `n` milti hai. **1 se `n` tak ke numbers badhte order me ek line par, single spaces ke saath print karo.**

Isse ek recursive function se likho, bina loop ke:

- `countUp(n)` numbers 1, 2, ..., `n` ko isi kram me output me jodta hai.
- Base case `n = 0` hai: 0 tak ginti me kuch nahi bolna.
- Recursive case me pehle `countUp(n - 1)` bulao, phir `n` jodo.

Kam se kam ek bachcha hamesha hota hai, isliye line kabhi khaali nahi hoti. Recursion zyada se zyada 5000 calls gehri jaati hai.
