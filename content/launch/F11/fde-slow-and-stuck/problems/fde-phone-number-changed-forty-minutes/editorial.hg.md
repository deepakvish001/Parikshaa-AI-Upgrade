## Samasya

**Har badlaav ke baad sahi pieces do, aur har alag drawing ek hi baar banwao.**

```text
Input
1
{"parts": {"monogram": {"kind": "initials", "of": ["bride", "groom"], "ink": true}, "tags": {"kind": "caps", "of": ["hall"], "ink": false}}, "words": {"bride": "Asha", "groom": "Ravi", "hall": "Lotus Hall"}, "ink": "gold", "changes": []}

Output
{"again": 0, "drawings": 2, "rounds": [{"monogram": "AR in gold", "tags": "LOTUS HALL"}]}
```

Kuch nahi badalta, aur dono parts mein kuch ek jaisa nahi, isliye do drawings chahiye.

## Samasya samjho

- Drawing apne kind, kram se inputs, aur di gayi ink se pehchaani jaati hai. Part ka naam inme nahi hai.
- Jo part parivaar ki ink mein nahi hai wo `None` ke saath banta hai, aur nayi ink ko use nahi chhoona chahiye.
- Kuch phenka nahi jaata: parivaar man badalte hain aur phir wapas badalte hain.

> **Note:** Asli dukaan mein rakhe hue pieces ko jagah chahiye. Unki ginti par limit, sabse purana pehle bahar, agla kadam hai.

## Hal tak pahuncho

### Example 1: monogram se bani ek seal, aur do naamon se bana monogram

Naam Dev aur Ila: monogram "DI", seal "DI" se, do drawings. Dev Dinesh banta hai: monogram banta hai, phir "DI". Seal ke inputs wahi hain, isliye wo apni key ke neeche mil jaati hai. Dinesh Karan banta hai: "KI" naya hai, isliye dono bante hain.

**Kyun ye example?** Kaam us pehle piece par ruk jaata hai jo pehle jaisa nikla, bina kisi ke poochhe ki kya badla.

### Brute force

Har badlaav ke baad saare parts banao. Teen teen minute ke baarah parts aur shaam mein teen badlaav, to ek parivaar ke do ghante se zyada.

### Optimal

Har round mein har part ek baar nikaalo, pehle wo jinse wo banta hai. `draw` ko jo milega usse key banao. Key pata hai to rakha hua piece lo; nahi to banwao aur rakho. Round ka ek chhota dict shared parts ko baar baar nikaalne se rokta hai.

## Code likho

Ek `Suite` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r * p) per case, for r rounds and p parts hai aur extra space O(d), for d different drawings hai.

Aam galti: Badle hue shabd ke upar ke saare parts ko ganda maan lena. Kuch bachat hoti hai, par wahan bhi phir banta hai jahan beech ka piece nahi badla, aur badlaav wapas lene par do baar banta hai.

**Result ko theek us cheez ke neeche rakho jisse wo bana.**
