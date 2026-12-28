## Samasya

**Har round `K` doston ko ek tree mein bhejo, nishaanon se unhe alag rakho, aur phir asli results likho.**

```text
Input        Output
1            1 1
3 1 3 1 1    -1.000000 0.800000
2 0 0        1
1 0.7 0.3
0.4 1 -0.8
```

Pehle do dost do chaalon mein bant jaate hain. Teesre ko dono par nishaan milta hai aur wo wahin pahunchta hai jahan pehla khada hai, isliye ek walk bekaar gayi.

## Samasya samjho

- `value[u]` `u` par chalne wale player ki baat karti hai, aur `u` tak ki chaal doosre player ne chuni thi.
- Nishaan score ke root ke neeche ka sum bhi badhate hain.
- Bekaar walk nishaan chhodti hai par visit nahi.

> **Note:** Ek ek karke jaane par har dost sabse naye results use karta. Saath mein kaam teacher ke liye tez hai par tree ko thoda bina dekhe padhta hai.

## Hal tak pahuncho

### Example 1: doosri gehraai par nishaan

Chaal A ke jawab X aur Y hain, dono bina visit, prior 0.5, c 1 aur L 1. Pehla dost A, X jaata hai. Agar nishaan ka sign badalta, to doosre dost ke liye X ka mean +1 hota aur wo bhi wahin jaata. Haar maanne par wo -1 hai, aur dost Y leta hai.

**Kyun ye example?** Ye wo galti dikhata hai jo ek level wale tree mein chhup jaati hai aur gehre tree ko bigaad deti hai.

### Brute force

Har score ke liye saari walks ki list se visits, results aur nishaan gino. 6,000 walks par har score hazaaron raaste padhega.

### Optimal

Teen arrays mein asli visits, asli results aur nishaan hain. Score visits mein `L` guna nishaan jodta hai aur results mein se `L` guna nishaan ghatata hai, har gehraai par. Round ke baad nishaan 0 ho jaate hain aur har value ghar jaati hai, har chaal par sign badalte hue.

## Code likho

Input padho, `read_ahead` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rounds K depth) guna ek position ki chaalein hai aur extra space O(n) hai.

Aam galti: Nishaan ko result jaisa maanna. Result ek player ka hota hai aur doosre ke liye bura; nishaan har chunne wale ke liye chetavani hai.

**Results ghar jaate hue paala badalte hain, chetavani nahi.**
