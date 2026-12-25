## Samasya

**Har record ko un saari keys ka sum do jo uski key se chhoti nahi hain.**

```text
Input     Output
4         21 23 9 16
5 2 9 7
2 3
0 0
4 0
0 0
```

Bade se chhote kram me keys 9, 7, 5 aur 2 hain, aur ab tak ke sum 9, 16, 21 aur 23 hain. Har record apni key wala sum leta hai.

## Samasya samjho

- `left[i]` me har gehraai tak chhoti keys hain aur `right[i]` me badi.
- Apni key bhi sum ka hissa hai.
- Keys negative ho sakti hain, to sum ghat bhi sakta hai aur badh bhi.

> **Note:** Sum lagbhag 4 · 10^10 tak ja sakta hai, jo 32 bit me nahi aata.

## Hal tak pahuncho

### Example 1: teen records ka chhota tree

Upar 12, left me 8 aur right me 15 lo. Pehle right jao: 15 juda, total 15. Upar aao: total 27. Left jao: total 35. Naye values 27, 35, 15 hain.

**Kyun ye example?** Upar wale record ko 15 isliye mila kyunki right hissa usse pehle ho chuka tha.

### Brute force

Har record ke liye saari keys dekho aur chhoti na hone wali jodo. 40000 records par ye 1.6 billion comparisons hain, bahut slow.

### Optimal

Search tree me "right hissa, record, left hissa" wala walk keys ko sabse badi se neeche ki taraf dekhta hai. Ek total rakho, har milne wale record ki key jodo aur total usme likh do. Tree lambi chain ho sakta hai, isliye rukne wale records apne stack me rakho: right jaate hue push karo, ek pop karo, use jodo, phir uske left jao.

## Code likho

Input padho, `greaterSum` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mess-dues-running-boar-run]]

Time complexity O(n) hai aur extra space O(h), h is the height of the tree hai.

Aam galti: har record me sirf uska right hissa jodna. Left child ko apne parent aur uske upar ki keys bhi chahiye.

**Search tree me right pehle matlab sabse bada pehle.**
