## Samasya

**Wo students gino jinki height, step milakar, aage ki har height se zyada hai.**

```text
Input         Output
6 2 3         4
5 4 7 7 5 8
```

Aakhri 2 students ko 3 units aur milte hain, to line 5, 4, 7, 7, 8, 11 hai. 5, 7, 8 aur 11 naye record hain. Doosra 7 record ke sirf barabar hai, isliye nahi gina jaata.

## Samasya samjho

- `h` stage ke sabse paas wale student se shuru hota hai.
- Aakhri `p` students jagah `n - p + 1` se `n` wale hain.
- Koi bhi comparison karne se pehle `s` joda jaata hai.

> **Note:** Step par khade students apne peeche walon ka view bhi zyada rokte hain.

## Hal tak pahuncho

### Example 1: chhoti line aur ek student step par

Heights 6, 9, 5, 8 lo, `p = 1` aur `s = 2`. Aakhri student 10 ho jaata hai. Student 1 gina jaata hai aur record 6. Student 2 gina jaata hai aur record 9. Student 3 ki height 5 hai, nahi gina. Student 4 ki 10 hai, gina. Jawab 3.

**Kyun ye example?** Step ke bina aakhri student ko nahi dikhta, aur student 3 dikhata hai ki record rakhte hain, pichhli height nahi.

### Brute force

Har student ko aage ke sab students se compare karo. 100000 students par ye karib paanch arab comparisons hain.

### Optimal

`tallest` rakho, ab tak ki sabse badi height, shuru me 0. Har jagah par index kam se kam `n - p` ho to `s` jodo. Nayi height `tallest` se zyada ho to student gino aur `tallest` me wo height rakho.

## Code likho

Input padho, `seeStage` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:students-who-can-see-the-stage-run]]

Time complexity O(n) hai aur extra space O(1) besides the input hai.

Aam galti: sirf theek aage wale student se compare karna, ya barabar height ko ginna.

**Record ka ek variable poore andar wale loop ki jagah le leta hai.**
