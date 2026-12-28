## Samasya

**Jin pairs mein ek jawaab chuna gaya, unpar ek linear reward model ka loss, accuracy aur gradient nikaalo.**

```text
Input        Output
1            0.72009485 0.50000000
2 2          0.30592783 0.11920292
1.00 -0.50
2 0
1 2
0 2
1 2
```

Margins 2 aur -1 se loss 0.126928 aur 1.313262 aate hain, mean 0.720095. Do mein se ek pair ka margin 0 se upar hai.

## Samasya samjho

- Sirf dono scores ka difference ginti mein aata hai. Har score mein 100 jodne se kuch nahi badalta.
- Accuracy margin ka sign dekhti hai, loss uska size bhi.
- Gradient step gradient ke ulti taraf jaata hai, isliye weights chune hue jawaabon ki taraf badhte hain.

> **Note:** Yahi formula row differences par logistic regression hai, jisme har label 1 hai aur koi constant term nahi.

## Hal tak pahuncho

### Example 1: haath se ek pair

Maano `w = 2`, chuna hua jawaab 1 aur doosra 0. Margin 2, loss log(1 + exp(-2)) = 0.126928, khinchaav 0.119203, aur gradient -0.119203. Jawaab ulat do: margin -2, loss 2.126928 aur gradient 0.880797.

**Kyun ye example?** Isse dikhta hai ki wahi pair ulta karne par lagbhag saat guna zor se kheenchta hai.

### Brute force

Pairs aur features par loop lagao, aur har margin ke sign se loss ka surakshit roop chuno. Jawaab sahi hai, bas Python mein dheema.

### Optimal

`diff = good - bad` lo. Ek product saare margins deta hai. Ek pair ka loss log(exp(0) + exp(-m)) hai, jo `logaddexp` bina badi power ke nikaalta hai. `m` par derivative minus `-m` ka sigmoid hai, isliye gradient us number guna `diff` ki row ke mean ka minus hai.

## Code likho

Input padho, `pair_lesson` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d) hai aur extra space O(n d) hai.

Aam galti: Bane hue sigmoid ka log lena. Margin -1000 par sigmoid 0 ban jaata hai aur uska log minus infinity.

**Margin ke saath kaam karo aur ant tak logs mein raho.**
