## Samasya

**Chhote lending system ko classes mein kaise baanto ki do desks ke records kabhi mix na hon?**

```text
Input     Output
2 2 4     0 0 1
1 0       3 0 0
1 1 1 1   0 0 1
1 1 2 1   0 0 0
2 1 2 1
1 2 2 1
```

Sample 1 mein pehli request desk 1 ki akeli copy le leti hai, isliye member 2 wahan code 3 se refuse hota hai par desk 2 par mil jaati hai. Desk 1 par wapsi fail hoti hai, kyunki us desk par member 2 ka koi loan nahi.

## Samasya samjho

- Teen refusal codes order mein check hote hain: repeat, limit, copy nahi.
- Wapsi sirf usi desk ke records se judge hoti hai jahan tum khade ho.

> **Note:** teen ki limit se har member ki list bahut chhoti hai, isliye seedha search tez hai.

## Hal tak pahuncho

### Example 1: galat desk par wapsi

Member 1 desk A se kitab 7 leta hai. Desk B par member 1 ki list khaali hai, to wahan kitab 7 wapas karna fail hota hai aur koi copy count nahi badalta. Desk A par list mein 7 hai, to wahi call use hatati hai aur ek copy jodti hai.

**Kyun ye example?** har desk apne members aur kitabon ka maalik hai.

### Brute force

Har loan ki ek list rakho, desk, member aur kitab ke saath, aur har sawaal ke liye use gino. Seedha hai, par har issue ke saath badhti hai aur har sawaal poori list chalta hai.

### Optimal

Har idea ko ek class do. Kitab apni khaali copies jaanti hai aur ek de ya le sakti hai. Member zyada se zyada teen kitab numbers rakhta hai. Desk dono ka `vector` rakhta hai aur rules order mein lagata hai, aur dono objects tabhi badalta hai jab saare checks pass hon. Do `Desk` objects ke do alag sets hote hain.

## Code likho

Ek `Desk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(b + m) hai.

Aam galti: list ko `static` bana dena, jisse dono desks chupchaap jud jaate hain.

**Har class apne data ka khayal rakhe, aur ek maalik unhe saath chalaye.**
