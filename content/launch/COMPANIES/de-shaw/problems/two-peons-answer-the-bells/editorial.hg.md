## Samasya

**Do peon se saari ghantiyan order me nipatao, har ek lagataar `L` se zyada nahi, kam se kam steps me.**

```text
Input       Output
5 2 1 10    5
2 3 9 4 5
```

Ramu rooms 2 aur 3 par 2 steps me jaata hai. Shyam room 9 par 1 step me, aur isse limit bhi nayi ho jaati hai. Phir Ramu rooms 4 aur 5 par 2 steps me.

## Samasya samjho

- `p` aur `q` shuru ki jagah hain.
- Har ghanti par ek peon jaata hai, order me.
- Run yaani lagataar ghantiyan jo ek hi peon ne nipatayi.

> **Note:** Khaali peon kabhi nahi hilta. Isliye wo apni aakhri ghanti wale room me khada hai.

## Hal tak pahuncho

### Example 1: pehla switch maayne rakhta hai

`L = 2` lo, peon 0 aur 10 par, ghantiyan 6, 0, 0 par. Room 6 ke paas wala peon 10 par hai. Wo jaaye (4 steps), to doosra pehle se 0 par hai aur baaki dono ghantiyan muft me nipat jaati hain. Total 4. Agar 0 wala pehle jaaye to total bada hota hai.

**Kyun ye example?** Isse dikhta hai ki pehli ghanti ke liye dono peon try karne padte hain.

### Brute force

Har ghanti ke liye dono peon try karo. Ye `2^n` plans hain, 3000 ghantiyon ke liye namumkin.

### Optimal

Ghanti `i` ke baad ek peon `rooms[i]` par hai. Maano current run ghanti `s` se shuru hua. Usse pehli ghanti `s-1` doosre peon ne li thi, to wo `rooms[s-1]` par khada hai. Yaani state sirf `s` hai, zyada se zyada `L` states. Wahi peon jaaye to har state me `|rooms[i] - rooms[i-1]|` judta hai, isliye ek common shift rakho. Peon badalne se `i` par naya run shuru hota hai: sabse accha `cost + |idle - rooms[i]|` lo. `L` se lambe run wale states hata do. Pehli ghanti ke do choices do states hain. Total `O(n · L)`.

## Code likho

Input padho, `fewestSteps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-peons-answer-the-bells-run]]

Time complexity O(n · L) hai aur extra space O(n) hai.

Aam galti: dono peon ki jagah aur run length ko state banana. Ye bahut bada ho jaata hai.

**Jab state ka ek hissa itihaas se tay ho, to sirf wo pal store karo jo use tay karta hai.**
