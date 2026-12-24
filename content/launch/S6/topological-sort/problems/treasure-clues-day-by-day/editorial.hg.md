## Samasya

**Hunt ke har din par solve hue clues gino.**

```text
Input   Output
6 5     4
1 3     2 2 1 1
2 3
1 4
3 5
5 6
```

Clue 1 aur 2 ko kuch nahi chahiye. Clue 3 ko dono chahiye aur clue 4 ko clue 1, isliye wo din 2 tak rukte hain. Clue 5 ko clue 3 chahiye, to wo din 3 hai, aur clue 6 din 4 par aata hai.

## Samasya samjho

- Rule `u v` ka matlab `v`, `u` ka intezaar karta hai.
- Clue ka din uske zaroori clues ke sabse late din se ek zyada hai.
- Circle nahi hai, isliye har clue ko ek din milta hai.

> **Note:** Aaj free hua clue kal tak rukta hai, isliye aaj ki list aur kal ki list alag rakho.

## Hal tak pahuncho

### Example 1: ek shortcut aur ek lamba raasta

4 clues lo, rules `1 2`, `2 3` aur `1 3`, aur clue 4 akela. Din 1 par clue 1 aur 4. Din 2 par clue 2. Clue 3 ko clue 2 bhi chahiye, to din 3. Din ke size 2 1 1 hain.

**Kyun ye example?** Clue 3 par clue 1 se seedha rule hai, par clue 2 wala lamba raasta uska din tay karta hai.

### Brute force

Har din ruke hue clues dhoondne ke liye saare rules dobara padho. 100000 clues ki chain me lagbhag 100000 din aur har din 100000 ka kaam.

### Optimal

Har clue ke liye gino ki kitne unsolved clues chahiye. Count 0 wale clues din 1 banate hain. Har solve hue clue ke baad wale clues ka count ghatao. 0 hone wale agla din banate hain. Har clue aur rule ek baar lagta hai.

## Code likho

Input padho, `cluesPerDay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:treasure-clues-day-by-day-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: free hue clues usi list me jodna jo abhi chal rahi hai. Tab poori chain ek din lagti hai.

**Indegree-zero wale batches har task ka sabse pehla round dete hain.**
