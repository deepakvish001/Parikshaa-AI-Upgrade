## Samasya

**Batao kaunsa wing bachega jab har member apni turn par ek rival ko bahar karta hai aur sabse accha khelta hai.**

```text
Input     Output
TNNTNNT   Neem
```

Line `TNNTNNT` hai. Teak pehle bolta hai aur ek Neem member ko hataata hai. Agla Neem member ek Teak ko hataata hai, aur aise aage. Neem ke paas ek member zyada hai, aur usi se wo doosre wing ko saaf kar deta hai.

## Samasya samjho

- String ka order hi bolne ka order hai, aur wo dohraata rehta hai.
- Kise bahar karna hai ye tum chunte ho; choice majboori nahi hai.
- Bahar hua member kabhi nahi bolta, isliye jaldi strike karna tumhare wing ko nuksan se bachata hai.

> **Note:** Zyada members wala wing hamesha nahi jeetta. Pehle bolna bhi matter karta hai.

## Hal tak pahuncho

### Example 1: chhe members

`NTTNTN` lo, positions 0 se 5. Position 0 wala Neem, position 1 wale Teak ko bahar karta hai. Position 2 wala Teak, position 3 wale Neem ko bahar karta hai. Position 4 wala Teak, position 5 wale Neem ko bahar karta hai. Doosre round me position 0 wala Neem pehle bolta hai aur position 2 wale Teak ko hataata hai. Phir position 4 wala Teak, position 0 wale Neem ko hataata hai. Teak bachta hai.

**Kyun ye example?** Dono wings teen teen members se shuru hote hain, to sirf bolne ka order hi faisla kar sakta hai.

### Brute force

Har turn par har target try karo aur poochho ki bolne wale ka wing ab bhi jeet sakta hai ya nahi. Games ki ginti har member ke saath double se bhi tez badhti hai, to ye sirf lagbhag ek darjan members tak chalta hai.

### Optimal

Bolne wale ko wo rival hataana chahiye jo sabse jaldi bolega. Wahi sabse pehle wing ko nuksan de sakta hai, aur baad wale ko hataane par wo azaad reh jaata hai. To har wing ki positions ek queue me daalo. Dono ke front milao. Chhoti position pehle bolti hai: wo bachti hai aur agle round ke liye position plus `n` bankar peeche jaati hai. Doosri hat jaati hai. Ek queue khaali hote hi ruko. Har step ek member hataata hai, to steps `n` se kam hain.

## Code likho

Input padho, `lastWing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-two-wings-strike-vote-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: members gin kar bade wing ka naam dena, ya line me sabse aage wale rival ko hataana jabki doosra rival jaldi bolne wala ho.

**Jab rivals baari baari ek doosre ko hataate hain, to use hatao jo agla act karega.**
