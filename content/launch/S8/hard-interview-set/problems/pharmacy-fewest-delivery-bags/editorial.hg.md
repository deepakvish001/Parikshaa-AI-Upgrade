## Samasya

**Saare parcels sabse kam bags me daalo, weight limit aur mana pairs tode bina.**

```text
Input    Output
3 1 10   2
6 4 5
1 2
```

Total 15 gram hai, 10 se zyada, to ek bag kaafi nahi. Parcel 1 akela ho to do bags chalte hain.

## Samasya samjho

- Pair sirf kehta hai ki wo do parcels alag rahein.
- Limit ek bag ke total weight par hai.
- Weights ka jod 32-bit se bahar ja sakta hai.

> **Note:** n zyada se zyada 14 hai, yani parcels ke sets ko bits se likhne ka saaf ishaara.

## Hal tak pahuncho

### Example 1: chaar parcels aur ek clash

Weights 4, 4, 3, 3, cap 7 aur parcels 1 aur 2 alag lo. {1,3} aur {2,4} fit hote hain, {1,2} nahi. Poore set me sabse chhota parcel 1 hai. Bag {1,3} chuno to {2,4} bachta hai jo ek bag hai, total 2.

**Kyun ye example?** Isse dikhta hai ki sirf sabse chhote parcel ke bag par branch kyun karte hain.

### Brute force

Parcels ek ek karke kisi bhi bag ya naye bag me daalo. 14 parcels ke karib 190 million splits hain.

### Optimal

Har set s ke liye tay karo ki wo ek bag me aata hai: total cap ke andar aur koi do clash nahi. Ise uske sabse chhote parcel ke bina wale set se banao. Phir best[s] un fit subsets par 1 plus baaki ke best ka minimum hai jinme s ka sabse chhota parcel ho. Sabse chhota parcel fix karne se ek hi split baar baar nahi gina jaata. Saare sets ke saare subsets ka kharch karib 3^n hai.

## Code likho

Input padho, `fewestBags` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pharmacy-fewest-delivery-bags-run]]

Time complexity O(3^n) hai aur extra space O(2^n) hai.

Aam galti: weight se greedy packing; chhote tests par sahi lagti hai par ek bag zyada le sakti hai.

**Chhota n aur "groups me baanto" ka matlab sets par DP.**
