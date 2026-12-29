## Samasya

**Kisi bhi kism ki ball se innings rakho, aur balls wapas lene do.**

```text
Input                        Output
12                           kabir meena
new 2 0 3 meena kabir zoya   zoya kabir
hit 1                        6/1 0.4
hit 4                        4
batting                      1
byes 1                       0/0 0.0
out
batting
score
runs kabir
extras
other
score
```

1 run ke baad kabir khelta hai aur bina daude 4 maarta hai. Bye par end badalte hain, isliye meena khelti hai, out hoti hai, aur zoya uski jagah aati hai. 4 balls ke baad 6 par 1.

## Samasya samjho

- `teamRuns`, `batterRuns` aur `ran` teen alag number hain; wide mein ye sabse saaf dikhta hai.
- Batters end badlenge ya nahi, ye sirf `ran` tay karta hai.
- Out wahi hota hai jisne ball kheli, chahe wo batter ab kahin bhi khada ho.

> **Note:** Over sirf gini hui balls se bharta hai, isliye ek over mein 6 se zyada balls daali ja sakti hain.

## Hal tak pahuncho

### Example 1: ek run ke baad run out

Isha khel rahi hai, om doosre end par hai, nila agli hai. Wo 1 run daudte hain: om ab khelne wale end par hai. Ball isha ne kheli thi, isliye wo doosre end se jaati hai aur nila wahan aati hai. Agli ball om khelta hai.

**Kyun ye example?** Isse dikhta hai ki end badalne se pehle ye note karna zaroori hai ki ball kisne kheli.

### Brute force

`bowl` mein har kism ki ball ki branch likho aur `undo` mein har ek ki ulti. Har nayi kism ko do nayi branch chahiye, aur ulte mein bhooli hui ek baat poori innings galat rakhti hai.

### Optimal

Har ball apne paanch jawab jaanti hai. `Innings` unhe ek hi method mein, niyam ke kram mein lagati hai, bina class pooche. Wo balls rakhti hai, isliye `undo` aakhri hatakar baaki ko phir lagata hai. Ulta niyam hai hi nahi jo galat ho sake.

```text
             Ball <----------- 0..* ------------ Innings
   teamRuns, batterRuns, ran,                 bowl, undo, result
   counts, isOut                              score, batting
     ^     ^     ^     ^    ^                 runsOf, extras
     |     |     |     |    |
    Hit  Wide NoBall Byes  Out
          and RunOut, Penalty (the program's)
```

## Code likho

Ek `Innings` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a ball, O(b) for an undo after b balls hai aur extra space O(b) hai.

Aam galti: Team ke runs odd hone par end badalna. Saadi wide par 1 run milta hai aur koi dauda nahi. Yahi uljhan no ball ke baad bhi batters ko galat ghuma deti hai.

**Jab peeche jaana mushkil ho, to jo hua use rakho aur phir se aage chalo.**
