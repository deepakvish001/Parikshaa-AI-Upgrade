## Samasya

**Har khet ke liye do siron wali nahar ka sabse paas ka point dhoondho, aur dooriyan jodo.**

```text
Input                 Output
1                     5.236068
3                     2.000000 1.000000
0.00 0.00 4.00 2.00   4.000000 2.000000
1.00 3.00             0.000000 0.000000
6.00 2.00
-1.00 0.00
```

Teen naaliyon ki lambai 2.236068, 2 aur 1 hai, kul 5.236068.

## Samasya samjho

- Milne wala point nahar ka sira ho sakta hai, par sire ke aage kabhi nahi.
- Points kheton ke hi kram mein aate hain.
- `a` aur `b` barabar ho sakte hain, matlab bas ek point.

> **Note:** Nahar par jagah ki koi unit nahi hoti. `a` par wo 0 hai, beech mein 0.5 aur `b` par 1, nahar kitni bhi lambi ho.

## Hal tak pahuncho

### Example 1: ek leti hui nahar

Nahar (1, 0) se (5, 0) tak hai aur khet (2, 3) par hai. `a` se dekhein to khet (1, 3) hai aur raasta (4, 0). Dot product 4 hai aur squared length 16, isliye jagah 0.25 hai. Point (2, 0) hai aur naali 3 lambi.

**Kyun ye example?** Leti hui nahar par dikh jaata hai ki jawab khet ke theek neeche hona chahiye.

### Brute force

Har khet ke liye nahar ko 100 baar aadha karke dhoondho. Chalta hai, par 20,000 kheton par saada Python loop 2 million dheeme steps leta hai.

### Optimal

Sabse chhoti naali lambi line se right angle par milti hai, isliye nahar par chalne ke baad khet ka jo hissa bachta hai uska raaste ke saath dot product 0 hai. Isse ek division mein jagah mil jaati hai. Sire ke aage nahar se door har kadam par naali lambi hoti hai, isliye sira hi sabse achha hai: jagah ko 0 aur 1 ke beech roko. NumPy saare khet ek saath karta hai.

## Code likho

Input padho, `shortest_ditches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: 0 aur 1 ke beech rokna bhool jaana. Tab points nahar ki line par to hote hain, par wahan jahan paani hi nahi hai.

**Ek dot product batata hai kitna chalna hai, aur sire batate hain kahan rukna hai.**
