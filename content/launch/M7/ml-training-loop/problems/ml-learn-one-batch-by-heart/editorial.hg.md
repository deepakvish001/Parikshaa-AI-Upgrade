## Samasya

**Ek neuron ko ek batch par train karo aur batao ki usne rows rat li, loss phat gaya ya wo atak gaya, aur kitne steps ke baad.**

```text
Input              Output
1                  learned 2 0.250000
1 1 0.125 0.3 10
1 2
```

Row `x` = 1, `y` = 2 hai. Losses 4, phir 1, phir 0.25 hain. Bar 0.3 hai, isliye jawab 2 steps ke baad `learned` hai.

## Samasya samjho

- 0 steps ke baad ka loss bhi gina jaata hai: jo model shuru se sahi hai usne 0 steps mein seekh liya.
- Aakhri allowed step ke baad ka loss bhi gina jaata hai.
- `w` aur `b` dono step se pehle wala miss lete hain.

> **Note:** `stuck` ka matlab hamesha toota hua code nahi hai. Alag targets wali do barabar rows kabhi nahi seekhi ja sakti, aur ek neuron mudi hui line ke peeche nahi chal sakta. Par chaar theek-thaak rows bhi na seekhe, to lambe run ka kharch karne se pehle ruk kar dekho.

## Hal tak pahuncho

### Example 1: ek row, `x` = 2, `y` = 5

Rate 0.05 hai. Shuru mein miss -5 hai aur loss 25. `w` ka slope 2 * -5 * 2 = -20 hai aur `b` ka -10, isliye `w` = 1 aur `b` = 0.5. Jawab 2.5 hai aur loss 6.25. Har step miss ko aadha karta hai.

**Kyun ye example?** Miss har baar ek hi factor se ghatta hai, aur sahi run aisa hi dikhta hai.

### Brute force

Har jawab aur slope ke liye rows aur columns par loops. Ye sahi hai, par batch bada ho to dheema.

### Optimal

Zeros se shuru karo. Har round mein `x @ w + b - y` se saare misses nikalo, loss lo aur teeno sawaal order mein poocho. Koi sach na ho to usi ek miss array se dono slopes nikalo aur hilo. Counter 0 se `most` tak chalta hai.

## Code likho

Input padho, `learn_by_heart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(most * n * d) hai aur extra space O(n + d) hai.

Aam galti: Pehle `w` ko hilana aur phir `b` ke liye miss dobara nikalna. Numbers theek dikhte hain, par har step alag hi step hota hai.

**Jo chaar rows nahi seekh sakta, wo chaar million bhi nahi seekhega.**
