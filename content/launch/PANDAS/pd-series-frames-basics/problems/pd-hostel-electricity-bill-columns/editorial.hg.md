## Samasya

**Original table ko chhede bina har room ka bill aur baaki rakam kaise jodein?**

```text
Input             Output
1                 room,units,paid
3 8 20            room,units,paid,bill,due
room,units,paid   101 100 50
101,10,50         102 60 0
102,5,60          103 20 0
103,0,100
```

Rate 8 hai aur fixed charge 20, isliye das units ka bill 100 hai. Room 101 ne 50 bhare aur 50 abhi baaki hain, jabki baaki do rooms par kuch nahi hai.

## Samasya samjho

- `rate` aur `fixed` ek table ki sab rows ke liye same hain.
- `due` kabhi zero se neeche nahi jaata.
- Jo table tumhe mili thi usme teen hi columns rehne chahiye.

> **Note:** zyada bhara paisa due nahi hai aur doosre room ko nahi jaata.

## Hal tak pahuncho

### Example 1: ek room peeche aur ek aage

Rate 4 aur fixed charge 10 maano. 5 units wale room ka bill 30 hai. Agar usne 18 bhare, to due 12 hai. 5 units wale doosre room ne 45 bhare; 30 minus 45 negative hai, isliye uska due 0 likha jaata hai.

**Kyun ye example?** isme zero line ke dono taraf dikhte hain.

### Brute force

Rows par ek ek karke chalo, guna karo, charge jodo, payment ghatao aur negative jawab ko zero kar do. Ye sahi hai aur ek pass leta hai, par table par Python loop likhne mein lamba aur bade data par dheema hai.

### Optimal

pandas poore column par arithmetic karta hai, isliye `df["units"] * rate + fixed` hi poora `bill` column hai. `assign` use table ki nayi copy mein jodta hai aur `df` waisa hi rehta hai. `due` column ko `bill` chahiye jo `df` mein nahi hai, isliye `lambda` do: use wahi table milti hai jo ban rahi hai. `clip(lower=0)` har negative number ko zero kar deta hai aur baaki ko chhodta hai. Har step har row ko ek baar chhuta hai.

## Code likho

Input padho, `add_dues` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: minus sign hatane ke liye `abs` lagana. Isse zyada bhara paisa karz ban jaata hai.

**Naye columns poore columns se banao, aur original saaf rakhna ho to assign use karo.**
