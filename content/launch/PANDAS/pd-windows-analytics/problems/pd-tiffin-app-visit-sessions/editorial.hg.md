## Samasya

**Har user ke events ko visits mein kaato aur visits, paid visits aur sabse lambi visit batao.**

```text
Input          Output
1              asha 3 1 12
5 10
asha 30 view
asha 0 view
asha 10 cart
asha 12 pay
asha 13 view
```

0 se 12 wali visit mein theek 10 ka step hai, to wo poori rehti hai. 12 ka pay use band karta hai, aur 30 se pehle ka lamba intezaar agli ko.

## Samasya samjho

- Time order har user ka alag hai, aur ek minute ki rows apna order rakhti hain.
- Do alag cheezein visit khatam karti hain: lamba intezaar aur payment.

> **Note:** payment usi visit ka hai jise wo khatam karta hai; cut uske baad wale event par hai.

## Hal tak pahuncho

### Example 1: pay karke turant wapas

Gap 5 aur events view 1, pay 3, view 4, cart 9 lo. 1 wala view pehli visit shuru karta hai aur pay usme judta hai. 4 wala view pay ke baad hai, to doosri visit. 9 wala cart theek 5 baad hai, to wahi rehta hai. 2 visits, 1 paid, longest 5.

**Kyun ye example?** isme dono rules aur barabar gap aa jaate hain.

### Brute force

Har user ke events par ek chhoti state ke saath chalo: khuli visit ka pehla aur aakhri minute aur wo paid hai ya nahi. Ye sahi aur tez hai, par pandas mein yahi `iterrows` se likhna slow hota hai.

### Optimal

User aur minute se stable sort karo. Start flag tab true hai jab user naya ho, minute ka difference gap se upar ho, ya pichhla action `pay` ho. `cumsum` visits ko number deta hai. Number se group karke user, first, last aur paid nikalo, phir un visits ko user se group karke ginti, paid ka sum aur maximum length lo.

## Code likho

Input padho, `visit_summary` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: action ko teesri sort key banana, jo chupchaap payment ko minute ke andar idhar udhar kar deta hai.

**Har shuruaat ka ek flag, ek cumsum, do grouping.**
