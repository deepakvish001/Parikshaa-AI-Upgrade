## Samasya

**Random batches aur dropout wali training ko aisa theek karo ki uske saare steps ek hi chalti stream se draw karein.**

```text
Input              Output
1                  1.00000000 0.00000000
2 1 1 2 1          1 1
1.0000 0.00 0.00
0.00
1.00 1
-1.00 0
```

Stream pehle chunaav ke liye 0.514, feature ke liye 0.176 aur doosre chunaav ke liye 0.309 deti hai. Isliye pehle shikayat 1 aur phir shikayat 0 chuni jaati hai, ek ek baar.

## Samasya samjho

- Seed poori stream tay karta hai, ek draw nahi. Generator ki state batati hai ki aap kahan tak aaye.
- Har step pehle chunaav ke liye `size` numbers leta hai aur phir features ke liye `d` numbers.
- Batch mein do baar chuni gayi shikayat sums mein do baar gini jaati hai.

> **Note:** Jo thodi shikayatein chuni jaati hain unka loss achhe se girta hai, isliye sirf training log dekho to sab theek lagta hai.

## Hal tak pahuncho

### Example 1: stream 0.1, 0.8, 0.6, 0.3, har step mein ek chunaav aur ek feature

Step 1 leta hai 0.1 aur 0.8, step 2 leta hai 0.6 aur 0.3. Mila hua program dono steps mein 0.1 aur 0.8 leta hai, to 0.6 aur 0.3 kabhi use nahi hote.

**Kyun ye example?** Isse dikhta hai ki numbers random hain aur phir bhi har baar wahi baat kehte hain.

### Brute force

Pehle poori stream likh lo aur ek pointer se uspar chalo. Sahi hai, par chunaavon par seedhe loops dheeme hain.

### Optimal

Loop se pehle ek `Dice(seed)` banao aur dono tarah ke draws usi se lo. Uski state aage badhti hai, isliye koi number wapas nahi aata.

## Code likho

Input padho, `train` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps · size · d) hai aur extra space O(n · d) hai.

Aam galti: Features ke liye usi seed ka doosra generator banana. Tab chunaav aur features wahi numbers use karte hain.

**Seed ek baar do, phir stream ko chalne do.**
