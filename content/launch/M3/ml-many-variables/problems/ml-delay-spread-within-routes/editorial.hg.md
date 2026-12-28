## Samasya

**Saari trains ke phailaav ko routes ke andar ke hisse aur routes ke beech ke hisse mein baanto, un parchiyon se jinmein sirf count, mean aur variance hai.**

```text
Input              Output
1                  8.000000 4.000000 4.000000 8.000000 0.500000
2 3
1 2 4.000 1.000
1 2 8.000 3.000
2 4 10.000 2.000
```

Route 1 ki do parchiyon ke means 4 aur 8 hain. Ye farq route ke apne variance ka hissa hai, isliye wo 6 hai, 2 nahi; dono hisse 4 nikalte hain aur share aadha hai.

## Samasya samjho

- Sawal parchiyon ke groups ka nahi hai. Groups routes hain.
- `var` ka divisor `count` hai, isliye `count` guna `var` doori ke squares ka sum hai, aur aise sums jode ja sakte hain.
- Jis route ya parchi mein train nahi, uska weight 0 hai.

> **Note:** Share 1 ke paas ho to train ka route lagbhag uska time bata deta hai. 0 ke paas ho to wajah kahin aur dhoondhni hogi.

## Hal tak pahuncho

### Example 1: do bus lines

Line 1: parchiyan (1 bus, mean 2, var 0) aur (1 bus, mean 4, var 0), yaani mean 3 aur variance 1. Line 2: (2 buses, mean 9, var 1). Sabka mean 6 hai. Inside (2·1 + 2·1)/4 = 1, between (2·9 + 2·9)/4 = 9, share 0.9.

**Kyun ye example?** Line 1 mein phailaav hai jabki uski dono parchiyan 0 kehti hain.

### Brute force

Har route ke liye saari parchiyan dobara dekho. 30,000 parchiyon aur 30,000 routes par ye 900 million steps hain.

### Optimal

Group ke apne mean ke aas paas doori ke squares ka sum, plus uska count guna us mean se kisi doosre point ki doori ka square, us doosre point ke aas paas ka sum hai. Ise parchi se route tak lagao, phir route se poore tak. Route number ke hisaab se har sum ek hi baar mein ban jaata hai, aur pehle saare means ko kul mean se shift karne par squares chhote rehte hain.

## Code likho

Input padho, `route_share` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s + R) hai aur extra space O(s + R) hai.

Aam galti: Variance ko mean square minus mean ka square likhna. Million ke paas squares $10^{12}$ ke paas hote hain, aur kaam ke kuch seconds rounding mein doob jaate hain.

**Poore ka phailaav hai groups ke andar ka phailaav plus unke means ka phailaav.**
