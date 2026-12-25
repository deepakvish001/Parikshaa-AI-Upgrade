## Samasya

**Wo jodiyan gino jinke liye har trip same code deti hai, aur un codes ka sum nikaalo.**

```text
Input   Output
6 7     6 48
1 2 5
2 3 3
1 3 6
3 4 9
4 5 1
5 6 2
6 4 4
```

Ring 1, 2, 3 ka XOR 0 hai, to dono taraf ke raaste ek hi code dete hain. Ring 4, 5, 6 ka XOR 7 hai, to uske do raaste kabhi nahi milte. 1, 2, 3, 4 ke andar ki jodiyan clear hain aur unke codes ka sum 48 hai.

## Samasya samjho

- Trip kisi crossing ko repeat nahi karti, par wo lambi ho sakti hai aur ghoom kar ja sakti hai.
- Jis jodi ke do alag codes hon wo clear nahi, chahe baaki trips kuch bhi dein.
- Sum 32 bits se bada ho sakta hai.

> **Note:** Block wo sabse bada hissa hai jo koi ek crossing band hone par bhi juda rehta hai. Akeli road bhi block ho sakti hai.

## Hal tak pahuncho

### Example 1: bad ring ke paas ek road

Roads 1-2, 2-3, 3-1 lo jinke numbers 1, 1, 1 hain, aur 3-4 number 4 ke saath. Ring ka XOR 1 hai, to 1, 2 aur 3 aapas me clear nahi. 4 se 1 ya 2 ki har trip ring se guzarti hai. Sirf jodi 3, 4 clear hai, to jawab 1 4 hai.

**Kyun ye example?** Crossing 3 bad ring par hai, phir bhi uski ek clear jodi hai, kyunki 4 ki trip ring me nahi jaati.

### Brute force

Har crossing se saari trips chalo. Unki ginti exponentially badhti hai, 40 crossings par hi ye namumkin hai.

### Optimal

Ek block lo jisme non-zero XOR wali ring hai, aur uski koi do crossings. Unse ring tak do trips jaati hain jinme koi common crossing nahi. Ring ke ek side ya doosre side se jaane par do codes milte hain, to is block se guzarti koi jodi clear nahi. Har crossing ko 1 se uske walk ka code do. Jo road fit nahi hoti, `code[a] ^ code[b] ^ c ≠ 0`, wo apna block kharab karti hai. Kharab blocks hatao. Jo group ab bhi juda hai usme jodi ka code `code[x] ^ code[y]` hai, to har bit ke liye ones aur zeros gino.

## Code likho

Input padho, `clearTrips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trips-with-one-clear-code-run]]

Time complexity O(n · B + m), B = 20 is the number of bits hai aur extra space O(n + m) hai.

Aam galti: sirf bad ring ki crossings ko kharab maanna. Usi block ki paas wali crossing bhi ring tak do raaston se pahunch sakti hai.

**Ek bad cycle apna poora block kharab karta hai, aur uske bahar kuch nahi.**
