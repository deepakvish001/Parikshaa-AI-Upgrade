## Samasya

**Har learner ki border $p = q$ se signed distance nikaalo, aur ek feature ka sabse chhota badlaav jo learner ko border par le aaye.**

```text
Input             Output
1                 1
3 2 -5.00 0.500   2.000000000 -2.500000000
3.00 4.00         -1.000000000 1.250000000
1.00 3.00         0.000000000 0.000000000
0.00 0.00
-1.00 2.00
```

Learner 2 ka sum -5 hai, isliye distance -5 / 5 = -1 hai. Feature 1 ko 5 / 4 = 1.25 badhna hoga.

## Samasya samjho

- Cut ek chance hai, par border $w \cdot x + b$ sum ka niyam hai.
- Distance ka sign learner ki side batata hai, aur zaroori badlaav ka sign kuch bhi ho sakta hai.
- Weight 0 wala feature kisi ko border tak kabhi nahi la sakta.

> **Note:** Cut 0.5 se upar ho to 0.7 chance wala learner bhi "nahi" wali side par ho sakta hai. Model wahi hai, sirf border khiska hai.

## Hal tak pahuncho

### Example 1: ek sakht school

$w = (0.6, 0.8)$, $b = 0$, $q = 0.9$ aur $x = (2, 1)$ lo. Sum 2 hai, jo 0 se upar hai, par border $\log(9)$ par hai, lagbhag 2.197. Learner 0.197 kam hai. $w$ ki length 1 hai, isliye distance -0.197 hai. Feature 1 ko 0.197 / 0.8 badhna hoga, lagbhag 0.247.

**Kyun ye example?** Cut 0.5 par ye learner booked hota; 0.9 par nahi, aur ye sirf number 2.197 batata hai.

### Brute force

Har learner ke liye border ka sabse paas wala point nikaal kar wahan tak ka raasta naap sakte ho. Ye sahi hai, aur dikhata hai ki chhote formula ka matlab kya hai.

### Optimal

Chance kam se kam $q$ theek tab hota hai jab $w \cdot x + b$ kam se kam $\log(\frac{q}{1 - q})$ ho. Usse upar ke hisse ko $r$ kaho. $w$ ki disha mein length 1 ka kadam sum ko $\|w\|$ badalta hai, aur koi disha isse tez nahi badalti, isliye distance $r / \|w\|$ hai. Feature $j$ mein $a$ jodne se sum $a w_j$ badalta hai, isliye $a = -r / w_j$, jo sabse bade $|w_j|$ par size mein sabse chhota hai. `np.argmax` barabar values mein pehli deta hai, jaisa tie rule kehta hai.

## Code likho

Input padho, `cross_the_line` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d) hai aur extra space O(n) hai.

Aam galti: Sum se seedha $q$ ghata dena. Chance aur sum alag scales par rehte hain; odds ka logarithm unhe jodta hai.

**Chance par cut asal mein sum par cut hai, cut ke log odds jitna khiska hua.**
