## Samasya

**Flags lagte, badalte aur uthte waqt har team ki hold lines par nazar rakho.**

```text
Input     Output
2 5       0
P 1 1 1   1
P 1 2 1   3
P 2 2 1   0
P 1 2 2   1
L 1 1
```

Team 1 ka teesra flag use teen hold lines deta hai. Team 2 (1, 2) le to sirf bina us square wala diagonal bachta hai.

## Samasya samjho

- Hold line ke liye saare `n` squares ek team ke chahiye.
- Square apni row, apne column aur shayad ek ya do diagonals par hota hai.
- Flag ke upar flag lagane par purana pehle hat-ta hai.

> **Note:** `n = 1` par akela square ek saath chaar lines par hai, aur odd `n` par beech wala square bhi chaar lines par hai.

## Hal tak pahuncho

### Example 1: 3 wale ground ki ek row

Team 1 row 2 ke teeno squares par flag lagati hai. Row ki ginti 1, 2, 3 hoti hai, to team 1 line hold karti hai. Team 2 aakhri square leti hai: team 1 ki ginti 2, hold lines 0, aur team 2 ki ginti wahan 1.

**Kyun ye example?** Isme ginti ka `n` tak pahunchna aur `n` se hatna dono dikhte hain.

### Brute force

Sirf flags rakho aur har operation ke baad saari 2n + 2 lines padho. 2000 side wale ground par har baar laakhon squares.

### Optimal

`count[team][line]` aur `full[team]` rakho. Ek square zyada se zyada chaar ginti badalta hai. Badalne se pehle dekho `n` thi ya nahi; baad me `n` hai ya nahi, aur `full` theek karo. Lift batata hai `full` kitna gira.

## Code likho

Ek `FlagGround` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sports-day-flag-ground-lines-run]]

Time complexity O(1) for each operation hai aur extra space O(n²) hai.

Aam galti: purani team ka flag uski ginti se na hataana, ya apna hi flag do baar ginna.

**Board dobara mat gino; ginti rakho aur sirf wo badlo jise ek move chhoota hai.**
