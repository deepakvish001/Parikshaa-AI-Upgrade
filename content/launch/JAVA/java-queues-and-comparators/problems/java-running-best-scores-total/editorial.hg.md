## Samasya

**Har naye score ke baad k sabse bade scores ka jod kitna hai?**

```text
Input   Output
3 2     5
5 1 7   6
        12
```

`k = 2` mein pehle do scores seedhe jud jaate hain: 5, phir 6. Teesra score 7, 1 se bada hai, to 1 bahar aur total 12.

## Samasya samjho

- "Sabse bade" mein repeats gine jaate hain: do barabar scores do jagah lete hain.
- `k` se kam scores hon to total sab ka hota hai, negative ka bhi.

> **Note:** total 60000 million tak ja sakta hai, isliye `long` chahiye.

## Hal tak pahuncho

### Example 1: der se aaya kamzor score

`k = 2` aur scores 6, 8, 3 lo. 6 aur 8 ke baad queue mein dono hain aur total 14. 3 offer karo aur jodo: 17. Ab queue mein teen hain, to head poll karo, jo khud 3 hai, aur ghatao: phir 14.

**Kyun ye example?** naya score sabse kamzor tha, aur pehle offer phir poll karna bina kisi `if` ke ye sambhaal leta hai.

### Brute force

Saare scores rakho aur har naye score ke baad sab sort karo. 60000 scores par lambi list ke lagbhag 60000 sort, limit se bahut zyada.

### Optimal

Sirf best `k` hi kabhi maayne rakhte hain, kyunki jo score bahar ho gaya wo wapas nahi aa sakta: naye scores sirf bar upar karte hain. Natural order wali `PriorityQueue` sabse chhota head par rakhti hai, jo chune hue mein sabse kamzor hai. Har score par: offer karo, total mein jodo, aur size `k + 1` ho gaya to poll karke nikla hua ghatao. Har step `k` ke logarithm mein hota hai, aur total kabhi shuru se nahi nikalna padta.

## Code likho

Ek `BestTotal` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log k) hai aur extra space O(k) hai.

Aam galti: queue bhari hone par offer se pehle poll karna. Naya score kharab ho tab bhi ek achha score nikal jaata hai.

**k sabse bade chahiye to min-heap rakho: head wahi hai jise harana hai.**
