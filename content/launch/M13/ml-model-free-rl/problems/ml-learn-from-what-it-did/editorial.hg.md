## Samasya

**Player jo moves sach mein khelta hai unhi se seekhe, to ant mein scores kya honge?**

```text
Input         Output
1             1.000000 0.000000
3 2 0 6       2.000000 0.000000
0.5 0.5 0.2   0.000000 3.000000
1 2           2
2 0
-1 -1
1 0
2 0
10 4
0.9 0.55
0.6 0.15
0.1 0.8
0.7 0.35
0.1 0.3
0.4 0.95
0.8 0.6
```

Do games khatam hote hain. Pathar 2 ka best move 10 points deta hai, par player ne ek baar doosra aazmaya, uske 4 points pasand aaye aur phir kabhi nahi dekha.

## Samasya samjho

- Ek choice ek move ki hai, isliye choice `k` hamesha row `k` hai.
- Agla move is turn ke seekhne se pehle ki table se chuna jaata hai.
- Move usi pathar par wapas la sakta hai; tab seekhna usi row ko badalta hai jisse abhi choice hui thi.

> **Note:** Aazmaish target ka hissa hai, isliye jis pathar par aazmana khatarnaak ho uska score kam hota hai. Player usi khel ki value seekhta hai jo wo sach mein khelta hai, galtiyon ke saath.

## Hal tak pahuncho

### Example 1: ek pathar, alpha 0.5, gamma 0.5, eps 0

Move 0 wahin rakhta hai aur 10 ka nuksaan karta hai, move 1 game khatam karke 5 deta hai. Player move 0 chunta hai, aur table abhi zero hai isliye phir move 0. Move 0 ka score -5 ho jaata hai. Ab use sach mein ek baar aur move 0 karna hai, chahe move 1 behtar lage: uski agli choice move 1 hai, target -10 hai aur score -7.5 ho jaata hai.

**Kyun ye example?** Seekhne ke baad dobara chunte to doosra bura move chhoot jaata.

### Brute force

Scores ki dictionary ke saath chaaron niyam follow karo. Tez karne ko kuch nahi hai; steps ka kram hi poora sawaal hai.

### Optimal

Pathar aur uska chuna hua move loop mein saath le chalo. Game chalta rahe to row `k + 1` se chuno, us choice ke score se seekho, aur use rakho. Game khatam ho to sirf points se seekho, phir `start` par row `k + 1` se chuno.

## Code likho

Input padho, `learn_by_playing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n A) hai aur extra space O(S A) hai.

Aam galti: Agle pathar ka best score lena. Wo aise player ke baare mein seekhta hai jo kabhi kuch aazmata nahi, aur khel wo nahi raha.

**Chuno, seekho, phir wahi karo jo chuna tha.**
