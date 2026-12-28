## Samasya

**Us function ko theek karo jise colour ka axis doosri jagah par laana tha par jo colours mila deta hai.**

```text
Input                 Output
1                     1 3 2 2
1 2 2 3               200 210
200 90 10 210 95 20   220 230
220 80 30 230 85 40   90 95
                      80 85
                      10 20
                      30 40
```

Red numbers 200, 210, 220, 230 input mein 3 jagah ki doori par hain. Toota program plane 0 mein 200, 90, 10, 210 rakhta hai, yaani bas pehle chaar numbers.

## Samasya samjho

- Ek pixel ke numbers saath saath khade hain.
- Plane saare pixels se ek colour ikattha karta hai.
- Sahi shape se ye saabit nahi hota ki jagah bhi sahi hai.

> **Note:** Ek colour ho to milne ko kuch hai hi nahi, isliye grey photos wale tests is bug ko chhupa dete hain.

## Hal tak pahuncho

### Example 1: do pixels ki ek row

Pixels (1, 2, 3) aur (4, 5, 6) hain. Memory mein line 1 2 3 4 5 6 hai. Use do do ke teen planes mein kaato to (1, 2), (3, 4), (5, 6) milte hain. Chahiye the (1, 4), (2, 5), (3, 6).

**Kyun ye example?** Chhah numbers se hi dikh jaata hai ki sirf pehla aur aakhri number kismat se sahi jagah pahunche.

### Brute force

Chaar loops chalao aur har number ko uski nayi jagah par copy karo. Ye sahi hai aur bharose ka hai, par har number par loop Python mein dheema hai.

### Optimal

Har nayi jagah ke liye batao ki kaunsa purana axis wahan aata hai: photos axis 0 tha, colours 3, rows 1, columns 2. `(0, 3, 1, 2)` kram se transpose karo. Rows aur columns ka kram wahi rehta hai, isliye photo leti hui nahi dikhti.

## Code likho

Input padho, `colours_first` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(b · h · w · c) hai aur extra space O(b · h · w · c) hai.

Aam galti: Sirf axes 1 aur 3 ki adla badli karna. Tab har plane mein ek hi colour hota hai, par uska shape `(w, h)` hai aur photo ghoom jaati hai.

**Dobara kaatna ho to reshape; axis hilana ho to transpose.**
