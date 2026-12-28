## Samasya

**Har round mein priority ke hisaab se `k` purane orders chuno, har ek ko weight do, aur agle round ke liye naye errors rakho.**

```text
Input               Output
1                   0 3
4 2 2               0.250000 1.000000
1 1 0.5             0 3
-3.5 0.5 1.5 -0.5   0.500000 1.000000
0.25 0.9
0.2 0.9
-1.5 0.5
2 2
```

Order 0 line ka aadha hissa leta hai aur order 3 aathva hissa. Jo kam dikhta hai wo 1 gina jaata hai, doosra uska chauthai, kyunki wo chaar guna zyada dikhta hai.

## Samasya samjho

- Priorities round ke andar wahi rehti hain aur uske baad badalti hain.
- Line ka har tukda theek ek nishaan deta hai.
- Round ka sabse bada weight hamesha 1 hota hai.

> **Note:** Har tukde se ek nishaan lene par bhi har order average mein sahi ginti mein chuna jaata hai, par round ke picks kahin bhi girne wale nishaanon se behtar phaile hote hain.

## Hal tak pahuncho

### Example 1: ek round, do nishaan

Priorities 1, 3, 4, sum 8 aur `u` = 0.5, 0.5. Nishaan 2 aur 6 hain. Running sums 1, 4, 8 hain, isliye picks orders 1 aur 2 hain. $\beta = 1$ par weights 3/3 = 1 aur 3/4 = 0.75 hain.

**Kyun ye example?** Sabse bada weight ek chune hue order ka hai, jabki order 0, jo dono se kam dikhta hai, isme aata hi nahi.

### Brute force

Har nishaan ke liye order 0 se chalo. 50,000 orders aur 20,000 nishaan par ye ek billion additions tak jaata hai.

### Optimal

Running sums sirf badhte hain, isliye binary search har nishaan dhoondh leta hai. Wo search lo jo barabar values ko chhod kar aage jaata hai. `n / S` saare picks ke liye ek hai aur kat jaata hai, isliye weight chuni hui sabse chhoti priority bata apni priority, power $\beta$ hai. Phir nayi priorities kram se wapas likho taaki aakhri wali rahe.

## Code likho

Input padho, `replay_rounds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(R (n + k log n)) hai aur extra space O(n) hai.

Aam galti: Naye error ko power $\alpha$ ke bina rakh dena. Pehla round sahi aata hai, aur baad ke rounds dheere dheere galat orders ko pasand karne lagte hain.

**Jo chaunkaye use zyada baar chuno, aur har baar kam gino.**
