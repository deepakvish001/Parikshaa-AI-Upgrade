## Samasya

**Wo stretches gino jahan dono domes me same stars same ginti me hon, aur sabse lamba stretch batao.**

```text
Input       Output
5           4 3
1 2 3 3 7
2 1 3 4 7
```

Raat 1..2 match karti hain, aur raat 3 aur raat 5 akele bhi. Raat 1..3 bhi match karti hain, to 4 stretches hain aur sabse lamba 3 raaton ka.

## Samasya samjho

- Stretch multiset ki tarah match hota hai, to andar ka order free hai.
- Ginti maayne rakhti hai: ek taraf kisi star ki do photo hain to doosri taraf bhi do chahiye.
- Matching stretches arabon me ho sakte hain, isliye ginti 64 bit me rakho.

> **Note:** Running sums stretches ke sawaal ko do barabar values ke sawaal me badal dete hain.

## Hal tak pahuncho

### Example 1: lambe log ke andar ek swap

East `4 6 6` aur West `6 4 6` lo. Weights w4 aur w6 ke saath running difference pehle w4 - w6, phir 0, phir 0 hota hai. Value 0 positions 0, 2 aur 3 par aati hai, yaani 3 stretches, sabse lamba length 3 ka.

**Kyun ye example?** Pehli raat akeli match nahi karti, par doosri ke saath milkar karti hai.

### Brute force

Har pehli raat se shuru karke stretch badhao aur count differences rakho. 70000 raaton par ye karib 2.4 billion steps hain.

### Optimal

Har star ko ek bada random weight do. `D` East weights minus West weights ka running sum ho. Stretch `l..r` tab matching hai jab `l` se pehle wala `D` aur `r` ke baad wala `D` barabar ho, random clash ka chance bahut chhota hai. Map se barabar values gino aur har value ki pehli jagah rakho.

## Code likho

Input padho, `agreeingStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-domes-same-sightings-stret-run]]

Time complexity O(n) expected hai aur extra space O(n) hai.

Aam galti: star numbers ko hi weight banana, ya jod ki jagah XOR lagana. Dono alag groups ko barabar dikha dete hain.

**Random weights multiset ki barabari ko number ki barabari bana dete hain.**
