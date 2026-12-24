## Samasya

**Har camp ke liye us par khatam hone wale sabse bade badhte set ka size batao.**

```text
Input       Output
5           1 1 2 2 3
5 2 6 4 7
```

Height 5 aur 2 se pehle koi neecha camp nahi, to 1. Height 6 aur 4 ek neeche camp ke baad aate hain, to 2. Height 7, 6 ya 4 ke baad aata hai, to 3.

## Samasya samjho

- Climb chalne ka kram rakhti hai aur camps chhod sakti hai.
- Climb ka har naya camp strictly uncha hona chahiye.
- Har camp ke liye ek number print karna hai, sirf sabse bada nahi.

> **Note:** Ek camp ki climb bhi chalti hai, to koi jawab 1 se kam nahi.

## Hal tak pahuncho

### Example 1: beech me ek neecha camp

Heights 8, 3, 6, 1, 9 lo. Height 8 ka 1 aur height 3 ka 1. Height 6, 3 ke baad aata hai, to 2. Height 1 se pehle kuch neecha nahi, to 1. Height 9, 6 ke baad aata hai, to 3.

**Kyun ye example?** Jawab sirf badhte nahi: 2 ke baad 1 aata hai. Har camp ka apna jawab hai.

### Brute force

Camps ke saare set try karo aur badhte wale rakho. 2000 camps par set bahut zyada hain.

### Optimal

Camp `i` par khatam hone wali climb matlab kisi pehle wale neeche camp par khatam climb me ye camp jodna. Un camps ka sabse bada jawab lo aur 1 jodo. Left se right bharo, taaki pehle ke jawab taiyaar hon. Ye karib 2 million checks hain.

## Code likho

Input padho, `climbLengths` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:climbing-chain-ending-at-each-run]]

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: sirf theek pichhle camp ko dekhna. Jahan se aana best hai wo door peeche ho sakta hai.

**Har ending jagah ke liye wahi sawaal poochho, aur har jawab pehle wale jawabon se banao.**
