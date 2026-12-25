## Samasya

**Kaunsi generic class zyada se zyada `c` entries yaad rakhe aur sabse lambe time se bekaar padi entry hata de?**

```text
Input   Output
2 6     -
P 5 1   -
P 8 2   -
P 5 3   5
P 9 4   none
G 5     2
G 8     2 0
```

`5` aur `8` likhne ke baad `5` ko badalna use aage nahi khiskata. Jab `9` aata hai, `5` abhi bhi sabse purana hai aur hat jaata hai, to use padhne par `none` milta hai.

## Samasya samjho

- `K` aur `V` se ek hi class numbers bhi rakhti hai aur words bhi.
- Maujood key padhna use hai; update use nahi hai.
- Removal sirf bhare cache par nayi key aane par hota hai.

> **Note:** `put` ko batana hai ki usne kaunsi key hatayi.

## Hal tak pahuncho

### Example 1: do jagah par teen naam

Capacity `2` hai. `a` phir `b` likho: order `a, b` hai. `a` padho: order `b, a`. `b` update karo: order `b, a` hi rehta hai. `d` likho: wo nayi hai aur cache bhara hai, to `b` nikalta hai. Order `a, d` hai.

**Kyun ye example?** `b` ka update use bacha nahi paaya, jabki `a` ka read use bacha gaya.

### Brute force

Keys ki ek list use ke order mein rakho aur har baar usme dhoondo. Hazaar capacity aur bees hazaar actions par bhi sahi hai, bas dheema.

### Optimal

`LinkedHashMap` keys ko add hone ke order mein rakhta hai, aur purani key mein nayi value likhne par uski jagah wahi rehti hai. Isliye update ke liye kuch khaas nahi karna. Successful read par key hata kar dobara daalo, wo end mein chali jaati hai. Bhare map par nayi key ke liye `keySet()` ki pehli key sabse purani hai.

## Code likho

Ek `SmallCache` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(c) hai.

Aam galti: map ko access order mein banana; tab update bhi key ko khiskata hai aur baad mein galat entry hat-ti hai.

**Pehle tay karo ki kaunse actions use ginte hain, phir map ke order ko wo record karne do.**
