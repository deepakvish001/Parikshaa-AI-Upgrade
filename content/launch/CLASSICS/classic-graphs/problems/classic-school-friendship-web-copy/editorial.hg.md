## Samasya

**Student 1 ke node se shuru karke poore dosti ke jaal ko naye nodes me dobara banao.**

```text
Input   Output
3 2     2 2 3
1 2     1 1
1 3     1 1
```

Student 1 ke dost 2 aur 3 hain, aur un dono ka sirf ek dost student 1 hai. Isliye copy `2 2 3` print karti hai, phir do baar `1 1`.

## Samasya samjho

- Node me uska number aur dost nodes ki list hoti hai, sirf doston ke numbers nahi.
- Deep copy original ke saath kuch bhi share nahi karti. Diya hua code har node par ye check karta hai.
- 1 student ho to copy ek naya node hai jiski list khali hai.

> **Note:** Dostiyon me circles hote hain, isliye walk us student par wapas aa sakti hai jiski copy ban chuki hai.

## Hal tak pahuncho

### Example 1: ek triangle aur ek poonch

Dostiyan 1-2, 2-3, 3-1 aur 3-4 hain. 1 ko visit karne par 2 aur 3 ke naye nodes bante hain. 2 ko visit karne par 3 milta hai, jiska node pehle se hai, to sirf link karte hain. 3 ko visit karne par node 4 banta hai.

**Kyun ye example?** Student 3 tak do raaste hain. Isse dikhta hai ki ek student ke do naye nodes kabhi nahi banne chahiye.

### Brute force

Saare students ek simple list me likho, phir har dosti ke liye us list me matching naya node dhoondho. Har search 10^4 steps tak hai aur 10^5 entries hain, yani karib ek billion steps.

### Optimal

Number se naye node tak ka map dono sawaalon ka jawab deta hai: kya is student ki copy bani hai, aur wo kahan hai? Student 1 ka original queue me daalo. Visit ho rahe node ke har dost ke liye, map me node na ho to naya banao aur dost ko queue karo. Phir dost ka naya node abhi wale naye node me jodo.

## Code likho

Input padho, `cloneGraph` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-school-friendship-web-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: sirf naye dost par link karna. Circle band karne wala link do aise students ko jodta hai jo pehle se hain, aur wo kho jaata hai.

**Ek map, har original ka ek naya node, har neighbour entry ka ek link.**
