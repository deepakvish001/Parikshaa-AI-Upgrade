## Samasya

**Khet chuno aur kram do taaki har chuna khet apne due day tak poora ho, aur pay sabse zyada ho.**

```text
Input    Output
4        130
3 7 60
2 2 30
5 6 50
2 9 40
```

Khet 2, 1 aur 4 7 din lete hain aur din 2, 5, 7 par khatam hote hain, sab due se pehle. 130 milte hain.

## Samasya samjho

- Har khet ek baar katta hai ya mana hota hai.
- Khet din `due[i]` tak khatam hona chahiye, sirf shuru nahi.
- Khali din se koi fayda nahi.

> **Note:** Har khet ki apni limit hai, ek saanjhi capacity nahi.

## Hal tak pahuncho

### Example 1: kram tay karta hai kya fit hoga

Khet A 3 din ka, due din 8. Khet B 2 din ka, due din 2. A phir B me B din 5 par khatam hota hai, late. B phir A me din 2 aur 5, dono ke paise milte hain.

**Kyun ye example?** Wahi do khet ek kram me chalte hain aur doosre me nahi.

### Brute force

Har kram try karo aur jo khet time par khatam ho use lo. 100 kheton ke kram ginti se bahar hain.

### Optimal

Agar kheton ka ek set time par ho sakta hai, to use due day ke kram me bhi kaata ja sakta hai. Isliye due day se sort karo. Ab `best[t]` ab tak dekhe kheton se `t` din me sabse zyada pay hai. Koi khet aakhri tabhi ban sakta hai jab `t` uske due day se aage na ho. To `t` ko `due` se `days` tak ulta chalao. Jawab sabse badi entry hai. Kaam zyada se zyada das lakh steps.

## Code likho

Input padho, `bestPay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:harvest-jobs-before-their-due-run]]

Time complexity O(n log n + n · D), D is the largest due day hai aur extra space O(D) hai.

Aam galti: bina sort kiye table chalana, ya har khet ko sabse aakhri due day tak ke totals dena.

**Deadline ho to pehle deadline se sort karo, phir time par 0/1 knapsack chalao.**
