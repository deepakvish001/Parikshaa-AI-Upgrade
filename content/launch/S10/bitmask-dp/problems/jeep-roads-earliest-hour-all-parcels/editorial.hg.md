## Samasya

**Wo pehla hour batao jab tak har parcel kisi allowed jeep ko dekar deliver ho sake.**

```text
Input     Output
4 2       6
2 0
3 1
1 1 3 2
```

Hour 5 par dono jeeps 2 aur 1 trips kar sakti hain, 4 parcels ke liye kam. Hour 6 par 3 aur 1 trips hain, aur parcels samaa jaate hain.

## Samasya samjho

- `p[i]` jeeps ka ek set hai jo number ki tarah likha hai.
- Jeep sirf poore trips karti hai, to neeche round karo.
- `p[i] = 0` wala parcel kabhi nahi nikal sakta.

> **Note:** Hours 10^14 se upar ja sakte hain, to 64-bit numbers use karo.

## Hal tak pahuncho

### Example 1: teen jeeps, ek bheed wali jodi

Maano hour T tak 3 jeeps me se har ek 2 trips kar sakti hai. Paanch parcels sirf jeep 1 aur 2 le ja sakti hain, aur ek parcel sirf jeep 3. Parcels 6 hain aur trips bhi 6, aur kisi akeli jeep par uske apne parcels zyada nahi. Par jeeps 1 aur 2 ke paas 5 parcels ke liye 4 trips hain, to T chhota hai.

**Kyun ye example?** Sirf akeli jeeps aur total check karna kaafi nahi. Beech ka group plan rok sakta hai.

### Brute force

Har parcel ke liye har jeep aazmao. 100000 parcels aur 16 jeeps par ye chal hi nahi sakta.

### Optimal

Tay hour T ke liye jeep j max(0, T - a[j]) // s[j] trips kar sakti hai. Hall ka theorem kehta hai ki saare parcels tabhi baant sakte hain jab jeeps ke har group G ke liye, sirf G ki jeeps wale parcels G ke trips se zyada na hon. Ye parcels ek hi baar gino: har mask ke parcels se shuru karke bit dar bit submasks jodo. Phir T par binary search karo aur saare 2^m groups ke trips ek pass me banao.

## Code likho

Input padho, `earliestHour` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:jeep-roads-earliest-hour-all-p-run]]

Time complexity O(n + m · 2^m + 2^m · log T) hai aur extra space O(2^m) hai.

Aam galti: har parcel us jeep ko dena jo use sabse jaldi khatam kare. Pehle liya faisla baad me ek nakhre wale parcel ko rok sakta hai.

**Parcels bahut, jeeps kam: parcels mat baanto, jeeps ka har group check karo.**
