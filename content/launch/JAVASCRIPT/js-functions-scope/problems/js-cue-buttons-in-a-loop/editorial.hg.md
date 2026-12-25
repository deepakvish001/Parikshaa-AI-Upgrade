## Samasya

**Loop mein kai buttons kaise banayein ki har ek apni baatein rakhe aur sab board ka total share karein?**

```text
Input         Output
2 asha binu   1 asha 1 1
1 chand       2 binu 1 2
4             1 chand 1 1
1 1           1 asha 2 3
1 2
2 1
1 1
```

Pehle board ke do buttons bante hain aur doosre ka ek. binu dabane se board 1 ka total 2 hota hai; chand board 2 ko 1 se shuru karta hai.

## Samasya samjho

- `num`, `name` aur `own` ek button ke hain, `total` ek board ka hai.
- Do boards ka matlab hai ki kuch bhi `makeButtons` ke bahar nahi reh sakta.

> **Note:** number buttons ko ginta hai, rows ko nahi.

## Hal tak pahuncho

### Example 1: beech mein khali jagah wala board

Rows `u`, `-`, `v` lo. Loop se pehle `total` 0 hai. Pehla round `num` 1 aur `own` 0 declare karke function push karta hai. Dash skip hota hai. Teesra round naya `num` 2 aur naya `own` 0 declare karta hai. Button 2 dabao, phir button 1: pehla press `2 v 1 1` deta hai, doosra `1 u 1 2`.

**Kyun ye example?** dono buttons apni ginti 1 se shuru karte hain jabki total aage badhta rehta hai.

### Brute force

Counts arrays mein rakho aur har function ko uska index do. Ye chalta hai, par arrays wahi dohraate hain jo language ke scopes tumhare liye rakh sakte hain; cost wahi hai, har press par ek step.

### Optimal

Har variable us level par rakho jahan use share hona chahiye. `total` function mein, loop se pehle, isliye ek call ke saare buttons use dekhte hain. `num` aur `own` loop body mein, isliye har round naye banata hai, aur us round ka arrow unhe zinda rakhta hai. Banane ki cost rows jitni hai, har press constant time.

## Code likho

Input padho, `makeButtons` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: loop mein `var` use karna, jisse saare buttons ko ek hi variable milta hai, ya function ke andar `buttons.length` padhna, jo poori bani array dekhta hai.

**Closure variable ko rakhta hai, copy ko nahi, isliye soch kar declare karo ki wo kahan rahe.**
