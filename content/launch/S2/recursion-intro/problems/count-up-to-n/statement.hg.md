Sports day par class 3 ke bachche march ke liye ek lambi line me khade hote hain. Coach Rekha chahti hain ki line **aage se ginti bole**: pehla bachcha 1 bole, agla 2, aur aise hi aakhri bachche tak, jo `n` bolta hai.

Tumhe `n` milta hai. **1 se `n` tak ke numbers badhte kram me, ek line me, single space se alag karke print karo.**

Isse ek recursive function se likho, bina loop ke:

- `countUp(n)` numbers 1, 2, ..., `n` ko isi kram me output me jodta hai.
- Base case `n = 0` hai: 0 tak ginti me kuch nahi bolna.
- Recursive case me pehle `countUp(n - 1)` bulao, phir `n` jodo.

Kam se kam ek bachcha hamesha hota hai, isliye line kabhi khaali nahi hoti. Recursion zyada se zyada 5000 calls gehri jaati hai.
