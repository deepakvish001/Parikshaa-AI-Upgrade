## Samasya

**Har wo jagah batao jahan jawab schema ka vaada todta hai.**

```text
Input
2
{"schema": {"type": "object", "fields": {"rake": {"type": "text"}, "wagons": {"type": "whole"}}}, "answer": {"rake": "R-7", "wagons": "58"}}
{"schema": {"type": "object", "fields": {"rake": {"type": "text"}, "wagons": {"type": "whole"}}}, "answer": {"rake": "R-7"}}

Output
[{"at": "wagons", "what": "type"}]
[{"at": "wagons", "what": "missing"}]
```

Sample 1 mein wahi field ek baar text hai aur ek baar missing. Ye do alag dikkatein hain, aur railway ko jaanna hai ki kaunsi.

## Samasya samjho

- "Missing ho sakta hai" aur "null ho sakta hai" alag alag vaade hain.
- Galat type ki value ek hi dikkat hai, chahe uske andar kitna bhi ho.
- Anjaan fields allowed hain, taaki feed badh sake.

> **Note:** Bade system iske liye bani banayi schema language use karte hain. Uske sawaal bhi yahi hote hain.

## Hal tak pahuncho

### Example 1: ek jawab jisme do wagon ki ek list hai

Schema `wagons` ko objects ki list chahta hai jinme poora number `kg` ho. Jawab mein `[{"kg": 5}, 7]` hai. Bahar ka object sahi, list sahi. Item 0 object hai aur uska `kg` poora number hai. Item 1 par object ki jagah number hai: `wagons[1]` par `type`, aur uske baare mein aur kuch nahi kaha jaata.

**Kyun ye example?** Ye dikhata hai ki khoj kahan andar jaati hai aur kahan rukti hai.

### Brute force

Un jagahon ka dher rakho jo dekhni baaki hain. Ek uthao, faisla karo, aur uske andar ki cheezein dher par rakho. Koi function khud ko call nahi karta, par jagah, value aur schema tumhe haath se sambhalne padte hain.

### Optimal

Ek function ek value ka faisla kare. Wo pehle null dekhta hai, phir type, phir har item ya field ke liye lambi jagah ke saath khud ko call karta hai. Naam missing hai ya nahi, ye parent tay karta hai, kyunki jo value hai hi nahi usse poocha nahi ja sakta.

## Code likho

Input padho, `check` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(v) per answer, v the values it holds hai aur extra space O(d) for d levels, and the list of troubles hai.

Aam galti: Field ko `get` se padhkar `None` ke liye test karna. Tab missing naam aur null ek jaise dikhte hain, aur railway ko bheja gaya message galat hota hai.

**Border par check karo, theek jagah batao, aur nayi cheezon ko aane do.**
