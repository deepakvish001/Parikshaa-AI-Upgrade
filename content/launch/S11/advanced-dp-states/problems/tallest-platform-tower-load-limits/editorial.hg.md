## Samasya

**Platforms chuno aur kram do taaki koi platform apni limit se zyada na uthaye aur tower sabse ooncha ho.**

```text
Input   Output
3       9
1 1 2
1 5 3
4 9 4
```

Sabse kamzor platform upar ho to teeno saath khade ho sakte hain.

## Samasya samjho

- `w[i]` wo wazan hai jo platform `i` apne neeche sabke load me jodta hai.
- `c[i]` upar ke total par limit hai, sirf padosi par nahi.
- `h[i]` wo hai jise hum jodna chahte hain.

> **Note:** Wazan aur limit ek billion tak hain, to unhe table ka index nahi bana sakte.

## Hal tak pahuncho

### Example 1: do platforms, kram ka asar

Platform A ka wazan 10 hai aur wo 1 uthata hai. Platform B ka wazan 1 hai aur wo 20 uthata hai. A upar ho to 10 ≤ 20 chahiye, theek hai. B upar ho to 1 ≤ 1, ye bhi theek. Yahan A ka `w + c` 11 hai aur B ka 21, to B neeche rakha jaata hai.

**Kyun ye example?** Bhaari platform upar jaata hai, jo bahut logon ko ajeeb lagta hai.

### Brute force

Har tower try karo, ek ek platform karke. 200 platforms par towers factorial me hote hain.

### Optimal

Do padosiyon ke upar total wazan `S` maano. Agar A upar aur B neeche chalta hai par ulta nahi, to numbers dikhate hain ki `w(A) + c(A)` chhota hai `w(B) + c(B)` se. To kisi best tower me `w + c` neeche ki taraf badhta hai. Ek baar sort karo. Platforms usi kram me padho aur har ek ko tower ke neeche lagao ya chhodo. Wo tab fit hai jab tower ka wazan `c` se zyada na ho. Har oonchai ka sirf sabse halka tower rakho, kyunki halka kabhi bura nahi. Oonchai ko bade se chhote chalo taaki platform ek hi baar lage.

## Code likho

Input padho, `tallestStack` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tallest-platform-tower-load-li-run]]

Time complexity O(n · H + n log n), H is the sum of heights hai aur extra space O(H) hai.

Aam galti: Sirf limit ya sirf wazan se sort karna.

**Jab ek quantity bahut badi ho aur doosri chhoti, to badi wali ko DP ki value banao.**
