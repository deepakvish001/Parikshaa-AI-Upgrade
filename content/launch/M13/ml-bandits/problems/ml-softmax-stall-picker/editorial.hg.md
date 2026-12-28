## Samasya

**Diye hue temperature par scores ko softmax hisson mein badlo, phir diye hue numbers se un hisson ke hisaab se stalls chuno.**

```text
Input                                 Output
1                                     0.665241 0.244728 0.090031
3 4 2                                 0 1 2 0
5.00 3.00 1.00
0.100000 0.700000 0.950000 0.400000
```

Scores 5, 3, 1 ko 2 se divide karo to unmein 1 ka farq hai. Weights 1, 0.367879, 0.135335 ka sum 1.503215 hai, jisse hisse 0.665241, 0.244728, 0.090031 bante hain. Picks running totals se milte hain.

## Samasya samjho

- `tau` scores ko divide karta hai: chhota matlab greedy, bada matlab lagbhag barabar hisse.
- Hisse stalls ke kram mein hi rehte hain, chahe baad wala stall behtar ho.
- Visitor us pehle stall par jaata hai jiska running total `u` se bada hai.

> **Note:** Chunne ka ye tareeka beech ka raasta hai. Jo sikka kabhi kabhi koi bhi stall random chunta hai, usse alag ye doosre number ke stall ko sabse kharab stall se kahin zyada baar aazmata hai.

## Hal tak pahuncho

### Example 1: bahut bade scores wale do stalls

Scores 1001 aur 1000, `tau` 1. `exp(1001)` float ke liye bahut bada hai. 1001 ghatao: powers 0 aur -1, weights 1 aur 0.367879, hisse 0.731059 aur 0.268941. `u` 0.8 ho to pehla total 0.731059 kam padta hai, isliye stall 1 chuna jaata hai.

**Kyun ye example?** Sirf 1 ka farq maayne rakhta hai, isliye jawab wahi hai jo scores 1 aur 0 ka hota.

### Brute force

Har stall ko har doosre se compare karke hissa nikalo, aur har visitor ke liye saare hisson par chalo. 1,000 stalls aur 20,000 visitors par ye 20 million steps hain.

### Optimal

Sabse bada score ghatao, `tau` se divide karo, `exp` lo aur sum se divide karo. Saare weights ko ek hi number se multiply karne par hisse nahi badalte, isliye ye khiskaav chalta hai. Hisson ka running sum sorted hai, isliye binary search har `u` ko jaldi dhoond leta hai.

## Code likho

Input padho, `send_visitors` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k + m log k) hai aur extra space O(k + m) hai.

Aam galti: Sabse chhota score ghatana. Tab powers positive hoti hain aur scores door door hon to phir bhi overflow hota hai.

**Softmax mein sirf farq gine jaate hain, isliye unhe sabse upar se naapo.**
