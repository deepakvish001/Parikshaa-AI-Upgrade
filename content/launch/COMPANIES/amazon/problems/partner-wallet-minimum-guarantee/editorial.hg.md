## Samasya

**Aisa wallet store banao jisme sab ke liye bonus aur minimum guarantee tez ho.**

```text
Input       Output
0 8         OK
OPEN 7 20   OK
OPEN 3 50   2
BONUS 5     1 15
FLOOR 40    40
BAL 7       OK
OPEN 9 10   2 40
FLOOR 45    145
TOTAL
```

Wallets 7 aur 3 me 20 aur 50 hain, aur bonus se 25 aur 55 ho jaate hain. FLOOR 40 sirf wallet 7 ko 15 se uthata hai. Wallet 9, 10 se khulta hai. FLOOR 45 wallet 7 ko 5 se aur wallet 9 ko 35 se uthata hai, kul 40. Balances 45, 55 aur 45 ka jod 145 hai.

## Samasya samjho

- `FLOOR` ko uthaye gaye wallets ki ginti aur joda gaya paisa dono batane hain.
- Bonus ya floor ke baad khule wallet par wo nahi lagta.
- Fail hui commands kuch nahi badalti.

> **Note:** BONUS ya FLOOR ke liye har wallet par jaana hi bachana hai.

## Hal tak pahuncho

### Example 1: do wallets jo ek group ban jaate hain

1 aur 4 wale wallets kholo. FLOOR 6 dono values nikaalta hai, 2 wallets ginta hai aur 5 + 2 = 7 jodta hai. Ab wo value 6 wala size 2 ka ek group hain. BONUS 3 sirf common offset badalta hai. FLOOR 10 is ek group ko nikaalta hai, 2 ginta hai aur 2 · 1 = 2 jodta hai.

**Kyun ye example?** Doosra floor do wallets ke liye ek hi step leta hai. Hazaar wallets hon to bhi ek hi step lagta.

### Brute force

List rakho aur BONUS, FLOOR aur TOTAL ke liye har open wallet par jao. 150000 wallets aur 40000 floors me ye 6 billion visits hain. Bonus ko ek common number me rakhne wala tight array loop bhi itne ke liye bahut dheema hai.

### Optimal

Har value ko balance minus saare bonus ke jod ke roop me rakho, to bonus sirf ek number badalta hai. Uthaye gaye wallets barabar ho jaate hain aur barabar rehte hain, isliye unhe size wala ek group maano. Groups min-heap me rakho. FLOOR target se neeche ka har group nikaalta hai, sizes aur paisa jodta hai, aur unhe ek naye group se link karta hai. Wallet links follow karke apna group dhoondta hai, union-find ki tarah. PAY size ghata kar wallet ko nikaalta hai aur naya group banata hai. Har shuru ka wallet aur har command zyada se zyada ek group banata hai aur har group ek hi baar nikalta hai.

## Code likho

Ek `WalletBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:partner-wallet-minimum-guarant-run]]

Time complexity O((n + q) log(n + q)) hai aur extra space O(n + q) hai.

Aam galti: uthaye gaye wallets ko ek ek karke wapas daalna. Tab agla FLOOR un sab ka kharcha phir se deta hai.

**Jo cheezein barabar ho gayi hain unhe ek hi cheez maano jab tak koi unhe alag na kare.**
