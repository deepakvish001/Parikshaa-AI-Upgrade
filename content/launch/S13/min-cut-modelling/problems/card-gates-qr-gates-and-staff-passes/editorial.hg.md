## Samasya

**Har station ke liye card ya QR chuno taaki gates aur wapas diye passes ka kharch sabse kam ho.**

```text
Input           Output
4 2             13
5 3 6 2
2 4 3 6
2 3 7 3 1 2 3
4 5 9 2 2 4
```

Sabse saste gates 10 ke hain. Unke saath pehli company ek card station ke 3 deti hai, aur doosri 0. Total 13 hai. Station 2 ko QR karne se wo 3 bachte, par gate 1 mehnga padta aur doosri company 4 deti.

## Samasya samjho

- Company aakhri gates ke liye hamesha apne teen passes me se sabse sasta leti hai.
- `p`, `q` aur `r` ek company ke hain, station ke nahi.
- Ek station wali list ka kabhi kuch nahi lagta: us gate ka pass free hai.

> **Note:** Stations aur passes ek saath chune jaate hain, isliye akele me sabse saste gates haar sakte hain.

## Hal tak pahuncho

### Example 1: teen stations wali ek company

Card ke daam 10, 0, 0 aur QR ke daam 0, 1, 1 hain. Company ka p = 9, q = 9 aur r = 100 hai. Sabse saste gates 0 ke hain, par tab pass 9 ka padta hai. Har jagah QR ho to gates 2 ke hain aur QR pass free hai. Jawab 2 hai.

**Kyun ye example?** Sabse saste gates se ek gate badal kar yahan tak nahi pahunch sakte.

### Brute force

Saare gates try karne me `2^n` rounds lagte hain, 400 stations par bekaar.

### Optimal

Source side matlab card. Source se `i` ki edge `qr[i]` ki hai, `i` se sink ki edge `card[i]` ki. Company ko nodes A aur B milte hain. A se station ki edges `p` ki, station se B ki edges `q` ki, aur B se A ki edge `r` ki. Dono source side par: card pass. Dono sink side par: QR pass. B source side aur A sink side par: double pass. Chauthi haalat dono station kharch deti hai, to wo kabhi nahi jeetti.

## Code likho

Input padho, `cheapestGates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:card-gates-qr-gates-and-staff-run]]

Time complexity O(V^2 · E) worst case for Dinic with V = n + 2m nodes, far less in practice hai aur extra space O(n + m + sum of k) hai.

Aam galti: `r` ki edge ko ulta kar dena. Tab double pass free ho jaata hai.

**Teen plans ko do nodes chahiye, aur chaar me se ek haalat bekaar jaati hai.**
