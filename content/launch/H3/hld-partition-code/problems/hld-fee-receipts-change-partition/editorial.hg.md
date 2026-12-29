## Samasya

**Har receipt ko us partition par rakho jo uska code aur abhi ka count batate hain, aur count badalne par jagah badalne walon ki list do.**

```text
Input      Output
11         f1 1
3          f2 1
put f1     f3 0
put f2     f4 0
put f3     f5 2
put f4     loads 2 2 1
put f5     f1 1 -> 3
loads      f3 0 -> 2
resize 4   f4 0 -> 1
loads      f5 2 -> 3
put f6     moved 4 of 5
put f1     loads 0 2 1 2
           f6 3
           f1 3
```

`f1` ka code 1987 hai. 3 partitions par wo 1 par rehti hai, 4 par 3 par. Code kabhi nahi badalta, sirf remainder badalta hai.

## Samasya samjho

- Receipt ki jagah hisaab se nikalti hai, kahin likhi nahi hoti. Isiliye hashing ko jagahon ki badi table nahi chahiye.
- Padhne aur likhne wale, dono ko badlaav ke pal se ek hi niyam use karna hai.
- `resize` ki list asli kaam hai: har line ek row hai jo ek machine se doosri par copy hoti hai.

> **Note:** 3 se 6 partitions par jaana aasaan hai. Remainder wahi rehta hai ya 3 badhta hai, isliye lagbhag aadhi receipts wahin rehti hain.

## Hal tak pahuncho

### Example 1: ek receipt, teen sizes

Code 25 lo. 4 partitions par wo 1 par hai, 5 par 0 par, 6 par phir 1 par. Partition 4 naya juda tha, phir bhi ye receipt ek purane partition par gayi.

**Kyun ye example?** Isse dikhta hai ki plain modulo saare partitions ko mila deta hai. Receipts sirf naye ki taraf nahi jaati.

### Brute force

Keys ki list rakho aur jab koi pooche tab dono remainders nikalo. Sahi hai, par har `put` 2000 tak keys me dekhta hai ki receipt nayi hai ya nahi.

### Optimal

Ek dict har key ka abhi ka partition rakhta hai. `put` turant jawab deta hai. `resize` keys par ghoomta hai, code se naya number nikalta hai, aur jo alag ho use likh leta hai. Pehle `put` ka kram dict khud rakhta hai.

## Code likho

Ek `Partitions` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for put, O(k) for resize hai aur extra space O(k) hai.

Aam galti: Purane partition number ka naye count se modulo lena. Purane number me code ki zyada tar jaankari kho chuki hai: count badhne par koi nahi hilta, aur baad me asli niyam se padhne wala khaali jagah dekhta.

**Count fixed ho to plain modulo theek hai; count badle to lagbhag sab kuch hil jaata hai.**
