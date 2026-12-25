## Samasya

**Kaunsi do desk classes slip ke type se fee leti hain, raat mein zyada leti hain aur apna paisa rakhti hain?**

```text
Input     Output
4         45
v D C 5   105
v D H 5   65
v N C 5   150 65
t
```

Pehla bachcha `Child` ki tarah rakha hai, to `fee(Child)` chalta hai aur 45 deta hai. Doosra `Patient` ki tarah rakha hai, to `fee(Patient)` chalta hai aur 105 deta hai. Raat mein child slip 65 ki hai. Day desk ke paas 150 aur night desk ke paas 65 hain.

## Samasya samjho

- Sirf age se price pata nahi chalta; variable ke type se chalta hai.
- Dono desks `Desk` variables mein hain, phir bhi night object apne hi methods chalata hai.

> **Note:** `fee(Patient)` aur `fee(Child)` do alag methods hain jinka bas naam ek hai.

## Hal tak pahuncho

### Example 1: ek bachcha, do slips

Raat ki visit, slip `H` aur age 8: compiler `Patient` variable dekhta hai aur signature `fee(Patient)` pakka kar deta hai. Run time par desk `NightDesk` hai, to us signature ka uska version chalta hai: 108 aur 50 milkar 158.

**Kyun ye example?** signature variable se aaya, body object se aayi.

### Brute force

Har bill list mein daalo aur har `t` par poori list jodo. 60000 lines par ye karodon steps hain, aur list ko index se chalo to usse bhi bahut zyada.

### Optimal

`Desk` mein ek `long` rakho. Uske dono methods apna price usme jodte hain. `NightDesk` dono ko override karta hai, `super` call karta hai, aur usi field mein sirf extra jodta hai. Har line par ginti ke steps lagte hain.

## Code likho

Ek `NightDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `NightDesk` mein do mein se ek hi method badalna, jisse doosra day price par reh jaata hai.

**Overload label se chunta hai, override object se.**
