## Samasya

**Take-offs ka kram aisa banao, har plane ko thoda hi hilate hue, ki aakhri wala jaldi se jaldi ude.**

```text
Input     Output
4 2 1 1   12
1 10
10 1
0 1
0 2
0 1
0 2
```

Sample 1 me kram 1, 3, 2, 4 same types ko saath rakhta hai. Mehenga type badlav ek hi baar hota hai, to aakhri plane minute 12 par udta hai.

## Samasya samjho

- Limit har plane ki aakhri baari par hai, swaps ki ginti par nahi.
- Gap sirf theek pehle wale plane se tay hota hai, to bas uska type chahiye.
- Jo plane taiyaar nahi uska intezaar karna allowed hai.

> **Note:** Jo plane is baari se `b` jagah peeche reh gaya hai use abhi udna hi hai.

## Hal tak pahuncho

### Example 1: teen planes, do types

Types 1, 2, 1 lo, sab 0 par taiyaar, limits 1 aur 1, same type ka gap 1 aur alag ka 10. Kram 1, 3, 2 me 1 plus 10 yaani 11 lagta hai. Queue wala kram 20 leta hai.

**Kyun ye example?** Ek chhota sa move lagbhag aadha time bacha leta hai.

### Brute force

Har allowed kram try karo. 1000 planes aur har baari kai options ke saath ye kisi computer ke bas ka nahi.

### Optimal

p baariyon ke baad p se bahut peeche ke saare planes ud chuke hain, aur bahut aage wala koi nahi. To used planes ka set p-b se p+a wali window ka mask hai. Saath me aakhri plane ka type rakho. Har state ke liye sirf sabse jaldi minute rakho, kyunki jaldi udne se kabhi nuksaan nahi. State se agar koi majboor plane hai to use lo, warna window ka koi bhi free plane, aur window ek kadam aage badhao.

## Code likho

Input padho, `lastTakeoff` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:runway-queue-few-places-shuffl-run]]

Time complexity O(n · C(a+b, b) · c · (a+b)) hai aur extra space O(2^(a+b) · c) hai.

Aam galti: har mask ke liye ek hi best time rakhna aur aakhri type bhool jaana.

**Jab items thoda hi hilte hain, to mask ko sirf ek chhoti window cover karni hoti hai.**
