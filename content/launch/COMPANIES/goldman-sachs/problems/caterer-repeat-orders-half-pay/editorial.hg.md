## Samasya

**Sabse kam orders me target paisa tak pahuncho, jab har repeat order aadha deta hai.**

```text
Input    Output
4 2 80   4
0 4
6 20
30 50
5 3
```

4 aur 20 ke baad doosra client abhi 10 deta hai. Isse paisa 36 hota hai, jisse 30 need wala aur 50 dene wala client khul jaata hai. Chaar orders ke baad total 86 hai.

## Samasya samjho

- `need[i]` sirf ek shart hai; paisa kharch nahi hota.
- Wahi client `pay`, phir uska aadha, phir aur aadha deta hai, jab tak 0 na ho jaaye.
- Jawab `-1` hai jab khula koi order paisa nahi badha sakta aur target abhi door hai.

> **Note:** Har client ko ek hi order maanne se pehle sample par galat jawab aata hai.

## Hal tak pahuncho

### Example 1: do client aur ek band darwaza

Paisa 0, target 30, clients (need 0, pay 8) aur (need 12, pay 10) lo. 8 lo, paisa 8. Doosra band hai, to aadha 4 lo, paisa 12. Ab 10 khula hai, paisa 22. Sabse bada khula profit 5 hai, 10 ka aadha, paisa 27. Phir pehle se 2 lekar 29, aur agla 2, 5 ka aadha, 31 deta hai. Ye chhe orders hain.

**Kyun ye example?** Isse dikhta hai ki alag clients ke aadhe aapas me milte hain, isliye heap chahiye.

### Brute force

Choices ke har kram ko khojo aur pehle wale par ruko jo target tak pahunche. Kramon ki ginti exponential badhti hai.

### Optimal

Khula client kabhi band nahi hota. To abhi sabse bada khula profit lene se sirf aur darwaze khulte hain. Clients ko need se sort karo. Har order se pehle naye khule profit max heap me daalo. Top nikaalo, jodo, aur uska aadha 0 se bada ho to wapas daalo. Har client zyada se zyada 30 baar nikalta hai.

## Code likho

Input padho, `fewestOrders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:caterer-repeat-orders-half-pay-run]]

Time complexity O((n + s) log n), s is the number of orders done, at most 30n hai aur extra space O(n) hai.

Aam galti: baaki khule profit dekhe bina ek hi client ko aakhir tak repeat karna.

**Jab paisa sirf badhta hai, to heap me unlock karo aur top lo.**
