## Samasya

**Sabse kam unchaai wala sabse left sira aur uski unchaai dhoondo.**

```text
Input              Output
8                  4 2
1 2 3 -1 7 4 5 8
```

Fork 1 aur row 2, 3 sab ki daaliyan hain. Agli row me 7 ki daali hai, phir 4 aata hai jiski koi nahi. To jawab tag 4, 2 daaliyan.

## Samasya samjho

- `-1` yaani us side daali nahi.
- Sire ki dono side khaali hoti hain. Ek side khaali hona kaafi nahi.
- Unchaai daaliyon ki ginti hai, to pehla fork 0 par hai.

> **Note:** Row-dar-row kram me neeche ke sire upar walon se pehle milte hain, aur row ke andar left se right.

## Hal tak pahuncho

### Example 1: sirf ek side wala fork

`9 4 -1 5 6` lo. Fork 9 ki sirf left daali hai, to wo sira nahi. Fork 4 ke do children hain. Agli row me 5 ka koi nahi. Jawab 5, 2 daaliyan.

**Kyun ye example?** Pehle fork ki ek side khaali hai, jo sire ka matlab test karti hai.

### Brute force

Poore tree par chalo, har sire ko unchaai aur raaste ke saath jama karo, aur sabse chhota chuno. Sahi hai, par sira shuru me ho tab bhi sab dekhta hai.

### Optimal

Queue me pehla fork rakho. Ek baar me ek row, left se right sambhaalo. Kisi fork ke dono child na hon to use abhi ki unchaai ke saath lauta do. Nahi to uske children daalo. Neeche ki rows pehle aati hain, isliye pehla mila sira hi best hai.

## Code likho

Input padho, `nearestTip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:camera-at-nearest-forest-branc-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ek child gayab wale fork ko sira maan lena.

**Tree me sabse paas wali cheez ke liye row-dar-row dhoondo aur pehli milte hi ruko.**
