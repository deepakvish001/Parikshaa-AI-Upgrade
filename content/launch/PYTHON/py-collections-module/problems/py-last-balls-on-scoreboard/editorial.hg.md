## Samasya

**Aisa board kaise banaye jo hamesha sirf sabse nayi `k` balls rakhe?**

```text
Input   Output
3 6     5: 4 1
B 4     9: 1 2 6
B 1
S
B 2
B 6
S
```

`4` aur `1` ke baad board dono dikhata hai, total 5. Phir `2` use bhar deta hai, aur `6` sabse purani ball `4` ko hata deta hai. Total 1 + 2 + 6 = 9.

## Samasya samjho

- `R` board ko khaali karta hai par uska size `k` hi rehta hai.
- `k` `0` ho sakta hai, tab har show `0: -` print karta hai.

> **Note:** total sirf un balls ka hai jo abhi board par hain.

## Hal tak pahuncho

### Example 1: do balls wala board

`k = 2` lo aur balls 5, 1, 3. 5 ke baad board `5` hai. 1 ke baad `5 1`. Ab board bhara hai, isliye 3 jodne par 5 gir jaata hai aur `1 3` bachta hai. Show `4: 1 3` print karta hai. Reset ke baad board phir khaali hai, aur ab bhi do balls rakh sakta hai.

**Kyun ye example?** teesri ball dikhati hai ki sabse purani ball bina kisi extra line ke nikal jaati hai.

### Brute force

Match ki har ball ek list mein rakho aur har show par aakhri `k` chuno. Ye sahi hai, par list poore match mein badhti rehti hai, aur `k` zero ho to slice `balls[-k:]` poori list de deta hai.

### Optimal

`maxlen=k` se bana `deque` kabhi `k` se zyada items nahi rakhta. Bhare hue mein append karne par doosre sire ka item hat jaata hai, jo sabse purana hai. `add` ek append hai, `reset` `clear` hai jo limit bachaye rakhta hai, aur `show` zyada se zyada `k` numbers ka sum aur join karta hai. `maxlen` zero ho to kuch store hi nahi hota.

## Code likho

Ek `Scoreboard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * k) hai aur extra space O(k) hai.

Aam galti: `reset` mein naya `deque()` banana aur `maxlen` bhool jaana, jisse pehle reset ke baad board badhta hi jaata hai.

**Jab sirf nayi thodi cheezein chahiye, to deque ko `maxlen` do aur hatane ka kaam usi par chhodo.**
