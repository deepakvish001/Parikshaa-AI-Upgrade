## Samasya

**k panes aur n floors ke saath breaking floor hamesha pata karne ke liye kam se kam drops nikaalo.**

```text
Input   Output
2 10    4
```

2 panes ke saath 3 drops zyada se zyada 6 floors aur 4 drops 10 floors sambhalte hain, to 10 floors ke liye 4 drops chahiye.

## Samasya samjho

- Jawab worst case ke liye hai, floors sabse achhe tarike se chunkar.
- Breaking floor 0 bhi ho sakti hai, jab floor 1 se bhi pane toot jaaye.

> **Note:** Toota pane dobara use nahi hota, to ek pane ke saath floors chhod nahi sakte.

## Hal tak pahuncho

### Example 1: do panes aur kuch drops

2 panes aur 2 drops lo. Floor 2 se girao. Toot gaya to doosra pane floor 1 try karta hai. Bacha to ek drop baaki hai aur wo floor 3 try karta hai. To 2 drops 3 floors cover karte hain.

**Kyun ye example?** Ye dikhata hai ki ek drop do chhote sawaalon ko jodta hai, ek neeche aur ek upar.

### Brute force

Har floor count ke liye pehle drop ki har floor try karo aur sabse achha worst case rakho. Steps floors ke square jitne hote hain, millions ke liye bahut zyada.

### Optimal

Poochho ki m drops aur e panes kitni floors cover karte hain. Ek drop khud ki floor, plus tootne par neeche `e-1` panes wali cover, plus bachne par upar `e` panes wali cover, dono `m-1` drops se. To m ek ek badhao aur reach[e] ko bade e se chhote ki taraf update karo. reach[k] kam se kam n ho jaaye to ruko. Ek pane me seedha n lautao. Interviewer aage binomial sum aur binary search pooch sakta hai.

## Code likho

Input padho, `fewestDrops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-stunt-glass-breaking-f-run]]

Time complexity O(k · m), m is the answer hai aur extra space O(k) hai.

Aam galti: Kam panes hone par bhi binary search ki tarah floors aadhi karna. Ek aur galti reach ko chhote e se bade ki taraf update karna, jisse purani aur nayi values mil jaati hain.

**Jab seedha sawaal slow ho, to poochho ki itni moves me kitna cover ho sakta hai.**
