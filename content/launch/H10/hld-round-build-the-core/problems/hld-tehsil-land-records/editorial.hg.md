## Samasya

**Documents ko kai homes par aise padho aur save karo ki confirm hua koi text kabhi na khoye, chahe koi bhi node mare.**

```text
Input             Output
12                a saved 1
4 3               a unsure 2
save asha a old   0 alive
after 1           1 dead a=2
die 2             2 dead a=1
save asha a new   3 alive a=2
look              a unavailable
back 1            a 2 new
die 3             0 alive
read ravi a       1 alive a=2
back 2            2 alive a=2
read ravi a       3 dead a=2
look
```

`new` ka save sirf node 3 confirm karta hai, jabki node 1 ne bhi rakha tha. Baad me read ko node 1 par version 2 milta hai, wo use node 2 par bhi rakhta hai, aur tabhi dikhata hai.

## Samasya samjho

- `unsure` ek imaandaar jawab hai: text baad me jeet sakta hai ya phir kabhi na dikhe.
- Wapas aaya node nahi jaanta ki usse kya chhoota. Ye padhne wale ko version batata hai.
- Delete bhi ek text jaisa hai. Uska apna version na ho, to soya hua node document ko wapas le aata.

> **Note:** `last` do clerks se bachata hai, versions dead nodes se. Ye do samasyaayein hain jinka number ek hai.

## Hal tak pahuncho

### Example 1: ek number ke do text

Homes ke paas version 4 hai. Ek save `X` ko sirf node A par rakhta hai, phir A marta hai. Doosra clerk B aur C par 4 paata hai aur wahan `Y` save karta hai. "Mila hua plus 1" se dono version 5 hain. A wapas aane par padhne wala 5 aur 5 dekhta hai, text alag, aur chun nahi sakta.

**Kyun ye example?** Ek counter se `X` 5 hai aur `Y` 6. Confirm hua wala jeetta hai, aur A repair hota hai.

### Brute force

Kabhi bhi rakhi gayi saari copies ki journal rakho aur har sawaal par usme dhundho. 3000 lines me ek read hazaaron purani entries se guzarta hai.

### Optimal

Ek method homes deta hai, ek homes ki list par put karke confirmations ginta hai. `read` jawab jama karta hai, sabse bada version chunta hai, peeche rahe homes repair karta hai aur ginti ko most se milata hai. `save` wahi read, `last` ka check, agla number aur puts ka ek aur round hai.

## Code likho

Ek `Records` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(copies) per call hai aur extra space O(documents · copies) hai.

Aam galti: Sabse naya text turant dikha dena aur ginti chhod dena. Sirf ek node par rakha text aaj dikhta hai, wo node marta hai, aur kal padhne wala purana text dekhta hai: record samay me peeche chala gaya.

**Jo most homes ke paas nahi hai, use na dikhao aur na confirm karo.**
