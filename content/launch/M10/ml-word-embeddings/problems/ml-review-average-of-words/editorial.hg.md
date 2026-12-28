## Samasya

**Har review ke jaane hue shabdon ke vectors ka average lo, aam shabd kam weight ke saath, aur naapo ki har average search ke kitna paas hai.**

```text
Input         Output
1             0.894427 2.666667 1.333333
3 2 2 2 0.1   0.800000 0.000000 4.000000
4 0
0 4
-3 3
0.1 0.3 0.4
3 4
0 1
1 1
1 1
1 1
```

Shabd 0 ka weight shabd 1 se dugna hai, isliye pehla average (4, 0) ki taraf jhukta hai aur (2.67, 1.33) par rukta hai.

## Samasya samjho

- `mask` batata hai ki shabd kahan hai; id `-1` batati hai ki wo anjaan hai. Jagah tabhi ginti hai jab dono theek hon.
- Total weights ka sum hai, shabdon ki ginti nahi.
- Nazdeeki poore bane average se nikalti hai.

> **Note:** Vector ko chhota bada karne se uska cosine nahi badalta. Isliye galat total nazdeeki mein chhup jaata hai aur sirf vector mein dikhta hai.

## Hal tak pahuncho

### Example 1: ek kam aane wala aur ek aam shabd

a = 0.2 lo. Share 0.05 wale shabd ka weight 0.8 hai aur vector (5, 0). Share 0.8 wale shabd ka weight 0.2 hai aur vector (0, 10). Weighted sum (4, 2) hai aur total 1, isliye average (4, 2) hai. Search (1, 0) ke liye cosine 4 / 4.472136 = 0.894427 hai.

**Kyun ye example?** Aam shabd ka vector lamba hai, phir bhi average kam aane wale shabd ki taraf jhukta hai.

### Brute force

Teen loops: reviews, jagah, vector ke numbers. 1000 reviews, 50 jagah aur 50 numbers par ye saade Python ke 2.5 million steps hain.

### Optimal

Haan ya na ki ek table banao: mask 1 hai aur id negative nahi. Jahan na hai wahan ek surakshit id rakho, weights uthao aur wahan unhe 0 kar do. Jagahon par ek weighted sum saare vectors deta hai. Total se bhaag do, aur jahan total 0 hai wahan 1 lo. Dono lambaiyon ke liye bhi yahi bachaav karo.

## Code likho

Input padho, `review_vectors` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n L d) hai aur extra space O(n L d) hai.

Aam galti: Sirf mask par bharosa karna. Id `-1` Python mein sahi index hai aur aakhri shabd uthati hai.

**Shabd chhodne ki har wajah ko 0 weight mein badal do.**
