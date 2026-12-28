## Samasya

**Har class ke prior aur bahut saare chhote chances se aise hisse nikalo jinka sum 1 ho, aur total weight ka log do.**

```text
Input           Output
2               0.25000000 0.75000000 -3.91202301
2 3             0.00000000 1.00000000 -6.90775528
0.5000 0.5000
0.2 0.5 0.1
0.4 0.5 0.15
2 2
0.9000 0.1000
0 0.9
0.1 0.1
```

Weights 0.5 · 0.01 = 0.005 aur 0.5 · 0.03 = 0.015 hain. Total 0.02 hai, isliye hisse 0.25 aur 0.75 hain.

## Samasya samjho

- Hisse sirf is par tike hain ki weights ek doosre se kaise hain, is par nahi ki wo kitne chhote hain.
- Chance 0 ho sakta hai, aur wo apni class ko poori tarah bahar kar deta hai.
- Jab koi class possible na ho, to priors return hote hain aur log `-inf` hota hai.

> **Note:** Float 10 ki power -323 ke paas ruk jaata hai. 10 ki power -20 chance wale bees words hi ise paar kar dete hain.

## Hal tak pahuncho

### Example 1: teen classes ke logs

Log weights -1000, -1001 aur `-inf` hain. Sabse bada ghatao: 0, -1 aur `-inf`. exp lene par 1, 0.368 aur 0, total 1.368. Hisse 0.731, 0.269 aur 0 hain. Total ka log -1000 + 0.313 = -999.687 hai.

**Kyun ye example?** Isme aise numbers bhi hain jo `exp` mein nahi aate aur ek impossible class bhi.

### Brute force

60 digits aur bahut badi range wale decimal type mein multiply karo. Jawab kaafi exact hai, par har product dheeme Python code mein chalta hai, ek ek chance karke.

### Optimal

Ek row ke logs jodo to us class ka log weight milta hai; chance 0 se `-inf` aata hai, jo sahi log hai. Sabse bada log weight ghatao, taaki `exp` ke baad sabse achhi class theek 1 bane. Jo class phir bhi 0 bane, wo itni peeche hai ki uska hissa waise bhi 0 hai. Sum se divide karo, aur us sum ke log mein sabse badi value wapas jodo.

## Code likho

Input padho, `class_shares` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(KF) hai aur extra space O(KF) hai.

Aam galti: Log lekar phir seedhe sums par `exp` chalana. Numbers pehle jitne hi chhote hain, isliye hisse 0 divided by 0 ban jaate hain.

**Logs mein raho, aur unse bahar aane se pehle sabse bade ko 0 par lao.**
