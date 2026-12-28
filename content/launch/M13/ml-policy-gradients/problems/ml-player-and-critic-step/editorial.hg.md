## Samasya

**Player aur coach ko ek ke baad ek chhalaang se saath mein sikhao, aur unke aakhri weights do.**

```text
Input                   Output
1                       1
2 2 2 3 0 0.5 0.5 1.0   0.721926 -0.721926 -1.000000 1.000000
1 0                     1.750000 2.000000
0 1
1 -1
0 -1
1 0
0 4
0 0
0 0
0 0
0.30 0.60 0.30
```

Teen chhalaangein, surprise 1, 4 aur 2.5, yahi weights deti hain. Sirf doosri chhalaang ne game khatam kiya.

## Samasya samjho

- Coach ka andaza hi baseline hai: player isse seekhta hai ki ummeed se achha hua ya bura.
- End ke baad agla patthar hota hi nahi, isliye uska andaza 0 gina jaata hai.
- Gamma wala factor sirf player ka hai aur har game mein phir 1 se shuru hota hai.

> **Note:** Seekhna shuru karne ke liye game khatam hone ka intezaar nahi. Rewards ke poore sum ka wait karne se yahi fayda hai; keemat ye hai ki coach ke shuruaati andaze galat hote hain.

## Hal tak pahuncho

### Example 1: game ki doosri chhalaang

Ek feature, x = 1, scores 0 aur 0, w = 2, alpha 0.4, beta 0.1, gamma 0.5. Chhalaang number 0 hai, 3 milta hai aur game khatam. Surprise 3 + 0 - 2 = 1 hai. Coach 2.1 par jaata hai. Pehle ek chhalaang ho chuki thi, isliye player 0.4 * 0.5 * 1 guna (0.5, -0.5) se khisakta hai, yaani (0.1, -0.1).

**Kyun ye example?** Isme ek hi chhalaang mein end bhi hai aur ghatta hua factor bhi.

### Brute force

Har update ke liye har feature aur har chhalaang par loop chalao. Ye sahi hai, bas dheema: 20,000 chhalaang aur 48 weights par lagbhag ek million slope updates.

### Optimal

Scores mein se sabse bada ghata kar chances nikaalo. Chances ke running sum se chhalaang dhoondho. Dono andaze aur surprise purane weights se padho. Scores ke hisaab se log p ka slope one-hot minus p hai; x ke saath outer product use table bana deta hai. Phir `w` aur `theta` badlo, factor ko gamma se guna karo, aur game khatam ho to use wapas 1 kar do.

## Code likho

Input padho, `play_and_learn` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m * d * A) hai aur extra space O(d * A) hai.

Aam galti: End ke baad `X[-1]` padh lena. Python bina error ke aakhri patthar de deta hai, aur uska andaza har aakhri reward mein jud jaata hai.

**Ek hi surprise dono ko sikhata hai: coach ko behtar andaza, player ko behtar chunaav.**
