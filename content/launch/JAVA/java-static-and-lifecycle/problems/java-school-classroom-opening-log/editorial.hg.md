## Samasya

**Class ke kaunse hisse ek baar chalte hain, kaunse har object ke liye, aur kab?**

```text
Input        Output
3            periods 8
periods      gate opens
open         room 1: desks set
teach ravi   room 1: waiting for teacher
             room 2: desks set
             room 2: ravi takes charge
```

`periods` constant hai, isliye class start nahi hoti. Pehla `open` class start karta hai, gate line print karta hai, phir room `1` ki do lines. Doosra object sirf apni do lines print karta hai.

## Samasya samjho

- `gate opens` poore run mein zyada se zyada ek baar aata hai.
- Har object apni desk line apni constructor line se pehle print karta hai.
- `notice` sabse pehla use ho sakta hai, aur tab koi object nahi hota.

> **Note:** saade number wala `static final int` constant padhne wale code mein hi copy ho jaata hai.

## Hal tak pahuncho

### Example 1: kisi room se pehle notice

Maan lo commands `notice`, phir `teach kabir` hain. `notice` ki call pehla use hai, to static block `gate opens` print karta hai, phir method `0` rooms batata hai. Ab object banta hai: instance block use ginta hai aur desk line print karta hai, phir naam wala constructor batata hai ki kabir ne charge liya.

**Kyun ye example?** isse dikhta hai ki static block class ka hai, pehle object ka nahi.

### Brute force

Har constructor aur method mein static flag check karna chalta hai, par har naye method ko wahi check chahiye, aur ek bhoola hua check log bigaad deta hai.

### Optimal

`static { }` block Java ek baar chalata hai, jab class pehli baar sach mein use hoti hai: object banta hai ya static method call hota hai. Saada `{ }` block Java har constructor mein uski apni lines se pehle copy kar deta hai, isliye saanjha setup ek hi baar likha jaata hai. Wahin counter badhta hai aur object apna number `final` field mein rakhta hai. Constant `PERIODS` compile ke waqt hi pata hai, isliye use padhne se class start hi nahi hoti.

## Code likho

Ek `Classroom` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `PERIODS` ko bina `final` ke declare karna. Tab wo normal static field ban jaata hai, aur use padhne se class start ho jaati hai.

**Static cheez class ke liye ek baar; instance block aur constructor har object ke liye.**
