## Samasya

**Training loop ko aisa theek karo ki epoch ka har step wahi rate use kare jo plan us epoch ko deta hai.**

```text
Input             Output
1                 8.00000000
2 1 1 2           0.50000000 0.50000000 0.25000000 0.25000000
0.5000 0 1 0.50
0.00
1.00 8.00
1.00 8.00
```

Epoch mein do batches aur har epoch ke baad rate aadha, isliye rates 0.5, 0.5, 0.25, 0.25 hain. Pehla step hi 8 par pahunch jaata hai.

## Samasya samjho

- `rate()` us epoch ka hota hai jahan schedule khada hai, aur wo epoch 0 se shuru hota hai.
- `warm` aur `every` epochs mein gine jaate hain, batches mein kabhi nahi.
- Rates ki list mein har step ka ek number hai, isliye uski lambai epochs guna batches hai.

> **Note:** Epoch mein ek hi batch ho to mila hua program bas ek epoch aage chalta hai, jo aasaani se nazar nahi aata.

## Hal tak pahuncho

### Example 1: epoch mein 100 batches, har epoch ke baad rate aadha

Mila hua loop 20 batches ke baad hi epoch 20 ke rate par pahunch jaata hai. Ye base ka lagbhag das lakhwa hissa hai, jabki ek epoch bhi poora nahi hua.

**Kyun ye example?** Isse dikhta hai ki zyada epochs se fayda kyun nahi: rate pehle hi lagbhag 0 hai.

### Brute force

Har epoch ka rate formula se lo aur batches seedhe loops se karo. Sahi hai, par bahut dino par dheema.

### Optimal

Epoch ke shuru mein `rate()` bulao, uske saare steps usi number se karo, aur aakhri batch ke baad `step()` ek baar bulao.

## Code likho

Input padho, `train` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(epochs · n · d) hai aur extra space O(n · d) hai.

Aam galti: Call ko batch loop se nikaal kar epoch ke shuru mein rakh dena. Epoch 0 ka rate phir bhi kho jaata hai.

**Pehle steps, phir schedule, aur usi unit mein jismein plan bana tha.**
