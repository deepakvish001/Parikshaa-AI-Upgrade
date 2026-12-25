## Samasya

**Tay niyam chalao aur tokens se chune gaye beds batao.**

```text
Input                   Output
6 10 11                 3
3 5 6 2 1 1 5 6 6 6 4   7 1 10
```

m = 6 aur n = 10 me ek token kaafi nahi, to do lete hain: 36 values, jinme pehli 30 rakhi jaati hain.

## Samasya samjho

- `k` tokens ka har group base `m` ka ek number hai jiske digits `token - 1` hain.
- Group ya to poora use hota hai ya poora phenka jaata hai.
- Aakhir me bache tokens jo group nahi bhar sakte, chhod diye jaate hain.

> **Note:** n ke multiple se neeche ki values har remainder ko barabar baar deti hain. Isiliye baaki phenk dete hain.

## Hal tak pahuncho

### Example 1: do faces, teen beds

m = 2 aur n = 3 lo, tokens 2 1 aur 2 2. Yahan k = 2 aur limit = 3. Pehla pair 2 deta hai, to bed 3 chuna gaya. Doosra 3 deta hai, jo phenk dete hain.

**Kyun ye example?** Ye sabse chhota case hai jahan teeno beds barabar rakhne ke liye ek value girani padti hai.

### Brute force

List ko groups me kaato aur har value powers se nikalo. Sahi hai, aur list baar baar copy na ho to tez bhi.

### Optimal

`m` se guna karte raho jab tak `n` tak na pahuncho, isse `k` milta hai. `limit = m^k - m^k % n` rakho. Index ko `k` ke steps me chalao, value digit dar digit banao, aur `limit` se chhoti ho to `value % n + 1` rakho. `m^k` 10^11 ke paas ja sakta hai, to 64 bit lo.

## Code likho

Input padho, `drawBeds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:checkup-bed-from-token-machine-run]]

Time complexity O(r) hai aur extra space O(r) hai.

Aam galti: har group rakhna aur `value % n` lena. Tab pehle wale beds zyada baar nikalte hain.

**Badi range banao, uneven poonchh girao, phir remainder lo.**
