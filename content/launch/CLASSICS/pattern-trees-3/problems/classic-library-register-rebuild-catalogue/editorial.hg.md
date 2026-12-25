## Samasya

**Register se search tree dobara banao aur har card ko uski dono side ke baad likho, ya -1 print karo.**

```text
Input           Output
6               2 6 5 10 12 8
8 5 2 6 12 10
```

8 pehla hai, to wahi top hai. 5, 2 aur 6 chhote hain aur left side banate hain, 12 aur 10 right side. Closing list 2 6 5 10 12 8 hai.

## Samasya samjho

- Register me pehle card, phir left side, phir right side likha jaata hai.
- Closing list me pehle left side, phir right side, phir card aata hai.
- Codes alag hain, to ek register se zyada se zyada ek hi search tree banta hai.

> **Note:** Register namumkin bhi ho sakta hai. Check har upar wale card ke liye sahi hona chahiye, sirf top ke liye nahi.

## Hal tak pahuncho

### Example 1: ek right mod jo darwaza band karta hai

10 4 7 12 lo. Card 4, 10 ke left me jaata hai. Card 7, 4 se bada hai, to 4 pop hota hai aur 7 uske right me jaata hai; ab 4 se chhota kuch nahi aa sakta. Card 12, 7 aur 10 ko pop karke 10 ke right me jaata hai. Closing list 7 4 12 10 hai.

**Kyun ye example?** Isme left side ke andar ek right mod hai, jahan do limits ek ke baad ek zinda rehti hain.

### Brute force

Codes ko ek ek karke tree me daalo aur uske register ko diye hue se milao. Sorted codes ek lambi chain banate hain, 80000 cards par karib 3 billion steps.

### Optimal

Stack me wo cards hain jinhe right side abhi mil sakta hai. Top se chhota code uske left me jaata hai. Bada code saare chhote cards pop karta hai, aakhri popped ke right me jaata hai aur lower limit wahan tak uthata hai. Limit se neeche ka code -1 deta hai. Phir tree ko bina recursion ke neeche se list karo.

## Code likho

Input padho, `rebuildShelf` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-library-register-rebui-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf pehle code se check karna, ya 80000 cards ki chain par recursion lagana.

**Right mudte hi us card se neeche sab band, to ek badhti hui limit kaafi hai.**
