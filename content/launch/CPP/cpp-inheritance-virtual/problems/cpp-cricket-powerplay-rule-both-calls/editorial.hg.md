## Samasya

**Child mein ek overload kaise badlein ki doosra gum na ho?**

```text
Input   Output
3       6
1 6 1   12
2 4 3   12
3 6 1   total 30
```

Pehli do calls simple rule se chalti hain. Teesri powerplay object par six hai, isliye 12 gina jaata hai.

## Samasya samjho

- Base ka `award(runs, times)` andar `award(runs)` call karta hai, aur wo call virtual hai.
- Dono forms seedhe `PowerplayRule` object par bhi call hoti hain.

> **Note:** child mein declare hua naam parent ke us naam wale saare functions ko chhupa deta hai.

## Hal tak pahuncho

### Example 1: powerplay ka ek four, teen baar

`PowerplayRule` par `award(4, 3)` call karo. Using line ki wajah se compiler ko base ka do arguments wala function dikhta hai. Wo chalta hai aur andar `award(4)` call karta hai. Object powerplay rule hai, isliye child 8 deta hai. Result 8 guna 3 yaani 24 hai.

**Kyun ye example?** base ka code child ke aane se pehle likha gaya tha, phir bhi child ke rule tak pahunch gaya.

### Brute force

Dono functions child mein copy karo aur har ek mein doubling daalo. Aaj answers sahi aayenge, par rule ab do jagah hai, aur ek jagah badalna bhoolna aasaan hai.

### Optimal

Sirf `award(int)` ko bilkul same parameters aur `const` ke saath override karo, aur `override` likho taaki compiler check kare. Normal points ke liye `RunRule::award(runs)` call karo aur zaroorat ho to double karo. `using RunRule::award;` jodo, warna child mein `award` declare karne se do arguments wala form chhup jaata aur wo call compile hi nahi hoti.

## Code likho

Ek `PowerplayRule` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: parameter ka type badalna ya `const` hata dena. Tab naya function banta hai, aur base ka code purana rule hi chalata rehta hai.

**Chhota function override karo, aur baaki naam `using` se wapas lao.**
