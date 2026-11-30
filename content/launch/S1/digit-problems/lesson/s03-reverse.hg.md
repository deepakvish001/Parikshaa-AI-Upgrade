9071 ulta karne ke liye ek naya number `rev` banao jo 0 se shuru ho. Har round `n` ka aakhri digit `rev` ke **daayein sire** par rakho:

`rev = rev * 10 + n % 10`

10 se guna karne par `rev` ek jagah baayein khisakta hai aur ek khaali jagah bachti hai; digit jodne se wo bhar jaati hai.

| Round | pehle n | digit | baad me rev | baad me n |
|---|---|---|---|---|
| 1 | 9071 | 1 | 1 | 907 |
| 2 | 907 | 7 | 17 | 90 |
| 3 | 90 | 0 | 170 | 9 |
| 4 | 9 | 9 | 1709 | 0 |

Udaharan 2 `1709` chhaapta hai. Digits `n` se daayein se nikalte hain aur `rev` me daayein se ghuste hain, isliye kram palat jaata hai.

**Aakhir ke zero gaayab ho jaate hain:** 1200 ka ulta 21 hai, kyunki number me aage zero nahi hote. Problem `0021` chahe to har digit nikalte hi chhaap do.

**Palindrome:** aisa number jo dono taraf se ek jaisa padhe, jaise 1221 ya 7. `n` copy karo, ulta karo, milao. Neeche ka dry run bilkul yahi karta hai.
