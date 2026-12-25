## Samasya

**Pilots ke wo pairs gino jinke visit wale din kabhi takraate hain.**

```text
Input   Output
4       3
4 1
6 3
6 4
3 0
```

Test dono periods ke gcd se remainder ka hai. Chhe me se teen pairs pass hote hain.

## Samasya samjho

- Har pilot ek period aur remainder ki jodi hai.
- Do pilots milte hain agar `b_i` aur `b_j`, `gcd(a_i, a_j)` ke modulo barabar hon.
- Din kabhi khatam nahi hote, to koi bhi common solution chalega.

> **Note:** Har pair ka apna gcd hai, aur pairs itne zyada hain ki ek-ek dekhna namumkin hai.

## Hal tak pahuncho

### Example 1: periods 4 aur 6

Pilots `(4, 2)` aur `(6, 0)` lo. gcd 2 hai. Dono remainders even hain, to wo din 6 par milte hain. Doosre ko `(6, 1)` karo to kabhi nahi milenge: ek even dinon par, doosra odd par.

**Kyun ye example?** Isse dikhta hai ki periods nahi, sirf unka gcd maayne rakhta hai.

### Brute force

Har pair check karo. 50000 pilots par ye ek billion se zyada gcd ho jaata hai.

### Optimal

Humein diye gcd `g` wale pairs chahiye, `b mod g` se grouped. Jin pairs ke dono periods `d` ke multiple hain unhe ginna aasaan hai, aur `gcd = g` Möbius inversion se milta hai: `d` ke multiples me barabar `b mod g` wale pairs ko `μ(d/g)` se guna karke jodo. Har `d` par pilots ikattha karo, aur non-zero `μ` wale har divisor `g` ke liye chhoti array me remainders gino.

## Code likho

Input padho, `meetingPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:standby-hub-meeting-pairs-run]]

Time complexity O(A log^2 A + n · s), s = squarefree divisor pairs of one period hai aur extra space O(n + A log A) hai.

Aam galti: `μ` ke bina saare `g` par jodna, jisse ek pair har common divisor par dobara gina jaata hai.

**Jab condition gcd par tiki ho, to divisors se group karo aur extra ginti Möbius se hatao.**
