## Samasya

**Plot 1 se wo sabse chhoti sair batao jiske kul phool `target` tak pahunch jayein.**

```text
Input    Output
2 3 48   16
1 2 5
2 1 1
1 1 2
```

Plot 1 aur 2 ke beech ke do raaste 6 phool ka chakkar banate hain, aur 15 raaston me zyada se zyada 47 milte hain.

## Samasya samjho

- Raaste ke phool har baar chalne par dobara milte hain.
- Har plot se bahar ka raasta hai, to sair hamesha lambi ho sakti hai.
- Jawab itna bada ho sakta hai ki ek-ek kadam chalna namumkin hai.

> **Note:** Phool kabhi negative nahi. Isliye `L` raaston ka best total `L` badhne par kabhi ghatta nahi.

## Hal tak pahuncho

### Example 1: ek hi loop

Ek plot par 4 phool ka loop aur `target = 13`. 2 aur 1 raaston ke jump se 12 milte hain, abhi kam. 4 ka jump 16 deta, to wo mana hai. Jawab 4 hai.

**Kyun ye example?** Isse dikhta hai ki hum sirf wo jump rakhte hain jo target se kam rehte hain.

### Brute force

Har plot ka best total rakho aur ek-ek raasta badhao. 10^15 ke target aur chhote phoolon par ye kabhi samay me khatam nahi hota.

### Optimal

`2^j` raaston ki table me `u` se `v` tak ke sabse zyada phool hote hain. Do tables beech wale plot par max aur plus se judti hain. Har value ko `target` par cap karo, taaki overflow na ho. 57 tables banao. Plot 1 ki row rakho. Sabse bada jump pehle try karo; use tabhi lo jab best value abhi bhi `target` se kam ho. Aakhri jump ke baad `walked` sabse lambi adhoori sair hai, to jawab `walked + 1`. Phool wale loop me zyada se zyada `k` raaste hote hain, to jawab lagbhag `5·10^16` se bada nahi. Saare 57 jump lag gaye to target kabhi nahi milta.

## Code likho

Input padho, `fewestPaths` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-garden-paths-for-flower-run]]

Time complexity O(k³ · 57) hai aur extra space O(k² · 57) hai.

Aam galti: cap bhoolna, ya kam levels banana.

**Jab best value sirf badhti ho, to aage koodo aur goal se thik pehle ruko.**
