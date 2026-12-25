## Samasya

**"Har item?" aur "koi item?" kam se kam calls mein kaise poochein?**

```text
Input     Output
3 2       NO 2 YES 3
1 0 1     YES 2 YES 1
0 0 1
3 1 2 3
2 3 1
```

Order 1 mein items 1, 2, 3 hain. Item 2 nahi hai, isliye `can_pack` do calls ke baad `NO` deta hai. Sirf item 3 khula hai, isliye `needs_bag` ko teen calls chahiye.

## Samasya samjho

- `can_pack` pehle gayab item par ruk jaata hai.
- `needs_bag` pehle khule item par ruk jaata hai.
- Khali order pack nahi hota aur usko bag nahi chahiye.

> **Note:** calls bhi output ka hissa hain, isliye zyada calls ke saath sahi `YES` bhi galat hai.

## Hal tak pahuncho

### Example 1: jaldi rukna

Codes 5, 5, 8 ka order lo jahan code 5 stock mein aur khula hai par 8 gayab hai. `can_pack` 5 poochta hai, phir 5, phir 8, aur teen calls ke baad `False` deta hai. `needs_bag` 5 ek baar poochta hai, `True` milta hai aur ruk jaata hai.

**Kyun ye example?** dono sawaal ek hi order mein alag jagah rukte hain.

### Brute force

Flag wala loop likho, gino aur `break` karo. Sahi hai aur har item par zyada se zyada ek call karta hai. Jo baat ek line mein kahi ja sakti hai wo chhe lines leti hai.

### Optimal

`all` pehli false value par `False` deta hai aur `any` pehli true value par `True`. Generator expression ke saath agli call tabhi hoti hai jab maangi jaaye, to kuch extra call nahi hota. Square brackets pehle poori list banate hain. Ek trap bacha hai: kuch na ho to `all` `True` hota hai, isliye khali order ko apna check chahiye, `len(order) > 0`.

## Code likho

Input padho, `can_pack` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total) hai aur extra space O(1) hai.

Aam galti: `all` ke andar square brackets lagana; answer sahi dikhta hai par har item mangwaya jaata hai.

**`any` aur `all` ko generator do, aur khali ka matlab khud tay karo.**
