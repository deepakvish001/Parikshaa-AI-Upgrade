## Samasya

**Har score ko diye gaye random number se hilao, har round mein sabse bade k lo, aur naapo ki pehli jagah kitni fair hai.**

```text
Input                        Output
1                            1 0
3 2 2                        2 0
1.00 0.00 2.00               0.409969
0.500000 0.900000 0.100000
0.300000 0.200000 0.600000
```

Round 1 mein noise word 1 ko 0 se 2.250 tak uthata hai, sabse upar; round 2 mein best word 2.672 ke saath upar rehta hai. Sabse bada gap, 0.410, word 1 ka hai.

## Samasya samjho

- `u` ki har row ek round hai aur har column ek word.
- Sabse bade `k` lene se ek word do baar kabhi nahi aa sakta.
- Gap sirf pehli jagah dekhta hai; rounds badhne par wo dheere dheere ghatta hai.

> **Note:** Round ka doosra word bache hue words mein se ek fair draw hai, aur aage bhi aise hi. Chune hue word ko hata kar baaki ko scale karne se wahi chances milte hain.

## Hal tak pahuncho

### Example 1: do words, ek round

Scores 1 aur 0, `u` 0.3 aur 0.8. 0.3 ke liye `-ln 0.3` 1.204 hai aur uska negative logarithm -0.186, isliye pehle word ko 0.814 milta hai. 0.8 ka noise 1.500 hai, isliye doosre word ko 1.500 milta hai aur wo jeetta hai, jabki uska softmax chance sirf 0.269 hai. Is ek round ka gap 1 - 0.269 = 0.731 hai.

**Kyun ye example?** Ye dikhata hai ki kamzor word bhi jeet sakta hai, aur ek round fairness ke baare mein kam batata hai.

### Brute force

Har round mein `k` baar sabse badi value dhoondho. `k` jab `n` jitna bada ho to ek round `n` guna `n` steps leta hai.

### Optimal

Poori table ka noise ek saath banao aur scores jodo; wo apne aap columns ke saath lag jaate hain. Jahan `u` 0 hai wahan noise minus infinity rakho. Har row ko negative value par stable sort karo, taaki barabar values id ke kram mein rahen, aur pehle `k` columns kaat lo. Hisse ke liye pehla column gino, aur `exp` se pehle sabse bada score ghata do.

## Code likho

Input padho, `noisy_draws` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d * n log n) hai aur extra space O(d * n) hai.

Aam galti: Sirf `-ln u` use karna. Wo noise bhi random hai, par tab sabse bade score wala word softmax wale chance se nahi, kisi aur chance se jeetta hai.

**Sahi noise draw ko sabse badi value ki seedhi khoj bana deta hai.**
