## Samasya

**Line ko aise groups me kaatne ke tareeke gino jinki pehli boat sabse dheemi aur aakhri sabse tez ho.**

```text
Input     Output
4         8
1 2 3 4
```

Badhti speeds 1, 2, 3, 4 me padosiyon ka har group theek hai, to teeno gaps azaad hain aur 8 tareeke hain.

## Samasya samjho

- Convoy padosi boats ka block hai.
- Dono ends par ties allowed hain.
- Sirf pehli aur aakhri boat ko andar walon se compare karte hain.

> **Note:** Akeli boat hamesha valid convoy hai, to modulus se pehle jawab kabhi zero nahi.

## Hal tak pahuncho

### Example 1: beech me girawat

Speeds 2, 4, 1, 3 lo. Akeli boat 1: 1 tareeka. Boat 2, boat 1 se jud bhi sakti hai: 2 tareeke. Boat 3 dono se dheemi hai, to wo aakhri boat hokar akeli hi rahegi: 2 tareeke. Boat 4, boat 3 se jud sakti hai, to 4 tareeke.

**Kyun ye example?** Dheemi teesri boat dikhati hai ki ek boat ek saath kai possible leaders hata deti hai.

### Brute force

`2^(n−1)` cut sets try karo aur har group check karo. Sirf chhoti lines par chalega.

### Optimal

`ways[r]` pehli `r` boats ke tareeke hain. Aakhri convoy `l..r` hai. Boat `r` sabse tez honi chahiye, to `l`, `r` se pehle wali aakhri strictly tez boat ke baad ho. Boat `l` sabse dheemi ho, to `l..r` me koi `s_l` se dheemi na ho. Aise `l` wahi boats hain jo non-decreasing speeds ke stack par bachi hain. To wall ke baad wali stack entries par `ways[l−1]` jodo. Stack ke saath prefix sums rakho aur wall ke liye binary search karo. Dono stacks har boat ko ek baar push aur pop karte hain.

## Code likho

Input padho, `countCuts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:convoys-slow-leader-fast-tail-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: barabar speed wali boats pop kar dena. Barabar dheema leader aur barabar tez tail allowed hain.

**Jab hisse ka end uska minimum ya maximum hona chahiye, monotonic stack socho.**
