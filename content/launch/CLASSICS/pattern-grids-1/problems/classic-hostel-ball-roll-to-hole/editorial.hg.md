## Samasya

**Batao ki theek chhed par rukne ke liye ball ko kul kam se kam kitne cells ludhakna padega.**

```text
Input     Output
4 5       5
.....
.#...
.....
...#.
0 0 3 2
```

Neeche 3 cells ludhakti hai, phir right 2 cells, aur row 3, column 3 ki deewar ball ko chhed par rok deti hai. Kul 5.

## Samasya samjho

- Ek push ball ko tab tak chalata hai jab tak agla cell deewar ya kinara na ho.
- Hum cells jodte hain, pushes nahi.
- Sirf rukna gina jaata hai, chhed ke upar se nikalna kuch nahi.

> **Note:** Khule floor ke zyadatar cells par ball kabhi rukti hi nahi. Search ko sirf wahi cells chahiye jahan ball khadi ho sakti hai.

## Hal tak pahuncho

### Example 1: ek deewar rukne ki jagah badal deti hai

Ek row `....#.` lo, ball column 0 me hai. Right push use column 1, 2 aur 3 se le jaata hai. Column 4 deewar hai, to wo 3 cells ke baad column 3 me rukti hai. Deewar na hoti to wo column 5 tak jaati, aur column 3 par ruk nahi sakti thi.

**Kyun ye example?** Isse dikhta hai ki ball kahan khadi ho sakti hai, ye deewarein tay karti hain.

### Brute force

Har pahunche hue cell ki best doori rakho aur saare pushes tab tak dohrao jab tak kuch sudhre. Ye sahi hai, par ek round me thoda hi sudhaar hota hai, to bade floor par bahut zyada kaam dobara hota hai.

### Optimal

Har stopping cell ko node samjho aur har push ko edge, jiski lambai ludhke hue cells hain. Saari lambaiyan zero ya zyada hain, isliye Dijkstra chalta hai. Sabse chhoti doori wala adhoora cell lo, chaar directions me ludhkao, aur jahan ball ruke us cell ki doori kam karo. Jab chhed queue se nikle, uski doori pakki hai. Queue pehle khaali ho jaaye to `-1` print karo. Interviewer aage push ki directions maang sakta hai: tab yaad rakho ki har cell tak kaise pahunche.

## Code likho

Input padho, `fewestRoll` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-hostel-ball-roll-to-ho-run]]

Time complexity O(h · w · (h + w + log(h · w))) hai aur extra space O(h · w) hai.

Aam galti: plain queue lagana. Wo sabse kam pushes dhoondta hai, aur wo raasta cells me lamba ho sakta hai.

**Alag lambai wale moves ko Dijkstra chahiye, aur nodes wo jagah hain jahan tum ruk sakte ho.**
