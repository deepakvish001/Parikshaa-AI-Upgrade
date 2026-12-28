## Samasya

**Aisi notebook theek karo jo readings store kiye bina unki ginti, mean aur variance rakhti hai, jab clock ki readings bahut badi hain.**

```text
Input                 Output
1                     2 12.00000000 4.00000000
2 6                   3 15.00000000 20.66666667
add 1 2 10.00 14.00   1 21.00000000 0.00000000
ask 1
add 2 1 21.00
join 1 2
ask 1
ask 2
```

Notebook 1 mein 10 aur 14 hain, mean 12. Phir 21 aata hai, us mean se 9 door, aur variance 4 se 20.67 ho jaata hai.

## Samasya samjho

- Batch ek reading se lekar kisi bhi size ka ho sakta hai.
- Join hui notebook aage bhi chalti hai aur baad mein apne aap badalti hai.
- Variance yahan `n` se divide hota hai, isliye ek reading par 0 hai.

> **Note:** Ek ek reading wale update ko Welford's method kehte hain.

## Hal tak pahuncho

### Example 1: do groups haath se

Group ek mein 1 aur 3 hain: mean 2, sum 2. Group do mein 8 hai: mean 8, sum 0. Gap 6 hai, isliye mila hua sum 2 + 0 + 36 · 2 · 1 / 3 = 26 hai, aur mean 2 + 6 · 1 / 3 = 4. Check: 9 + 1 + 16 = 26.

**Kyun ye example?** Ek group ka apna koi spread nahi, isliye lagbhag poora sum gap se aata hai.

### Brute force

Har reading kitni baar aayi ye store karo aur har report par shuru se nikalo. Har nayi reading ke saath jagah aur time badhta hai.

### Optimal

Squares ka nahi, mean se squared doori ka sum rakho. 10^16 ke paas ka square float ke saare digits bhar deta hai, aur jo seconds zaroori hain wo round ho kar gayab ho jaate hain. Group aaye to uska apna sum aur gap wala hissa jodo, phir mean ko uske hisse jitna khiskao. Khaali group chhod do; pehla batch bhi isi se sambhal jaata hai.

## Code likho

Ek `Spread` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) for a batch, O(1) for a join or a report hai aur extra space O(1) for a notebook hai.

Aam galti: Do notebooks ko unke means ke seedhe beech se jodna. Badi notebook ko zyada kheenchna chahiye.

**Chhote numbers ko chhota rakho: square karne se pehle mean se naapo.**
