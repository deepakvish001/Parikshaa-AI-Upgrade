## Samasya

**Ek tay token budget ko sources mein unke naram kiye size ke anupaat mein baanto, jahan koi source apne size ke E gune se zyada nahi de sakta.**

```text
Input       Output
1           20.000000000 61.297636785 118.702363215
3 200 2 2
10 40 150
```

Source 0 sirf 20 tokens de sakta hai, isliye bache 180 source 1 aur 2 mein unke chahe hue shares ke anupaat mein bante hain, 61.30 aur 118.70.

## Samasya samjho

- 1 se upar temperature chhote sources ko uthata hai, 1 se neeche bade sources ko.
- Limit se neeche wale sources apne chahe hue shares ka anupaat rakhte hain.
- Kram mein barabari kuch nahi badalti: same number wale sources saath bharte hain.

> **Note:** Asli mix mein chhote, keemti sources kuch baar dohraye jaate hain; lagbhag chaar baar ke baad faayda ghat jaata hai, isliye limit hai.

## Hal tak pahuncho

### Example 1: do sources

T = 10 aur 90, E = 1, tau = 2, B = 60. Square roots 3.16 aur 9.49 se shares 0.25 aur 0.75 milte hain, isliye chahat 15 aur 45 hai. Source 0 sirf 10 de sakta hai, isliye baaki 5 source 1 ko jaate hain: 10 aur 50.

**Kyun ye example?** Ye dikhata hai ki temperature se utha hua chhota source sabse pehle limit par pahunchta hai.

### Brute force

Baanto, naye full sources mark karo, phir baanto. Har round mein m steps lagte hain, aur ek bhara source agle ko limit ke upar dhakel sakta hai, isliye rounds ki ginti sizes par nirbhar hai. Ye sahi hai aur aksar jaldi ho jaata hai.

### Optimal

Source theek tab full hai jab level $c_i / q_i$ tak pahunche, isliye full sources is number se sort karne par pehle wale hote hain. Pehle `k` full hon to level $(B - \sum_{\text{first }k} c) / \sum_{\text{rest}} q$ hai, ek prefix sum aur ek suffix sum se. Pehla `k` jiska level kram ke `k`-th number se upar na ho wahi jawab hai; phir har $x_i$ $\min(c_i, \lambda q_i)$ hai.

## Code likho

Input padho, `share_budget` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m log m) hai aur extra space O(m) hai.

Aam galti: Kate hue tokens ko sirf ek baar baantna. Bache tokens kisi aur source ko limit se upar dhakel sakte hain, aur use bhi kaatna padta hai.

**Sab ke liye ek level uthao, full wale ruk jaayein, aur level sorted prefix se dhoondho.**
