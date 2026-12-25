## Samasya

**Har patient ko kaunsa word aur kaunsa barabar size wala group milta hai?**

```text
Input        Output
1            short:1 medium:1 medium:2 long:2
4 10 30 2
5 15 25 35
```

Sample 1 mein limits 10 aur 30 hain, isliye words short, medium, medium, long hain. Do do ke do groups mein waits 5 aur 15 group 1 hain.

## Samasya samjho

- Word sirf patient ke apne wait aur limits par depend karta hai.
- Group sorted line mein jagah par depend karta hai.
- Limit ke barabar wait upar wale word mein jaata hai.

> **Note:** Barabar waits alag groups mein ja sakte hain.

## Hal tak pahuncho

### Example 1: limit par ties

a = 6, b = 8, k = 2 aur waits 6, 8, 6, 6 lo. Words medium, long, medium, medium hain. Line mein pehle teen 6 list order mein, phir 8, isliye groups 1, 2, 1, 2 hain.

**Kyun ye example?** Isme dono limits par wait hai aur barabar waits do groups mein bat-te hain.

### Brute force

Positions ko wait se sort karo aur n/k ke blocks mein group numbers baanto. Ye sahi hai, aur pandas yahi do calls mein karta hai.

### Optimal

Words ke liye bins 0, a, b, infinity aur right=False ke saath cut lagao, taaki har bin apna left end rakhe. Groups ke liye method='first' wala rank lo, jo 1 se n bina ties deta hai, phir ranks ko qcut se k hisson mein baanto.

## Code likho

Input padho, `label_waits` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) per case hai aur extra space O(n) hai.

Aam galti: Waits par seedha qcut tab toot-ta hai jab bahut values barabar hon, aur k bins wala cut barabar width deta hai, barabar groups nahi.

**cut pata limits ke liye hai, qcut barabar hisson ke liye.**
