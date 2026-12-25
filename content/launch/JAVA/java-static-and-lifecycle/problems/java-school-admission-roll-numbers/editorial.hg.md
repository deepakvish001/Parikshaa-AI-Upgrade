## Samasya

**Har naye student ko agla roll number kaise mile, aur class ko ye bhi yaad rahe ki kitne students hain?**

```text
Input       Output
4           1
join asha   2
join ravi   asha 1
show 1      2
total
```

Asha pehle banti hai, to counter `1` ho jaata hai aur wo use rakhti hai. Ravi counter ko `2` karta hai. Student `1` dikhane par ab bhi Asha `1` ke saath aati hai, aur total `2` hai.

## Samasya samjho

- `join` naya object banata hai; `total` sirf sawaal hai, kuch nahi banata.
- `total` ko pehle `join` se pehle bhi chalna hai, isliye wo kisi ek student ka nahi ho sakta.
- `show K` wahi number padhta hai jo student ko join karte waqt mila tha.

> **Note:** naam repeat ho sakte hain, roll number kabhi nahi.

## Hal tak pahuncho

### Example 1: do students aur ek sawaal

Counter `0` se shuru karo. Kabir naam ka student join karta hai: counter `1` hota hai aur Kabir `1` rakhta hai. Tara naam ki student join karti hai: counter `2` hota hai aur Tara `2` rakhti hai. Kabir ka field ab bhi `1` hai, kyunki wo uski apni copy hai. Total ka sawaal counter padhta hai aur `2` batata hai.

**Kyun ye example?** isme dono tarah ke numbers saath dikhte hain, shared wala aur personal wala.

### Brute force

Program apni list gin sakta hai, par class ko wo list nahi dikhti, aur student sirf khud ko dekh kar agla number nahi nikal sakta.

### Optimal

Ek field ko `static` banao. Static field class ka hota hai, isliye saare objects usi ek copy ko padhte aur badalte hain. Constructor use ek badhata hai aur nayi value ek normal `final` field mein copy karta hai, jo sirf is object ka hai. Method `total()` bhi static hai, isliye use `Student.total()` likh kar tab bhi call kar sakte ho jab koi object na ho.

## Code likho

Ek `Student` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: roll number wala field bhi static bana dena. Phir roll number ek hi bachta hai, aur har purana student latest number dikhata hai.

**Jo sabka saanjha hai wo static; jo ek object ka apna hai wo normal field.**
