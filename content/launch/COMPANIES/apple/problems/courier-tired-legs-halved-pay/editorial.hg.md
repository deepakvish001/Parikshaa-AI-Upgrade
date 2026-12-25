## Samasya

**Kaun se orders lene hain, taaki aadhe hote pay ka total sabse bada ho.**

```text
Input         Output
4             25
10 10 10 10
```

10 ke chaar orders me lena, aaram, lena, lena se 10, phir 10, phir 5 milte hain. Koi aur choice 25 se zyada nahi deti.

## Samasya samjho

- Thakaan pay tay karti hai: `v / 2^t`, neeche round karke.
- Aaram use ek se kam karta hai, zero nahi.
- Orders diye hue kram me lo ya chhodo.

> **Note:** Greedy chunaav fail hota hai, kyunki abhi lena aage ke orders ko sasta kar deta hai.

## Hal tak pahuncho

### Example 1: do chhote orders ke baad ek bada

Pay 4, 4, 40 lo. Sab lene par 4, 2 aur 10 milte hain, total 16. Doosre par aaram karne se 4, 0 aur 40 milte hain, total 44, kyunki aaram bade order se pehle thakaan 0 kar deta hai. To chhota order chhodna faayde ka hai.

**Kyun ye example?** Isse dikhta hai ki aaram ka faayda baad me milta hai, usi waqt nahi.

### Brute force

Har order par lena aur aaram dono try karo. Ye 2^n plans hain, 80000 orders ke liye naamumkin.

### Optimal

Past se sirf thakaan bachti hai, isliye har level ka best total rakho. Ab use bound karo: har pay 2^30 se chhota hai, to thakaan 30 par order 0 deta hai. Tab use lena aaram se bura hi hai, isliye 30 se upar ke levels kabhi zaroori nahi. Har order 31 states update karta hai: aaram `t` se `t-1`, lena `t+1` aur `v >> t` jodta hai.

## Code likho

Input padho, `bestEarning` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:courier-tired-legs-halved-pay-run]]

Time complexity O(31 · n) hai aur extra space O(31) hai.

Aam galti: ek aaram se thakaan 0 maan lena, ya n tak har level ki state rakhna.

**Jab saza har step par double hoti hai, to sirf kareeb tees steps maayne rakhte hain.**
