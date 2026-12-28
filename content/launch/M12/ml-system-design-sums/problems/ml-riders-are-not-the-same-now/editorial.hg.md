## Samasya

**Har feature ke liye naapo ki nayi rides purani se kitni khisak gayi hain, aur sabse zyada khiske feature ka naam batao.**

```text
Input     Output
1         0.798991 0.245441
4 4 2 2   0
1 7
2 7
3 7
4 7
3 7
4 7
5 nan
5 7
```

Feature 0 mein do chhoti rides gayab hain, isse 0.798991 aata hai. Feature 1 mein sirf ek missing value badhi hai: 0.245441.

## Samasya samjho

- Bins purani table ke hain; nayi table sirf unme gini jaati hai.
- Edge ke barabar value upar wale bin mein jaati hai.
- `N` mein missing rows bhi hain, kyunki wo bhi table ki rows hain.

> **Note:** Aam aadat hai ki 0.1 se upar dhyaan se dekho aur 0.25 se upar kuch karo. Ye aadatein hain, kanoon nahi: kam rides hon to number sirf kismat se bada ho jaata hai.

## Hal tak pahuncho

### Example 1: cab mein baithe riders

Purani values 1, 1, 2, 3 aur `b` = 2: edge jagah 2 par hai, value 2. Purani ginti 2, 2, 0. Nayi values 1, 1, 1, 1 se 4, 0, 0. Aadhi row jodne par 2.5, 2.5, 0.5 ke saamne 4.5, 0.5, 0.5, sab 5.5 se divide. Shift 0.3636 · 0.5878 + 0.3636 · 1.6094 = 0.799.

**Kyun ye example?** Ek bin khaali ho gaya, aur aadhi row logarithm ko finite rakhti hai.

### Brute force

Har value ko har edge se compare karo. 20 bins ho to 20 guna kaam.

### Optimal

Purane column ko missing values ke bina sort karo, edges lo aur alag alag wali rakho. Binary search poore column ke bins dhoondta hai, aur ginti ka ek call table bhar deta hai, missing rows aakhri bin mein. Phir formula ek line ka hai.

## Code likho

Input padho, `moved_most` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) · f · log(n)) hai aur extra space O(n + m) hai.

Aam galti: Nayi rides se naye bins banana. Tab har bin mein phir lagbhag barabar hissa hota hai aur shift lagbhag gayab ho jaata hai.

**Purana scale rakho, nayi rides usi par gino.**
