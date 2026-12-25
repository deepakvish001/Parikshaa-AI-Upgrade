## Samasya

**Dinon ki har range ke liye wo pairs gino jinka pehla din sabse halka aur aakhri din sabse bhaari ho.**

```text
Input       Output
5 3         8
2 1 3 2 4   4
1 5         1
1 3
4 4
```

2 1 3 2 4 me alag dinon wale sahi pairs (2,3), (2,5) aur (4,5) hain. 5 akele dinon ke saath 8 bante hain.

## Samasya samjho

- `(i, j)` ke liye beech ka har wazan kam se kam `w_i` aur zyada se zyada `w_j` hona chahiye.
- Sawaal sirf wo pairs ginta hai jo poore `l..r` ke andar hain.
- Akela din hamesha gina jaata hai.

> **Note:** Dono siron par barabari chalti hai, isliye ek stack barabar values hataata hai aur doosra rakhta hai.

## Hal tak pahuncho

### Example 1: beech me ek girawat

Wazan 3, 1, 2, 3 lo. End din 1 khud ko ginta hai. End din 2 sirf din 2 ko, kyunki din 1 bhaari hai. End din 3, din 2 aur 3 ko ginta hai. End din 4 din 1 jitna bhaari hai, to usse pehle koi strictly bhaari din nahi, aur bache starts 2, 3 aur 4 hain. Din 1 se 4 ka total 1 + 1 + 2 + 3 = 7.

**Kyun ye example?** Isme upar barabari hai aur ek naya halka din purana start hataata hai, yahi do jagah galtiyan hoti hain.

### Brute force

Har sawaal me har pehle din se chalo. Ye karib q guna n squared hai, 30000 wali limits par bahut slow.

### Optimal

Aakhri din j ko sweep karo. Jin starts i ke liye i..j me koi halka din nahi, wo badhta hua stack banate hain: naya halka din bhaari walon ko hamesha ke liye hata deta hai. Unme se j unhe leta hai jo pichhle strictly bhaari din ke baad hain. Starts par segment tree me "stack me hai" flag aur history count rakho. Din j par us range ke har flagged start ki history me lazy tick se 1 jodo. Din r ke baad jawab l..r ki histories ka jod hai, kyunki baad ke din abhi jude hi nahi.

## Code likho

Input padho, `countRecoveries` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:puppy-weight-light-to-heavy-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: pending ticks neeche push kiye bina flags badalna, jisse purana time naye flags se gina jaata hai.

**Right end se offline chalo, history-sum tree "saare pairs gino" ko ek range sum bana deta hai.**
