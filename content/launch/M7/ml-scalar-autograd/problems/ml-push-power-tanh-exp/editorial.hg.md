## Samasya

**Engine ko power, tanh aur exponential sikhao, har ek ka push aisa ho jo bahut bade inputs par bhi na toote.**

```text
Input     Output
2         8.000000 12.000000
4         9.000000 9.000000 -6.000000
leaf 2
pow 0 3
pow 0 0
mul 1 2
6
leaf 0
tanh 0
exp 1
leaf -3
pow 3 2
mul 2 4
```

2 ke cube ka slope 3 times 2 ka square hai, yaani 12. Power 0 constant 1 deti hai aur peeche kuch nahi bhejti.

## Samasya samjho

- Teeno ka ek hi parent hai, isliye har `push` ek slope badalta hai.
- Power `p` ek tay number hai aur use koi slope nahi milta.
- Jo leaf aakhri line mein nahi lagti, uska slope ant mein 0 hota hai.

> **Note:** 0 se door tanh seedhi ho jaati hai. Wahan slope lagbhag 0 hai, aur us ilaake mein phansa neuron seekhna band kar deta hai.

## Hal tak pahuncho

### Example 1: ek muda hua guna

Leaf 1, tanh se 0.7616, square se 0.58. Peeche: square tanh ko 2 times 0.7616 = 1.5232 bhejta hai. tanh ise 1 - 0.58 = 0.42 se guna karta hai, isliye leaf ko 0.6397 milta hai.

**Kyun ye example?** Isme do curves ek ke baad ek hain, aur chain par slopes guna hote jaate hain.

### Brute force

Har leaf ke liye poori tape uske rate ke saath aage chalo. 2,000 lines aur 500 leaves par ek tape ke liye das lakh steps hain, jabki ek baar peeche chalna 2,000 mein kar deta hai.

### Optimal

Value ek baar nikalo, phir derivative usi se likho jo haath mein hai. Exponential ke liye wo khud result hai. tanh ke liye 1 minus result ka square; result -1 aur 1 ke beech rehta hai, isliye ye kabhi overflow nahi karta. Power ke liye p times a ki power p - 1. Ek hi khaas case p = 0 hai, jahan rule 0 ki power -1 maangta, jabki asli slope 0 hai.

## Code likho

Ek `Entry` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: tanh ke rule mein input laga dena. Input 5 par ye 1 - 25 = -24 deta hai, par curve kabhi girti nahi.

**Jo result pehle se haath mein hai, wahi aksar slope tak ka sabse sasta raasta hai.**
