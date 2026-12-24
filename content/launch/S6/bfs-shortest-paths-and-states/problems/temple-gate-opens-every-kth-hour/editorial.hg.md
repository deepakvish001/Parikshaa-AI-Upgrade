## Samasya

**Pehla hour batao, jo `k` ka multiple ho, jab tum island n par ho sakte ho.**

```text
Input   Output
3 2 3   6
1 2
2 3
```

Line 1, 2, 3 me island 3 par sirf sam number ki rides ke baad pahunchte hain. Gate 0, 3, 6 par khulta hai, to hour 6 pehla sahi hour hai.

## Samasya samjho

- Har ghante ride leni hai, to hour rides ki ginti ke barabar hai.
- Galat hour par island n se guzarne se safar khatam nahi hota, aur koi dikkat bhi nahi.
- `-1` ka matlab sahi length ka koi raasta nahi.

> **Note:** Rukna allowed nahi. Extra ghante aage peeche ya cycle me ghoomkar hi bitane padte hain.

## Hal tak pahuncho

### Example 1: islands ka triangle

Islands 1, 2, 3 ka triangle lo, mandir 3 par aur `k = 4`. 1 ride ke baad 3 par ho sakte ho, aur 1, 2, 3 se 2 ke baad bhi. Hour 4 bhi ho sakta hai: 1, 2, 1, 2, 3. To jawab 4 hai.

**Kyun ye example?** Isse dikhta hai ki aage peeche jaane se do ghante judte hain, aur cycle visham ko sam bana sakta hai.

### Brute force

Har ghante ke baad possible islands ka set rakho, `n · k` ghanton tak. Lambi line me set aur ghante dono bahut bade ho jaate hain, karib 10 billion steps.

### Optimal

Ek island par same remainder wale do visits ka future ek jaisa hai, to sirf pehla matter karta hai. State `island · k + remainder` banao. Ride padosi par le jaati hai aur remainder me 1 jodti hai. Island 1, remainder 0 se breadth-first search chalao. Island n, remainder 0 ki value padho.

## Code likho

Input padho, `earliestHour` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:temple-gate-opens-every-kth-ho-run]]

Time complexity O(k · (n + m)) hai aur extra space O(n · k + m) hai.

Aam galti: shortest distance ko `k` ke multiple tak upar round karna. Ye maan leta hai ki island par ruk sakte ho.

**Jab time sirf modulo k matter kare, to remainder ko state me daalo.**
