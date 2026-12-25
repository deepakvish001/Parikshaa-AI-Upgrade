## Samasya

**Single column wale stable sorts ki lambi series ke baad kaunsa order bachta hai?**

```text
Input         Output
3 2           3 2 1
1 lake 2 30
2 roof 5 20
3 lake 5 10
minutes up
cast down
```

Sample 1 mein minutes se sort 3, 2, 1 deta hai. Cast se down sort cast 5 wale dono scenes ko pehle rakhta hai aur 3 ko 2 se pehle hi rehne deta hai, kyunki tap se pehle wo aise hi the.

## Samasya samjho

- Stable sort un do items ko kabhi swap nahi karta jo uski key mein barabar hain.
- Sabse naya click sabse important rule hai, usse pehle wala uske ties todta hai.
- Down ka matlab ye nahi ki barabar items ulte ho jaayein.

> **Note:** clicks kitne bhi hon, columns sirf teen hain.

## Hal tak pahuncho

### Example 1: ek purana click jo ab nahi ginta

`cast up`, phir `minutes up`, phir `cast down` click karo. Jin do scenes ka cast alag hai unka order aakhri click se banta hai. Jinka cast barabar hai unka order minutes se. Agar wahan bhi barabar hain, to pehla `cast up` phir se barabar values compare karta hai, isliye wo kuch tay nahi karta aur shuru ka order rehta hai.

**Kyun ye example?** isse saabit hota hai ki kisi column ka sirf sabse naya click hi kabhi matter kar sakta hai.

### Brute force

Har click par board ko sort karo. Sahi hai, par bees hazaar scenes ke bees hazaar sorts limit ke liye bahut slow hain.

### Optimal

Clicks ko sabse naye se sabse purane tak dekho aur click tabhi rakho jab uska column abhi tak na dikha ho. Zyada se zyada teen bachte hain. Unhe purane se naye tak `list.sort` se chalao, down ke liye `reverse`.

## Code likho

Input padho, `click_sort` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + q) hai aur extra space O(n + q) hai.

Aam galti: up sort karke down ke liye `reverse()` call karna; barabar scenes jagah badal lete hain.

**Stable sorts ek ke upar ek jud jaate hain, aur usi column ka baad wala sort pehle wale ko mita deta hai.**
