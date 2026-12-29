## Samasya

**Circulars ko aise rank karo ki faisla wo word kare jo unhe alag karta hai.**

```text
Input
2
{"circulars": [{"id": "PEN-014", "subject": "Old age pension", "text": "The scheme pays every month."}, {"id": "CYC-002", "subject": "Cycles for girls", "text": "The scheme gives a cycle to every girl."}, {"id": "PON-007", "subject": "Farm ponds", "text": "The scheme pays half the cost of a pond."}], "question": "Which scheme gives a cycle?", "k": 2}
{"circulars": [{"id": "PEN-014", "subject": "Old age pension", "text": "The scheme pays every month."}], "question": "passport renewal", "k": 3}

Output
["CYC-002", "PON-007"]
[]
```

`cycle` aur `gives` 3 mein se ek hi circular mein hain, isliye wahan har ek 3 ka hai. `scheme` har jagah 1 ka hai. CYC-002 8 ke saath jeetta hai, saamne 2 hai.

## Samasya samjho

- Weight word ka hota hai, aur saare circulars ke liye ek hi hota hai.
- 3 ki limit text ke repeats ke liye hai; subject ke 2 uske upar judte hain.
- Do baar type kiya hua word bhi ek hi word hai.

> **Note:** Asli search engines mein logarithm aur text ki length wala formula hota hai. Dono ideas wahi hain: rare words zyada gine jaate hain, repeats kam aur kam.

## Hal tak pahuncho

### Example 1: 10 circulars wali helpline aur sawaal `hostel form`

`form` 9 circulars mein hai, weight 1. `hostel` 2 mein hai, weight 5. Jo circular `form` chhe baar kehta hai use 3 milta hai. Jo `hostel` ek baar kehta hai use 5 milta hai aur wo upar aata hai.

**Kyun ye example?** Ye dikhata hai ki ek rare word kai aam words se bhaari hai.

### Brute force

Sawaal ke har word aur har circular ke liye saare words phir se padho. Numbers sahi aate hain, par wahi text kai baar toota jaata hai.

### Optimal

Har circular ko ek baar counter aur set mein todo. Sawaal ke word ke points har circular mein nikalo; jinme points hain wahi uske holders hain, aur weight unse milta hai. Jodo, score aur phir ID se sort karo, aur `k` par kaato.

## Code likho

Input padho, `search` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(W + q · n) per case, with W words in all circulars hai aur extra space O(W) hai.

Aam galti: Poori string par `word in text` dekhna. Wo letters dhoondhta hai, words nahi, aur phir `pan` har `panchayat` mein mil jaata hai.

**Har word se poocho ki wo kitne documents ko bahar karta hai.**
