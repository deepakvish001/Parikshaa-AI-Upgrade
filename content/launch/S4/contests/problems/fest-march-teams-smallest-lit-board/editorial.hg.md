## Samasya

**Line ko k teams me aise kaato ki team XORs ka OR sabse chhota ho.**

```text
Input     Output
4 2       2
2 5 5 2
```

Prefix XORs 2, 7, 2, 0 hain. Limit 2 ke saath achhi jagah positions 1, 3 aur 4 hain. Do teams ko inme se do chahiye, aakhri position 4 par, to 2 chalta hai.

## Samasya samjho

- Team line ka ek block hai, aur theek `k` blocks hote hain.
- Board me bit tab hota hai jab kisi ek team code me ho.
- Saare badges ka XOR saare team codes ka XOR hota hai.

> **Note:** Board chhota matlab number chhota, to ek upar wala bit neeche ke saare bits se zyada bhaari hai.

## Hal tak pahuncho

### Example 1: paanch students ki teen teams

Badges 1, 1, 4, 1, 5 aur `k = 3` lo. Prefix XORs 1, 0, 4, 5, 0 hain. Limit 1 ke saath achhi jagah 1, 2 aur 5 hain, yaani teen jagah, aur position 5 end hai. To teams `1`, `1`, `4 1 5` ke codes 1, 1, 0 hain aur board 1 dikhata hai.

**Kyun ye example?** Aakhri team me bade badges hain, phir bhi uska code 0 hai.

### Brute force

`k - 1` cuts ka har set aazmao. 100000 students ke liye sets itne zyada hain ki koi computer poora nahi kar sakta.

### Optimal

Poochho ki limit `M` kaafi hai ya nahi. Team ka code uske dono siron ki prefix values ka XOR hai. 0 se shuru karke, agar har code `M` me fit hai to har cut ki prefix value `M` me fit hai, aur ulta bhi sach hai. Isliye wo positions gino jinka prefix XOR fit hai, aakhri position bhi unme honi chahiye, aur kam se kam `k` chahiye (extra teams jodi ja sakti hain). Saare badges ke OR se shuru karo aur sabse bade bit se bits hatane ki koshish karo, test pass ho to hata do. Ye line par 30 passes hain.

## Code likho

Input padho, `smallestBoard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-march-teams-smallest-lit-run]]

Time complexity O(30 · n) hai aur extra space O(1) hai.

Aam galti: line ka end test karna bhool jaana. Aakhri team hamesha wahin khatam hoti hai, to poora XOR bhi fit hona chahiye.

**Jawab bit-by-bit fix karo, aur hisson ki condition ko prefixes ki condition banao.**
