## Samasya

**Deewar ke andar wale wo lattice points gino jo na talab ke andar hain aur na uske kinare par.**

```text
Input   Output
4       16
0 0
6 0
6 6
0 6
4
2 2
4 2
4 4
2 4
```

Side 6 wali square deewar ke andar 25 points hain. Side 2 wala talab unme se 9 le leta hai, to 16 bachte hain.

## Samasya samjho

- Deewar ya talab ke kinare wale points par paudha nahi lagta.
- Talab deewar ko kabhi nahi chhoota.
- Corners clockwise ya anticlockwise dono ho sakte hain.

> **Note:** Area ka double 8·10^16 tak ja sakta hai. 64-bit numbers lo, aur JavaScript me BigInt.

## Hal tak pahuncho

### Example 1: square ke andar square

Side 4 ki deewar lo aur talab ke corners (1,1), (3,1), (1,3). Deewar: area 16, border 16, to andar = 16 − 8 + 1 = 9. Talab: area 2, border 6, to andar = 2 − 3 + 1 = 0. Paudhe = 9 − 0 − 6 = 3.

**Kyun ye example?** Isse dikhta hai ki talab apne kinare wale points bhi le jaata hai.

### Brute force

Bounding box ke har point ko dono polygons se test karo. Side 2·10^8 wale box me 4·10^16 points hain, to ye kabhi khatam nahi hoga.

### Optimal

Pick's theorem: simple lattice polygon ke liye A = I + B/2 − 1. Jis lattice triangle me aur koi lattice point nahi, uska area 1/2 hai, to formula us par sahi hai, aur do polygons ko ek side par jodne par bhi sahi rehta hai, isliye sab par sahi hai. 2A shoelace sum se aur B sides par gcd(|dx|,|dy|) jod kar nikalo. Phir I = (2A − B + 2)/2. Paudhe I(deewar) − I(talab) − B(talab) hain. +2 wale terms kat jaate hain aur (2A1 − B1 − 2A2 − B2)/2 bachta hai.

## Code likho

Input padho, `countPlants` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-courtyard-plants-around-run]]

Time complexity O((n + m) log C) hai aur extra space O(n + m) hai.

Aam galti: sirf I(talab) ghatana, jisse talab ke kinare par paudhe lag jaate hain.

**Pick point ginne ko area aur kuch gcd me badal deta hai.**
