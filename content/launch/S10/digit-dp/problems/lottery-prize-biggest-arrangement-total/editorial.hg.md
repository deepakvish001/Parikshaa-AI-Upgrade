## Samasya

**0 se N tak har ticket ke W digits se banne wale sabse bade number ka sum nikaalo.**

```text
Input   Output
12      492
```

N = 12 par tickets 00 se 12 hain aur har prize me do digits me se bada aage aata hai.

## Samasya samjho

- Har ticket par zeros samet theek `W` digits hain.
- Prize un digits ko bade se chhote sort karta hai.
- Jawab modulo `1000000007` liya jaata hai.

> **Note:** Sorted number ko dekh kar lagta hai ki dason digits ki ginti ek saath chahiye. Aisa nahi hai.

## Hal tak pahuncho

### Example 1: ek ticket, ek ek level

Ticket 253 lo. Uska prize 532 hai. Level 1 aur 2 tak 3 digits pahunchte hain, to har ek 111 jodta hai. Level 3 tak 5 aur 3 pahunchte hain, to 110. Level 4 aur 5 tak ek digit, to har ek 100. 111 + 111 + 110 + 100 + 100 = 532.

**Kyun ye example?** Isse dikhta hai ki sorted number bas blocks ka sum hai, har level ka ek block, aur har block sirf ek ginti par tika hai.

### Brute force

Har ticket ke digits sort karo. N me 700 digits ho sakte hain, to ye namumkin hai.

### Optimal

Sorted number ka digit d utne levels t (1 se d) ke barabar hai jin tak wo pahunchta hai. Fix t ke liye t tak pahunchne wale digits sabse aage hote hain, to wo c ones wala `111...1` jodte hain, W − c jagah khiska kar. Isliye sirf c matter karta hai. Har t ke liye N ke digits par digit DP chalao: N se chhote ho chuke prefixes me har c ke kitne hain, aur tight prefix ka c rakho. t choices c ko waisa rakhti hain aur 10 − t choices use badhati hain. Kul kaam karib 9 · W² hai.

## Code likho

Input padho, `prizeFund` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lottery-prize-biggest-arrangem-run]]

Time complexity O(9 · W²) hai aur extra space O(W) hai.

Aam galti: dason digits ki ginti ko state banana. Wo bahut badi hai aur zaroorat bhi nahi.

**Sorted digit string har threshold ke ek simple block me toot jaati hai.**
