## Samasya

**Teen layer ka seedha net do tareekon se banao, ek example par gradient ka ek step lo aur batao output kitna hila.**

```text
Input         Output
1             1.000000000 -0.316000000 0.707106781 -0.132759298
2 1 1 0.1 0
1
1
1
1 0
0 1
1 1
```

Do units aur base width 1 par plain output 1 se shuru hota hai aur step use neeche laata hai; muP output layer ko chhota shuru karta hai, isliye uska output aur step dono alag numbers hain.

## Samasya samjho

- `n0` sirf m = n / n0 ke zariye aata hai; n = n0 par dono tareeke ek jaise hain.
- Teeno gradients purane weights par hain; badlaav teeno layers hilne ke baad naapa jaata hai.
- Badlaav exact hai, sirf pehle order ka andaaza nahi, isliye isme do ya teen updates ke chhote products bhi hain.

> **Note:** Pehle order tak badlaav −g·(r_v·‖h2‖² + r_U·‖v‖²·‖h1‖² + r_W·‖Uᵀv‖²·‖x‖²) hai. Plain weights mein pehle do terms n ki tarah badhte hain; muP ke scales har term ko lagbhag utna hi rakhte hain.

## Hal tak pahuncho

### Example 1: width 4 ke saamne width 1

Width 1, d = 1, n0 = 1, η = 0.1, x = 1, y = 0, kachche numbers W = 2, U = 3, v = −1. Tab h1 = 2, h2 = 6, f = −6, g = −6. Gradients v ke liye −36, U ke liye 12 aur W ke liye 18 hain, isliye v = 2.6, U = 1.8, W = 0.2 aur naya f 0.936 hai: badlaav 6.936. Pehle order ka andaaza 0.1 · 6 · (36 + 4 + 9) = 29.4 bahut door hai.

**Kyun ye example?** Ye dikhata hai ki bada step apne pehle order ke andaaze jaisa nahi hota, isliye step ke baad poora forward pass chahiye.

### Brute force

Lists aur loops: hidden layer ke liye lagbhag n² steps, n = 256 par bhi theek, par outer products chhup jaate hain.

### Optimal

Table se teen weights aur teen rates banao. Forward: h1 = Wx, h2 = Uh1, f = v·h2, g = f − y. Gradients: g·h2, g·outer(v, h1), g·outer(Uᵀv, x). Har layer ko uske apne rate se hilao, phir forward pass dobara chalao aur f ghatao.

## Code likho

Input padho, `one_step` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 + nd) hai aur extra space O(n^2 + nd) hai.

Aam galti: Output layer ko pehle hila kar naye v se baaki gradients lena. Ek step loss surface ke ek hi point ka istemaal karta hai.

**muP width badhne par bhi ek step ka output par asar utna hi rakhta hai, isliye chhote model par mila rate abhi bhi theek baithta hai.**
